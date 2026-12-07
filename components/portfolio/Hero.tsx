"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Rocket, Send } from "lucide-react";
import type { SectionId } from "@/lib/portfolio-data";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { TechStack } from "./TechStack";
import { DeveloperIllustration } from "./DeveloperIllustration";
import { ScrollIndicator } from "./ScrollIndicator";

const TOTAL_DURATION_MS = 4000;
const REVEAL_HEADLINE_MS = 1000;
const FRAME_SOURCES = Array.from(
  { length: 9 },
  (_, i) => `/images/image-${i}.png`,
);

/**
 * Maps elapsed time (0..3000ms) synced to the voice intro ("Hey, I am Sabarinath"):
 * - 0.00s - 1.00s: frames 0-3 (standing up & turning before "Hey")
 * - 1.00s - 2.60s: frames 4-7 (introduction gestures during "Hey, I am Sabarinath")
 * - 2.60s - 3.00s: frame 8 (final pose, held)
 */
function getFrameForElapsed(elapsedMs: number): number {
  if (elapsedMs < 250) return 0;
  if (elapsedMs < 500) return 1;
  if (elapsedMs < 750) return 2;
  if (elapsedMs < 1000) return 3;
  if (elapsedMs < 1400) return 4;
  if (elapsedMs < 1800) return 5;
  if (elapsedMs < 2200) return 6;
  if (elapsedMs < 2600) return 7;
  return 8;
}

interface HeroProps {
  onNavigate: (id: SectionId) => void;
  onOpenContact: () => void;
}

export function Hero({ onNavigate, onOpenContact }: HeroProps) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [showHeadline, setShowHeadline] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const runIdRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isMutedRef = useRef(false);

  const stopPlayback = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const startSequence = useCallback(() => {
    stopPlayback();
    const myRunId = ++runIdRef.current;
    setCurrentFrame(0);
    setShowHeadline(false);
    setIsPlaying(true);

    if (audioRef.current && !isMutedRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Autoplay may be blocked before user interaction; Replay will play it.
      });
    }

    const startTime = performance.now();

    const tick = (now: number) => {
      if (runIdRef.current !== myRunId) return;
      const elapsed = now - startTime;

      const frame = getFrameForElapsed(elapsed);
      setCurrentFrame(frame);

      if (elapsed >= REVEAL_HEADLINE_MS) {
        setShowHeadline(true);
      }

      if (elapsed < TOTAL_DURATION_MS) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setCurrentFrame(8);
        setShowHeadline(true);
        setIsPlaying(false);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [stopPlayback]);

  useEffect(() => {
    const audio = new Audio(
      "/audio/WhatsApp%20Audio%202026-12-07%20at%2011.48.06%20PM.mp4",
    );
    audio.preload = "auto";
    audio.volume = 1;
    audioRef.current = audio;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyReducedState = () => {
      stopPlayback();
      runIdRef.current += 1;
      setCurrentFrame(8);
      setShowHeadline(true);
      setIsPlaying(false);
    };

    let cancelled = false;

    // Preload & decode all 9 frames in the background before starting
    const decodeAll = FRAME_SOURCES.map((src) => {
      const img = new window.Image();
      img.src = src;
      return typeof img.decode === "function"
        ? img.decode().catch(() => undefined)
        : new Promise<void>((resolve) => {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          });
    });

    Promise.all(decodeAll).then(() => {
      if (cancelled) return;
      if (mediaQuery.matches) {
        applyReducedState();
      } else {
        startSequence();
      }
    });

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        applyReducedState();
      } else {
        startSequence();
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      cancelled = true;
      stopPlayback();
      mediaQuery.removeEventListener("change", handleChange);
      audio.pause();
      audioRef.current = null;
    };
  }, [startSequence, stopPlayback]);

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      if (audioRef.current) {
        audioRef.current.muted = next;
        if (next) {
          audioRef.current.pause();
        }
      }
      return next;
    });
  };

  const handleReplay = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrentFrame(8);
      setShowHeadline(true);
      setIsPlaying(false);
      return;
    }
    startSequence();
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-50 dark:bg-[#080F12] transition-colors"
    >
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,217,121,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,217,121,0.4) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Emerald radial glow behind right stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_52%,rgba(22,217,121,0.14),transparent_56%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-120px)] max-w-7xl flex-col lg:flex-row items-center gap-8 px-5 pt-8 pb-4 sm:px-8 lg:py-10">
        {/* Left Column (~45%) */}
        <div className="w-full lg:w-[45%] space-y-5">
          <AvailabilityBadge />

          {/* Headline revealed at 5 seconds (or immediately for reduced motion), fixed space reserved */}
          <div className="min-h-[112px] sm:min-h-[144px] flex items-center">
            <h1
              className={`text-4xl sm:text-5xl xl:text-[4.1rem] font-black uppercase tracking-tight leading-[1.04] text-slate-900 dark:text-[#F4F6FC] transition-opacity duration-500 ${
                showHeadline ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="block">HEY, I&apos;M</span>
              <span className="relative inline-block mt-1.5 px-2 py-0.5 text-[#080F12]">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -skew-x-3 rounded-md bg-[#EAB308]"
                />
                <span className="relative z-10">SABARINATH.</span>
              </span>
            </h1>
          </div>

          <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#F4F6FC]">
            I build web and mobile apps that make complex tasks feel
            simple.{" "}
          </p>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-[#A5AFBF]">
            From the first screen to the API behind it, I build software that’s
            intuitive to use and easy to maintain
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-[#16D979] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#080F12] shadow-[0_0_24px_rgba(22,217,121,0.28)] hover:bg-[#19ea83] transition-colors"
            >
              <Rocket className="h-4 w-4" />
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/25 bg-transparent px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#F4F6FC] hover:border-[#16D979] transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send a Message</span>
            </button>
          </div>

          <TechStack />
        </div>

        {/* Right Column (~55%) */}
        <div className="w-full lg:w-[55%]">
          <DeveloperIllustration
            currentFrame={currentFrame}
            isPlaying={isPlaying}
            isMuted={isMuted}
            onReplay={handleReplay}
            onToggleMute={handleToggleMute}
          />
        </div>
      </div>

      <ScrollIndicator onClick={() => onNavigate("about")} />
    </section>
  );
}
