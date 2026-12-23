/** @jest-environment node */

const FAKE_HOOK = "https://hooks.slack.com/services/TFAKE/BFAKE/fake-secret-for-tests";

describe("slackLeadAlert", () => {
  const originalFetch = global.fetch;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    jest.resetModules();
    process.env.SLACK_LEADS_WEBHOOK_URL = FAKE_HOOK;
    fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200 });
    global.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    global.fetch = originalFetch;
    delete process.env.SLACK_LEADS_WEBHOOK_URL;
    jest.restoreAllMocks();
  });

  it("builds a message with all details and the HubSpot link", async () => {
    const { buildLeadAlertText } = await import("./slackLeadAlert");
    const text = buildLeadAlertText({
      stage: "submitted",
      contactId: "12345",
      details: {
        fullName: "Test Person",
        email: "test@example.com",
        countryCode: "+1",
        phoneNumber: "5550100",
        country: "US",
        segment: "Agency",
        mailbox_count: "21-50 mailboxes",
        preferredDate: "2026-12-30",
      },
      attribution: { utm_source: "google", landing_page: "/pricing" },
    });
    expect(text).toContain("demo form completed");
    for (const heading of ["*Who they are*", "*Meeting*", "*How they found us*", "*Where they are from*"]) {
      expect(text).toContain(heading);
    }
    expect(text).toContain("*Preferred date (from the form):* 2026-12-30");
    expect(text).toContain("*Phone:* +15550100");
    expect(text).toContain("*Source:* google");
    expect(text).toContain("*First page seen:* /pricing");
    expect(text).toContain("<https://app-na2.hubspot.com/contacts/244251384/record/0-1/12345|Open this contact in HubSpot>");
  });

  it("marks partial leads and skips empty fields", async () => {
    const { buildLeadAlertText } = await import("./slackLeadAlert");
    const text = buildLeadAlertText({ stage: "new", contactId: "9", details: { fullName: "Only Name" } });
    expect(text).toContain("has not finished");
    expect(text).toContain("No call date yet");
    expect(text).toContain("Direct or unknown");
    expect(text).not.toContain("*Where they are from*");
    expect(text).toContain("*Name:* Only Name");
    expect(text).not.toContain("*Email:*");
  });

  it("escapes form text so it cannot ping or inject links", async () => {
    const { buildLeadAlertText } = await import("./slackLeadAlert");
    const text = buildLeadAlertText({
      stage: "new",
      contactId: "1",
      details: { fullName: "<!channel> <@U123> <https://evil.test|click>\nnext line" },
    });
    expect(text).not.toContain("<!channel>");
    expect(text).not.toContain("<@U123>");
    expect(text).not.toContain("<https://evil.test");
    expect(text).toContain("&lt;!channel&gt;");
    expect(text.split("\n").filter((l) => l.startsWith("*Name:*"))).toHaveLength(1);
  });

  it("omits the link for a non-numeric contact id", async () => {
    const { hubspotContactUrl } = await import("./slackLeadAlert");
    expect(hubspotContactUrl("../evil")).toBeNull();
    expect(hubspotContactUrl(undefined)).toBeNull();
    expect(hubspotContactUrl("42")).toContain("/record/0-1/42");
  });

  it("posts to every configured webhook", async () => {
    process.env.SLACK_LEADS_WEBHOOK_URL = `${FAKE_HOOK}, ${FAKE_HOOK}2`;
    const { sendLeadAlert } = await import("./slackLeadAlert");
    await sendLeadAlert({ stage: "new", contactId: "1", details: { fullName: "A" } });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][0]).toBe(FAKE_HOOK);
  });

  it("does nothing when the variable is missing or not a Slack webhook", async () => {
    const { sendLeadAlert } = await import("./slackLeadAlert");
    delete process.env.SLACK_LEADS_WEBHOOK_URL;
    await sendLeadAlert({ stage: "new", details: {} });
    process.env.SLACK_LEADS_WEBHOOK_URL = "https://evil.test/hook";
    await sendLeadAlert({ stage: "new", details: {} });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("never throws and never logs the webhook URL when Slack fails", async () => {
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => undefined);
    fetchMock.mockRejectedValueOnce(new Error(`boom ${FAKE_HOOK}`));
    const { sendLeadAlert } = await import("./slackLeadAlert");
    await expect(sendLeadAlert({ stage: "new", details: {} })).resolves.toBeUndefined();
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    await expect(sendLeadAlert({ stage: "new", details: {} })).resolves.toBeUndefined();
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("fake-secret");
  });
});

