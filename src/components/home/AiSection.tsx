import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** ✨ AI that does the work (Bird). */
export function AiSection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("ai")} />;
}
