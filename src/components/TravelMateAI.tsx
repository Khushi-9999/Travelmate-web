/**
 * TravelMate AI — floating travel-assistant chat widget with voice input & speech output.
 *
 * Features:
 * - Direct answers for Distances, Routes, Travel Time, Budgets, Attractions, Hotels, Food
 * - 🎤 Microphone voice input with visual active listening state & start/stop toggle
 * - 🔊 Text-to-speech voice assistant: Auto-voice playback + per-message Read Aloud / Stop controls
 * - Graceful fallback when Web Speech API is not supported in the browser
 */

import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, ExternalLink, Mic, MicOff, Send, Sparkles, Volume2, VolumeX, X, Square, Play } from "lucide-react";
import { getTravelMateReply, STARTERS, type AIMessageBlock, type AIReply } from "@/lib/travelAI";

interface ChatMsg {
  id: number;
  role: "user" | "ai";
  text?: string;
  blocks?: AIMessageBlock[];
  suggestions?: string[];
  spokenText?: string;
}

let uid = 1;

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;
type SpeechRecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
};

function supportSpeechRecognition(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w["SpeechRecognition"] || w["webkitSpeechRecognition"]);
}

function supportSpeechSynthesis(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Clean markdown symbols, asterisks, URLs, and currency format for natural sounding speech.
 */
function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/₹\s*([\d,]+)/g, "$1 rupees")
    .replace(/\b(\d+)\s*km\b/gi, "$1 kilometers")
    .replace(/\b(\d+)\s*hrs?\b/gi, "$1 hours")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[•#—_]/g, " ")
    .replace(/(\n\s*)+/g, ". ")
    .trim();
}

