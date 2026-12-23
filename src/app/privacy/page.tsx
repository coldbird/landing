import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

const PAGE_URL = "https://www.coldbirds.com/privacy";
const LAST_UPDATED = "13 May 2026";

export const metadata: Metadata = {
  title: "Privacy Policy — coldBirds",
  description:
    "How coldBirds collects, uses, stores, and protects your personal data. Operated by Elitale Softwares Private Limited.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | coldBirds",
    description:
      "How coldBirds handles your personal data — collection, use, storage, sharing, and your rights as a data principal.",
    url: PAGE_URL,
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | coldBirds",
    description:
      "How coldBirds handles your personal data and protects your rights.",
  },
};

export default function PrivacyPage(): React.JSX.Element {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated={LAST_UPDATED}
      intro="Your privacy and the privacy of the recipients you contact matter to us. This policy explains what data we collect, why, and the controls you have."
    >
      <h2>1. Introduction</h2>
      <p>
        This Privacy Policy (&quot;Policy&quot;) is published in compliance
        with the Information Technology Act, 2000 (&quot;IT Act&quot;), the
        Information Technology (Reasonable Security Practices and Procedures
        and Sensitive Personal Data or Information) Rules, 2011 (&quot;SPDI
        Rules&quot;), the Digital Personal Data Protection Act, 2023
        (&quot;DPDP Act&quot;), and — where applicable to our customers and
        their recipients — the EU General Data Protection Regulation
        (&quot;GDPR&quot;), the UK GDPR, and similar data protection laws.
      </p>
      <p>
        <strong>Elitale Softwares Private Limited</strong> (CIN:
        U62013RJ2023PTC089483), a company incorporated under the Companies Act,
        2013, having its registered office at D2 121 A, Near Ballabh Garden,
        Bikaner, Rajasthan, India (&quot;Company&quot;, &quot;coldBirds&quot;,
        &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), operates the
        website <a href="https://www.coldbirds.com">https://www.coldbirds.com</a>,
        the coldBirds web application at{" "}
        <a href="https://app.coldbirds.com">https://app.coldbirds.com</a>, and
        the coldBirds Sequencer at{" "}
        <a href="https://sequencer.coldbirds.com">https://sequencer.coldbirds.com</a>{" "}
        (collectively, the &quot;Platform&quot;). coldBirds is a product
        operated by Elitale Softwares Private Limited.
      </p>
      <p>
        This Policy describes our practices regarding the collection, use,
        storage, disclosure, and protection of personal data when you access or
        use the Platform and our cold email infrastructure services
        (&quot;Services&quot;). By accessing or using the Platform, you consent
        to the practices described in this Policy.
      </p>

      <h2>2. Definitions</h2>
      <ul>
        <li>
          <strong>Personal Data</strong> means any data about an individual who
          is identifiable by or in relation to such data, as defined under the
          DPDP Act, 2023 and equivalent laws.
        </li>
        <li>
          <strong>Sensitive Personal Data or Information</strong>{" "}
          (&quot;SPDI&quot;) means personal information as defined under Rule 3
          of the SPDI Rules, including passwords and financial information.
        </li>
        <li>
          <strong>Data Principal / Data Subject</strong> means the individual
          whose personal data is collected and processed.
        </li>
        <li>
          <strong>Data Fiduciary / Controller</strong> means coldBirds, where
          we determine the purpose and means of processing personal data of our
          customers and visitors.
        </li>
        <li>
          <strong>Data Processor</strong> means coldBirds, where we process
          personal data on behalf of a customer (for example, when the customer
          uploads recipient lists for their own outreach campaigns).
        </li>
      </ul>

      <h2>3. Data We Collect</h2>

      <h3>3.1 Information You Provide Directly</h3>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Examples</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Account &amp; identity</td>
            <td>
              Full name, business email, phone number, company name, role,
              country
            </td>
            <td>Account creation, authentication, support, billing</td>
          </tr>
          <tr>
            <td>Billing &amp; financial</td>
            <td>
              Billing address, GSTIN / VAT ID, transaction amount, plan
              details. Card / UPI / bank credentials are handled by our PCI-DSS
              payment processors and are <strong>not</strong> stored on our
              servers.
            </td>
            <td>Subscription billing, tax compliance, fraud prevention</td>
          </tr>
          <tr>
            <td>Infrastructure data</td>
            <td>
              Sending domains, DNS records, mailbox provider credentials
              (where you grant us delegated access), IP allocations,
              deliverability metrics
            </td>
            <td>
              Provisioning mailboxes, configuring DNS, monitoring health,
              applying auto-suspend rules
            </td>
          </tr>
          <tr>
            <td>Customer content</td>
            <td>
              Lead / recipient lists, campaign metadata you sync to the
              dashboard, support tickets, chat messages
            </td>
            <td>
              Delivering the Services, providing analytics and support
            </td>
          </tr>
          <tr>
            <td>Communications</td>
            <td>
              Emails, sales-call notes, demo bookings, support correspondence
            </td>
            <td>
              Responding to enquiries, scheduling demos, account management
            </td>
          </tr>
        </tbody>
      </table>

      <h3>3.2 Information Collected Automatically</h3>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Examples</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Device &amp; technical</td>
            <td>
              Device model, OS version, browser type, screen resolution, IP
              address
            </td>
            <td>Service optimisation, security monitoring</td>
          </tr>
          <tr>
            <td>Usage</td>
            <td>
              Pages viewed, features used, session duration, clicks,
              navigation paths
            </td>
            <td>Product improvement, analytics, personalisation</td>
          </tr>
          <tr>
            <td>First-visit source</td>
            <td>
              UTM campaign tags, the website you came from (domain and path,
              without query strings) and the first page you landed on. Kept in
              your browser&apos;s local storage and added to your contact record
              if you submit our demo form
            </td>
            <td>Understanding which channels bring enquiries</td>
          </tr>
          <tr>
            <td>Crash &amp; performance</td>
            <td>Error logs, stack traces, app performance metrics</td>
            <td>Debugging and reliability improvements</td>
          </tr>
        </tbody>
      </table>

      <h3>3.3 Recipient Data Processed on Behalf of Customers</h3>
      <p>
        When a customer uploads or syncs recipient information (name, business
        email, company) to use the infrastructure we provision, coldBirds acts
        as a <strong>Data Processor</strong> for that recipient data. The
        customer is the Data Fiduciary / Controller and is responsible for
        having a lawful basis to contact those recipients. We process recipient
        data only as instructed by the customer and only for the purposes of
        delivering the Services.
      </p>

      <h2>4. Legal Basis for Processing</h2>
      <p>
        We process personal data on the following legal grounds, as permitted
        under the DPDP Act, the IT Act, GDPR, and equivalent laws:
      </p>
      <ul>
        <li>
          <strong>Consent:</strong> You consent when you create an account,
          submit forms, subscribe to newsletters, or accept cookies.
        </li>
        <li>
          <strong>Performance of contract:</strong> Processing necessary to
          provide the Services you have subscribed to.
        </li>
        <li>
          <strong>Legal obligation:</strong> Compliance with tax, accounting,
          and regulatory requirements.
        </li>
        <li>
          <strong>Legitimate interest:</strong> Fraud prevention, security
          monitoring, abuse detection, service improvement, and direct B2B
          marketing — where such interests are not overridden by your rights.
        </li>
      </ul>

      <h2>5. How We Use Your Data</h2>
      <ul>
        <li>
          <strong>Service delivery:</strong> To provision mailboxes, allocate
          dedicated IPs, configure DNS, monitor deliverability, and operate
          your dashboard.
        </li>
        <li>
          <strong>Account management:</strong> To create and authenticate your
          account, manage user roles, and provide customer support.
        </li>
        <li>
          <strong>Billing:</strong> To process subscription payments through
          our payment partners and issue invoices.
        </li>
        <li>
          <strong>Communications:</strong> To send transactional notifications,
          health alerts, billing reminders, and (where you have not opted out)
          product updates and educational content.
        </li>
        <li>
          <strong>Product improvement:</strong> To analyse aggregate usage
          patterns, diagnose technical issues, and improve our infrastructure
          and dashboards.
        </li>
        <li>
          <strong>Security &amp; abuse prevention:</strong> To detect spam,
          fraud, account compromise, and policy violations across our shared
          infrastructure.
        </li>
        <li>
          <strong>Legal compliance:</strong> To comply with applicable laws and
          respond to lawful requests from competent authorities.
        </li>
      </ul>

      <h2>6. Third-Party Services and Data Sharing</h2>
      <p>
        We do not sell, rent, or trade your personal data. We share data only
        in the following limited circumstances:
      </p>

      <h3>6.1 Mailbox &amp; Infrastructure Providers</h3>
      <p>
        To provision the Services we share necessary configuration data with
        upstream providers including <strong>Microsoft Azure</strong>,{" "}
        <strong>Google Workspace</strong>, <strong>Microsoft 365 / Outlook</strong>,
        domain registrars, and dedicated IP providers. These providers are
        independent controllers / processors of the data they receive and have
        their own privacy terms.
      </p>

      <h3>6.2 Service Providers (Sub-processors)</h3>
      <table>
        <thead>
          <tr>
            <th>Provider</th>
            <th>Purpose</th>
            <th>Data shared</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Amazon Web Services (AWS)</td>
            <td>Cloud infrastructure and data storage</td>
            <td>All Platform data (primarily ap-south-1, Mumbai)</td>
          </tr>
          <tr>
            <td>Stripe / Razorpay</td>
            <td>Payment processing</td>
            <td>
              Billing details, transaction amount; card / bank credentials
              handled directly by the processor
            </td>
          </tr>
          <tr>
            <td>HubSpot</td>
            <td>CRM and marketing automation</td>
            <td>Lead form submissions, demo bookings, sales communications</td>
          </tr>
          <tr>
            <td>Slack</td>
            <td>Internal alerts to our sales team</td>
            <td>
              Lead form details (name, contact details, answers to the form
              questions, traffic source) when you start or complete the demo
              form
            </td>
          </tr>
          <tr>
            <td>PostHog</td>
            <td>Product analytics</td>
            <td>Anonymised usage events, device type, session data</td>
          </tr>
          <tr>
            <td>Sentry</td>
            <td>Error and performance monitoring</td>
            <td>Error logs, stack traces, browser information</td>
          </tr>
          <tr>
            <td>Cal.com</td>
            <td>Demo and meeting scheduling</td>
            <td>Name, email, calendar availability, meeting metadata</td>
          </tr>
          <tr>
            <td>Google Analytics</td>
            <td>Website analytics</td>
            <td>Anonymised browsing data, page views, device info</td>
          </tr>
          <tr>
            <td>Meta &amp; LinkedIn (Pixel)</td>
            <td>Advertising measurement</td>
            <td>
              Page views, conversion events; no financial or recipient data
              shared
            </td>
          </tr>
        </tbody>
      </table>

      <h3>6.3 Legal Disclosure</h3>
      <p>
        We may disclose personal data where required by law, or in good-faith
        belief that such action is necessary to: (a) comply with a legal
        obligation or lawful request by public authorities; (b) protect and
        defend our rights or property; (c) prevent fraud or illegal activity;
        or (d) protect the personal safety of users or the public.
      </p>

      <h3>6.4 Business Transfers</h3>
      <p>
        In the event of a merger, acquisition, reorganisation, or sale of
        substantially all of our assets, your personal data may be transferred
        to the successor entity, subject to the same protections described in
        this Policy.
      </p>

      <h2>7. Data Storage and Security</h2>

      <h3>7.1 Storage Location</h3>
      <p>
        Primary customer data is stored on AWS infrastructure in the{" "}
        <strong>ap-south-1 (Mumbai)</strong> region. Some operational data
        (analytics, error monitoring) is processed by sub-processors in other
        regions including the EU and the United States, under the safeguards
        described in Section 10.
      </p>

      <h3>7.2 Security Measures</h3>
      <ul>
        <li>Encryption of data in transit (TLS 1.2 or higher).</li>
        <li>Encryption of data at rest (AES-256).</li>
        <li>
          Provider credentials and secrets stored in dedicated secret
          management services with strict access control.
        </li>
        <li>
          Role-based access control limiting internal access to personal data
          on a need-to-know basis.
        </li>
        <li>
          Regular security assessments, dependency scanning, and vulnerability
          monitoring.
        </li>
        <li>Continuous abuse and intrusion monitoring.</li>
      </ul>
      <p>
        While we implement industry-standard safeguards, no method of
        electronic transmission or storage is 100% secure. We cannot guarantee
        absolute security of your data.
      </p>

      <h2>8. Data Retention</h2>
      <table>
        <thead>
          <tr>
            <th>Data category</th>
            <th>Retention period</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Account &amp; profile data</td>
            <td>Duration of your account + up to 3 years</td>
            <td>Re-activation, dispute resolution, audit</td>
          </tr>
          <tr>
            <td>Billing &amp; tax records</td>
            <td>Up to 8 years from the date of transaction</td>
            <td>Compliance with the Companies Act 2013 and tax law</td>
          </tr>
          <tr>
            <td>Mailbox configuration &amp; deliverability metrics</td>
            <td>
              Duration of subscription + 90 days, unless deleted earlier on
              request
            </td>
            <td>Service continuity and dispute resolution</td>
          </tr>
          <tr>
            <td>Customer-uploaded recipient lists</td>
            <td>Until you delete them or your account is closed</td>
            <td>You remain in control of your lead data</td>
          </tr>
          <tr>
            <td>Crash logs and error reports</td>
            <td>90 days</td>
            <td>Debugging and stability</td>
          </tr>
          <tr>
            <td>Marketing analytics</td>
            <td>Up to 26 months</td>
            <td>Aggregate trend analysis</td>
          </tr>
        </tbody>
      </table>
      <p>
        When data reaches the end of its retention period, it is securely
        deleted or irreversibly anonymised.
      </p>

      <h2>9. Cookies and Tracking Technologies</h2>
      <p>Our Website uses the following categories of cookies:</p>
      <ul>
        <li>
          <strong>Essential cookies:</strong> Required for the Website and
          Platform to function (session management, authentication). Cannot be
          disabled.
        </li>
        <li>
          <strong>Analytics cookies:</strong> Google Analytics and PostHog
          collect anonymised usage data. You can opt out via your browser
          cookie settings or the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout">
            Google Analytics Opt-out Browser Add-on
          </a>
          .
        </li>
        <li>
          <strong>Advertising cookies:</strong> Meta Pixel and LinkedIn Insight
          Tag are used for ad measurement. Manage preferences via{" "}
          <a href="https://www.facebook.com/adpreferences">Meta Ad Preferences</a>{" "}
          and your LinkedIn ad settings.
        </li>
      </ul>

      <h2>10. Cross-Border Data Transfers</h2>
      <p>
        Primary customer data is stored within India. Certain sub-processors
        (PostHog, Sentry, Google Analytics, Meta, LinkedIn, HubSpot, Slack, Stripe)
        may process limited operational data on servers located outside India,
        including in the European Economic Area, the United Kingdom, and the
        United States. Such transfers are made subject to appropriate
        safeguards, including Standard Contractual Clauses where required by
        GDPR, and only to jurisdictions or providers that maintain adequate
        protection standards.
      </p>

      <h2>11. Your Rights</h2>
      <p>
        Subject to applicable law (DPDP Act, GDPR, UK GDPR, and equivalent
        laws), you have the following rights regarding your personal data:
      </p>
      <ul>
        <li>
          <strong>Right to access:</strong> Request a summary of the personal
          data we hold about you.
        </li>
        <li>
          <strong>Right to correction:</strong> Request correction of
          inaccurate or incomplete personal data.
        </li>
        <li>
          <strong>Right to erasure:</strong> Request deletion of your personal
          data, subject to legal retention obligations (Section 8).
        </li>
        <li>
          <strong>Right to data portability:</strong> Request a structured,
          machine-readable export of your account data.
        </li>
        <li>
          <strong>Right to withdraw consent:</strong> Withdraw consent at any
          time. Withdrawal does not affect the lawfulness of prior processing.
        </li>
        <li>
          <strong>Right to object:</strong> Object to processing based on
          legitimate interests, including direct marketing.
        </li>
        <li>
          <strong>Right to grievance redressal:</strong> File a complaint with
          our Grievance Officer (Section 13) or with the Data Protection Board
          of India / your local supervisory authority.
        </li>
        <li>
          <strong>Right to nominate:</strong> Under the DPDP Act, nominate
          another individual to exercise your rights in the event of your
          death or incapacity.
        </li>
      </ul>
      <p>
        To exercise any of these rights, contact us at{" "}
        <a href="mailto:privacy@coldbirds.com">privacy@coldbirds.com</a>. We
        will respond within 30 days.
      </p>

      <h2>12. Children&apos;s Privacy</h2>
      <p>
        coldBirds is a B2B service intended for use by businesses and their
        authorised representatives. The Platform is not directed at children
        under 18, and we do not knowingly collect personal data from children.
        If you believe a child has provided us with personal data, please
        contact us at <a href="mailto:privacy@coldbirds.com">privacy@coldbirds.com</a>{" "}
        and we will take steps to delete such data promptly.
      </p>

      <h2>13. Grievance Officer</h2>
      <p>
        In accordance with Section 5(2) of the Information Technology
        (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021,
        and the DPDP Act, 2023, the details of the Grievance Officer are:
      </p>
      <p>
        <strong>Name:</strong> Dharmendra Soni
        <br />
        <strong>Designation:</strong> Grievance Officer
        <br />
        <strong>Company:</strong> Elitale Softwares Private Limited
        <br />
        <strong>Address:</strong> D2 121 A, Near Ballabh Garden, Bikaner,
        Rajasthan, India
        <br />
        <strong>Email:</strong>{" "}
        <a href="mailto:privacy@coldbirds.com">privacy@coldbirds.com</a>
      </p>
      <p>
        The Grievance Officer shall acknowledge your complaint within 24 hours
        and resolve it within 15 days from the date of receipt, in compliance
        with applicable laws. If you are unsatisfied with the resolution, you
        may escalate to the Data Protection Board of India under the DPDP Act,
        2023, or to your local supervisory authority.
      </p>

      <h2>14. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our practices, legal requirements, or regulatory guidance. When we
        make material changes, we will:
      </p>
      <ul>
        <li>Update the &quot;Last updated&quot; date at the top of this page.</li>
        <li>
          Notify you via email or in-app notice where a material change
          affects your rights.
        </li>
        <li>
          Where required by law, obtain fresh consent before processing your
          data under the updated terms.
        </li>
      </ul>

      <h2>15. Contact Us</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy or our
        data practices, please contact us:
      </p>
      <p>
        <strong>Elitale Softwares Private Limited</strong>
        <br />
        D2 121 A, Near Ballabh Garden, Bikaner, Rajasthan, India
        <br />
        CIN: U62013RJ2023PTC089483
        <br />
        Email:{" "}
        <a href="mailto:privacy@coldbirds.com">privacy@coldbirds.com</a>
      </p>
    </LegalPage>
  );
}
