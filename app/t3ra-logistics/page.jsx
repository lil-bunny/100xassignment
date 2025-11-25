"use client";

import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1..1
      document.documentElement.style.setProperty("--mx", String(x));
      document.documentElement.style.setProperty("--my", String(y));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <main className="viewport">
      <div className="grain" aria-hidden />

      <section className="center">
        <h1 className="hero" aria-label="welcome to T3RA logistics AI">
          {"welcome to T3RA logistics AI".split("").map((ch, i) =>
            ch === " " ? (
              <span key={i} className="spacer" />
            ) : (
              <span key={i} className="char" style={{ "--i": i }}>{ch}</span>
            )
          )}
        </h1>
        <p className="subtitle">talk to me</p>
      </section>

      <div id="talk-widget" aria-label="Voice assistant">
        <span className="widget-arrow" aria-hidden>
          <svg viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wgrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c5cff"/>
                <stop offset="60%" stopColor="#66e0ff"/>
                <stop offset="100%" stopColor="#49f08a"/>
              </linearGradient>
            </defs>
            <path className="draw" d="M8 16 C 46 26, 94 46, 128 88" fill="none" stroke="url(#wgrad)" strokeWidth="4" strokeLinecap="round" />
            <polyline points="112,86 128,88 126,72" fill="none" stroke="url(#wgrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <elevenlabs-convai agent-id="agent_9501kaws62wke28b928gym7fkvna"></elevenlabs-convai>
        <script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>
      </div>
    </main>
  );
}