export function TravelMateAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    {
      id: 0,
      role: "ai",
      text: "Namaste! I'm TravelMate AI 🧭 Ask me anything specific: distances (e.g. 'Kanpur to Varanasi'), routes, travel times, budgets, hotels, food, or attractions across India.",
      suggestions: STARTERS,
      spokenText: "Namaste! I am TravelMate AI. Ask me about distances, routes, travel times, budgets, food, or attractions anywhere in India.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const [listening, setListening] = useState(false);
  const [micSupported] = useState(supportSpeechRecognition);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [ttsSupported] = useState(supportSpeechSynthesis);
  const [speakingMsgId, setSpeakingMsgId] = useState<number | null>(null);

  // Play audio aloud
  const ttsSpeak = (text: string, msgId?: number) => {
    if (!supportSpeechSynthesis()) return;
    try {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      if (!text.trim()) return;

      const cleanText = sanitizeForSpeech(text);
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = "en-IN";
      utter.rate = 1.0;
      utter.pitch = 1.0;

      utter.onstart = () => {
        if (msgId !== undefined) setSpeakingMsgId(msgId);
      };
      utter.onend = () => {
        setSpeakingMsgId(null);
      };
      utter.onerror = () => {
        setSpeakingMsgId(null);
      };

      window.speechSynthesis.speak(utter);
    } catch {
      setSpeakingMsgId(null);
    }
  };

  const stopSpeaking = () => {
    try {
      if (supportSpeechSynthesis()) {
        window.speechSynthesis.cancel();
      }
    } catch {
      /* noop */
    }
    setSpeakingMsgId(null);
  };

  const toggleMsgSpeech = (msg: ChatMsg) => {
    if (speakingMsgId === msg.id) {
      stopSpeaking();
      return;
    }

    let textToSpeak = msg.spokenText || msg.text || "";
    if (!textToSpeak && msg.blocks) {
      const parts: string[] = [];
      for (const b of msg.blocks) {
        if (b.type === "text") parts.push(b.text);
        if (b.type === "list") parts.push(b.items.join(". "));
        if (b.type === "budget" && b.total) parts.push(b.total);
      }
      textToSpeak = parts.join(". ");
    }

    if (textToSpeak) {
      ttsSpeak(textToSpeak, msg.id);
    }
  };

  const toggleMic = () => {
    if (listening) {
      stopListening();
      return;
    }
    if (!micSupported) return;
    stopSpeaking();

    const w = window as unknown as Record<string, unknown>;
    const Ctor = (w["SpeechRecognition"] || w["webkitSpeechRecognition"]) as SpeechRecognitionCtor | undefined;
    if (!Ctor) return;

    try {
      const rec = new Ctor();
      rec.lang = "en-IN";
      rec.continuous = false;
      rec.interimResults = false;

      rec.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        const transcript = last?.[0]?.transcript?.trim() ?? "";
        if (transcript) {
          setInput(transcript);
          send(transcript);
        }
      };
      rec.onend = () => setListening(false);
      rec.onerror = () => setListening(false);

      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const stopListening = () => {
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    recRef.current = null;
    setListening(false);
  };

  useEffect(() => {
    return () => {
      try {
        recRef.current?.abort();
        if (supportSpeechSynthesis()) window.speechSynthesis.cancel();
      } catch {
        /* noop */
      }
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) {
      stopSpeaking();
      stopListening();
      return;
    }
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || typing) return;
    stopSpeaking();
    stopListening();

    setMsgs((prev) => [...prev, { id: uid++, role: "user", text }]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const reply: AIReply = getTravelMateReply(text);
      const newAiId = uid++;
      setMsgs((prev) => [
        ...prev,
        {
          id: newAiId,
          role: "ai",
          blocks: reply.blocks,
          suggestions: reply.suggestions,
          spokenText: reply.spokenText,
        },
      ]);
      setTyping(false);
      inputRef.current?.focus();

      // Automatically speak reply aloud if voice replies are enabled
      if (ttsEnabled && ttsSupported) {
        let textToRead = reply.spokenText;
        if (!textToRead) {
          const firstTextBlock = reply.blocks.find((b) => b.type === "text");
          if (firstTextBlock && firstTextBlock.type === "text") textToRead = firstTextBlock.text;
        }
        if (textToRead) {
          ttsSpeak(textToRead, newAiId);
        }
      }
    }, 380);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Open TravelMate AI chat"
        className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2 rounded-full bg-accent-orange px-4 py-3 font-heading text-sm font-bold text-white shadow-lg shadow-accent-orange/30 transition-transform hover:scale-105 active:scale-95"
      >
        <Sparkles className="h-5 w-5" />
        <span className="hidden sm:inline">TravelMate AI</span>
      </button>

      {open && (
        <div className="animate-in fade-in slide-in-from-bottom-3 duration-200 fixed inset-x-3 bottom-[84px] z-[70] flex h-[min(76vh,640px)] flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl sm:inset-x-auto sm:right-5 sm:w-[420px]">
          {/* Header */}
          <header className="gradient-hero-dark flex items-center gap-3 p-4 text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-orange shadow-sm">
              <Bot className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-heading text-base font-bold leading-tight">TravelMate AI</div>
              <div className="truncate text-[11px] text-white/70">Routes · Distances · Budgets · Stays · Food</div>
            </div>

            {/* Voice Assistant Toggle */}
            {ttsSupported && (
              <button
                type="button"
                onClick={() => {
                  if (ttsEnabled) stopSpeaking();
                  setTtsEnabled((v) => !v);
                }}
                aria-label={ttsEnabled ? "Disable automatic voice replies" : "Enable automatic voice replies"}
                title={ttsEnabled ? "Voice assistant enabled (Click to mute)" : "Voice assistant muted (Click to enable)"}
                className={`rounded-full p-2 transition-colors ${
                  ttsEnabled ? "bg-white/20 text-white" : "bg-white/5 text-white/40 hover:bg-white/10"
                }`}
              >
                {ttsEnabled ? <Volume2 className="h-4 w-4 text-accent-orange" /> : <VolumeX className="h-4 w-4" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                stopListening();
                setOpen(false);
              }}
              aria-label="Close chat"
              className="rounded-full p-2 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {/* Active Listening Notification Banner */}
          {listening && (
            <div className="flex items-center justify-between bg-destructive/15 px-4 py-2 text-xs font-semibold text-destructive border-b border-destructive/20 animate-pulse">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive animate-ping" />
                <span>🎙️ Listening... Speak your question clearly</span>
              </div>
              <button
                type="button"
                onClick={stopListening}
                className="font-bold underline hover:opacity-80"
              >
                Stop
              </button>
            </div>
          )}

          {/* Chat Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-muted/40 p-3">
            {msgs.map((m, idx) =>
              m.role === "user" ? (
                <div key={m.id} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-white shadow-sm">
                  {m.text}
                </div>
              ) : (
                <div key={m.id} className="max-w-[94%] space-y-2">
                  <div className="relative group rounded-2xl rounded-tl-sm border border-border bg-card px-3.5 py-3 shadow-sm">
                    {/* Read Aloud Button on AI bubble */}
                    {ttsSupported && (
                      <button
                        type="button"
                        onClick={() => toggleMsgSpeech(m)}
                        aria-label={speakingMsgId === m.id ? "Stop reading aloud" : "Read answer aloud"}
                        title={speakingMsgId === m.id ? "Stop voice playback" : "🔊 Listen to answer aloud"}
                        className={`absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-semibold transition-all ${
                          speakingMsgId === m.id
                            ? "bg-accent-orange text-white shadow-sm animate-pulse"
                            : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                        }`}
                      >
                        {speakingMsgId === m.id ? (
                          <>
                            <Square className="h-3 w-3 fill-current" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" />
                            <span className="hidden sm:inline">Listen</span>
                          </>
                        )}
                      </button>
                    )}

                    {m.text && <p className="text-[13px] leading-relaxed pr-12">{m.text}</p>}
                    {m.blocks && <BlocksView blocks={m.blocks} />}
                  </div>

                  {idx === msgs.length - 1 && !typing && m.suggestions && m.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {m.suggestions.map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => send(sug)}
                          className="rounded-full border border-border bg-background px-2.5 py-1 text-[11.5px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}

            {typing && (
              <div aria-label="TravelMate AI is typing" className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm border border-border bg-card px-3.5 py-3 shadow-sm">
                {[0, 150, 300].map((delay) => (
                  <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: `${delay}ms` }} />
                ))}
              </div>
            )}
          </div>

          {/* Input & Voice Controls */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="flex items-center gap-2 border-t border-border bg-background p-2.5"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g. 'Kanpur to Varanasi km')"
              aria-label="Message TravelMate AI"
              className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2 text-sm outline-none ring-ring focus:ring-2"
            />

            {/* Microphone Voice Input Button */}
            {micSupported && (
              <button
                type="button"
                onClick={toggleMic}
                disabled={typing}
                aria-label={listening ? "Stop listening" : "Speak your question using microphone"}
                title={listening ? "Stop listening" : "🎤 Click to speak your question"}
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-all hover:scale-105 disabled:opacity-50 ${
                  listening
                    ? "bg-destructive shadow-lg shadow-red-500/50 animate-bounce ring-4 ring-red-300"
                    : "bg-primary hover:bg-primary/90"
                }`}
              >
                {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>
            )}

            {/* Send Button */}
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-orange text-white transition-transform hover:scale-105 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Rich message renderer
// ---------------------------------------------------------------------------

function BlocksView({ blocks }: { blocks: AIMessageBlock[] }) {
  return (
    <div className="space-y-2.5">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "text":
            return (
              <p key={i} className="whitespace-pre-line text-[13px] leading-relaxed">
                {b.text}
              </p>
            );
          case "list":
            return (
              <div key={i} className="rounded-xl border border-border/70 bg-background/60 p-2.5">
                {b.title && <div className="text-[11.5px] font-bold uppercase tracking-wide text-primary">{b.title}</div>}
                <ul className="mt-1.5 space-y-1">
                  {b.items.map((it, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-[12.5px] leading-snug text-foreground/90">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span dangerouslySetInnerHTML={{ __html: it.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "itinerary":
            return (
              <div key={i} className="space-y-1.5">
                {b.days.map((day) => (
                  <div key={day.title} className="rounded-lg border border-border bg-background/70 p-2">
                    <div className="text-[11.5px] font-bold text-primary">{day.title}</div>
                    <ul className="mt-1 space-y-0.5">
                      {day.items.map((it, j) => (
                        <li key={`${day.title}-${j}`} className="text-[12px] leading-snug opacity-90">
                          • {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            );
          case "budget":
            return (
              <div key={i} className="rounded-xl border border-border bg-background/80 p-2.5">
                <div className="text-[11.5px] font-bold uppercase tracking-wide text-primary mb-1">Estimated Cost Breakdown</div>
                {b.rows.map((r) => (
                  <div key={r.label} className="flex items-baseline justify-between gap-2 py-0.5 text-[12px]">
                    <span className="text-muted-foreground">{r.label}</span>
                    <span className="font-semibold text-foreground">{r.value}</span>
                  </div>
                ))}
                {b.total && (
                  <div className="mt-1.5 flex justify-between gap-2 border-t border-border pt-1.5 text-[12.5px] font-bold text-accent-orange">
                    <span>Total</span>
                    <span>{b.total}</span>
                  </div>
                )}
                {b.note && <p className="mt-1 text-[10.5px] italic text-muted-foreground">{b.note}</p>}
              </div>
            );
          case "links": {
            const pill =
              "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11.5px] font-semibold text-primary transition-colors hover:bg-primary/20";
            return (
              <div key={i} className="flex flex-wrap gap-1.5 pt-0.5">
                {b.links.map((l) => {
                  if (l.kind === "destination") {
                    return (
                      <Link key={l.label} to="/destinations/$slug" params={{ slug: l.slug }} className={pill}>
                        {l.label}
                      </Link>
                    );
                  }
                  if (l.kind === "planner") {
                    return (
                      <Link key={l.label} to="/ai-planner" className={pill}>
                        {l.label}
                      </Link>
                    );
                  }
                  return (
                    <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={pill}>
                      {l.label}
                      {l.kind === "maps" && <ExternalLink className="h-3 w-3 opacity-70" />}
                    </a>
                  );
                })}
              </div>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
