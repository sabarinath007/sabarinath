"use client";

import React from "react";

export function AvailabilityBadge() {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101A1E]/90 px-3.5 py-1.5 text-xs font-medium text-[#A5AFBF]">
      <span className="h-2 w-2 rounded-full bg-[#16D979]" />
      <span>Available for Freelance &amp; Full-Time</span>
      <svg
        viewBox="0 0 24 12"
        className="h-3 w-5 text-[#16D979]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M1 6h5l2-4 3 8 2-5 2 1h8" />
      </svg>
    </div>
  );
}
