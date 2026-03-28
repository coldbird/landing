import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { AgencyProfitCalculator } from "@/components/tools/AgencyProfitCalculator";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("agency-profit-calculator")!;

export const metadata = generateToolMetadata(tool);

export default function AgencyProfitCalculatorPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <AgencyProfitCalculator />
      </ToolPageShell>
    </>
  );
}
