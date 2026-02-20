import { HeroDashboard } from "../hero/HeroDashboard";
import { PainPointsSection } from "../PainPointsSection";
import { StatsSection } from "../StatsSection";

export default function MarketingSections(): React.JSX.Element {
  return (
    <div className="pt-[18rem]  h-full relative">
      {/* Dashboard preview (overlaps next section) */}
      <div className="absolute inset-x-0 top-0 z-20 flex -translate-y-1/2 justify-center">
        <div className="w-full max-w-5xl px-4">
          <HeroDashboard />
        </div>
      </div>
      <StatsSection />
      <PainPointsSection />
    </div>
  );
}
