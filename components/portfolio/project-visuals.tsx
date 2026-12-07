"use client";

import React from "react";
import { Bot, ShieldAlert, Terminal, Wifi } from "lucide-react";

export function ProjectVisual({
  type,
}: {
  type: "iot" | "assistant" | "security";
}) {
  if (type === "iot") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#080F12] via-[#0F1E22] to-[#087A49]/40 p-4 text-[#F4F6FC] border border-white/10">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(22,217,121,0.5) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16D979]/15 border border-[#16D979]/35 px-2.5 py-0.5 text-[11px] font-medium text-[#16D979]">
              <Wifi className="h-3 w-3" /> IoT Telemetry
            </span>
            <span className="h-2 w-2 rounded-full bg-[#16D979] animate-pulse" />
          </div>
          <div className="flex items-center justify-center">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#16D979]/15 border border-[#16D979]/40 shadow-[0_0_28px_rgba(22,217,121,0.3)]">
              <ShieldAlert className="h-10 w-10 text-[#16D979]" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#A5AFBF] font-mono">
            <span>ANOMALY_SCORE: 0.02</span>
            <span className="text-[#16D979]">PROTECTED</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "assistant") {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#080F12] via-[#101A1E] to-[#0E2924] p-4 border border-white/10">
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#16D979]/15 border border-[#16D979]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#16D979]">
              NLP + Agent
            </span>
            <span className="text-[11px] font-medium text-[#A5AFBF]">
              Online
            </span>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#101A1E] shadow-lg ring-4 ring-[#16D979]/25">
              <Bot className="h-10 w-10 text-[#16D979]" />
            </div>
          </div>
          <div className="mx-auto rounded-full bg-white/8 border border-white/10 px-3 py-1 text-[11px] font-medium text-[#F4F6FC]">
            &ldquo;How can I automate your workflow?&rdquo;
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#080F12] via-[#101A1E] to-[#087A49]/25 p-4 text-[#F4F6FC] border border-white/10">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#16D979]" />
          <span className="ml-2 text-[11px] font-mono text-[#A5AFBF]">
            sec-audit.py
          </span>
        </div>
        <div className="flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#16D979]/15 border border-[#16D979]/30">
            <Terminal className="h-10 w-10 text-[#16D979]" />
          </div>
        </div>
        <div className="font-mono text-[11px] text-[#16D979]">
          $ scan --target localhost --deep ✓ 0 critical
        </div>
      </div>
    </div>
  );
}
