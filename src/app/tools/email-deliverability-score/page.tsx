import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { EmailDeliverabilityScore } from "@/components/tools/EmailDeliverabilityScore";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("email-deliverability-score")!;

export const metadata = generateToolMetadata(tool);

export default function EmailDeliverabilityScorePage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <EmailDeliverabilityScore />
      </ToolPageShell>
    </>
  );
}
