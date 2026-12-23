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

  const json = (status: number, body: unknown) => {
    const res = {
      ok: status < 400,
      status,
      json: async () => body,
      text: async () => JSON.stringify(body),
    } as unknown as Response;
    return { ...res, clone: () => res } as Response;
  };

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
      .mockResolvedValueOnce(
        json(400, { category: "VALIDATION_ERROR", message: 'Property "utm_source" does not exist' }),
      )
      .mockResolvedValueOnce(json(201, { id: "2" }));
    const { savePartialLeadToHubSpot } = await import("./hubspot");
    const res = await savePartialLeadToHubSpot({}, undefined, { utm_source: "google" });
    expect(res).toEqual({ success: true, contactId: "2" });
    const retried = JSON.parse(fetchMock.mock.calls[1][1].body).properties;
    expect(retried.utm_source).toBeUndefined();
    expect(retried.lifecyclestage).toBe("lead");
  });

  it("does not retry on a 400 that does not name an attribution property", async () => {
    fetchMock.mockResolvedValueOnce(
      json(400, { category: "VALIDATION_ERROR", message: "Email address is invalid" }),
    );
    const { savePartialLeadToHubSpot } = await import("./hubspot");
    const res = await savePartialLeadToHubSpot({}, undefined, { utm_source: "google" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(res.success).toBe(false);
  });

  it("returns the failure when the retry also fails (no loop)", async () => {
    fetchMock
      .mockResolvedValueOnce(json(400, { message: 'Property "utm_source" does not exist' }))
      .mockResolvedValueOnce(json(400, { message: "still bad" }));
    const { savePartialLeadToHubSpot } = await import("./hubspot");
    const res = await savePartialLeadToHubSpot({}, undefined, { utm_source: "google" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(res.success).toBe(false);
  });
});
