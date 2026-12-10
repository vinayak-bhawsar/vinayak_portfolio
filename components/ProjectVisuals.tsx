import React from "react";
import Image from "next/image";
import { LogIn } from "lucide-react";

export function RagChatbotVisual() {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none text-white flex flex-col justify-between"
      style={{
        containerType: "inline-size",
        background:
          "linear-gradient(180deg, #110F16 0%, #15121B 48%, #221D29 100%)",
      }}
      role="img"
      aria-label="AI Chatbot with RAG SaaS homepage preview"
    >
      {/* Top Hero Header & Copy */}
      <div className="relative z-20 flex flex-col items-center shrink-0">
        {/* Top Pill Navbar */}
        <div
          className="flex items-center justify-between rounded-full border border-white/10 bg-[#17151E]/95"
          style={{
            width: "86%",
            marginTop: "1.6cqw",
            padding: "0.75cqw 1.6cqw",
          }}
        >
          <div className="flex items-center" style={{ gap: "0.9cqw" }}>
            <span
              className="rounded-md bg-[#C4B5FD] text-[#17151E] font-bold flex items-center justify-center"
              style={{ width: "2.4cqw", height: "2.4cqw", fontSize: "1.4cqw" }}
            >
              M
            </span>
            <span className="font-semibold tracking-tight" style={{ fontSize: "1.8cqw" }}>
              Moco AI
            </span>
          </div>

          <div
            className="flex items-center text-white/65"
            style={{ gap: "2.2cqw", fontSize: "1.5cqw" }}
          >
            <span
              className="text-white font-medium bg-white/10 rounded-full"
              style={{ padding: "0.25cqw 1.1cqw" }}
            >
              Home
            </span>
            <span>Features</span>
            <span>Use Cases</span>
            <span>Pricing</span>
          </div>

          <span
            className="rounded-full border border-white/15 bg-white/5 text-white/85"
            style={{ padding: "0.45cqw 1.4cqw", fontSize: "1.45cqw" }}
          >
            Try it Free
          </span>
        </div>

        {/* Crisp Vector Serif Hero Headline + Email CTA */}
        <div
          className="flex flex-col items-center text-center"
          style={{ marginTop: "1.5cqw", padding: "0 5cqw" }}
        >
          <h4
            className="font-serif font-normal text-white leading-[1.1] tracking-[-0.015em]"
            style={{ fontSize: "3.9cqw" }}
          >
            Instantly Engage Customers
            <br />
            with Smart AI Chatbots
          </h4>

          <p
            className="text-white/65 leading-[1.35]"
            style={{ marginTop: "0.75cqw", fontSize: "1.45cqw", maxWidth: "54cqw" }}
          >
            Automate conversations, retrieve answers from documents, and provide
            24/7 support with one intelligent RAG platform.
          </p>

          {/* Pill Input + CTA */}
          <div
            className="flex items-center justify-between rounded-full border border-white/25 bg-[#14121A]/95"
            style={{
              marginTop: "1.2cqw",
              width: "39cqw",
              padding: "0.35cqw 0.35cqw 0.35cqw 1.7cqw",
            }}
          >
            <span className="text-white/50" style={{ fontSize: "1.4cqw" }}>
              Enter your business email
            </span>
            <span
              className="rounded-full bg-[#C4B5FD] text-[#14121A] font-semibold"
              style={{ padding: "0.6cqw 1.6cqw", fontSize: "1.4cqw" }}
            >
              Get your AI Agent
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Real Photo in Exact Aspect Ratio (Never Crops Head) + Crisp Vector Bubbles */}
      <div className="relative z-10 w-full flex justify-center items-end shrink-0">
        <div
          className="relative"
          style={{
            width: "53.6cqw",
            height: "32.75cqw",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <Image
            src="/projects/rag-woman.webp"
            alt="AI Chatbot user portrait"
            fill
            unoptimized
            fetchPriority="low"
            sizes="(max-width: 768px) 60vw, 22vw"
            className="object-contain object-bottom"
          />

          {/* Top subtle fade into hero */}
          <div
            className="absolute inset-x-0 top-0 h-[16%] pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, #15121B 0%, transparent 100%)",
            }}
          />

          {/* Crisp Vector Chat Bubble 1 (Left - Moco AI) */}
          <div
            className="absolute bg-[#0B0A0F] border border-white/15 rounded-md shadow-xl"
            style={{ left: "6%", top: "63%", width: "36%", padding: "0.85cqw 1.1cqw" }}
          >
            <p className="text-[#C4B5FD] font-semibold leading-none" style={{ fontSize: "1.25cqw" }}>
              Moco AI
            </p>
            <p className="text-white/95 leading-[1.25]" style={{ fontSize: "1.25cqw", marginTop: "0.3cqw" }}>
              Hi! You can retrieve policy details in seconds.
            </p>
          </div>

          {/* Crisp Vector Chat Bubble 2 (Right Top - User) */}
          <div
            className="absolute bg-[#0B0A0F] border border-white/15 rounded-md shadow-xl"
            style={{ left: "57%", top: "43%", width: "36%", padding: "0.85cqw 1.1cqw" }}
          >
            <p className="text-white/60 font-medium leading-none" style={{ fontSize: "1.2cqw" }}>
              User
            </p>
            <p className="text-white/95 leading-[1.25]" style={{ fontSize: "1.25cqw", marginTop: "0.3cqw" }}>
              How does semantic search answer queries?
            </p>
          </div>

          {/* Crisp Vector Chat Bubble 3 (Right Bottom - User) */}
          <div
            className="absolute bg-[#0B0A0F] border border-white/15 rounded-md shadow-xl"
            style={{ left: "54%", top: "79%", width: "38%", padding: "0.8cqw 1.1cqw" }}
          >
            <p className="text-white/95 leading-[1.2]" style={{ fontSize: "1.25cqw" }}>
              That&apos;s what I needed! Thanks
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LumaCareVisual() {
  return (
    <div className="relative w-full h-full bg-[#3A0813]">
      <Image
        src="/projects/lumacare-hd.webp"
        alt="LumaCare skincare e-commerce storefront homepage preview"
        fill
        unoptimized
        fetchPriority="low"
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-top"
      />
    </div>
  );
}

