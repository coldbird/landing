"use client";

import type { ErrorPageContent } from "@/config/errors";

/** A single cartoon bird SVG with mood-based expression */
function CartoonBird({
  mood,
  className = "",
  flip = false,
}: {
  readonly mood: ErrorPageContent["birdMood"];
  readonly className?: string;
  readonly flip?: boolean;
}): React.JSX.Element {
  // Eye style based on mood
  const eyeContent = (() => {
    switch (mood) {
      case "confused":
        return (
          <>
            <circle cx="18" cy="14" r="2.5" fill="#1a1a2e" />
            <text x="30" y="12" fontSize="8" fill="#1a1a2e" fontWeight="bold">
              ?
            </text>
          </>
        );
      case "crashed":
        return (
          <>
            {/* X eyes */}
            <line x1="16" y1="12" x2="20" y2="16" stroke="#1a1a2e" strokeWidth="1.5" />
            <line x1="20" y1="12" x2="16" y2="16" stroke="#1a1a2e" strokeWidth="1.5" />
            {/* Stars around head */}
            <text x="28" y="8" fontSize="6" fill="#f59e0b">
              ★
            </text>
            <text x="10" y="6" fontSize="5" fill="#f59e0b">
              ★
            </text>
          </>
        );
      case "scared":
        return (
          <>
            <circle cx="18" cy="14" r="3.5" fill="white" stroke="#1a1a2e" strokeWidth="1" />
            <circle cx="19" cy="14" r="1.5" fill="#1a1a2e" />
            {/* Sweat drop */}
            <ellipse cx="26" cy="12" rx="1" ry="2" fill="#60a5fa" />
          </>
        );
      case "angry":
        return (
          <>
            <circle cx="18" cy="14" r="2.5" fill="#1a1a2e" />
            {/* Angry eyebrow */}
            <line x1="14" y1="9" x2="22" y2="11" stroke="#1a1a2e" strokeWidth="1.5" />
          </>
        );
      case "dizzy":
        return (
          <>
            {/* Spiral eyes */}
            <circle cx="18" cy="14" r="3" fill="none" stroke="#1a1a2e" strokeWidth="1" />
            <path
              d="M18 11 Q20 14 18 17 Q16 14 18 11"
              fill="none"
              stroke="#1a1a2e"
              strokeWidth="0.8"
            />
            {/* Dizzy stars */}
            <text x="28" y="6" fontSize="5" fill="#f59e0b">
              ✦
            </text>
            <text x="8" y="8" fontSize="4" fill="#f59e0b">
              ✦
            </text>
          </>
        );
    }
  })();

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="22" cy="30" rx="14" ry="12" fill="#307cae" />
      {/* Belly */}
      <ellipse cx="22" cy="33" rx="9" ry="8" fill="#e0f2fe" />
      {/* Head */}
      <circle cx="20" cy="16" r="10" fill="#307cae" />
      {/* Beak */}
      <polygon points="8,16 2,14 8,12" fill="#f59e0b" />
      {/* Wing */}
      <ellipse cx="34" cy="26" rx="8" ry="5" fill="#1d6999" transform="rotate(-20 34 26)" />
      {/* Tail feathers */}
      <polygon points="36,34 44,28 42,36" fill="#1d6999" />
      {/* Feet */}
      <line x1="18" y1="40" x2="16" y2="46" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="16" y1="46" x2="12" y2="46" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="26" y1="40" x2="28" y2="46" stroke="#f59e0b" strokeWidth="1.5" />
      <line x1="28" y1="46" x2="32" y2="46" stroke="#f59e0b" strokeWidth="1.5" />
      {/* Eyes & mood expression */}
      {eyeContent}
    </svg>
  );
}

/** Animated cloud SVG */
function CloudShape({ className = "" }: { readonly className?: string }): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 120 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="60" cy="35" rx="50" ry="15" fill="white" opacity="0.7" />
      <ellipse cx="45" cy="25" rx="25" ry="18" fill="white" opacity="0.8" />
      <ellipse cx="75" cy="22" rx="22" ry="16" fill="white" opacity="0.75" />
      <ellipse cx="58" cy="18" rx="18" ry="14" fill="white" opacity="0.9" />
    </svg>
  );
}

interface BirdSceneProps {
  readonly mood: ErrorPageContent["birdMood"];
  readonly birdCount?: number;
}

/** The main bird scene with multiple birds and clouds */
export function BirdScene({ mood, birdCount = 5 }: BirdSceneProps): React.JSX.Element {
  // Position birds in a scattered pattern
  const birdPositions = [
    { left: "5%", bottom: "0", delay: "0s", size: "w-16 h-16 sm:w-20 sm:h-20" },
    { left: "22%", bottom: "8px", delay: "0.3s", size: "w-14 h-14 sm:w-16 sm:h-16" },
    { left: "42%", bottom: "0", delay: "0.6s", size: "w-18 h-18 sm:w-24 sm:h-24" },
    { left: "62%", bottom: "4px", delay: "0.15s", size: "w-14 h-14 sm:w-18 sm:h-18" },
    { left: "80%", bottom: "0", delay: "0.45s", size: "w-16 h-16 sm:w-20 sm:h-20" },
    { left: "35%", bottom: "12px", delay: "0.75s", size: "w-12 h-12 sm:w-14 sm:h-14" },
    { left: "55%", bottom: "16px", delay: "0.9s", size: "w-10 h-10 sm:w-12 sm:h-12" },
  ].slice(0, birdCount);

  return (
    <div className="relative w-full max-w-xl mx-auto h-48 sm:h-56" aria-hidden="true">
      {/* Clouds */}
      <CloudShape className="absolute -top-4 left-[5%] w-28 sm:w-36 animate-cloud-drift" />
      <CloudShape className="absolute top-2 right-[10%] w-24 sm:w-28 animate-cloud-drift-slow" />
      <CloudShape className="absolute -top-8 left-[40%] w-20 sm:w-24 animate-cloud-drift-reverse" />

      {/* Birds on a wire */}
      <div className="absolute bottom-8 left-4 right-4 h-0.5 bg-text-secondary/20 rounded-full" />

      {/* Birds */}
      {birdPositions.map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos.size} animate-bird-bob`}
          style={{
            left: pos.left,
            bottom: pos.bottom,
            animationDelay: pos.delay,
          }}
        >
          <CartoonBird mood={mood} flip={i % 2 === 1} className="w-full h-full drop-shadow-md" />
        </div>
      ))}

      {/* Speech bubble for the lead bird */}
      <div
        className="absolute left-[38%] -top-2 sm:top-0 bg-white rounded-xl px-3 py-1.5 shadow-md text-xs sm:text-sm text-text-primary font-medium animate-bird-bob"
        style={{ animationDelay: "0.2s" }}
      >
        {mood === "confused" && "Where did it go?! 🔍"}
        {mood === "crashed" && "Ouch... my beak 🤕"}
        {mood === "scared" && "AHHH!! 😱"}
        {mood === "angry" && "WHO DID THIS?! 😤"}
        {mood === "dizzy" && "Everything's spinning... 🌀"}
        {/* Little triangle tail */}
        <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-white transform rotate-45" />
      </div>
    </div>
  );
}
