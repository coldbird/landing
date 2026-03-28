import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { SenderReputationChecker } from "@/components/tools/SenderReputationChecker";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("sender-reputation-checker")!;

export const metadata = generateToolMetadata(tool);

export default function SenderReputationCheckerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <SenderReputationChecker />
      </ToolPageShell>
    </>
  );
}
