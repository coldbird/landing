import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** 🎉 Build & launch sequences in minutes. Also the "Features" nav anchor. */
export function SequencesSection(): React.JSX.Element {
  return (
    <div id="features" className="scroll-mt-24">
      <FeaturePillar pillar={getPillar("sequences")} />
    </div>
  );
}
