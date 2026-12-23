"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DASHBOARD_CONTENT, DASHBOARD_TABS } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import {
  Activity,
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Flame,
  Mail,
  MessageSquareText,
  Monitor,
  UserPlus,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const TAB_ICONS = [Activity, Monitor, Flame, BarChart3, Mail, UserPlus, Calendar];
const AUTO_ADVANCE_INTERVAL = 5000; // 5 seconds
const SWIPE_THRESHOLD = 50; // px

export function DashboardSection(): React.JSX.Element {
  const [activeTab, setActiveTab] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Swipe tracking
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isDragging = useRef(false);
  const mouseStartX = useRef(0);

  // Auto-advance tabs
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % DASHBOARD_TABS.length);
    }, AUTO_ADVANCE_INTERVAL);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPaused) startTimer();
    return () => stopTimer();
  }, [isPaused, startTimer, stopTimer]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    // Reset timer on click
    stopTimer();
    if (!isPaused) startTimer();
  };

  const goNext = useCallback(() => {
    setActiveTab((prev) => Math.min(prev + 1, DASHBOARD_TABS.length - 1));
    stopTimer();
    startTimer();
  }, [stopTimer, startTimer]);

  const goPrev = useCallback(() => {
    setActiveTab((prev) => Math.max(prev - 1, 0));
    stopTimer();
    startTimer();
  }, [stopTimer, startTimer]);

  // Touch swipe handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      const deltaY = e.changedTouches[0].clientY - touchStartY.current;
      // Only swipe horizontally if horizontal movement > vertical
      if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
    },
    [goNext, goPrev]
  );

  // Mouse drag handlers (desktop)
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDragging.current = true;
    mouseStartX.current = e.clientX;
  }, []);

  const handleMouseUp = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging.current) return;
      isDragging.current = false;
      const deltaX = e.clientX - mouseStartX.current;
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
    },
    [goNext, goPrev]
  );

  const handleMouseLeave = useCallback(() => {
    isDragging.current = false;
    setIsPaused(false);
  }, []);

  const currentTab = DASHBOARD_TABS[activeTab];
  const CurrentIcon = TAB_ICONS[activeTab];

  return (
    <Section id="dashboard" className="bg-[#f3f3f3] py-24">
      <Container>
        <SectionHeading
          title={DASHBOARD_CONTENT.title}
          highlight={DASHBOARD_CONTENT.titleHighlight}
          subtitle={DASHBOARD_CONTENT.subtitle}
          centered
        />

        {/* Tab Navigation */}
        <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-2">
          {DASHBOARD_TABS.map((tab, index) => {
            const Icon = TAB_ICONS[index];
            const isActive = index === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(index)}
                className={`group flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-brand text-white shadow-md shadow-brand/25"
                    : "bg-white text-gray-600 shadow-sm hover:bg-brand/5 hover:text-brand"
                }`}
              >
                <Icon
                  size={16}
                  className={`transition-colors ${
                    isActive ? "text-white" : "text-gray-400 group-hover:text-brand"
                  }`}
                />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Auto-advance progress bar */}
        <div className="mx-auto mt-4 flex max-w-4xl justify-center gap-1.5">
          {DASHBOARD_TABS.map((tab, index) => (
            <div
              key={tab.id}
              className="h-0.5 flex-1 overflow-hidden rounded-full bg-gray-200"
            >
              <div
                className={`h-full rounded-full transition-all ${
                  index < activeTab
                    ? "w-full bg-brand"
                    : index === activeTab
                      ? `bg-brand ${isPaused ? "w-1/2" : "animate-progress"}`
                      : "w-0 bg-brand"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Screenshot Display */}
        <div
          className="img-reveal relative mt-8 select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          style={{ cursor: "grab" }}
        >
          {/* Left / Right navigation arrows */}
          <button
            onClick={goPrev}
            disabled={activeTab === 0}
            className={`absolute left-2 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg transition-all md:left-4 ${
              activeTab === 0
                ? "cursor-not-allowed bg-black/20"
                : "bg-black/50 hover:bg-black/70 hover:scale-110"
            }`}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goNext}
            disabled={activeTab === DASHBOARD_TABS.length - 1}
            className={`absolute right-2 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg transition-all md:right-4 ${
              activeTab === DASHBOARD_TABS.length - 1
                ? "cursor-not-allowed bg-black/20"
                : "bg-black/50 hover:bg-black/70 hover:scale-110"
            }`}
            aria-label="Next screenshot"
          >
            <ChevronRight size={20} />
          </button>

          {/* Browser Chrome Frame */}
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl shadow-black/10">
            {/* Browser Top Bar */}
            <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="ml-3 flex-1 rounded-md bg-white px-3 py-1 text-xs text-gray-400">
                sequencer.coldbirds.com/dashboard
              </div>
            </div>

            {/* Screenshot Container */}
            <div className="relative aspect-[1910/928] w-full bg-gray-100">
              {DASHBOARD_TABS.map((tab, index) => (
                <Image
                  key={tab.id}
                  src={tab.image}
                  alt={`coldBirds dashboard — ${tab.label}`}
                  fill
                  className={`object-cover object-top transition-opacity duration-500 ${
                    index === activeTab ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  placeholder="blur"
                  priority={index === 0}
                />
              ))}

              {/* Hover overlay with "pause" indicator */}
              {isPaused && (
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                  Paused — exploring
                </div>
              )}
            </div>
          </div>

          {/* Context Card below screenshot */}
          <div className="mx-auto mt-6 max-w-3xl">
            <div className="flex items-start gap-4 rounded-2xl border border-brand/10 bg-white p-6 shadow-sm transition-all duration-500">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <CurrentIcon size={20} className="text-brand" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-black">
                  {currentTab.headline}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {currentTab.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA — this is the conversion point */}
        <div className="reveal mt-12 flex flex-col items-center gap-4">
          <p className="text-center text-sm font-medium text-gray-800">
            This is the real product. Not a mockup. Want to see your use case?
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SalesButton
              variant="primary"
              size="lg"
              className="animate-cta-pulse"
              source="dashboard"
            >
              <MessageSquareText size={18} />
              {DASHBOARD_CONTENT.ctaText}
            </SalesButton>
            <Button href={CTA_LINKS.claimFree} variant="outline" size="lg">
              Or Start Free Trial — 20 Mailboxes
            </Button>
          </div>
          <p className="text-xs text-gray-400">
            {DASHBOARD_CONTENT.ctaSubtext}
          </p>
        </div>
      </Container>
    </Section>
  );
}
