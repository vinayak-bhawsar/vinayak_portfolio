"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Send, Trash2, X } from "lucide-react";

type TopicKey =
  | "welcome"
  | "about"
  | "journey"
  | "skills"
  | "projects"
  | "certifications"
  | "contact"
  | "rag"
  | "vision"
  | "fallback";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  topic?: TopicKey;
  text?: string;
}

interface SuggestedOption {
  id: TopicKey;
  emoji: string;
  label: string;
  prompt: string;
}

const SUGGESTED_QUESTIONS: SuggestedOption[] = [
  { id: "about", emoji: "👋", label: "About Me", prompt: "Tell me about Vinayak" },
  {
    id: "journey",
    emoji: "💼",
    label: "Journey",
    prompt: "What is Vinayak's work experience?",
  },
  { id: "skills", emoji: "🛠️", label: "Skills", prompt: "What technologies does he use?" },
  {
    id: "projects",
    emoji: "🚀",
    label: "Projects",
    prompt: "Show me Vinayak's featured projects",
  },
  {
    id: "certifications",
    emoji: "🛡️",
    label: "Certifications",
    prompt: "Tell me about his Fortinet certifications",
  },
  {
    id: "contact",
    emoji: "📬",
    label: "Contact & CV",
    prompt: "How can I contact Vinayak or download his CV?",
  },
];

function classifyQuestion(rawInput: string): TopicKey {
  const q = rawInput.toLowerCase();

  if (
    q.includes("rag") ||
    q.includes("chatbot") ||
    q.includes("langchain") ||
    q.includes("qdrant")
  ) {
    return "rag";
  }
  if (
    q.includes("kisanscan") ||
    q.includes("grain") ||
    q.includes("opencv") ||
    q.includes("mobilenet") ||
    q.includes("vision") ||
    q.includes("pytorch")
  ) {
    return "vision";
  }
  if (
    q.includes("cert") ||
    q.includes("fortinet") ||
    q.includes("security") ||
    q.includes("fcf") ||
    q.includes("fca")
  ) {
    return "certifications";
  }
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("call") ||
    q.includes("meeting")
  ) {
    return "contact";
  }
  if (
    q.includes("project") ||
    q.includes("work") ||
    q.includes("build") ||
    q.includes("lumacare") ||
    q.includes("bookstore") ||
    q.includes("interview") ||
    q.includes("staybook") ||
    q.includes("video")
  ) {
    return "projects";
  }
  if (
    q.includes("experience") ||
    q.includes("journey") ||
    q.includes("westack") ||
    q.includes("affluence") ||
    q.includes("intern") ||
    q.includes("job")
  ) {
    return "journey";
  }
  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("python") ||
    q.includes("fastapi") ||
    q.includes("next") ||
    q.includes("react") ||
    q.includes("mongo") ||
    q.includes("postgres")
  ) {
    return "skills";
  }
  if (
    q.includes("about") ||
    q.includes("who") ||
    q.includes("vinayak") ||
    q.includes("intro") ||
    q.includes("hello") ||
    q.includes("hi")
  ) {
    return "about";
  }

  return "fallback";
}

