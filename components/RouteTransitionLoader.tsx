"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import RouteLoadingOverlay from "./RouteLoadingOverlay";

const SHOW_DELAY_MS = 80;
const MAX_LOADING_MS = 15000;

export default function RouteTransitionLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const currentRoute = search ? `${pathname}?${search}` : pathname;

  const [pendingFromRoute, setPendingFromRoute] = useState<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);

  const currentRouteRef = useRef(currentRoute);
  const showTimerRef = useRef<number | null>(null);
  const timeoutTimerRef = useRef<number | null>(null);

  useEffect(() => {
    currentRouteRef.current = currentRoute;
  }, [currentRoute]);

  const clearTimers = () => {
    if (showTimerRef.current !== null) {
      window.clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (timeoutTimerRef.current !== null) {
      window.clearTimeout(timeoutTimerRef.current);
      timeoutTimerRef.current = null;
    }
  };

  useEffect(() => {
    const startPending = () => {
      clearTimers();
      setShowOverlay(false);
      setPendingFromRoute(currentRouteRef.current);

      showTimerRef.current = window.setTimeout(() => {
        setShowOverlay(true);
      }, SHOW_DELAY_MS);

      timeoutTimerRef.current = window.setTimeout(() => {
        setPendingFromRoute(null);
        setShowOverlay(false);
      }, MAX_LOADING_MS);
    };

    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      if (
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let targetUrl: URL;
      try {
        targetUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;

      const targetRoute = `${targetUrl.pathname}${targetUrl.search}`;
      if (targetRoute === currentRouteRef.current) return;

      startPending();
    };

    const handlePopState = () => {
      const targetRoute = `${window.location.pathname}${window.location.search}`;
      if (targetRoute !== currentRouteRef.current) {
        startPending();
      }
    };

    const handlePageHide = () => {
      clearTimers();
      setPendingFromRoute(null);
      setShowOverlay(false);
    };

    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("pagehide", handlePageHide);

    return () => {
      clearTimers();
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, []);

  const isNavigating =
    pendingFromRoute !== null && pendingFromRoute === currentRoute;
  const visible = isNavigating && showOverlay;

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="route-transition-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="fixed inset-0 z-[9000]"
        >
          <RouteLoadingOverlay />
        </m.div>
      )}
    </AnimatePresence>
  );
}
