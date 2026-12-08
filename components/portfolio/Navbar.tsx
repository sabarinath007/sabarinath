"use client";

import React, { useState } from "react";
import { ArrowRight, Download, Menu, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import type { SectionId } from "@/lib/portfolio-data";

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  /*{ id: "projects", label: "Projects" },*/
  { id: "contact", label: "Contact" },
];

export function Navbar({
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleDownloadCV = () => {
    const a = document.createElement("a");
    a.href = "/resume/resume.pdf";
    a.download = "resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#080F12]/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Left: Green </> + SABARI. */}
        <button
          type="button"
          onClick={() => handleNav("hero")}
          className="flex items-center gap-2 text-left"
        >
          <span className="font-mono text-xl font-black tracking-tighter text-[#16D979]">
            &lt;/&gt;
          </span>
          <span className="text-lg  tracking-widest text-slate-900 dark:text-[#F4F6FC]">
            SABARINATH
          </span>
        </button>

        {/* Right/Center Navigation + Controls */}
        <div className="hidden md:flex items-center gap-5">
          <nav className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeSection === item.id ||
                (activeSection === "hero" && item.id === "about");
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#0E3A2A] text-[#F4F6FC]"
                      : "text-slate-600 dark:text-[#A5AFBF] hover:text-slate-900 dark:hover:text-[#F4F6FC]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="h-4 w-px bg-white/15" />

          {/* Download CV */}
          <button
            type="button"
            onClick={handleDownloadCV}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/25 bg-transparent px-4 py-1.5 text-xs font-semibold text-slate-800 dark:text-[#F4F6FC] hover:border-[#16D979] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-slate-800 dark:text-[#F4F6FC]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-[#080F12]/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium text-[#A5AFBF] hover:bg-white/5"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://wa.me/917907491749"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#16D979] px-4 py-2.5 text-sm font-bold text-[#080F12] shadow-[0_0_20px_rgba(22,217,121,0.25)] hover:bg-[#19ea83] transition-colors"
            >
              <SiWhatsapp className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleDownloadCV}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-[#F4F6FC]"
            >
              <Download className="h-4 w-4" />
              Download CV
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
