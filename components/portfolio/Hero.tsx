"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { SectionId } from "@/lib/portfolio-data";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { TechStack } from "./TechStack";
import { DeveloperIllustration } from "./DeveloperIllustration";
import { ScrollIndicator } from "./ScrollIndicator";

const FRAME_START_MS = [
  0,    // 0 — seated at the desk
  400,  // 1 — start turning
  800,  // 2 — continue turning
  1200, // 3 — finish turning and stand
  1600, // 4 — face the viewer and start the introduction
  2200, // 5 — continue the introduction
  2800, // 6 — gesture
  3400, // 7 — finish the gesture
  4000, // 8 — arms crossed, final pose
] as const;

const TOTAL_DURATION_MS = 5000;
const REVEAL_HEADLINE_MS = FRAME_START_MS[4];

const FRAME_SOURCES = FRAME_START_MS.map(
  (_, i) => `/images/image-${i}.png`,
);

function getFrameForElapsed(elapsedMs: number): number {
  for (let i = FRAME_START_MS.length - 1; i > 0; i--) {
    if (elapsedMs >= FRAME_START_MS[i]) return i;
  }
  return 0;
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
            <a
              href="https://wa.me/917907491749"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#16D979] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#080F12] shadow-[0_0_24px_rgba(22,217,121,0.28)] hover:bg-[#19ea83] transition-colors"
            >
              <SiWhatsapp className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </a>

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
