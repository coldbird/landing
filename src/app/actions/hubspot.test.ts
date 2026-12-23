/** @jest-environment node */

describe("savePartialLeadToHubSpot attribution", () => {
  const originalFetch = global.fetch;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    jest.resetModules();
    process.env.HUBSPOT_ACCESS_TOKEN = "test-token";
    fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    global.fetch = originalFetch;
  });

  const json = (status: number, body: unknown) =>
    ({ ok: status < 400, status, json: async () => body }) as Response;

  it("sends only sanitised allowlisted attribution on create", async () => {
    fetchMock.mockResolvedValueOnce(json(201, { id: "1" }));
    const { savePartialLeadToHubSpot } = await import("./hubspot");
    const res = await savePartialLeadToHubSpot(
      {},
      undefined,
      { utm_source: " google ", landing_page: "x".repeat(300), hs_note_body: "<b>" } as never,
    );
    expect(res).toEqual({ success: true, contactId: "1" });
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body).properties;
    expect(sent.utm_source).toBe("google");
    expect(sent.landing_page).toHaveLength(200);
    expect(sent.hs_note_body).toBeUndefined();
  });

  it("retries without attribution if HubSpot rejects with 400", async () => {
    fetchMock
      .mockResolvedValueOnce(json(400, { category: "VALIDATION_ERROR" }))
      .mockResolvedValueOnce(json(201, { id: "2" }));
    const { savePartialLeadToHubSpot } = await import("./hubspot");
    const res = await savePartialLeadToHubSpot({}, undefined, { utm_source: "google" });
    expect(res).toEqual({ success: true, contactId: "2" });
    const retried = JSON.parse(fetchMock.mock.calls[1][1].body).properties;
    expect(retried.utm_source).toBeUndefined();
    expect(retried.lifecyclestage).toBe("lead");
  });
});
