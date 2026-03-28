import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { SendingLimitsTable } from "@/components/tools/SendingLimitsTable";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("email-sending-limits")!;

export const metadata = generateToolMetadata(tool);

export default function EmailSendingLimitsPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <SendingLimitsTable />
      </ToolPageShell>
    </>
  );
}
