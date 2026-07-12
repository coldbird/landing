import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IcpFinder } from "./IcpFinder";
import {
  CRITERIA,
  type CriterionScores,
  type IcpState,
  type Segment,
  defaultScores,
  segmentTotal,
  scoreVerdict,
  rankSegments,
  topSegments,
  buildIcp,
  computeConfidence,
  build90DayPlan,
  buildExecutiveSummary,
} from "./icp-finder.logic";

function scores(fill: number): CriterionScores {
  const s = {} as CriterionScores;
  for (const c of CRITERIA) s[c.key] = fill;
  return s;
}

function seg(id: string, name: string, fill: number): Segment {
  return { id, name, scores: scores(fill) };
}

function baseState(overrides: Partial<IcpState> = {}): IcpState {
  return {
    businessName: "",
    product: "",
    pricingModel: "",
    acv: "",
    geography: "",
    currentCustomers: "",
    competitor: "",
    goal: "",
    problem: "",
    outcome: "",
    impact: "",
    painSeverity: "",
    costOfInaction: "",
    differentiator: "",
    segments: [{ id: "s0", name: "", scores: defaultScores() }],
    companySize: "",
    revenue: "",
    icpGeography: "",
    budget: "",
    techMaturity: "",
    triggers: [],
    decisionMakers: [],
    buyingProcess: "",
    risks: "",
    expansion: "",
    personas: [],
    positioning: "",
    channels: [],
    pricingStrategy: "",
    salesMotion: "",
    ...overrides,
  };
}

describe("icp-finder logic", () => {
  it("segmentTotal sums all ten criteria (max 100)", () => {
    expect(segmentTotal(seg("a", "A", 10))).toBe(100);
    expect(segmentTotal(seg("a", "A", 5))).toBe(50);
  });

  it("scoreVerdict applies the strong/moderate/weak thresholds", () => {
    expect(scoreVerdict(80).tone).toBe("strong");
    expect(scoreVerdict(60).tone).toBe("moderate");
    expect(scoreVerdict(40).tone).toBe("weak");
  });

  it("rankSegments orders by total descending", () => {
    const ranked = rankSegments([seg("a", "A", 4), seg("b", "B", 8), seg("c", "C", 6)]);
    expect(ranked.map((s) => s.name)).toEqual(["B", "C", "A"]);
  });

  it("topSegments ignores unnamed segments", () => {
    const top = topSegments([seg("a", "", 10), seg("b", "Named", 6)], 3);
    expect(top).toHaveLength(1);
    expect(top[0]?.name).toBe("Named");
  });

  it("buildIcp returns null without a named segment", () => {
    expect(buildIcp(baseState())).toBeNull();
  });

  it("buildIcp assembles the top-ranked segment", () => {
    const icp = buildIcp(
      baseState({ segments: [seg("a", "Alpha", 6), seg("b", "Beta", 9)], companySize: "300+" }),
    );
    expect(icp?.segment).toBe("Beta");
    expect(icp?.score).toBe(90);
    expect(icp?.companySize).toBe("300+");
  });

  it("computeConfidence is Low when empty and High when well-filled", () => {
    expect(computeConfidence(baseState()).level).toBe("Low");
    const full = baseState({
      product: "P",
      problem: "Pr",
      outcome: "O",
      differentiator: "D",
      segments: [seg("a", "A", 7), seg("b", "B", 6)],
      companySize: "300+",
      budget: "$100k",
      triggers: ["Funding round"],
      decisionMakers: ["CTO / VP Engineering"],
      personas: [
        {
          id: "p",
          role: "CTO",
          goals: "",
          kpis: "",
          pains: "",
          objections: "",
          motivations: "",
          channel: "",
        },
      ],
      channels: ["Cold email / outbound"],
      positioning: "For X…",
    });
    expect(computeConfidence(full).level).toBe("High");
  });

  it("build90DayPlan returns three phases referencing the top segment", () => {
    const plan = build90DayPlan(baseState({ segments: [seg("a", "Manufacturing", 8)] }));
    expect(plan).toHaveLength(3);
    expect(JSON.stringify(plan)).toContain("Manufacturing");
  });

  it("buildExecutiveSummary names the top segment and its score", () => {
    const summary = buildExecutiveSummary(
      baseState({
        businessName: "Elitale",
        segments: [seg("a", "Manufacturing", 9), seg("b", "Retail", 4)],
      }),
    );
    expect(summary).toContain("Elitale");
    expect(summary).toContain("Manufacturing");
    expect(summary).toContain("90/100");
  });
});

describe("IcpFinder component", () => {
  beforeAll(() => {
    window.scrollTo = jest.fn() as unknown as typeof window.scrollTo;
    window.print = jest.fn() as unknown as typeof window.print;
  });

  it("renders the first step", () => {
    render(<IcpFinder />);
    expect(
      screen.getByRole("heading", { name: /understand the business/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/product \/ service/i)).toBeInTheDocument();
  });

  it("gates Next until the product is entered", async () => {
    const user = userEvent.setup();
    render(<IcpFinder />);
    const next = screen.getByRole("button", { name: /next/i });
    expect(next).toBeDisabled();
    await user.type(screen.getByLabelText(/product \/ service/i), "Custom software");
    expect(next).toBeEnabled();
  });

  it("walks through to the report and exposes the PDF download", async () => {
    const user = userEvent.setup();
    render(<IcpFinder />);

    await user.type(screen.getByLabelText(/product \/ service/i), "Custom software");
    await user.click(screen.getByRole("button", { name: /next/i }));

    await user.type(
      screen.getByLabelText(/core problem you solve/i),
      "Manual processes cause errors",
    );
    await user.click(screen.getByRole("button", { name: /next/i }));

    await user.type(screen.getByLabelText(/segment 1 name/i), "Manufacturing");
    await user.click(screen.getByRole("button", { name: /next/i })); // -> Score
    await user.click(screen.getByRole("button", { name: /next/i })); // -> ICP
    await user.click(screen.getByRole("button", { name: /next/i })); // -> Personas
    await user.click(screen.getByRole("button", { name: /next/i })); // -> GTM
    await user.click(screen.getByRole("button", { name: /generate report/i }));

    expect(screen.getByText(/ICP & GTM Recommendation/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /download pdf/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Manufacturing/).length).toBeGreaterThan(0);
  });

  it("adds a segment when a common-segment chip is clicked", async () => {
    const user = userEvent.setup();
    render(<IcpFinder />);

    await user.type(screen.getByLabelText(/product \/ service/i), "Custom software");
    await user.click(screen.getByRole("button", { name: /next/i }));
    await user.type(screen.getByLabelText(/core problem you solve/i), "X");
    await user.click(screen.getByRole("button", { name: /next/i }));

    await user.click(screen.getByRole("button", { name: "Manufacturing" }));
    expect(screen.getByLabelText(/segment 1 name/i)).toHaveValue("Manufacturing");
  });
});
