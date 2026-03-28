import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { ColdEmailTemplateGrader } from "@/components/tools/ColdEmailTemplateGrader";
import { getToolBySlug } from "@/config/tools";
import { generateToolMetadata, generateToolJsonLd } from "@/lib/tool-seo";

const tool = getToolBySlug("cold-email-template-grader")!;

export const metadata = generateToolMetadata(tool);

export default function ColdEmailTemplateGraderPage(): React.JSX.Element {
  const jsonLd = generateToolJsonLd(tool);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageShell tool={tool}>
        <ColdEmailTemplateGrader />
      </ToolPageShell>
    </>
  );
}
