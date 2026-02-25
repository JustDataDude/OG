"use client";

import { useState, useRef, useCallback } from "react";
import { OG92_NAME } from "@/lib/og92";

type Message = { role: "user" | "assistant"; content: string };

/** Strip markdown asterisks/underscores so TTS doesn't read "*long*" as "asterisk long asterisk". */
function stripMarkdownForSpeech(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(new RegExp("__([^_]+)__", "g"), "$1")
    .replace(new RegExp("_([^_]+)_", "g"), "$1")
    .replace(/\*+/g, "")
    .trim();
}

export default function OGChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, []);

  const speak = useCallback(async (text: string, id: number) => {
    if (playingId !== null) return;
    setPlayingId(id);
    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Voice unavailable");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      await audio.play();
      audio.onended = () => {
        URL.revokeObjectURL(url);
        setPlayingId(null);
      };
    } catch {
      setError("Could not play voice");
      setPlayingId(null);
    }
  }, [playingId]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError(null);
    setLoading(true);
    scrollToBottom();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? "Could not reach OG. Is Ollama running?");
        setLoading(false);
        return;
      }

      const content = data.content ?? "";
      const assistantMessage: Message = { role: "assistant", content };
      const newMessageIndex = messages.length + 1; // index of new msg after append (user + assistant)
      setMessages((prev) => [...prev, assistantMessage]);
      scrollToBottom();
      setLoading(false);

      if (content) speak(stripMarkdownForSpeech(content), newMessageIndex);
    } catch {
      setError("Could not reach OG. Is Ollama running?");
      setLoading(false);
    }
  }, [input, loading, messages, scrollToBottom, speak]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card overflow-hidden flex flex-col">
        <div
          ref={listRef}
          className="min-h-[200px] max-h-[40vh] sm:max-h-[420px] overflow-y-auto overflow-x-hidden p-4 space-y-4 bg-parchment/30 overscroll-behavior-contain"
        >
          {messages.length === 0 && (
            <p className="text-charcoal/60 text-center py-8 text-sm">
              Say something to {OG92_NAME}. He&apos;ll reply and you can hear his voice.
            </p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                  m.role === "user"
                    ? "bg-gold text-white"
                    : "bg-white border border-sky/20 shadow-soft"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
                {m.role === "assistant" && m.content && (
                  <button
                    type="button"
                    onClick={() => speak(stripMarkdownForSpeech(m.content), i)}
                    disabled={playingId !== null}
                    className="mt-2 min-h-[44px] min-w-[44px] -ml-2 pl-2 pr-3 py-2 text-xs text-sky hover:underline focus-ring rounded disabled:opacity-50 inline-flex items-center"
                  >
                    {playingId === i ? "Playing…" : "🔊 Hear OG"}
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-sky/20 rounded-2xl px-4 py-2.5 text-charcoal/60 text-sm">
                {OG92_NAME} is typing…
              </div>
            </div>
          )}
        </div>
        {error && (
          <p className="px-4 py-2 text-sm text-coral bg-coral/10 border-t border-coral/20">
            {error}
          </p>
        )}
        <div
          className="p-4 border-t border-charcoal/10 flex flex-col sm:flex-row gap-3"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0))" }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder={`Message ${OG92_NAME}…`}
            className="flex-1 min-h-[44px] px-4 py-3 rounded-xl border-2 border-charcoal/10 bg-white text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 focus:shadow-[0_0_0_4px_rgba(255,159,67,0.15)] text-base transition-shadow duration-200 touch-manipulation"
            disabled={loading}
            aria-label="Chat message"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={send}
            disabled={loading || !input.trim()}
            className="btn-primary shrink-0 w-full sm:w-auto min-h-[44px] touch-manipulation"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
