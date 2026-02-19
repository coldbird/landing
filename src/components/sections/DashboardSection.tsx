import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { DASHBOARD_CONTENT } from "@/config/content";
import { DashboardPreview } from "@/components/sections/dashboard/DashboardPreview";

export function DashboardSection(): React.JSX.Element {
  return (
    <Section id="dashboard" background="light">
      <Container>
        <SectionHeading
          title={DASHBOARD_CONTENT.title}
          highlight={DASHBOARD_CONTENT.titleHighlight}
          subtitle={DASHBOARD_CONTENT.subtitle}
        />

        {/* Dashboard preview */}
        <div className="mt-12">
          <DashboardPreview />
        </div>
      </Container>
    </Section>
  );
}
