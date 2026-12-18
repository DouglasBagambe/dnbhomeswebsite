"use client";

import { useEffect, useState } from "react";
import { Share, X } from "lucide-react";

const DISMISSED = "homes-ios-install-dismissed";

/** Registers the service worker and, on iPhone Safari, explains how to
 *  install Homes, since iOS has no install prompt of its own. */
export function Pwa() {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    const ua = navigator.userAgent;
    const ios = /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try { dismissed = localStorage.getItem(DISMISSED) === "1"; } catch { /* private mode */ }
    if (ios && safari && !standalone && !dismissed) {
      const timer = window.setTimeout(() => setShowHint(true), 4000);
      return () => window.clearTimeout(timer);
    }
  }, []);

  if (!showHint) return null;
  const dismiss = () => {
    setShowHint(false);
    try { localStorage.setItem(DISMISSED, "1"); } catch { /* ignore */ }
  };
  return (
    <div className="install-hint" role="dialog" aria-label="Install Homes">
      <img src="/brand/homes-apple-touch-180.png" alt="" width={44} height={44} />
      <p><strong>Get the Homes app</strong>Tap <Share size={15} aria-label="Share" /> then <b>Add to Home Screen</b>.</p>
      <button type="button" onClick={dismiss} aria-label="Dismiss"><X size={18} /></button>
    </div>
  );
}
