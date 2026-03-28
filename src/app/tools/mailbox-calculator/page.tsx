import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { MailboxCalculator } from "@/components/tools/MailboxCalculator";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("mailbox-calculator")!;

export const metadata = generateToolMetadata(tool);

export default function MailboxCalculatorPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <MailboxCalculator />
      </ToolPageShell>
    </>
  );
}
