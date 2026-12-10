import React from "react";
import type { ProjectItem } from "./ProjectCard";
import {
  BookingPlatformVisual,
  BookstoreVisual,
  GrainVisionVisual,
  InterviewPlatformVisual,
  LumaCareVisual,
  RagChatbotVisual,
} from "./ProjectVisuals";

export interface AdditionalBuildItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  href: string;
  badge?: string;
}

export const SHOWCASE_PROJECTS: ProjectItem[] = [
  {
    id: "ai-chatbot-rag",
    title: "AI Chatbot with RAG",
    category: "Professional Contribution",
    description:
      "Contributed to a document-based AI chatbot with semantic retrieval and LLM-powered responses.",
    technologies: ["Next.js", "FastAPI", "LangChain", "Qdrant", "PostgreSQL"],
    visual: <RagChatbotVisual />,
    href: "https://chat-bot-three-topaz.vercel.app",
  },
  {
    id: "lumacare-skincare-ecommerce",
    title: "LumaCare — Skincare E-Commerce",
    category: "Full-Stack E-Commerce",
    description:
      "Developed a modern skincare e-commerce platform featuring curated product rituals, gift sets, search, and AI skin analysis workflows.",
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB"],
    visual: <LumaCareVisual />,
  },
  {
    id: "kisanscan-grain-analysis",
    title: "KisanScan — Grain Image Analysis",
    category: "Client Project",
    description:
      "Contributed to agricultural grain image analysis, image preprocessing, dataset preparation and classification workflows.",
    technologies: ["Python", "OpenCV", "NumPy", "PyTorch", "MobileNetV3"],
    visual: <GrainVisionVisual />,
  },
  {
    id: "interview-ai-hiring",
    title: "AI Interview & Hiring Platform",
    category: "Full-Stack AI Application",
    description:
      "Full-stack AI interview preparation and candidate assessment platform featuring PDF resume parsing, Gemini-powered interview insights, and downloadable reports.",
    technologies: ["React", "Express.js", "MongoDB", "Google GenAI", "Puppeteer"],
    visual: <InterviewPlatformVisual />,
    href: "https://interview-ai-yt-main-gamma.vercel.app",
  },
  {
    id: "bookstore-management",
    title: "Bookstore Management",
    category: "Academic Project",
    description:
      "Developed a full-stack bookstore application with responsive React components, REST APIs, and MongoDB integration.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    visual: <BookstoreVisual />,
    href: "https://github.com/vinayak-bhawsar/bookStoreApp-master",
  },
  {
    id: "booking-platform",
    title: "StayBook — Booking Platform",
    category: "Full-Stack Web Application",
    description:
      "Full-stack reservation and stay booking platform featuring interactive date-range selection, search filtering, and backend API integration.",
    technologies: ["React", "Node.js", "Axios", "React Router"],
    visual: <BookingPlatformVisual />,
    href: "https://booking-platform-frontend-green.vercel.app",
  },
];

export const ADDITIONAL_BUILDS: AdditionalBuildItem[] = [
  {
    id: "ai-video-studio",
    title: "AI Video Studio",
    description:
      "Full-stack AI video studio platform pairing a Next.js and Redux Toolkit frontend with a FastAPI, PostgreSQL, S3, and Google GenAI backend.",
    technologies: ["Next.js", "Redux Toolkit", "FastAPI", "PostgreSQL", "Google GenAI"],
    href: "https://github.com/vinayak-bhawsar/ai-studio",
  },
  {
    id: "reflect-journal-app",
    title: "Reflect — Journal App",
    description:
      "Full-stack journaling application built with Next.js, Prisma ORM, Clerk authentication, Arcjet security, rich-text editing, and Recharts analytics.",
    technologies: ["Next.js", "Prisma", "Clerk", "Tailwind CSS", "Recharts"],
    href: "https://github.com/vinayak-bhawsar/journal-app-main",
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    description:
      "Modular JavaScript hospital management system organizing frontend care workflows and backend REST APIs for patients and appointments.",
    technologies: ["JavaScript", "Node.js", "Express.js", "React"],
    href: "https://github.com/vinayak-bhawsar/hospital-system",
  },
  {
    id: "matchbox-ecommerce",
    title: "Matchbox — E-Commerce Storefront",
    description:
      "Responsive modern storefront built with React, Vite, Tailwind CSS, React Router navigation, and Framer Motion transitions.",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    href: "https://github.com/vinayak-bhawsar/E-commerce-Website",
  },
];
