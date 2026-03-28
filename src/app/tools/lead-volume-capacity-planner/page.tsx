import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { LeadVolumeCapacityPlanner } from "@/components/tools/LeadVolumeCapacityPlanner";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("lead-volume-capacity-planner")!;

export const metadata = generateToolMetadata(tool);

export default function LeadVolumeCapacityPlannerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <LeadVolumeCapacityPlanner />
      </ToolPageShell>
    </>
  );
}