function AssistantBubbleContent({
  topic,
  onNavigate,
}: {
  topic: TopicKey;
  onNavigate: () => void;
}) {
  switch (topic) {
    case "welcome":
      return (
        <div className="space-y-3">
          <p>
            Hey there! 👋 I&apos;m <strong>Vinayak Bhawsar&apos;s AI</strong>{" "}
            assistant.
          </p>
          <p>
            I represent <strong>Vinayak Bhawsar</strong>, a{" "}
            <strong>Full-Stack Developer</strong> and{" "}
            <strong>AI Solutions</strong> builder based in Indore, India 🇮🇳.
          </p>
          <p>
            He develops scalable web applications, backend REST APIs, and
            intelligent <strong>RAG</strong> &amp; computer vision workflows
            using <strong>Python</strong>, <strong>FastAPI</strong>,{" "}
            <strong>React.js</strong>, <strong>Next.js</strong>, and{" "}
            <strong>LangChain</strong>, with <strong>6+ months</strong> at{" "}
            <strong>WeStack AI</strong> and <strong>2 Fortinet</strong>{" "}
            certifications.
          </p>
          <p>
            Would you like to explore his <strong>work experience</strong>,{" "}
            <strong>projects</strong>, or <strong>tech stack</strong>? Click
            any topic below!
          </p>
        </div>
      );

    case "about":
      return (
        <div className="space-y-2.5">
          <p>
            <strong>Vinayak Bhawsar</strong> is a{" "}
            <strong>Full-Stack Developer</strong> from Indore, India focused on
            modern web applications and AI-powered systems.
          </p>
          <p>
            His core work spans end-to-end product development—pairing
            responsive <strong>React.js / Next.js</strong> interfaces with{" "}
            <strong>FastAPI / Node.js</strong> APIs, vector retrieval with{" "}
            <strong>Qdrant</strong>, and image preprocessing pipelines with{" "}
            <strong>OpenCV &amp; PyTorch</strong>.
          </p>
          <p className="text-[12px] text-[#5C5852]">
            Explore more on{" "}
            <Link
              href="/projects"
              onClick={onNavigate}
              className="font-medium text-[#9C0D0C] underline underline-offset-2"
            >
              Projects
            </Link>{" "}
            or read engineering notes in{" "}
            <Link
              href="/learnings"
              onClick={onNavigate}
              className="font-medium text-[#9C0D0C] underline underline-offset-2"
            >
              Learnings
            </Link>
            .
          </p>
        </div>
      );

    case "journey":
      return (
        <div className="space-y-2.5">
          <p>Here is Vinayak&apos;s professional experience:</p>
          <ul className="space-y-2 text-[12.5px]">
            <li>
              <strong>• Full-Stack Developer — WeStack AI, Indore</strong>{" "}
              <span className="text-[#6D6A65]">(June 2026 – Present, 6+ months)</span>
              <div className="text-[#52525B] mt-0.5">
                Building full-stack modules in Python, FastAPI, React.js &amp;
                Next.js, REST APIs, database integrations, and KisanScan
                OpenCV/PyTorch grain image workflows.
              </div>
            </li>
            <li>
              <strong>• Cybersecurity Intern — Fortinet</strong>{" "}
              <span className="text-[#6D6A65]">(June 2025 – July 2025)</span>
              <div className="text-[#52525B] mt-0.5">
                Hands-on labs in network security, threat identification, and
                defensive practices; earned FCF and FCA certifications.
              </div>
            </li>
            <li>
              <strong>• Affluence Labs</strong>
              <div className="text-[#52525B] mt-0.5">
                Additional engineering &amp; collaborative project experience.
              </div>
            </li>
          </ul>
        </div>
      );

    case "skills":
      return (
        <div className="space-y-2.5">
          <p>
            Vinayak works across the full stack and applied AI ecosystem:
          </p>
          <div className="space-y-1.5 text-[12.5px]">
            <p>
              <strong>Frontend:</strong> Next.js, React.js, TypeScript,
              JavaScript, Tailwind CSS, HTML5, CSS3
            </p>
            <p>
              <strong>Backend &amp; DB:</strong> Python, FastAPI, Node.js,
              Express.js, PostgreSQL, MongoDB
            </p>
            <p>
              <strong>AI &amp; Vision:</strong> LangChain, RAG pipelines,
              Qdrant, Google GenAI, OpenCV, NumPy, PyTorch, MobileNetV3
            </p>
            <p>
              <strong>Tooling &amp; Deploy:</strong> Git, Vercel, Render
            </p>
          </div>
        </div>
      );

    case "projects":
      return (
        <div className="space-y-2.5">
          <p>Featured &amp; full-stack builds in Vinayak&apos;s portfolio:</p>
          <ul className="space-y-1.5 text-[12.5px]">
            <li>
              <strong>1. AI Chatbot with RAG</strong> — Next.js, FastAPI,
              LangChain, Qdrant &amp; PostgreSQL.
            </li>
            <li>
              <strong>2. KisanScan — Grain Image Analysis</strong> — Python,
              OpenCV, NumPy, PyTorch &amp; MobileNetV3.
            </li>
            <li>
              <strong>3. LumaCare — Skincare E-Commerce</strong> — Next.js,
              React.js, Node.js &amp; MongoDB.
            </li>
            <li>
              <strong>4. AI Interview &amp; Hiring Platform</strong>,{" "}
              <strong>Bookstore Management</strong>,{" "}
              <strong>StayBook</strong>, and{" "}
              <strong>AI Video Studio</strong>.
            </li>
          </ul>
          <p className="pt-0.5">
            <Link
              href="/projects"
              onClick={onNavigate}
              className="inline-flex items-center font-medium text-[#9C0D0C] underline underline-offset-2 text-[12.5px]"
            >
              View all projects →
            </Link>
          </p>
        </div>
      );

    case "rag":
      return (
        <div className="space-y-2.5">
          <p>
            In <strong>AI Chatbot with RAG</strong>, Vinayak contributed to a
            document-based assistant combining semantic retrieval and grounded
            LLM responses.
          </p>
          <p className="text-[12.5px]">
            <strong>Stack:</strong> Next.js, FastAPI, LangChain, Qdrant vector
            database, and PostgreSQL. You can also read his architecture notes
            in{" "}
            <Link
              href="/learnings/beyond-naive-rag-hybrid-retrieval-and-chunking-with-qdrant"
              onClick={onNavigate}
              className="font-medium text-[#9C0D0C] underline underline-offset-2"
            >
              Beyond Naive RAG with Qdrant
            </Link>
            .
          </p>
        </div>
      );

    case "vision":
      return (
        <div className="space-y-2.5">
          <p>
            For <strong>KisanScan — Grain Image Analysis</strong>, Vinayak
            contributed to agricultural grain ROI cropping, normalization,
            annotation dataset preparation, and classification support.
          </p>
          <p className="text-[12.5px]">
            <strong>Stack:</strong> Python, OpenCV, NumPy, PyTorch, and{" "}
            MobileNetV3. Read his deep dive in{" "}
            <Link
              href="/learnings/mobilenetv3-and-opencv-preprocessing-for-grain-vision"
              onClick={onNavigate}
              className="font-medium text-[#9C0D0C] underline underline-offset-2"
            >
              Learnings
            </Link>
            .
          </p>
        </div>
      );

    case "certifications":
      return (
        <div className="space-y-2.5">
          <p>
            Vinayak completed a <strong>Cybersecurity Internship</strong> at{" "}
            <strong>Fortinet</strong> (June – July 2025) and holds{" "}
            <strong>2 Fortinet Certifications</strong>:
          </p>
          <ul className="space-y-1 text-[12.5px]">
            <li>
              • <strong>Fortinet Certified Fundamentals (FCF)</strong>
            </li>
            <li>
              • <strong>Fortinet Certified Associate (FCA)</strong>
            </li>
          </ul>
          <p className="text-[12.5px] text-[#52525B]">
            Plus practical experience applying input validation, dependency
            hygiene, and least-privilege API patterns.
          </p>
        </div>
      );

    case "contact":
      return (
        <div className="space-y-2.5">
          <p>
            Vinayak is open for Full-Stack &amp; AI opportunities. Reach him
            directly:
          </p>
          <ul className="space-y-1 text-[12.5px]">
            <li>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:bhawsarvinayak55@gmail.com"
                className="text-[#9C0D0C] underline underline-offset-2"
              >
                bhawsarvinayak55@gmail.com
              </a>
            </li>
            <li>
              <strong>Links:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/vinayak-bhawsar-65021331b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9C0D0C] underline underline-offset-2"
              >
                LinkedIn
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/vinayak-bhawsar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9C0D0C] underline underline-offset-2"
              >
                GitHub
              </a>{" "}
              ·{" "}
              <a
                href="https://x.com/Vinayakbhawsar_"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9C0D0C] underline underline-offset-2"
              >
                X
              </a>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              href="/contact"
              onClick={onNavigate}
              className="px-3 py-1.5 rounded-full bg-[#141414] text-white text-[11.5px] font-medium hover:bg-[#9C0D0C] transition-colors"
            >
              Schedule / Contact Page
            </Link>
            <a
              href="/Vinayak_Bhawsar_CV.pdf"
              download="Vinayak_Bhawsar_CV.pdf"
              className="px-3 py-1.5 rounded-full bg-white border border-[#E5E2DA] text-[#141414] text-[11.5px] font-medium hover:border-[#9C0D0C] transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-2.5">
          <p>
            I can help you explore <strong>Vinayak Bhawsar&apos;s</strong>{" "}
            experience at <strong>WeStack AI</strong> &amp;{" "}
            <strong>Fortinet</strong>, his <strong>RAG / Full-Stack</strong>{" "}
            projects, tech stack, or how to contact him and download his CV.
          </p>
          <p className="text-[12.5px] text-[#52525B]">
            Try clicking one of the suggested topics below or ask about{" "}
            <strong>RAG</strong>, <strong>KisanScan</strong>,{" "}
            <strong>Skills</strong>, or <strong>Resume</strong>!
          </p>
        </div>
      );
  }
}

