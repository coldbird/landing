import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { RoiCalculator } from "@/components/tools/RoiCalculator";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("cold-email-roi-calculator")!;

export const metadata = generateToolMetadata(tool);

export default function RoiCalculatorPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <RoiCalculator />
      </ToolPageShell>
    </>
  );
}
