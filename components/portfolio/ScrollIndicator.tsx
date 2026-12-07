"use client";

import React from "react";
import { ChevronDown } from "lucide-react";

export function ScrollIndicator({ onClick }: { onClick: () => void }) {
  return (
    <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pb-6 pt-2">
      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-black/15 dark:via-white/15 to-transparent" />
        <button
          type="button"
          onClick={onClick}
          aria-label="Scroll to About section"
          className="absolute flex h-9 w-6 items-center justify-center rounded-full border border-black/20 dark:border-white/25 bg-slate-50 dark:bg-[#0B1418] text-[#A5AFBF] hover:border-[#16D979] hover:text-[#16D979] transition-colors"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
