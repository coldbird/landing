import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { GdprColdEmailChecker } from "@/components/tools/GdprColdEmailChecker";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("gdpr-cold-email-checker")!;

export const metadata = generateToolMetadata(tool);

export default function GdprColdEmailCheckerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <GdprColdEmailChecker />
      </ToolPageShell>
    </>
  );
}
