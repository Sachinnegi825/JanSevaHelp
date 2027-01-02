"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2, Sparkles, ExternalLink } from "lucide-react";
import Link from "next/link";

function DishaGuideIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Speech bubble outline */}
      <path
        d="M16 3C8.82 3 3 8.15 3 14.5C3 17.77 4.55 20.72 7.04 22.8L5.8 27.6C5.67 28.1 6.18 28.53 6.65 28.31L11.78 25.92C13.12 26.29 14.54 26.5 16 26.5C23.18 26.5 29 21.35 29 15C29 8.65 23.18 3 16 3Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Warm Diya flame */}
      <path
        d="M16 8.2C16 8.2 18.6 11.1 18.6 13.1C18.6 14.54 17.44 15.7 16 15.7C14.56 15.7 13.4 14.54 13.4 13.1C13.4 11.1 16 8.2 16 8.2Z"
        fill="#FBBF24"
      />
      {/* Diya bowl */}
      <path
        d="M10.8 16.9H21.2C20.55 19.25 18.45 20.8 16 20.8C13.55 20.8 11.45 19.25 10.8 16.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

type RelatedService = { name: string; slug: string; type: string };

type Message = {
  role: "user" | "assistant";
  content: string;
  relatedServices?: RelatedService[];
};

function applyInline(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, "<strong class='font-semibold text-slate-900'>$1</strong>")
    .replace(/`(.+?)`/g, "<code class='bg-slate-100 px-1 rounded text-xs font-mono'>$1</code>");
}

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let listKey = 0;

  function flushList() {
    if (listItems.length > 0) {
      const key = `list-${listKey++}`;
      elements.push(
        <ul key={key} className="space-y-1 my-1 ml-1">
          {listItems.map((item, i) => (
            <li key={i} className="flex gap-2 items-start">
              <span className="text-indigo-500 font-bold mt-0.5 shrink-0 text-xs">▸</span>
              <span dangerouslySetInnerHTML={{ __html: applyInline(item) }} />
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  }

  lines.forEach((line, i) => {
    const bulletMatch = line.match(/^[\*•\-]\s+(.*)/);
    const numberedMatch = line.match(/^\d+\.\s+(.*)/);
    if (bulletMatch || numberedMatch) {
      listItems.push((bulletMatch || numberedMatch)![1]);
    } else {
      flushList();
      if (line.trim() === "") {
        if (elements.length > 0) elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      } else {
        elements.push(
          <p key={`p-${i}`} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: applyInline(line) }} />
        );
      }
    }
  });
  flushList();

  return <div className="space-y-0.5 text-sm">{elements}</div>;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Sorry, I couldn't get a response.",
          relatedServices: data.relatedServices || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[580px] flex flex-col rounded-2xl shadow-2xl border border-slate-200 bg-white overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white/15 rounded-full p-2 text-white">
                <DishaGuideIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-white text-sm tracking-wide">Disha <span className="font-normal text-indigo-200 text-xs">(दिशा)</span></p>
                <p className="text-indigo-200 text-xs flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400"></span>
                  </span>
                  Your Sarkar Guide · Always Here
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="cursor-pointer text-white/70 hover:text-white transition-colors p-1" aria-label="Close chat">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 min-h-[200px]">
            {messages.length === 0 && (
              <div className="text-center py-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 rounded-2xl mb-4">
                  <Sparkles className="h-7 w-7 text-indigo-600" />
                </div>
                <p className="font-bold text-slate-800 mb-1">Namaste! I&apos;m Disha 🪔</p>
                <p className="text-slate-500 text-sm">
                  I&apos;ll guide you to the right government schemes. Try: &quot;Main kisan hoon, mujhe kya milega?&quot;
                </p>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "user" ? (
                  <div className="max-w-[85%] bg-indigo-600 text-white rounded-2xl rounded-br-sm px-4 py-2.5 text-sm">
                    <p>{m.content}</p>
                  </div>
                ) : (
                  <div className="max-w-[92%] space-y-2">
                    <div className="bg-white text-slate-700 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 px-4 py-3">
                      {renderMarkdown(m.content)}
                    </div>
                    {/* Related service links */}
                    {m.relatedServices && m.relatedServices.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="text-xs text-slate-400 font-medium px-1">📌 Read the full guide on JanSevaHelp:</p>
                        {m.relatedServices.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/${s.type === 'scheme' ? 'schemes' : 'services'}/${s.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="cursor-pointer flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl px-3 py-2 transition-colors"
                          >
                            <ExternalLink className="h-3 w-3 shrink-0" />
                            <span className="truncate">{s.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-sm shadow-sm px-4 py-3 flex items-center gap-2">
                  <Loader2 className="h-4 w-4 text-indigo-500 animate-spin" />
                  <span className="text-xs text-slate-400">Thinking...</span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any scheme..."
              className="flex-1 text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl p-2.5 transition-colors shrink-0"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={`cursor-pointer fixed bottom-5 right-4 sm:right-6 z-50 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/40 flex items-center justify-center hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 ${
          isOpen ? "w-14 h-14" : "h-14 px-4 sm:px-5 gap-2.5"
        }`}
        aria-label={isOpen ? "Close JanSeva AI chat" : "Ask Disha AI"}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <span className="relative flex items-center justify-center">
              <DishaGuideIcon className="h-7 w-7" />
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-indigo-600" />
            </span>
            <span className="hidden sm:inline font-bold text-sm tracking-wide">
              Ask Disha
            </span>
          </>
        )}
      </button>
    </>
  );
}
