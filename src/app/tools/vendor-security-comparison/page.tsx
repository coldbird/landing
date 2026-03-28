import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { VendorSecurityComparison } from "@/components/tools/VendorSecurityComparison";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("vendor-security-comparison")!;

export const metadata = generateToolMetadata(tool);

export default function VendorSecurityComparisonPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <VendorSecurityComparison />
      </ToolPageShell>
    </>
  );
}