export default function VinayakAssistant({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
} = {}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome-msg", sender: "assistant", topic: "welcome" },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const chipsScrollRef = useRef<HTMLDivElement | null>(null);
  const replyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgSeqRef = useRef<number>(0);

  useEffect(() => {
    if (!isOpen) return;
    const container = scrollRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  const pushConversation = (userText: string, resolvedTopic?: TopicKey) => {
    const trimmed = userText.trim();
    if (!trimmed || isTyping) return;

    const topic = resolvedTopic ?? classifyQuestion(trimmed);
    msgSeqRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${msgSeqRef.current}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    replyTimeoutRef.current = setTimeout(() => {
      msgSeqRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${msgSeqRef.current}`,
          sender: "assistant",
          topic,
        },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    const query = inputValue;
    setInputValue("");
    pushConversation(query);
  };

  const handleReset = () => {
    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    setIsTyping(false);
    setMessages([{ id: "welcome-msg", sender: "assistant", topic: "welcome" }]);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <m.section
            key="vinayak-ai-panel"
            aria-label="Vinayak's AI assistant"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="mb-3.5 w-[calc(100vw-2rem)] sm:w-[375px] max-h-[min(80vh,585px)] rounded-2xl bg-white border border-[#E5E2DA] shadow-[0_24px_60px_rgba(0,0,0,0.2)] overflow-hidden flex flex-col"
          >
            {/* Obsidian Header */}
            <header className="bg-[#18181B] text-white px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 shrink-0">
                  <Image
                    src="/vinayak-avatar.jpg"
                    alt="Vinayak Bhawsar"
                    width={40}
                    height={40}
                    unoptimized
                    className="w-10 h-10 rounded-full object-cover object-center border border-white/15"
                  />
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#10B981] border-2 border-[#18181B]"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-semibold leading-tight text-white truncate">
                    Vinayak&apos;s AI
                  </p>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-white/75">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">Online &amp; ready to help</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  aria-label="Close assistant"
                  className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Message Thread */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="ai-scroll-y flex-1 min-h-[240px] overflow-y-auto px-4 py-4 pr-3 space-y-3 bg-white"
            >
              {messages.map((msg) =>
                msg.sender === "user" ? (
                  <div
                    key={msg.id}
                    className="ml-auto max-w-[84%] rounded-2xl rounded-tr-sm bg-[#141414] text-white px-3.5 py-2.5 text-[13px] leading-[1.5]"
                  >
                    {msg.text}
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm bg-[#F4F4F5] text-[#27272A] px-4 py-3.5 text-[13px] sm:text-[13.5px] leading-[1.6]"
                  >
                    <AssistantBubbleContent
                      topic={msg.topic ?? "fallback"}
                      onNavigate={() => setIsOpen(false)}
                    />
                  </div>
                )
              )}

              {isTyping && (
                <div className="mr-auto rounded-2xl rounded-tl-sm bg-[#F4F4F5] px-4 py-3 inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71717A] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71717A] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#71717A] animate-bounce" />
                </div>
              )}
            </div>

            {/* Horizontal Suggested Questions Bar */}
            <div className="border-t border-[#ECE9E1] bg-white px-3.5 pt-2.5 pb-2 shrink-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8980] mb-2">
                Suggested Questions
              </p>
              <div
                ref={chipsScrollRef}
                data-lenis-prevent
                onWheel={(e) => {
                  const el = chipsScrollRef.current;
                  if (!el || e.deltaY === 0) return;
                  el.scrollLeft += e.deltaY;
                }}
                className="ai-scroll-x flex items-center gap-2 overflow-x-auto pb-2"
              >
                {SUGGESTED_QUESTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isTyping}
                    onClick={() => pushConversation(item.prompt, item.id)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E5E2DA] hover:border-[#9C0D0C]/50 hover:bg-[#FAF8F5] text-[12px] font-medium text-[#18181B] shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Prompt Input Bar */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-[#ECE9E1] bg-[#FAF8F5] px-3 py-2.5 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about projects, skills, or CV..."
                aria-label="Ask Vinayak's AI"
                className="flex-1 min-w-0 bg-white border border-[#E5E2DA] rounded-full px-3.5 py-2 text-[12.5px] text-[#141414] placeholder:text-[#9A958C] focus:outline-none focus:border-[#9C0D0C]"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                aria-label="Send message"
                className="w-8.5 h-8.5 rounded-full bg-[#18181B] hover:bg-[#9C0D0C] disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </m.section>
        )}
      </AnimatePresence>

      {/* Circular Obsidian Launcher FAB */}
      <m.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Vinayak's AI chat" : "Open Vinayak's AI chat"}
        className="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#18181B] hover:bg-[#27272A] text-white border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.28)] flex items-center justify-center cursor-pointer transition-colors"
      >
        {isOpen ? (
          <X className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <circle cx="9.2" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="12" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="14.8" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        )}
      </m.button>
    </div>
  );
}
