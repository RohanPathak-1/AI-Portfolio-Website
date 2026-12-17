"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";

const measurementId = "G-Y4HX06YBVY";
const storageKey = "analytics-consent";

export function AnalyticsConsent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pagePath = `${pathname}${searchParams.size ? `?${searchParams}` : ""}`;
  const [choice, setChoice] = useState<"accepted" | "declined" | null>(null);
  const [ready, setReady] = useState(false);
  const [tagReady, setTagReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = localStorage.getItem(storageKey);
      setChoice(saved === "accepted" || saved === "declined" ? saved : null);
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reopen = () => setChoice(null);
    window.addEventListener("reopen-analytics-consent", reopen);
    return () => window.removeEventListener("reopen-analytics-consent", reopen);
  }, []);

  useEffect(() => {
    if (choice !== "accepted" || !tagReady || typeof window.gtag !== "function") return;
    window.gtag("event", "page_view", { page_path: pagePath, page_location: window.location.href, send_to: measurementId });
  }, [choice, pagePath, tagReady]);

  function choose(value: "accepted" | "declined") {
    localStorage.setItem(storageKey, value);
    if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: value === "accepted" ? "granted" : "denied" });
    setChoice(value);
  }

  return <>
    {choice === "accepted" && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive" onReady={() => setTagReady(true)}>{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function(){window.dataLayer.push(arguments)};
        window.gtag('consent', 'default', { analytics_storage: 'granted' });
        window.gtag('js', new Date());
        window.gtag('config', '${measurementId}', { send_page_view: false });
      `}</Script>
    </>}
    {ready && choice === null && <div className="analytics-consent" role="region" aria-label="Analytics privacy choice">
      <p>May I use Google Analytics to understand visits and improve this website? You can decline and still use every page.</p>
      <div><button type="button" onClick={() => choose("declined")}>Decline</button><button type="button" onClick={() => choose("accepted")}>Accept analytics</button></div>
    </div>}
  </>;
}

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}
