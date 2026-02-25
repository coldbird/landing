"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useStrategyCall } from "./StrategyCallContext";
import founderImage from "@/assets/founder.jpeg";

const COUNTDOWN_MINUTES = 31;
const COUNTDOWN_SECONDS = 19;
const STORAGE_KEY = "coldbirds_countdown_end";
const MINIMIZED_KEY = "coldbirds_popup_minimized";

function getStoredEndTime(): number | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return null;
  const endTime = parseInt(stored, 10);
  // If end time is in the past, return null to reset
  if (endTime <= Date.now()) return null;
  return endTime;
}

function setStoredEndTime(endTime: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, endTime.toString());
}

function getStoredMinimized(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(MINIMIZED_KEY) === "true";
}

function setStoredMinimized(minimized: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(MINIMIZED_KEY, minimized.toString());
}

function calculateRemainingTime(endTime: number): { minutes: number; seconds: number } {
  const remaining = Math.max(0, endTime - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  return {
    minutes: Math.floor(totalSeconds / 60),
    seconds: totalSeconds % 60,
  };
}

function getInitialEndTime(): number {
  if (typeof window === "undefined") {
    return Date.now() + (COUNTDOWN_MINUTES * 60 + COUNTDOWN_SECONDS) * 1000;
  }
  const stored = getStoredEndTime();
  if (stored) return stored;
  const newEndTime = Date.now() + (COUNTDOWN_MINUTES * 60 + COUNTDOWN_SECONDS) * 1000;
  setStoredEndTime(newEndTime);
  return newEndTime;
}

function getInitialCountdown(): { minutes: number; seconds: number } {
  if (typeof window === "undefined") {
    return { minutes: COUNTDOWN_MINUTES, seconds: COUNTDOWN_SECONDS };
  }
  const stored = getStoredEndTime();
  if (stored) return calculateRemainingTime(stored);
  return { minutes: COUNTDOWN_MINUTES, seconds: COUNTDOWN_SECONDS };
}

function getNext4Days(): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date);
  }
  return dates;
}

function formatDay(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

function formatDate(date: Date): string {
  return date.getDate().toString().padStart(2, "0");
}

export function StrategyCallPopup(): React.JSX.Element | null {
  const { isStrategyPopupOpen, openFormPopup, hasBookedCall } = useStrategyCall();
  const [countdown, setCountdown] = useState(getInitialCountdown);
  const [dates] = useState(getNext4Days);
  const [isMinimized, setIsMinimized] = useState(getStoredMinimized);
  const [endTime, setEndTime] = useState(getInitialEndTime);

  // Handle minimize state changes and persist to localStorage
  const handleMinimize = (minimized: boolean) => {
    setIsMinimized(minimized);
    setStoredMinimized(minimized);
  };

  // Countdown timer - runs based on stored end time
  useEffect(() => {
    if (!isStrategyPopupOpen || !endTime) return;

    const interval = setInterval(() => {
      const remaining = calculateRemainingTime(endTime);
      
      if (remaining.minutes === 0 && remaining.seconds === 0) {
        // Reset countdown
        const newEndTime = Date.now() + (COUNTDOWN_MINUTES * 60 + COUNTDOWN_SECONDS) * 1000;
        setStoredEndTime(newEndTime);
        setEndTime(newEndTime);
        setCountdown({ minutes: COUNTDOWN_MINUTES, seconds: COUNTDOWN_SECONDS });
      } else {
        setCountdown(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isStrategyPopupOpen, endTime]);

  // Don't show if user has booked a call or popup is closed
  if (!isStrategyPopupOpen || hasBookedCall) return null;

  const handleDateClick = (date: Date) => {
    openFormPopup(date);
  };

  const handleScheduleClick = () => {
    // Use the first available date if none selected
    openFormPopup(dates[0]);
  };

  const progressPercent = ((countdown.minutes * 60 + countdown.seconds) / (COUNTDOWN_MINUTES * 60 + COUNTDOWN_SECONDS)) * 100;

  // Minimized view - just the urgency bar
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-50 animate-in slide-in-from-bottom-2 fade-in duration-200">
        <button
          type="button"
          onClick={() => handleMinimize(false)}
          className="bg-[#1a1a1a] rounded-xl px-4 py-3 shadow-2xl hover:bg-[#252525] transition-colors cursor-pointer w-full sm:w-[320px]"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm font-medium">Only few slots are left.</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-mono text-sm">
                {countdown.minutes.toString().padStart(2, "0")}:{countdown.seconds.toString().padStart(2, "0")}
              </span>
              <ChevronUp size={16} className="text-gray-400" />
            </div>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1.5 bg-[#3a3a3a] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </button>
      </div>
    );
  }

  // Full expanded view
  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-50 animate-in slide-in-from-bottom-4 fade-in duration-300">
      <div
        className="relative w-full sm:w-[400px] rounded-2xl bg-[#1a1a1a] p-5 sm:p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="strategy-call-title"
      >
        {/* Minimize button */}
        <button
          type="button"
          onClick={() => handleMinimize(true)}
          className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Minimize popup"
        >
          <ChevronDown size={20} />
        </button>

        {/* Profile header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-12 w-12 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={founderImage}
              alt="Dharmendra Soni"
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">Dharmendra Soni</h3>
            <p className="text-gray-400 text-sm">CEO coldbirds.com</p>
          </div>
        </div>

        {/* Title and description */}
        <h2 id="strategy-call-title" className="text-white font-bold text-xl mb-3">
          Book your 1-1 Strategy Call
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          Book a 30 min session to see how we would engineer an unstoppable pipeline for you — without changing your workflow.
        </p>

        {/* Urgency bar with progress */}
        <div className="bg-[#2a2a2a] rounded-lg px-4 py-3 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm font-medium">Only few slots are left.</span>
            <span className="text-white font-mono text-sm">
              {countdown.minutes.toString().padStart(2, "0")}:{countdown.seconds.toString().padStart(2, "0")}
            </span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-1.5 bg-[#3a3a3a] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-red-500 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Date selector */}
        <div className="flex gap-1.5 sm:gap-2 mb-6 justify-center">
          {dates.map((date, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleDateClick(date)}
              className="flex flex-col items-center justify-center bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg px-2.5 sm:px-4 py-2 sm:py-3 transition-colors flex-1 min-w-0"
            >
              <span className="text-white text-[10px] sm:text-xs font-medium">{formatDay(date)}</span>
              <span className="text-white text-base sm:text-lg font-bold">{formatDate(date)}</span>
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <button
          type="button"
          onClick={handleScheduleClick}
          className="w-full bg-white text-black font-semibold py-3 px-6 rounded-full hover:bg-gray-100 transition-colors"
        >
          Schedule A Strategy Session
        </button>

        {/* Powered by */}
        <div className="flex items-center justify-center gap-2 mt-4 text-gray-500 text-xs">
          <span>Powered by</span>
          <span className="font-semibold">coldBirds</span>
        </div>
      </div>
    </div>
  );
}
