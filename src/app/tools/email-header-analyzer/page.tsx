import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { EmailHeaderAnalyzer } from "@/components/tools/EmailHeaderAnalyzer";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("email-header-analyzer")!;

export const metadata = generateToolMetadata(tool);

export default function EmailHeaderAnalyzerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <EmailHeaderAnalyzer />
      </ToolPageShell>
    </>
  );
}
