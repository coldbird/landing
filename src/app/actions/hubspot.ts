"use server";

import { ATTRIBUTION_KEYS, sanitizeAttribution, type Attribution } from "@/lib/attribution";
import { notifyLead } from "@/lib/slackLeadAlert";

interface FormData {
  fullName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  segment: string;
  mailbox_count: string;
  monthly_email_volume: string;
  primary_pain: string;
  current_tool: string;
  timezone?: string;
  country?: string;
}

/** Partial data sent at intermediate steps (email may not be available yet). */
interface PartialFormData {
  fullName?: string;
  countryCode?: string;
  phoneNumber?: string;
  email?: string;
  segment?: string;
  mailbox_count?: string;
  monthly_email_volume?: string;
  primary_pain?: string;
  current_tool?: string;
  timezone?: string;
  country?: string;
}

interface HubSpotResult {
  success: boolean;
  contactId?: string;
  companyId?: string;
  error?: string;
}

const HUBSPOT_ACCESS_TOKEN = process.env.HUBSPOT_ACCESS_TOKEN || "";

// ── Helpers ──

async function hubspotFetch(
  url: string,
  method: string,
  body?: unknown,
): Promise<Response> {
  const send = (payload?: unknown) =>
    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${HUBSPOT_ACCESS_TOKEN}`,
      },
      ...(payload ? { body: JSON.stringify(payload) } : {}),
    });

  const res = await send(body);
  // Retry once without attribution only when HubSpot's 400 names an attribution
  // property (e.g. it is missing), so the lead is never lost. Any other 400
  // (bad email, etc.) is returned unchanged.
  if (res.status === 400 && hasAttributionProps(body) && (await namesAttributionKey(res))) {
    console.error("HubSpot rejected attribution properties; retrying without them");
    return send(withoutAttribution(body));
  }
  return res;
}

async function namesAttributionKey(res: Response): Promise<boolean> {
  try {
    const text = await res.clone().text();
    return ATTRIBUTION_KEYS.some((key) => text.includes(key));
  } catch {
    return false;
  }
}

function hasAttributionProps(body: unknown): body is { properties: Record<string, string> } {
  const props = (body as { properties?: Record<string, string> } | undefined)?.properties;
  return !!props && ATTRIBUTION_KEYS.some((key) => key in props);
}

function withoutAttribution(body: { properties: Record<string, string> }) {
  const properties = { ...body.properties };
  for (const key of ATTRIBUTION_KEYS) delete properties[key];
  return { ...body, properties };
}

/**
 * Find an existing HubSpot contact by email.
 * Returns the contact ID if found, undefined otherwise.
 */
async function findContactByEmail(email: string): Promise<string | undefined> {
  const res = await hubspotFetch(
    "https://api.hubapi.com/crm/v3/objects/contacts/search",
    "POST",
    {
      filterGroups: [
        { filters: [{ propertyName: "email", operator: "EQ", value: email }] },
      ],
    },
  );
  if (!res.ok) return undefined;
  const data = await res.json();
  return data.results?.[0]?.id;
}

/**
 * Find an existing HubSpot contact by phone number.
 * Returns the contact ID if found, undefined otherwise.
 */
async function findContactByPhone(phone: string): Promise<string | undefined> {
  const res = await hubspotFetch(
    "https://api.hubapi.com/crm/v3/objects/contacts/search",
    "POST",
    {
      filterGroups: [
        { filters: [{ propertyName: "phone", operator: "EQ", value: phone }] },
      ],
    },
  );
  if (!res.ok) return undefined;
  const data = await res.json();
  return data.results?.[0]?.id;
}

// ── Helpers ──

interface HubSpotErrorResponse {
  category?: string;
  message?: string;
  errors?: Array<{ message?: string; code?: string }>;
}

/**
 * Extract a human-readable message from a HubSpot API error response.
 * For VALIDATION_ERROR, uses the first nested error message (e.g. "Email address … is invalid").
 * Falls back to the top-level message, then the provided default.
 */
function parseHubSpotError(err: HubSpotErrorResponse, fallback: string): string {
  if (err.category === "VALIDATION_ERROR" && err.errors?.length) {
    const first = err.errors[0];
    if (first?.message) return first.message;
  }
  return err.message ?? fallback;
}

// ── Partial Save ──

/**
 * Save partial lead data to HubSpot at any form step.
 *
 * - If `existingContactId` is provided, update that contact.
 * - Otherwise, search by email (then phone) for dedup, or create new.
 *
 * Returns the contactId for subsequent calls.
 */
export async function savePartialLeadToHubSpot(
  data: PartialFormData,
  existingContactId?: string,
  attribution?: Attribution,
): Promise<HubSpotResult> {
  if (!HUBSPOT_ACCESS_TOKEN) {
    console.error("HUBSPOT_ACCESS_TOKEN environment variable is not set");
    return { success: false, error: "HubSpot access token not configured" };
  }

  try {
    // Build only non-empty properties
    const properties: Record<string, string> = {};

    if (data.fullName) {
      const parts = data.fullName.trim().split(" ");
      properties.firstname = parts[0] || "";
      properties.lastname = parts.slice(1).join(" ") || "";
    }
    if (data.phoneNumber) {
      properties.phone = `${data.countryCode ?? ""}${data.phoneNumber}`;
    }
    if (data.email) {
      properties.email = data.email;
    }

    // Always mark as lead
    properties.lifecyclestage = "lead";
    properties.hs_lead_status = "NEW";
    // First-touch source (sanitised; contact properties only, never in HTML bodies)
    Object.assign(properties, sanitizeAttribution(attribution));

    let contactId = existingContactId;
    let createdNew = false;

    // Try to find existing contact if we don't have an id yet
    if (!contactId) {
      if (data.email) {
        contactId = await findContactByEmail(data.email);
      }
      if (!contactId && data.phoneNumber) {
        contactId = await findContactByPhone(
          `${data.countryCode ?? ""}${data.phoneNumber}`,
        );
      }
    }

    if (contactId) {
      // Update existing contact
      const res = await hubspotFetch(
        `https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`,
        "PATCH",
        { properties },
      );
      if (!res.ok) {
        const err = await res.json();
        console.error("HubSpot partial update error:", err);
        return { success: false, error: parseHubSpotError(err, "Failed to update contact") };
      }
    } else {
      // Create new contact
      const res = await hubspotFetch(
        "https://api.hubapi.com/crm/v3/objects/contacts",
        "POST",
        { properties },
      );
      if (res.ok) {
        const created = await res.json();
        contactId = created.id;
        createdNew = true;
      } else {
        const err = await res.json();
        // If conflict (already exists), try to resolve by email or phone
        if (err.category === "CONFLICT" && data.email) {
          contactId = await findContactByEmail(data.email);
          if (contactId) {
            await hubspotFetch(
              `https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`,
              "PATCH",
              { properties },
            );
          }
        }
        if (!contactId) {
          console.error("HubSpot partial create error:", err);
          return { success: false, error: parseHubSpotError(err, "Failed to create contact") };
        }
      }
    }

    // Alert once, when the contact is first created (even with partial data).
    if (createdNew) {
      await notifyLead({
        stage: "new",
        contactId,
        details: data,
        attribution: sanitizeAttribution(attribution),
      });
    }

    return { success: true, contactId };
  } catch (error) {
    console.error("HubSpot partial save error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Server action to submit lead data to HubSpot CRM.
 * Creates or updates a contact and creates a follow-up task.
 *
 * If `existingContactId` is provided (from a prior partial save),
 * the contact is updated instead of created.
 */
export async function submitLeadToHubSpot(
  data: FormData,
  preferredDate: string | null,
  existingContactId?: string,
  attribution?: Attribution,
): Promise<HubSpotResult> {
  if (!HUBSPOT_ACCESS_TOKEN) {
    console.error("HUBSPOT_ACCESS_TOKEN environment variable is not set");
    return { success: false, error: "HubSpot access token not configured" };
  }

  try {
    const nameParts = data.fullName.trim().split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    // Calculate potential revenue based on mailbox count
    // Average price: $3.50/mailbox/month
    const PRICE_PER_MAILBOX = 3.5;
    const mailboxRangeMap: Record<string, { min: number; max: number; avg: number }> = {
      "1-20 mailboxes": { min: 1, max: 20, avg: 10 },
      "21-50 mailboxes": { min: 21, max: 50, avg: 35 },
      "51-100 mailboxes": { min: 51, max: 100, avg: 75 },
      "101-500 mailboxes": { min: 101, max: 500, avg: 300 },
      "500+ mailboxes": { min: 500, max: 1000, avg: 750 },
    };
    const mailboxRange = mailboxRangeMap[data.mailbox_count] || { min: 0, max: 0, avg: 50 };
    const potentialMonthlyRevenue = mailboxRange.avg * PRICE_PER_MAILBOX;
    const potentialAnnualRevenue = potentialMonthlyRevenue * 12;

    // Only use standard HubSpot contact properties
    const properties: Record<string, string> = {
      firstname: firstName,
      lastname: lastName,
      email: data.email,
      phone: `${data.countryCode}${data.phoneNumber}`,
      lifecyclestage: "opportunity",
      hs_lead_status: "NEW",
      // First-touch source (sanitised; contact properties only, never in HTML bodies)
      ...sanitizeAttribution(attribution),
    };

    // Resolve or create contact — reuse existingContactId from partial saves
    let contactId = existingContactId;

    if (contactId) {
      // Update the contact we already created at an earlier step
      const updateRes = await hubspotFetch(
        `https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`,
        "PATCH",
        { properties },
      );
      if (!updateRes.ok) {
        const err = await updateRes.json();
        console.error("HubSpot update contact error:", err);
        return { success: false, error: parseHubSpotError(err, "Failed to update contact") };
      }
    } else {
      // Try to find existing contact by email
      contactId = await findContactByEmail(data.email);

      if (contactId) {
        await hubspotFetch(
          `https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`,
          "PATCH",
          { properties },
        );
      } else {
        // Create new contact
        const createRes = await hubspotFetch(
          "https://api.hubapi.com/crm/v3/objects/contacts",
          "POST",
          { properties },
        );
        if (createRes.ok) {
          const created = await createRes.json();
          contactId = created.id;
        } else {
          const err = await createRes.json();
          if (err.category === "CONFLICT") {
            contactId = await findContactByEmail(data.email);
            if (contactId) {
              await hubspotFetch(
                `https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`,
                "PATCH",
                { properties },
              );
            }
          }
          if (!contactId) {
            console.error("HubSpot create contact error:", err);
            return { success: false, error: parseHubSpotError(err, "Failed to create contact in HubSpot") };
          }
        }
      }
    }

    // Create or find company and associate with contact
    let companyId: string | undefined;
    if (contactId) {
      // Extract domain from email for company identification
      const emailDomain = data.email.split("@")[1] || "";
      const companyName = data.segment !== "Other" 
        ? `${data.fullName} - ${data.segment}` 
        : `${data.fullName}'s Company`;

      // Company properties
      const companyProperties: Record<string, string> = {
        name: companyName,
        domain: emailDomain,
        lifecyclestage: "opportunity",
        hs_lead_status: "NEW",
        country: data.country || "",
        timezone: data.timezone || "",
        industry: data.segment,
        description: `${data.segment} managing ${data.mailbox_count}. Primary pain: ${data.primary_pain}. Currently using ${data.current_tool}.`,
      };

      // Try to find existing company by domain first
      const companySearchRes = await hubspotFetch(
        "https://api.hubapi.com/crm/v3/objects/companies/search",
        "POST",
        {
          filterGroups: [
            { filters: [{ propertyName: "domain", operator: "EQ", value: emailDomain }] },
          ],
        },
      );

      if (companySearchRes.ok) {
        const companySearchResult = await companySearchRes.json();
        if (companySearchResult.results?.length > 0) {
          companyId = companySearchResult.results[0].id;
          await hubspotFetch(
            `https://api.hubapi.com/crm/v3/objects/companies/${companyId}`,
            "PATCH",
            { properties: companyProperties },
          );
        }
      }

      // If no company found, create one
      if (!companyId) {
        const createCompanyRes = await hubspotFetch(
          "https://api.hubapi.com/crm/v3/objects/companies",
          "POST",
          { properties: companyProperties },
        );
        if (createCompanyRes.ok) {
          const company = await createCompanyRes.json();
          companyId = company.id;
        }
      }

      // Associate contact with company
      if (companyId) {
        await hubspotFetch(
          `https://api.hubapi.com/crm/v4/objects/contacts/${contactId}/associations/companies/${companyId}`,
          "PUT",
          [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 279 }],
        );
      }
    }

    // Create a task for follow-up if we have a contact ID
    if (contactId) {
      // Create a note with ICP details in HTML format
      const noteBody = `
<h2>🎯 New Strategy Call Booking</h2>
<p><strong>Contact:</strong> ${data.fullName} (${data.email})</p>
<p><strong>Phone:</strong> ${data.countryCode}${data.phoneNumber}</p>
<p><strong>Preferred Call Date:</strong> ${preferredDate || "Not specified"}</p>

<hr/>

<h3>🌍 Location & Timezone</h3>
<ul>
  <li><strong>Country:</strong> ${data.country || "Not detected"}</li>
  <li><strong>Timezone:</strong> ${data.timezone || "Not detected"}</li>
</ul>

<h3>💰 Opportunity Sizing</h3>
<ul>
  <li><strong>Estimated Mailboxes:</strong> ~${mailboxRange.avg} (${data.mailbox_count})</li>
  <li><strong>Monthly Revenue Potential:</strong> <span style="color: green; font-weight: bold;">$${potentialMonthlyRevenue.toFixed(0)}/mo</span></li>
  <li><strong>Annual Revenue Potential:</strong> <span style="color: green; font-weight: bold;">$${potentialAnnualRevenue.toFixed(0)}/yr</span></li>
</ul>

<h3>📋 ICP Qualification Answers</h3>
<ul>
  <li><strong>Business Type:</strong> ${data.segment}</li>
  <li><strong>Mailboxes Managed:</strong> ${data.mailbox_count}</li>
  <li><strong>Monthly Email Volume:</strong> ${data.monthly_email_volume}</li>
  <li><strong>Primary Pain Point:</strong> ${data.primary_pain}</li>
  <li><strong>Current Tool:</strong> ${data.current_tool}</li>
</ul>
`.trim();

      // Build associations array (contact + company if exists)
      const noteAssociations = [
        {
          to: { id: contactId },
          types: [
            { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 202 }, // Note to Contact
          ],
        },
      ];
      if (companyId) {
        noteAssociations.push({
          to: { id: companyId },
          types: [
            { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 190 }, // Note to Company
          ],
        });
      }

      // Create note associated with contact and company
      await hubspotFetch("https://api.hubapi.com/crm/v3/objects/notes", "POST", {
        properties: {
          hs_note_body: noteBody,
          hs_timestamp: new Date().toISOString(),
        },
        associations: noteAssociations,
      });

      // Create task with HTML body
      const taskBody = `
<h3>📞 Strategy Call Follow-up Required</h3>
<p>Follow up with <strong>${data.fullName}</strong> (${data.email}) for strategy call.</p>

<h4>💰 Opportunity Value: $${potentialMonthlyRevenue.toFixed(0)}/mo (~$${potentialAnnualRevenue.toFixed(0)}/yr)</h4>

<h4>Quick Facts:</h4>
<ul>
  <li><strong>Segment:</strong> ${data.segment}</li>
  <li><strong>Mailboxes:</strong> ${data.mailbox_count}</li>
  <li><strong>Monthly Volume:</strong> ${data.monthly_email_volume}</li>
  <li><strong>Pain Point:</strong> ${data.primary_pain}</li>
  <li><strong>Current Tool:</strong> ${data.current_tool}</li>
  <li><strong>Preferred Date:</strong> ${preferredDate || "Not specified"}</li>
</ul>
`.trim();

      const taskProperties = {
        hs_task_subject: `💰 Strategy Call: ${data.fullName} - $${potentialMonthlyRevenue.toFixed(0)}/mo potential`,
        hs_task_body: taskBody,
        hs_task_status: "NOT_STARTED",
        hs_task_priority: "HIGH",
        hs_timestamp: new Date().toISOString(),
      };

      // Build task associations array (contact + company if exists)
      const taskAssociations = [
        {
          to: { id: contactId },
          types: [
            { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 204 }, // Task to Contact
          ],
        },
      ];
      if (companyId) {
        taskAssociations.push({
          to: { id: companyId },
          types: [
            { associationCategory: "HUBSPOT_DEFINED", associationTypeId: 192 }, // Task to Company
          ],
        });
      }

      await hubspotFetch("https://api.hubapi.com/crm/v3/objects/tasks", "POST", {
        properties: taskProperties,
        associations: taskAssociations,
      });
    }

    await notifyLead({
      stage: "submitted",
      contactId,
      details: { ...data, preferredDate },
      attribution: sanitizeAttribution(attribution),
    });

    return { success: true, contactId, companyId };
  } catch (error) {
    console.error("HubSpot submission error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
