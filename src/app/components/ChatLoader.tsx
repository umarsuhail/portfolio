"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ChatBot = dynamic(() => import("../chatbot/ChatBot"), { ssr: false });

/** Loads the chat assistant on the first interaction, or when something asks to open it. */
export default function ChatLoader() {
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState<{ type: string; detail: unknown } | null>(null);

  useEffect(() => {
    if (ready) return;
    const load = () => setReady(true);
    const openers = ["open-portfolio-chat", "open-help", "submit-faq"];
    const remember = (e: Event) => {
      setPending({ type: e.type, detail: (e as CustomEvent).detail });
      setReady(true);
    };
    const passive = { passive: true } as const;
    window.addEventListener("pointerdown", load, passive);
    window.addEventListener("scroll", load, passive);
    window.addEventListener("keydown", load);
    openers.forEach((t) => window.addEventListener(t, remember));
    return () => {
      window.removeEventListener("pointerdown", load);
      window.removeEventListener("scroll", load);
      window.removeEventListener("keydown", load);
      openers.forEach((t) => window.removeEventListener(t, remember));
    };
  }, [ready]);

  // Replay an "open" request that arrived before the chat had loaded.
  useEffect(() => {
    if (!ready || !pending) return;
    const id = window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent(pending.type, { detail: pending.detail }));
      setPending(null);
    }, 600);
    return () => window.clearTimeout(id);
  }, [ready, pending]);

  return ready ? <ChatBot /> : null;
}
