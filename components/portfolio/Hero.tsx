"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Rocket, Send } from "lucide-react";
import type { SectionId } from "@/lib/portfolio-data";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { TechStack } from "./TechStack";
import { DeveloperIllustration } from "./DeveloperIllustration";
import { ScrollIndicator } from "./ScrollIndicator";

const TOTAL_DURATION_MS = 6000;
const REVEAL_HEADLINE_MS = 3000;
const FRAME_SOURCES = Array.from(
  { length: 9 },
  (_, i) => `/images/image-${i}.png`,
);

/**
 * Maps elapsed time (0..6000ms) to frame index 0..8:
 * - 0.0s - 1.5s: frames 0-2 (standing up)
 * - 1.5s - 3.0s: frames 2-4 (turning)
 * - 3.0s - 4.8s: frames 4-7 (introduction gestures)
 * - 4.8s - 6.0s: frames 7-8 (final pose, held at 8)
 */
function getFrameForElapsed(elapsedMs: number): number {
  if (elapsedMs < 750) return 0;
  if (elapsedMs < 1500) return 1;
  if (elapsedMs < 2250) return 2;
  if (elapsedMs < 3000) return 3;
  if (elapsedMs < 3600) return 4;
  if (elapsedMs < 4200) return 5;
  if (elapsedMs < 4800) return 6;
  if (elapsedMs < 5400) return 7;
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
  const rafRef = useRef<number | null>(null);
  const runIdRef = useRef(0);

  const stopPlayback = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startSequence = useCallback(() => {
    stopPlayback();
    const myRunId = ++runIdRef.current;
    setCurrentFrame(0);
    setShowHeadline(false);
    setIsPlaying(true);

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
    };
  }, [startSequence, stopPlayback]);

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
            onReplay={handleReplay}
          />
        </div>
      </div>

      <ScrollIndicator onClick={() => onNavigate("about")} />
    </section>
  );
}
