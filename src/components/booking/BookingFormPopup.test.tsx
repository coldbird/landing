import { act, fireEvent, render, screen } from "@testing-library/react";
import { BookingFormPopup } from "./BookingFormPopup";
import { StrategyCallProvider, useStrategyCall } from "./StrategyCallContext";

const calMock = jest.fn();
jest.mock("@calcom/embed-react", () => ({
  getCalApi: jest.fn(() => Promise.resolve((...args: unknown[]) => calMock(...args))),
}));
jest.mock("posthog-js", () => ({ __esModule: true, default: { capture: jest.fn() } }));
jest.mock("../../app/actions/hubspot", () => ({
  submitLeadToHubSpot: jest.fn(),
  savePartialLeadToHubSpot: jest.fn(),
}));

const COMPLETE_DATA = {
  fullName: "Test Visitor",
  countryCode: "+1",
  phoneNumber: "5550100",
  email: "visitor@example.com",
  segment: "Cold Email Agency",
  mailbox_count: "1-20 mailboxes",
  monthly_email_volume: "Under 10,000 emails",
  primary_pain: "Deliverability",
  current_tool: "None",
  timezone: "UTC",
  country: "",
};

function Opener(): React.JSX.Element {
  const { openFormPopupDirect } = useStrategyCall();
  return <button onClick={openFormPopupDirect}>open form</button>;
}

describe("BookingFormPopup with already-complete saved answers", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    calMock.mockClear();
    localStorage.setItem("coldbirds_booking_form_data", JSON.stringify(COMPLETE_DATA));
    global.fetch = jest.fn(() => Promise.reject(new Error("offline"))) as unknown as typeof fetch;
  });
  afterEach(() => {
    jest.useRealTimers();
    localStorage.clear();
  });

  it("opens the Cal.com modal directly instead of showing the form", async () => {
    render(
      <StrategyCallProvider>
        <Opener />
        <BookingFormPopup />
      </StrategyCallProvider>,
    );
    await act(async () => {
      await Promise.resolve();
    });

    fireEvent.click(screen.getByText("open form"));
    await act(async () => {
      jest.advanceTimersByTime(500);
      await Promise.resolve();
      await Promise.resolve();
    });

    const modalCalls = calMock.mock.calls.filter((c) => c[0] === "modal");
    expect(modalCalls).toHaveLength(1);
  });
});
