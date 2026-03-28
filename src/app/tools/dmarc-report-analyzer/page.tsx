import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { DmarcReportAnalyzer } from "@/components/tools/DmarcReportAnalyzer";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("dmarc-report-analyzer")!;

export const metadata = generateToolMetadata(tool);

export default function DmarcReportAnalyzerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <DmarcReportAnalyzer />
      </ToolPageShell>
    </>
  );
}
