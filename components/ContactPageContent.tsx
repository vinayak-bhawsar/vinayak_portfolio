"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon } from "./TechIcons";

const CONTACT_EMAIL = "bhawsarvinayak55@gmail.com";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    handle: "vinayak-bhawsar-65021331b",
    href: "https://www.linkedin.com/in/vinayak-bhawsar-65021331b/",
    icon: "linkedin" as const,
  },
  {
    label: "GitHub",
    handle: "github.com/vinayak-bhawsar",
    href: "https://github.com/vinayak-bhawsar",
    icon: "github" as const,
  },
  {
    label: "X (Twitter)",
    handle: "@Vinayakbhawsar_",
    href: "https://x.com/Vinayakbhawsar_",
    icon: "x" as const,
  },
];

const MEETING_OPTIONS = [
  {
    id: "30min",
    title: "30 min meeting",
    duration: "30 min",
    description:
      "Discuss a full-stack application, AI & RAG workflow, or engineering role in detail.",
  },
  {
    id: "15min",
    title: "15 min meeting",
    duration: "15 min",
    description:
      "Quick intro call to align on project scope, timeline, or collaboration.",
  },
] as const;

const TIME_PREFERENCES = [
  "Morning (IST)",
  "Afternoon (IST)",
  "Evening (IST)",
  "Flexible",
];

function LinkedInMiniIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        d="M6.8 8.7H3.5V19.6H6.8V8.7ZM5.15 3.6C4.05 3.6 3.2 4.45 3.2 5.55C3.2 6.65 4.05 7.5 5.15 7.5C6.25 7.5 7.1 6.65 7.1 5.55C7.1 4.45 6.25 3.6 5.15 3.6ZM20.8 13.1C20.8 9.95 19.1 8.45 16.7 8.45C14.8 8.45 13.95 9.5 13.5 10.25V8.7H10.3C10.35 9.7 10.3 19.6 10.3 19.6H13.6V13.5C13.6 13.15 13.63 12.8 13.73 12.55C14.01 11.85 14.65 11.12 15.72 11.12C17.12 11.12 17.7 12.18 17.7 13.73V19.6H21V13.1H20.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function XMiniIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        d="M17.85 3.5H20.75L14.41 10.74L21.86 20.5H16.03L11.46 14.53L6.24 20.5H3.33L10.11 12.75L2.97 3.5H8.95L13.08 8.95L17.85 3.5ZM16.83 18.77H18.44L8.07 5.14H6.35L16.83 18.77Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ContactPageContent() {
  const [selectedMeeting, setSelectedMeeting] = useState<string>("30min");
  const [preferredWindow, setPreferredWindow] = useState<string>("Flexible");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activeOption =
    MEETING_OPTIONS.find((opt) => opt.id === selectedMeeting) ??
    MEETING_OPTIONS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const buildEmailBody = () => {
    const lines = [
      `Hi Vinayak,`,
      ``,
      `I would like to schedule a ${activeOption.title} (${activeOption.duration}).`,
      `Preferred time window: ${preferredWindow}`,
      senderName.trim() ? `Name: ${senderName.trim()}` : null,
      senderEmail.trim() ? `Reply email: ${senderEmail.trim()}` : null,
      notes.trim() ? `\nNotes:\n${notes.trim()}` : null,
      ``,
      `Best regards`,
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${activeOption.title} request${senderName.trim() ? ` — ${senderName.trim()}` : ""}`
    );
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${activeOption.title} request\n\n${buildEmailBody()}`
      );
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      handleSubmit({ preventDefault: () => {} } as React.FormEvent);
    }
  };

  return (
    <section
      aria-labelledby="contact-page-heading"
      className="w-full bg-[#FAF8F5] pt-24 sm:pt-28 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Editorial Heading Matching Reference /contact */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-9 sm:mb-11"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-[#D5D0C5]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E8980]">
              Get In Touch
            </span>
          </div>

          <h1
            id="contact-page-heading"
            className="text-[34px] sm:text-[42px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.08] text-[#141414]"
          >
            Let&apos;s Work{" "}
            <span className="font-serif italic font-normal text-[#9C0D0C]">
              Together
            </span>
          </h1>

          <p className="mt-3 text-[14px] sm:text-[15px] font-normal text-[#6D6A65] max-w-xl leading-[1.6]">
            Book a quick call slot or reach out directly via email, LinkedIn, or
            GitHub.
          </p>
        </motion.div>

        {/* Main 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] xl:grid-cols-[330px_1fr] gap-6 lg:gap-8 items-start">
          {/* Left Column: Profile Card + Direct Contact Links */}
          <motion.aside
            aria-label="Vinayak Bhawsar contact details"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5"
          >
            {/* Dark-Header Profile Card */}
            <div className="bg-white rounded-[12px] border border-[#E5E2DA] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div className="h-[76px] bg-[#141414]" aria-hidden="true" />

              <div className="px-5 pb-5 text-center">
                <div className="relative w-[76px] h-[76px] -mt-[38px] mx-auto rounded-full overflow-hidden border-[3.5px] border-white bg-[#F1EFE9] shadow-xs">
                  <Image
                    src="/vinayak-avatar.jpg"
                    alt="Vinayak Bhawsar"
                    width={76}
                    height={76}
                    unoptimized
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <h2 className="mt-3 text-[18px] font-semibold text-[#141414] tracking-[-0.015em]">
                  Vinayak Bhawsar
                </h2>
                <p className="mt-0.5 text-[13px] font-normal text-[#6D6A65]">
                  Full-Stack &amp; AI Developer
                </p>

                <div className="mt-4 space-y-2.5">
                  <div className="bg-[#FAF8F5] border border-[#EBE8E0] rounded-lg py-2.5 px-3 flex items-center justify-center gap-2 text-[13px] text-[#141414]">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                    </span>
                    <span>Available for work</span>
                  </div>

                  <div className="bg-[#FAF8F5] border border-[#EBE8E0] rounded-lg py-2.5 px-3 flex items-center justify-center gap-2 text-[13px] text-[#5C5852]">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#8E8980] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Based in India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Email Card (matches screenshot position & clean border) */}
            <div className="bg-white rounded-[12px] border border-[#E5E2DA] shadow-[0_3px_14px_rgba(0,0,0,0.025)] flex items-center justify-between overflow-hidden">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex-1 min-w-0 px-4 py-3.5 flex items-center justify-between gap-2.5 hover:bg-[#FAF8F5] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail
                    className="w-4 h-4 text-[#78746E] group-hover:text-[#9C0D0C] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                  <span className="text-[13px] text-[#262523] truncate">
                    {CONTACT_EMAIL}
                  </span>
                </div>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9B968F] group-hover:text-[#9C0D0C] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copiedEmail ? "Copied!" : "Copy email"}
                className="px-3.5 py-3.5 border-l border-[#ECE9E1] text-[#78746E] hover:text-[#141414] hover:bg-[#FAF8F5] transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Social Profile Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-[12px] border border-[#E5E2DA] hover:border-[#D5CFC2] px-4 py-3 flex items-center justify-between gap-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5 min-w-0 text-[#5C5852] group-hover:text-[#9C0D0C] transition-colors">
                    {item.icon === "linkedin" && <LinkedInMiniIcon />}
                    {item.icon === "github" && <GitHubIcon className="w-4 h-4 shrink-0" />}
                    {item.icon === "x" && <XMiniIcon />}
                    <div className="min-w-0">
                      <span className="block text-[12.5px] font-medium text-[#141414] group-hover:text-[#9C0D0C] transition-colors leading-tight">
                        {item.label}
                      </span>
                      <span className="block text-[11px] text-[#8E8980] truncate">
                        {item.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#9B968F] group-hover:text-[#9C0D0C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </motion.aside>

          {/* Right Column: Intro Bio + Meeting Selector / Direct Inquiry Box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-[14px] border border-[#E5E2DA] p-5 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-5"
          >
            {/* Top Inner Bio Card (matches reference panel) */}
            <div className="rounded-[12px] border border-[#ECE9E1] p-5 sm:p-6 bg-white">
              <div className="w-12 h-12 rounded-full bg-[#9C0D0C] text-white font-semibold text-[18px] flex items-center justify-center shadow-xs select-none">
                V
              </div>

              <h2 className="mt-3.5 text-[20px] sm:text-[22px] font-semibold text-[#141414] tracking-[-0.015em]">
                Vinayak Bhawsar
              </h2>

              <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#5C5852] leading-[1.65]">
                I&apos;m a Full-Stack &amp; AI Developer focused on building
                scalable web applications, FastAPI &amp; Node.js backend APIs,
                and RAG-powered AI solutions. I care about clean architecture,
                responsive UI, and shipping products that solve real problems.
              </p>
            </div>

            {/* Meeting Types List (30 min / 15 min) */}
            <div
              role="radiogroup"
              aria-label="Select meeting duration"
              className="rounded-[12px] border border-[#ECE9E1] overflow-hidden divide-y divide-[#ECE9E1] bg-white"
            >
              {MEETING_OPTIONS.map((opt) => {
                const isSelected = selectedMeeting === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedMeeting(opt.id)}
                    className={`w-full text-left px-5 py-4.5 sm:px-6 sm:py-5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF8F5]"
                        : "bg-white hover:bg-[#FAF8F5]/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="text-[15.5px] sm:text-[16px] font-semibold text-[#141414]">
                          {opt.title}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#E5E2DA] bg-white text-[11.5px] text-[#5C5852]">
                          <Clock
                            className="w-3 h-3 text-[#8E8980]"
                            aria-hidden="true"
                          />
                          {opt.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] sm:text-[13px] text-[#6D6A65] leading-[1.5]">
                        {opt.description}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "text-[#9C0D0C] translate-x-0.5"
                          : "text-[#A39E95]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Interactive Request / Schedule Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={selectedMeeting}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                className="rounded-[12px] border border-[#ECE9E1] bg-[#FAF8F5]/70 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#141414]">
                    <Calendar
                      className="w-4 h-4 text-[#9C0D0C]"
                      aria-hidden="true"
                    />
                    <span>Request {activeOption.title}</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E8980]">
                    Replies via Email
                  </span>
                </div>

                {/* Preferred Time Chips */}
                <div>
                  <span className="block text-[11.5px] font-medium text-[#5C5852] mb-2">
                    Preferred window
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_PREFERENCES.map((slot) => {
                      const active = preferredWindow === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPreferredWindow(slot)}
                          className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#141414] text-white border-[#141414]"
                              : "bg-white text-[#5C5852] border-[#E5E2DA] hover:border-[#B8B2A6]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12px] font-medium text-[#5C5852] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or Founder name"
                      className="w-full rounded-lg border border-[#E5E2DA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] placeholder:text-[#A39E95] focus:outline-none focus:border-[#9C0D0C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12px] font-medium text-[#5C5852] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-[#E5E2DA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] placeholder:text-[#A39E95] focus:outline-none focus:border-[#9C0D0C]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-[12px] font-medium text-[#5C5852] mb-1.5"
                  >
                    Project or role details
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share a quick overview of what you're building or hiring for..."
                    className="w-full rounded-lg border border-[#E5E2DA] bg-white px-3.5 py-2.5 text-[13.5px] text-[#141414] placeholder:text-[#A39E95] focus:outline-none focus:border-[#9C0D0C] resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="bg-[#9C0D0C] hover:bg-[#820A09] text-white rounded-lg px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Email Request</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="border border-[#E5E2DA] bg-white hover:bg-[#FAF8F5] text-[#262523] rounded-lg px-4 py-2.5 text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>Copied Request</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Invite Details</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
