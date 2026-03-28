import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { InfrastructureCostCalculator } from "@/components/tools/InfrastructureCostCalculator";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("infrastructure-cost-calculator")!;

export const metadata = generateToolMetadata(tool);

export default function InfrastructureCostCalculatorPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <InfrastructureCostCalculator />
      </ToolPageShell>
    </>
  );
}
