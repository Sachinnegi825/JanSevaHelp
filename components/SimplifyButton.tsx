"use client";

import { useState } from "react";
import { Sparkles, Loader2, X, ChevronDown } from "lucide-react";

type Props = {
  name: string;
  description?: string;
  eligibility?: string[];
  steps?: string[];
};

function applyInline(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, "<strong class='font-semibold text-slate-900'>$1</strong>")
    .replace(/`(.+?)`/g, "<code class='bg-slate-100 px-1 rounded text-xs font-mono'>$1</code>");
}

function renderSimplified(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "bullet" | "numbered" | null = null;
  let listKey = 0;

  function flushList() {
    if (listItems.length === 0) return;
    const key = `list-${listKey++}`;
    if (listType === "numbered") {
      elements.push(
        <ol key={key} className="space-y-1.5 my-2 ml-1">
          {listItems.map((item, i) => (
            <li key={i} className="flex gap-2.5 items-start">
              <span className="bg-indigo-600 text-white rounded-full w-5 h-5 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">{i + 1}</span>
              <span className="text-slate-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: applyInline(item) }} />
            </li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={key} className="space-y-1.5 my-2 ml-1">
          {listItems.map((item, i) => (
            <li key={i} className="flex gap-2 items-start">
              <span className="text-indigo-400 font-bold shrink-0 text-xs mt-1">▸</span>
              <span className="text-slate-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: applyInline(item) }} />
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  }

  lines.forEach((line, i) => {
    const bulletMatch = line.match(/^[•\*\-]\s+(.*)/);
    const numberedMatch = line.match(/^\d+\.\s+(.*)/);
    if (bulletMatch) {
      if (listType === "numbered") flushList();
      listType = "bullet";
      listItems.push(bulletMatch[1]);
    } else if (numberedMatch) {
      if (listType === "bullet") flushList();
      listType = "numbered";
      listItems.push(numberedMatch[1]);
    } else {
      flushList();
      if (line.trim() === "") {
        elements.push(<div key={`sp-${i}`} className="h-2" />);
      } else {
        elements.push(
          <p key={`p-${i}`} className="text-sm leading-relaxed text-slate-800"
            dangerouslySetInnerHTML={{ __html: applyInline(line) }} />
        );
      }
    }
  });
  flushList();

  return <div className="space-y-0.5">{elements}</div>;
}

export default function SimplifyButton({ name, description, eligibility, steps }: Props) {
  const cacheKey = `disha_simplify_${name.toLowerCase().replace(/\s+/g, '_')}`;

  // Initialise state from cache if already available
  const cached = typeof window !== 'undefined' ? sessionStorage.getItem(cacheKey) : null;
  const [state, setState] = useState<"idle" | "loading" | "done">(cached ? "done" : "idle");
  const [simplified, setSimplified] = useState(cached || "");
  const [isExpanded, setIsExpanded] = useState(true);

  async function handleSimplify() {
    // Double-check cache before hitting the API (safety net)
    const existing = sessionStorage.getItem(cacheKey);
    if (existing) {
      setSimplified(existing);
      setState("done");
      setIsExpanded(true);
      return;
    }

    setState("loading");
    try {
      const res = await fetch("/api/ai-simplify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, eligibility, steps }),
      });
      const data = await res.json();
      const result = data.simplified || "Could not simplify. Try again.";
      // Save to sessionStorage so subsequent clicks are instant
      sessionStorage.setItem(cacheKey, result);
      setSimplified(result);
      setState("done");
      setIsExpanded(true);
    } catch {
      setSimplified("Network error. Please try again.");
      setState("done");
    }
  }

  if (state === "idle") {
    return (
      <button
        onClick={handleSimplify}
        className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-sm font-semibold hover:from-violet-600 hover:to-indigo-700 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200"
      >
        <Sparkles className="h-4 w-4" />
        Simplify with Disha AI
      </button>
    );
  }

  if (state === "loading") {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 text-sm font-semibold">
        <Loader2 className="h-4 w-4 animate-spin" />
        Disha is simplifying...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-50 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-violet-100">
        <div className="flex items-center gap-2">
          <span className="text-base">🪔</span>
          <span className="font-bold text-violet-800 text-sm">Disha&apos;s Simple Summary</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded((e) => !e)}
            className="cursor-pointer text-violet-400 hover:text-violet-700 p-1 transition-colors"
            aria-label="Toggle"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
          </button>
          <button
            onClick={() => setState("idle")}
            className="cursor-pointer text-violet-400 hover:text-violet-700 p-1 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="px-5 py-4">
          {renderSimplified(simplified)}
        </div>
      )}
    </div>
  );
}
