import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { InboxPlacementTester } from "@/components/tools/InboxPlacementTester";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("inbox-placement-test")!;

export const metadata = generateToolMetadata(tool);

export default function InboxPlacementTestPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <InboxPlacementTester />
      </ToolPageShell>
    </>
  );
}
