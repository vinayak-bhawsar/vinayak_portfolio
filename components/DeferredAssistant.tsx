"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const VinayakAssistant = dynamic(() => import("./VinayakAssistant"), {
  ssr: false,
});

export default function DeferredAssistant() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 1200,
      });
      return () => window.cancelIdleCallback(id);
    }
    const t = globalThis.setTimeout(() => setReady(true), 400);
    return () => globalThis.clearTimeout(t);
  }, []);

  if (!ready) return null;
  return <VinayakAssistant />;
}
