"use client";

export function AnalyticsPrivacyChoice() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("reopen-analytics-consent"))}>Change analytics choice</button>;
}