describe("lead alert wiring in the HubSpot actions", () => {
  const originalFetch = global.fetch;
  let fetchMock: jest.Mock;
  let notify: jest.Mock;

  beforeEach(() => {
    jest.resetModules();
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    notify = jest.fn().mockResolvedValue(undefined);
    jest.doMock("./slackLeadAlert", () => ({ notifyLead: notify }));
    fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    global.fetch = originalFetch;
    jest.dontMock("./slackLeadAlert");
  });

  const json = (status: number, body: unknown) => {
    const res = { ok: status < 400, status, json: async () => body, text: async () => JSON.stringify(body) } as unknown as Response;
    return { ...res, clone: () => res } as Response;
  };

  it("alerts when a contact is created", async () => {
    fetchMock.mockResolvedValueOnce(json(201, { id: "7" }));
    const { savePartialLeadToHubSpot } = await import("../app/actions/hubspot");
    await savePartialLeadToHubSpot({ fullName: "A B" }, undefined, { utm_source: "x", bad: "y" } as never);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify.mock.calls[0][0]).toMatchObject({ stage: "new", contactId: "7", attribution: { utm_source: "x" } });
    expect(notify.mock.calls[0][0].attribution.bad).toBeUndefined();
  });

  it("does not alert when an existing contact is updated", async () => {
    fetchMock.mockResolvedValueOnce(json(200, { id: "7" }));
    const { savePartialLeadToHubSpot } = await import("../app/actions/hubspot");
    await savePartialLeadToHubSpot({ fullName: "A B" }, "7");
    expect(notify).not.toHaveBeenCalled();
  });

  it("does not alert when an existing contact is found by email", async () => {
    fetchMock
      .mockResolvedValueOnce(json(200, { results: [{ id: "8" }] }))
      .mockResolvedValueOnce(json(200, { id: "8" }));
    const { savePartialLeadToHubSpot } = await import("../app/actions/hubspot");
    await savePartialLeadToHubSpot({ email: "a@b.co" });
    expect(notify).not.toHaveBeenCalled();
  });

  it("does not alert when the save fails", async () => {
    fetchMock.mockResolvedValueOnce(json(400, { category: "VALIDATION_ERROR", message: "bad" }));
    const { savePartialLeadToHubSpot } = await import("../app/actions/hubspot");
    const res = await savePartialLeadToHubSpot({ fullName: "A" });
    expect(res.success).toBe(false);
    expect(notify).not.toHaveBeenCalled();
  });

  it("alerts on final submit with the preferred date", async () => {
    fetchMock.mockResolvedValue(json(200, { id: "9", results: [] }));
    const { submitLeadToHubSpot } = await import("../app/actions/hubspot");
    const res = await submitLeadToHubSpot(
      {
        fullName: "A B",
        countryCode: "+1",
        phoneNumber: "5550100",
        email: "a@b.co",
        segment: "Agency",
        mailbox_count: "1-20 mailboxes",
        monthly_email_volume: "10k",
        primary_pain: "Deliverability",
        current_tool: "None",
      },
      "2026-12-30",
      "9",
    );
    expect(res.success).toBe(true);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify.mock.calls[0][0]).toMatchObject({
      stage: "submitted",
      contactId: "9",
      details: { preferredDate: "2026-12-30", email: "a@b.co" },
    });
  });
});
