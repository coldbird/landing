import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { WarmupSchedulePlanner } from "@/components/tools/WarmupSchedulePlanner";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("warmup-schedule-planner")!;

export const metadata = generateToolMetadata(tool);

export default function WarmupSchedulePlannerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <WarmupSchedulePlanner />
      </ToolPageShell>
    </>
  );
}
