"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { PORTFOLIO_PROFILE, type ProjectItem } from "@/lib/portfolio-data";
import { ProjectVisual } from "./project-visuals";

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 dark:text-[#A5AFBF] hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        <ProjectVisual type={project.visualType} />

        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F6FC]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A5AFBF]">
          {project.description}
        </p>

        <div className="mt-4 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#087A49] dark:text-[#16D979]">
            Key Highlights
          </p>
          <ul className="space-y-1.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-slate-700 dark:text-[#A5AFBF]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16D979]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-black/8 dark:border-white/15 bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-[#F4F6FC]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || sending) return;

    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Could not send message.");
      }

      setSent(true);
      closeTimerRef.current = setTimeout(() => {
        setSent(false);
        setName("");
        setEmail("");
        setMessage("");
        onClose();
      }, 1700);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send message.",
      );
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_PROFILE.contactEmail}?subject=${encodeURIComponent(
    `Portfolio Message from ${name || "Visitor"}`,
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\n\n${message}`,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 dark:text-[#A5AFBF] hover:bg-slate-100 dark:hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        {sent ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#16D979]" />
            <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-[#F4F6FC]">
              Message Sent!
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#A5AFBF]">
              Thanks for reaching out — Sabari will get back to you soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-[#F4F6FC]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#A5AFBF]">
                Let&apos;s turn ideas into reality.
              </p>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-[#A5AFBF]">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl border border-black/12 dark:border-white/15 bg-slate-50 dark:bg-[#080F12] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F4F6FC] outline-none focus:border-[#16D979]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-[#A5AFBF]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full rounded-xl border border-black/12 dark:border-white/15 bg-slate-50 dark:bg-[#080F12] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F4F6FC] outline-none focus:border-[#16D979]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-[#A5AFBF]">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or idea..."
                className="w-full rounded-xl border border-black/12 dark:border-white/15 bg-slate-50 dark:bg-[#080F12] px-3.5 py-2.5 text-sm text-slate-900 dark:text-[#F4F6FC] outline-none focus:border-[#16D979]"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
                <p>{error}</p>
                <a
                  href={mailtoHref}
                  className="mt-1 inline-block font-semibold text-[#16D979] underline"
                >
                  Open in your email app instead
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16D979] px-4 py-2.5 text-sm font-bold text-[#080F12] shadow-[0_0_20px_rgba(22,217,121,0.3)] hover:bg-[#19ea83] disabled:opacity-60 transition-colors"
            >
              <Send className="h-4 w-4" />
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface ChatMsg {
  role: "bot" | "user";
  text: string;
}

const QUICK_REPLIES: { label: string; answer: string }[] = [
  {
    label: "Top Skills?",
    answer:
      "Sabari specializes in React, Next.js, TypeScript, Node.js, PostgreSQL, Tailwind CSS, Python, AI/ML, and Cybersecurity.",
  },
  {
    label: "Education?",
    answer:
      "Sabari completed a BCA (Bachelor of Computer Applications) and is pursuing an MCA at IGNOU with a focus on AI and Cybersecurity.",
  },
  {
    label: "Featured Projects?",
    answer:
      "Highlights include an AI-Based IoT Intrusion Detection System, PawMart (a pet shop application), and Circle Save (a group savings application).",
  },
];

export function AssistantWidget({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "bot",
      text: "Hey there! I'm Sabari's portfolio assistant. Ask me about skills, projects, or availability!",
    },
  ]);

  const replyFor = (q: string) => {
    const lower = q.toLowerCase();
    if (lower.includes("skill") || lower.includes("tech")) {
      return QUICK_REPLIES[0].answer;
    }
    if (
      lower.includes("edu") ||
      lower.includes("mca") ||
      lower.includes("bca")
    ) {
      return QUICK_REPLIES[1].answer;
    }
    if (
      lower.includes("project") ||
      lower.includes("iot") ||
      lower.includes("ai")
    ) {
      return QUICK_REPLIES[2].answer;
    }
    if (
      lower.includes("contact") ||
      lower.includes("hire") ||
      lower.includes("email")
    ) {
      return `You can reach Sabari directly at ${PORTFOLIO_PROFILE.contactEmail} or click 'Send a Message'!`;
    }
    return "Sabari builds scalable web applications and explores AI & cybersecurity. Feel free to explore the sections or send a message!";
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "bot", text: replyFor(trimmed) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open && (
        <div className="mb-3 w-80 sm:w-96 overflow-hidden rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#101A1E] shadow-2xl">
          <div className="flex items-center justify-between bg-[#16D979] px-4 py-3 text-[#080F12]">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-bold">
                Ask Sabari&apos;s Assistant
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-1 hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#16D979] text-[#080F12] font-medium"
                      : "bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-[#F4F6FC]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-black/5 dark:border-white/10 px-3 py-2">
            {QUICK_REPLIES.map((qr) => (
              <button
                key={qr.label}
                type="button"
                onClick={() => sendMessage(qr.label)}
                className="rounded-full border border-[#16D979]/35 bg-[#16D979]/10 px-2.5 py-1 text-[11px] font-semibold text-[#087A49] dark:text-[#16D979] hover:bg-[#16D979]/20"
              >
                {qr.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenContact();
              }}
              className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-[#F4F6FC]"
            >
              Send Message
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-black/8 dark:border-white/10 p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              className="flex-1 rounded-xl bg-slate-100 dark:bg-[#080F12] px-3 py-2 text-xs text-slate-900 dark:text-[#F4F6FC] outline-none"
            />
            <button
              type="submit"
              aria-label="Send chat message"
              className="rounded-xl bg-[#16D979] p-2 text-[#080F12] hover:bg-[#19ea83]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle portfolio chat assistant"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#16D979] text-[#080F12] shadow-[0_0_26px_rgba(22,217,121,0.45)] transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  );
}
