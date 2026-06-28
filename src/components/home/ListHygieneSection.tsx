import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 🧼 Clean lists, protected reputation. */
export function ListHygieneSection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("list-hygiene")} />;
}
