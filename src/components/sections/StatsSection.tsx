"use client";

import { Container } from "@/components/ui/Container";
import { STATS_ITEMS } from "@/config/content";
import type { StatItemData } from "@/types";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

export function StatsSection(): React.JSX.Element {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
  });

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    updateScrollState();
    emblaApi.on("select", updateScrollState);
    emblaApi.on("reInit", updateScrollState);

    return () => {
      emblaApi.off("select", updateScrollState);
      emblaApi.off("reInit", updateScrollState);
    };
  }, [emblaApi, updateScrollState]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="bg-white py-12 md:py-16">
      <Container className="relative">
        {/* Left Arrow */}
        <div className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 lg:flex">
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition
              ${
                canScrollPrev
                  ? "bg-brand text-white hover:opacity-90"
                  : "cursor-not-allowed bg-gray-300 text-white/70"
              }`}
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        {/* Right Arrow */}
        <div className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 lg:flex">
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canScrollNext}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition
              ${
                canScrollNext
                  ? "bg-brand text-white hover:opacity-90"
                  : "cursor-not-allowed bg-gray-300 text-white/70"
              }`}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Carousel */}
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex items-stretch -mx-3">
            {STATS_ITEMS.map((stat) => (
              <StatItem key={stat.label} data={stat} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ───────────────────────────── */
/* Stat Card */
/* ───────────────────────────── */

function StatItem({
  data,
}: {
  readonly data: StatItemData;
}): React.JSX.Element {
  return (
    <div className="flex-[0_0_100%] px-3 sm:flex-[0_0_50%] lg:flex-[0_0_25%] flex ">
      <div
        className="
          relative
          flex flex-col
          w-full
          rounded-xl
          bg-white
          px-6 py-6
          overflow-hidden
          shadow-center
        "
      >
        {/* Bottom Brand Line */}
        <div className="absolute inset-x-0 bottom-0 h-[18px] bg-brand" />

        {/* Value */}
        <p className="title-global text-brand">{data.value}</p>

        {/* Label */}
        <p className="mt-1 subtitle-global text-black">{data.label}</p>

        {/* Description */}
        <p className="mt-2 content-global text-gray-600 flex-grow">
          {data.description}
        </p>
      </div>
    </div>
  );
}
