import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { IcpFinder } from "@/components/tools/IcpFinder";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("icp-finder")!;

export const metadata = generateToolMetadata(tool);

export default function IcpFinderPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <IcpFinder />
      </ToolPageShell>
    </>
  );
}
