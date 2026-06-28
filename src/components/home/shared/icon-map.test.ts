import { OUTCOME_ICON_MAP } from "@/components/home/shared/icon-map";
import {
  HOME_PILLARS,
  HOW_IT_WORKS_STEPS,
  TRUST_CONTENT,
} from "@/config/home-content";
import type { OutcomeIconName } from "@/types/home";

/** Every iconName a section can render must resolve to a real component. */
function collectIconNames(): OutcomeIconName[] {
  const names: OutcomeIconName[] = [];
  for (const pillar of HOME_PILLARS) {
    names.push(pillar.iconName);
    for (const benefit of pillar.subBenefits) {
      names.push(benefit.iconName);
    }
  }
  for (const step of HOW_IT_WORKS_STEPS) {
    names.push(step.iconName);
  }
  for (const point of TRUST_CONTENT.points) {
    names.push(point.iconName);
  }
  return names;
}

describe("OUTCOME_ICON_MAP", () => {
  it("resolves every icon name referenced in home content", () => {
    for (const name of collectIconNames()) {
      expect(OUTCOME_ICON_MAP[name]).toBeDefined();
    }
  });

  it("maps every entry to a renderable component", () => {
    for (const Icon of Object.values(OUTCOME_ICON_MAP)) {
      expect(["function", "object"]).toContain(typeof Icon);
    }
  });
});
