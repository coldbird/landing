import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { BlacklistChecker } from "@/components/tools/BlacklistChecker";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("blacklist-checker")!;

export const metadata = generateToolMetadata(tool);

export default function BlacklistCheckerPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <BlacklistChecker />
      </ToolPageShell>
    </>
  );
}
