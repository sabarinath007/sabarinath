"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  GraduationCap,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import {
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
  type SectionId,
} from "@/lib/portfolio-data";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ProjectVisual } from "./project-visuals";
import {
  AssistantWidget,
  ContactModal,
  ProjectDetailModal,
} from "./modals";

const SECTION_IDS: SectionId[] = [
  "hero",
  "about",
  "skills",
  "projects",
  "contact",
];

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  // Default to the dark emerald theme (#080F12) matching the reference
  const [isDark, setIsDark] = useState(true);
  const [selectedSkillCategory, setSelectedSkillCategory] =
    useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // Scroll-spy
  useEffect(() => {
    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveSection("hero");
        return;
      }
      const triggerY = scrollY + window.innerHeight * 0.35;
      let current: SectionId = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, []);

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const skillCategories = [
    "All",
    "Language",
    "Frontend",
    "Backend",
    "Database",
    "AI & Security",
  ];
  const filteredSkills =
    selectedSkillCategory === "All"
      ? SKILLS
      : SKILLS.filter((s) => s.category === selectedSkillCategory);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#080F12] text-slate-900 dark:text-[#F4F6FC] transition-colors duration-300">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        onNavigate={scrollToSection}
      />

      <Hero
        onNavigate={scrollToSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ABOUT SECTION */}
        <section id="about" className="py-20 scroll-mt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block font-mono text-xs font-semibold tracking-wider text-[#087A49] dark:text-[#16D979]">
                {"// ABOUT ME"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F6FC]">
                {PORTFOLIO_PROFILE.aboutTitle}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#A5AFBF]">
                {PORTFOLIO_PROFILE.aboutBio}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="group rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-5 transition-all hover:-translate-y-1 hover:border-[#16D979]/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16D979]/15 text-[#087A49] dark:text-[#16D979]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-[#F4F6FC]">
                      Education
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#A5AFBF]">
                      Postgraduate in Computer Applications
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-[#A5AFBF]">
                  Focused on full-stack engineering, intelligent systems, and
                  applied cybersecurity research.
                </p>
              </div>

              <div className="group rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-5 transition-all hover:-translate-y-1 hover:border-[#16D979]/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16D979]/15 text-[#087A49] dark:text-[#16D979]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-[#F4F6FC]">
                      Experience
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#A5AFBF]">
                      AI &amp; Cybersecurity Projects
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-[#A5AFBF]">
                  Designing IoT intrusion detection models, NLP assistants, and
                  modern web applications.
                </p>
              </div>

              <div className="sm:col-span-2 group rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-5 transition-all hover:-translate-y-1 hover:border-[#16D979]/60">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16D979]/15 text-[#087A49] dark:text-[#16D979]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-[#F4F6FC]">
                        Core Focus Areas
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-[#A5AFBF]">
                        Software Development · Artificial Intelligence ·
                        Cybersecurity
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["AI", "Python", "Next.js", "Security"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#16D979]/25 bg-[#16D979]/10 px-2.5 py-1 text-xs font-semibold text-[#087A49] dark:text-[#16D979]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-20 scroll-mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#087A49] dark:text-[#16D979]">
                {"// TECH STACK"}
              </span>
              <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F6FC]">
                MY SKILLS
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {skillCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedSkillCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedSkillCategory === cat
                      ? "bg-[#16D979] text-[#080F12]"
                      : "border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] text-slate-600 dark:text-[#A5AFBF] hover:border-[#16D979]/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-5 text-center transition-all duration-200 hover:-translate-y-1.5 hover:border-[#16D979]/60 hover:shadow-[0_12px_30px_rgba(22,217,121,0.12)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16D979]/12 text-sm font-black text-[#087A49] dark:text-[#16D979] transition-transform group-hover:scale-110">
                  {skill.badge}
                </div>
                <span className="mt-3 text-sm font-bold text-slate-900 dark:text-[#F4F6FC]">
                  {skill.name}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-[#A5AFBF]">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECT SHOWCASE */}
        <section id="projects" className="py-20 scroll-mt-20">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#087A49] dark:text-[#16D979]">
              {"// FEATURED WORK"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F6FC]">
              PROJECT SHOWCASE
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-4 transition-all duration-200 hover:-translate-y-1.5 hover:border-[#16D979]/60 hover:shadow-[0_16px_38px_rgba(22,217,121,0.12)] flex flex-col justify-between"
              >
                <div>
                  <ProjectVisual type={project.visualType} />
                  <div className="mt-4 flex items-start justify-between gap-2">
                    <h3 className="text-lg font-extrabold leading-snug text-slate-900 dark:text-[#F4F6FC] group-hover:text-[#087A49] dark:group-hover:text-[#16D979] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#16D979] transition-colors" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A5AFBF]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-black/8 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-[#A5AFBF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 pb-28 scroll-mt-20">
          <div className="rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-8 sm:p-10 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-xs font-semibold tracking-wider text-[#087A49] dark:text-[#16D979]">
                  {"// GET IN TOUCH"}
                </span>
                <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F6FC]">
                  LET&apos;S BUILD SOMETHING!
                </h2>
                <p className="mt-2 text-sm sm:text-base font-semibold text-[#087A49] dark:text-[#16D979]">
                  THANKS FOR VISITING! LET&apos;S TURN IDEAS INTO REALITY.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16D979] px-6 py-3 text-sm font-bold text-[#080F12] shadow-[0_0_24px_rgba(22,217,121,0.3)] hover:bg-[#19ea83] transition-all"
              >
                <Send className="h-4 w-4" />
                Send a Message
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO_PROFILE.socials.map((item) => {
                const renderIcon = () => {
                  if (item.key === "email") return <Mail className="h-5 w-5" />;
                  if (item.key === "linkedin") {
                    return (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    );
                  }
                  if (item.key === "github") {
                    return (
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                      </svg>
                    );
                  }
                  return (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                    </svg>
                  );
                };

                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-black/10 dark:border-white/15 bg-slate-50 dark:bg-[#080F12]/80 p-4 transition-all hover:-translate-y-1 hover:border-[#16D979]/60"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16D979]/15 text-[#087A49] dark:text-[#16D979]">
                        {renderIcon()}
                      </div>
                      {item.key === "email" ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-[#A5AFBF] hover:text-[#16D979]"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3 w-3 text-[#16D979]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.label}
                          className="rounded-lg p-1.5 text-slate-400 hover:text-[#16D979]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-3 font-bold text-slate-900 dark:text-[#F4F6FC]">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-[#A5AFBF]">
                      {item.value}
                    </p>
                    <span className="mt-2 inline-block rounded-md bg-[#16D979]/12 px-2 py-0.5 text-[11px] font-semibold text-[#087A49] dark:text-[#16D979]">
                      {item.hint}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#A5AFBF]">
            <div className="flex items-center gap-2 font-semibold">
              <Code2 className="h-4 w-4 text-[#16D979]" />
              <span>SABARI. — Developer Portfolio</span>
            </div>
            <span>Built with Next.js, Three.js, Framer Motion &amp; Tailwind CSS</span>
          </footer>
        </section>
      </main>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <AssistantWidget onOpenContact={() => setContactOpen(true)} />
    </div>
  );
}