export function GrainVisionVisual() {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none text-[#141414] flex flex-col bg-[#F7F5EE]"
      style={{ containerType: "inline-size" }}
      role="img"
      aria-label="KisanScan grain image analysis homepage preview"
    >
      {/* Crisp Top Navbar */}
      <div
        className="relative z-20 flex items-center justify-between bg-[#F7F5EE] border-b border-[#E5E2D8] shrink-0"
        style={{ padding: "1.6cqw 3.8cqw" }}
      >
        <div className="flex items-center" style={{ gap: "0.8cqw" }}>
          <span className="font-bold tracking-tight text-[#141414]" style={{ fontSize: "2.3cqw" }}>
            Kisan<span className="text-[#14532D]">Scan</span>
          </span>
        </div>

        <div
          className="flex items-center text-[#525252] font-medium"
          style={{ gap: "2.4cqw", fontSize: "1.6cqw" }}
        >
          <span>Measurement scope</span>
          <span>Capabilities</span>
          <span>How it works</span>
        </div>

        <div className="flex items-center" style={{ gap: "1cqw" }}>
          <span
            className="rounded border border-[#D4D4D0] bg-white text-[#14532D] font-semibold"
            style={{ padding: "0.45cqw 1.1cqw", fontSize: "1.45cqw" }}
          >
            English
          </span>
          <span
            className="inline-flex items-center rounded bg-[#14532D] text-white font-semibold"
            style={{ gap: "0.6cqw", padding: "0.55cqw 1.4cqw", fontSize: "1.5cqw" }}
          >
            <LogIn style={{ width: "1.6cqw", height: "1.6cqw" }} aria-hidden="true" />
            Login
          </span>
        </div>
      </div>

      {/* Split Hero: Vector Typography Left + Clean Grain Plate & Vector Callouts Right */}
      <div className="relative flex-1 grid grid-cols-[0.94fr_1.06fr] min-h-0">
        {/* Left Hero Typography */}
        <div
          className="relative z-10 flex flex-col justify-center"
          style={{ padding: "2.5cqw 2cqw 2.5cqw 3.8cqw" }}
        >
          <div className="flex items-center" style={{ gap: "1cqw" }}>
            <span className="bg-[#14532D]/50 inline-block" style={{ width: "2.4cqw", height: "1px" }} />
            <span
              className="font-semibold tracking-[0.14em] uppercase text-[#14532D]"
              style={{ fontSize: "1.35cqw" }}
            >
              Computer Vision for Mandis
            </span>
          </div>

          <h4
            className="font-bold tracking-[-0.025em] leading-[1.06] text-[#141414]"
            style={{ marginTop: "1.6cqw", fontSize: "5.2cqw" }}
          >
            See the sample.
            <br />
            <span className="text-[#14532D]">Know the quality.</span>
          </h4>

          <p
            className="text-[#525252] leading-[1.45]"
            style={{ marginTop: "1.6cqw", fontSize: "1.75cqw" }}
          >
            Turn one controlled pulse-sample photograph into clear visual
            evidence about count, relative size, and surface quality.
          </p>

          <div className="flex items-center" style={{ marginTop: "2.4cqw", gap: "1.8cqw" }}>
            <span
              className="rounded-md bg-[#14532D] text-white font-semibold tracking-wider uppercase"
              style={{ padding: "1.1cqw 2cqw", fontSize: "1.55cqw" }}
            >
              Scan a Sample
            </span>
            <span
              className="text-[#14532D] font-semibold"
              style={{ fontSize: "1.6cqw" }}
            >
              See how it works ↓
            </span>
          </div>
        </div>

        {/* Right Grain Sample Plate + Crisp Vector Callout Overlays */}
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src="/projects/kisanscan-plate.webp"
            alt="Pulse and grain sample plate prepared for computer vision inspection"
            fill
            unoptimized
            fetchPriority="low"
            sizes="(max-width: 768px) 55vw, 24vw"
            className="object-cover object-center"
          />

          {/* Crisp Vector Card 01 */}
          <div
            className="absolute bg-white/95 border-l-2 border-[#D97706] shadow-md"
            style={{ top: "24%", left: "1%", padding: "0.85cqw 1.3cqw", width: "26%" }}
          >
            <p className="font-semibold text-[#141414] leading-none" style={{ fontSize: "1.45cqw" }}>
              <span className="text-[#D97706]" style={{ marginRight: "0.5cqw" }}>01</span>
              COUNT
            </p>
            <p className="text-[#6E6A63] leading-none" style={{ fontSize: "1.25cqw", marginTop: "0.45cqw" }}>
              Visible grains
            </p>
          </div>

          {/* Crisp Vector Card 02 */}
          <div
            className="absolute bg-white/95 border-l-2 border-[#D97706] shadow-md"
            style={{ top: "13%", right: "4%", padding: "0.85cqw 1.3cqw", width: "29%" }}
          >
            <p className="font-semibold text-[#141414] leading-none" style={{ fontSize: "1.45cqw" }}>
              <span className="text-[#D97706]" style={{ marginRight: "0.5cqw" }}>02</span>
              SIZE
            </p>
            <p className="text-[#6E6A63] leading-none" style={{ fontSize: "1.25cqw", marginTop: "0.45cqw" }}>
              Relative to sample
            </p>
          </div>

          {/* Crisp Vector Card 03 */}
          <div
            className="absolute bg-white/95 border-l-2 border-[#14532D] shadow-md"
            style={{ bottom: "9%", right: "3%", padding: "0.85cqw 1.3cqw", width: "28%" }}
          >
            <p className="font-semibold text-[#141414] leading-none" style={{ fontSize: "1.45cqw" }}>
              <span className="text-[#14532D]" style={{ marginRight: "0.5cqw" }}>03</span>
              SURFACE
            </p>
            <p className="text-[#6E6A63] leading-none" style={{ fontSize: "1.25cqw", marginTop: "0.45cqw" }}>
              Visual outliers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookstoreVisual() {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none bg-[#FAF8F5]"
      role="img"
      aria-label="Bookstore Management web application homepage preview"
    >
      <Image
        src="/projects/bookstore-real.jpg"
        alt="Bookstore Management web application homepage interface"
        fill
        unoptimized
        fetchPriority="low"
        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 31vw"
        className="object-cover object-center"
      />
    </div>
  );
}

export function InterviewPlatformVisual() {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none bg-[#FDF6EC]"
      role="img"
      aria-label="HireFlow AI Interview and Hiring Platform homepage preview"
    >
      <Image
        src="/projects/hireflow-real.webp"
        alt="HireFlow AI-Powered Hiring Platform homepage interface"
        fill
        unoptimized
        fetchPriority="low"
        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 31vw"
        className="object-cover object-center"
      />
    </div>
  );
}

export function BookingPlatformVisual() {
  return (
    <div
      className="relative w-full h-full overflow-hidden select-none bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between"
      style={{ containerType: "inline-size" }}
      role="img"
      aria-label="Booking Platform stay reservation web application preview"
    >
      {/* Top Indigo Header */}
      <div
        className="bg-[#003580] text-white flex flex-col justify-between"
        style={{ padding: "2.1cqw 3.8cqw 3.2cqw" }}
      >
        <div className="flex items-center justify-between">
          <span className="font-bold tracking-tight" style={{ fontSize: "2.4cqw" }}>
            StayBook.
          </span>
          <div className="flex items-center" style={{ gap: "1.6cqw", fontSize: "1.45cqw" }}>
            <span className="rounded-full border border-white/40 px-2.5 py-0.5">Stays</span>
            <span className="text-white/80">Explore</span>
            <span
              className="bg-white text-[#003580] font-semibold rounded-md"
              style={{ padding: "0.45cqw 1.4cqw" }}
            >
              Sign in
            </span>
          </div>
        </div>

        <div style={{ marginTop: "2cqw" }}>
          <h4 className="font-bold tracking-tight leading-tight" style={{ fontSize: "3.4cqw" }}>
            Find your next stay
          </h4>
          <p className="text-white/80" style={{ fontSize: "1.65cqw", marginTop: "0.6cqw" }}>
            Compare stays, dates &amp; availability in seconds.
          </p>
        </div>
      </div>

      {/* Search Bar Overlapping Header */}
      <div
        className="relative z-10 mx-auto bg-white border-2 border-[#FEBB02] rounded-lg shadow-md grid grid-cols-[1.2fr_1.1fr_0.75fr] items-center"
        style={{
          width: "90%",
          marginTop: "-2.2cqw",
          padding: "0.9cqw 1.2cqw",
          gap: "1cqw",
          fontSize: "1.45cqw",
        }}
      >
        <span className="text-[#334155] font-medium truncate">Where are you going?</span>
        <span className="text-[#64748B] border-l border-[#E2E8F0] pl-2 truncate">Check-in · Check-out</span>
        <span
          className="bg-[#0071C2] text-white font-semibold rounded text-center"
          style={{ padding: "0.7cqw 1cqw" }}
        >
          Search
        </span>
      </div>

      {/* Property Preview Cards */}
      <div
        className="grid grid-cols-3 flex-1 items-center"
        style={{ padding: "1.6cqw 3.8cqw 2.4cqw", gap: "1.8cqw" }}
      >
        {[
          { city: "Hotels", count: "Curated rooms", bg: "#DBEAFE", accent: "#1D4ED8" },
          { city: "Resorts", count: "Flexible dates", bg: "#E0E7FF", accent: "#4338CA" },
          { city: "Villas", count: "Instant booking", bg: "#DCFCE7", accent: "#15803D" },
        ].map((card) => (
          <div
            key={card.city}
            className="rounded-lg border border-[#E2E8F0] bg-white overflow-hidden shadow-xs"
            style={{ padding: "1.1cqw" }}
          >
            <div
              className="rounded-md w-full"
              style={{ height: "6.4cqw", backgroundColor: card.bg }}
            />
            <p className="font-semibold text-[#0F172A] leading-none" style={{ fontSize: "1.65cqw", marginTop: "1cqw" }}>
              {card.city}
            </p>
            <p className="leading-none" style={{ fontSize: "1.25cqw", marginTop: "0.45cqw", color: card.accent }}>
              {card.count}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
