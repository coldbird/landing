import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { DnsRecordGenerator } from "@/components/tools/DnsRecordGenerator";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("dns-record-generator")!;

export const metadata = generateToolMetadata(tool);

export default function DnsRecordGeneratorPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <DnsRecordGenerator />
      </ToolPageShell>
    </>
  );
}
