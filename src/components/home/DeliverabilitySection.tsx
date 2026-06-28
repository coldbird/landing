import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 📬 Land in the inbox — deliverability + coldBirds isolated infra (MOAT). */
export function DeliverabilitySection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("deliverability")} />;
}
