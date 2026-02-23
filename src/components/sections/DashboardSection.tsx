"use client";

import { Section } from "@/components/layout/Section";
import { DashboardPreview } from "@/components/sections/dashboard/DashboardPreview";
import { DomainAnalyticsPreview } from "@/components/sections/dashboard/DomainAnalyticsPreview";
import { ReplyManagementPreview } from "@/components/sections/dashboard/ReplyManagementPreview";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DASHBOARD_CONTENT } from "@/config/content";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const SLIDE_LABELS = ["Mailbox Overview", "Domain Analytics", "Reply Management"];

export function DashboardSection(): React.JSX.Element {
  const slides = [
    <DashboardPreview key="1" />,
    <DomainAnalyticsPreview key="2" />,
    <ReplyManagementPreview key="3" />,
  ];

  const [current, setCurrent] = useState(0);

  const isFirst = current === 0;
  const isLast = current === slides.length - 1;

  const prevSlide = () => {
    setCurrent((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  };

  return (
    <Section id="dashboard" className="bg-[#f3f3f3] py-24">
      <Container>
        <SectionHeading
          title={DASHBOARD_CONTENT.title}
          highlight={DASHBOARD_CONTENT.titleHighlight}
          subtitle={DASHBOARD_CONTENT.subtitle}
          centered
        />

        {/* Carousel */}
        <div className="relative mt-16 flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            disabled={isFirst}
            className={`absolute left-0 z-10 hidden h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition md:flex ${
              isFirst
                ? "cursor-not-allowed bg-brand/40"
                : "bg-brand hover:scale-105"
            }`}
          >
            <ChevronLeft size={18} />
          </button>

          {/* Slide Container */}
          <div className="w-full overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  {slide}
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            disabled={isLast}
            className={`absolute right-0 z-10 hidden h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition md:flex ${
              isLast
                ? "cursor-not-allowed bg-brand/40"
                : "bg-brand hover:scale-105"
            }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slide labels / dots */}
        <div className="mt-6 flex items-center justify-center gap-4">
          {SLIDE_LABELS.map((label, i) => (
            <button
              key={label}
              onClick={() => setCurrent(i)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                current === i
                  ? "bg-brand text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Dashboard feature highlights */}
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {DASHBOARD_CONTENT.features.map((feature) => (
            <div key={feature} className="flex items-center gap-1.5">
              <Check size={14} className="text-green-500" />
              <span className="text-xs text-gray-600">{feature}</span>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
