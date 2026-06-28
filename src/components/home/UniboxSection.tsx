import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 🙌 One inbox for every reply (Unibox). */
export function UniboxSection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("unibox")} />;
}
