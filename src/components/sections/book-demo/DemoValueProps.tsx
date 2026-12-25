import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BOOK_DEMO_CONTENT } from "@/config/content";
import { Shield, Activity, Users } from "lucide-react";
import type { ReactNode } from "react";

const ICON_MAP: Record<string, ReactNode> = {
  shield: <Shield size={28} className="text-brand" />,
  activity: <Activity size={28} className="text-brand" />,
  users: <Users size={28} className="text-brand" />,
};

export function DemoValueProps(): React.JSX.Element {
  const { valueProps } = BOOK_DEMO_CONTENT;

  return (
    <Section background="light" className="py-20 md:py-24 lg:py-28">
      <Container>
        <SectionHeading
          title={valueProps.title}
          highlight={valueProps.titleHighlight}
          centered
        />

        {/* Value prop cards */}
        <div className="stagger-children mt-14 grid gap-8 md:grid-cols-3">
          {valueProps.items.map((item) => (
            <div
              key={item.title}
              className="reveal group relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              {/* Icon circle */}
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 transition-colors duration-300 group-hover:bg-brand/15">
                {ICON_MAP[item.iconName]}
              </div>

              <h3 className="text-lg font-bold text-text-primary">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
