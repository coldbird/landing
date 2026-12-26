import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { SenderReputationChecker } from "@/components/tools/SenderReputationChecker";
import { SenderReputationFaq } from "@/components/tools/SenderReputationFaq";
import { getToolBySlug } from "@/config/tools";
import { generateSenderReputationFaqJsonLd } from "@/config/sender-reputation-faq";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("sender-reputation-checker")!;

export const metadata = generateToolMetadata(tool);

const toJson = (data: object): string => JSON.stringify(data).replace(/</g, "\\u003c");

export default function SenderReputationCheckerPage(): React.JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJson(generateToolJsonLd(tool)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJson(generateSenderReputationFaqJsonLd()) }}
      />
      <ToolPageShell tool={tool}>
        <SenderReputationChecker />
        <SenderReputationFaq />
      </ToolPageShell>
    </>
  );
}
