import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 😌 Send safely at scale — sleep at night. */
export function SafeSendingSection(): React.JSX.Element {
  return <FeaturePillar pillar={getPillar("safe-sending")} />;
}
