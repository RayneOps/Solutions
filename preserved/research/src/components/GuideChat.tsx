"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics/client";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What is the RayneOps research initiative?",
  "What are the three capability areas?",
  "Is this a finished product I can buy?",
  "How can my agency take part?",
  "Who is behind RayneOps?",
];

export function GuideChat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    track("guide_open");
    let live = true;
    fetch("/api/guide/status")
      .then((r) => r.json())
      .then((d: { configured: boolean }) => live && setConfigured(d.configured))
      .catch(() => live && setConfigured(false));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError(null);
    setLoading(true);
    track("guide_message", { turn: next.filter((m) => m.role === "user").length });
    try {
      const res = await fetch("/api/guide", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string; code?: string };
      if (!res.ok || !data.reply) {
        if (data.code === "not_configured") setConfigured(false);
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setMessages([...next, { role: "assistant", content: data.reply }]);
      }
    } catch {
      setError("We couldn't reach the guide. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const offline = configured === false;

  return (
    <div className="guide">
      <div className="guide-head">
        <span className="guide-avatar" aria-hidden>R</span>
        <div>
          <strong>Rayne Guide</strong>
          <span>AI assistant · answers about the initiative only</span>
        </div>
        <span className={`guide-status${offline ? " off" : configured ? " on" : ""}`}>
          {configured === null ? "Checking…" : offline ? "Not connected" : "Online"}
        </span>
      </div>

      {offline && (
        <p className="guide-banner" role="status">
          The AI guide is not connected yet, so it cannot answer questions right now. The research questionnaire and
          founding beta pages are fully available.
        </p>
      )}

      <div className="guide-log" ref={log} role="log" aria-live="polite" aria-label="Conversation">
        {messages.length === 0 ? (
          <div className="guide-empty">
            <h2>Ask anything about the initiative.</h2>
            <p>
              I&rsquo;m an AI, so I can be wrong. I only know what this website says, and I won&rsquo;t make up customers,
              statistics or features.
            </p>
            <div className="suggestions">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" disabled={offline || loading} onClick={() => void send(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`bubble ${m.role}`}>
              <span className="bubble-who">{m.role === "user" ? "You" : "Rayne Guide"}</span>
              <p>{m.content}</p>
            </div>
          ))
        )}
        {loading && (
          <div className="bubble assistant" aria-label="Rayne Guide is typing">
            <span className="bubble-who">Rayne Guide</span>
            <p className="typing"><i /><i /><i /></p>
          </div>
        )}
        {error && <p className="form-error" role="alert">{error}</p>}
      </div>

      <form className="guide-input" onSubmit={onSubmit}>
        <label htmlFor="guide-q" className="sr-only">Your question</label>
        <input
          id="guide-q"
          value={input}
          maxLength={800}
          disabled={offline}
          onChange={(e) => setInput(e.target.value)}
          placeholder={offline ? "The guide is not connected yet" : "Ask a question…"}
          autoComplete="off"
        />
        <button className="button-primary" type="submit" disabled={offline || loading || !input.trim()}>
          Send <span aria-hidden>↗</span>
        </button>
      </form>
      {messages.length > 0 && (
        <button type="button" className="link-button guide-reset" onClick={() => { setMessages([]); setError(null); }}>
          Clear conversation
        </button>
      )}
    </div>
  );
}
