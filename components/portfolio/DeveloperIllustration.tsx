"use client";

import React from "react";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";

const FRAMES = Array.from({ length: 9 }, (_, i) => `/images/image-${i}.png`);

interface DeveloperIllustrationProps {
  currentFrame: number;
  isPlaying: boolean;
  isMuted?: boolean;
  onReplay: () => void;
  onToggleMute?: () => void;
}

export function DeveloperIllustration({
  currentFrame,
  isPlaying,
  isMuted = false,
  onReplay,
  onToggleMute,
}: DeveloperIllustrationProps) {
  return (
    <div className="relative flex w-full flex-col items-center justify-center py-2 sm:py-4">
      {/* Subtle emerald radial glow behind character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(22,217,121,0.16)_0%,rgba(8,122,73,0.08)_48%,transparent_72%)] blur-2xl"
      />

      {/* Fixed-size, fixed-position frame container (no layout shift across frames 0-8) */}
      <div className="relative z-10 w-full max-w-[520px] aspect-[10/9] overflow-hidden rounded-2xl">
        {FRAMES.map((src, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={
              index === currentFrame
                ? `Sabari introduction frame ${index + 1}`
                : ""
            }
            aria-hidden={index !== currentFrame}
            loading="eager"
            decoding="sync"
            className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom select-none transition-none ${
              index === currentFrame ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Soft bottom edge blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-slate-50 dark:from-[#080F12] to-transparent"
        />
      </div>

      {/* Replay & Audio Controls */}
      <div className="relative z-20 mt-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#101A1E]/90 px-3.5 py-1.5 text-xs font-semibold text-[#F4F6FC] hover:border-[#16D979] hover:text-[#16D979] transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{isPlaying ? "Replay Intro" : "Replay"}</span>
        </button>

        {onToggleMute && (
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute intro audio" : "Mute intro audio"}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-[#101A1E]/90 p-1.5 text-[#A5AFBF] hover:border-[#16D979] hover:text-[#16D979] transition-colors"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
