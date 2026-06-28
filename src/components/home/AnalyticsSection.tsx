import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 🔍 Know what's actually working — analytics & reporting. */
export function AnalyticsSection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("analytics")} />;
}
