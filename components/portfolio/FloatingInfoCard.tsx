"use client";

import React from "react";

interface FloatingInfoCardProps {
  children: React.ReactNode;
  className?: string;
}

export function FloatingInfoCard({
  children,
  className = "",
}: FloatingInfoCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/15 bg-[#101A1E]/85 backdrop-blur-md shadow-[0_14px_34px_rgba(0,0,0,0.45)] text-[#F4F6FC] ${className}`}
    >
      {children}
    </div>
  );
}
