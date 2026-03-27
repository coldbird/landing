"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function HeroDashboard(): React.JSX.Element {
  const playerRef = useRef<any>(null);
  const iframeRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player(iframeRef.current, {
        videoId: "5hWVCESvdns",
        playerVars: {
          autoplay: 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else {
              setIsPlaying(false);
            }
          },
        },
      });
    };
  }, []);

  const togglePlay = () => {
    if (!playerRef.current) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  return (
    <div className="group relative w-full h-[600px] overflow-hidden rounded-2xl shadow-2xl bg-black">
      {/* YouTube Player */}
      <div ref={iframeRef} className="w-full h-full" />

      {/* Overlay – Visible Only On Hover */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <button
          onClick={togglePlay}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-xl transition-transform duration-300 hover:scale-110"
        >
          {isPlaying ? (
            <Pause size={32} className="text-[#307CAE]" />
          ) : (
            <Play
              size={32}
              className="ml-1 text-[#307CAE]"
              fill="currentColor"
            />
          )}
        </button>
      </div>
    </div>
  );
}
