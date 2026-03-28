import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { SubjectLineAnalyzer } from "@/components/tools/SubjectLineAnalyzer";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("subject-line-analyzer")!;

export const metadata = generateToolMetadata(tool);

export default function SubjectLineAnalyzerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <SubjectLineAnalyzer />
      </ToolPageShell>
    </>
  );
}
