"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShimmerBorder } from "@/components/ui/shimmer-border";

type TokenTone = "keyword" | "string" | "number" | "fn" | "prop" | "plain";

interface CodeLine {
  tokens: { text: string; tone: TokenTone }[];
}

interface Snippet {
  id: string;
  filename: string;
  status: string;
  latency: string;
  lines: CodeLine[];
}

const SNIPPETS: Snippet[] = [
  {
    id: "mlops",
    filename: "mlops_pipeline.py",
    status: "pipeline healthy · 99.9% uptime",
    latency: "14 ms",
    lines: [
      {
        tokens: [
          { text: "pipeline", tone: "plain" },
          { text: " = ", tone: "plain" },
          { text: "MLPipeline", tone: "fn" },
          { text: "(", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  stage", tone: "prop" },
          { text: "=", tone: "plain" },
          { text: '"production"', tone: "string" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  container", tone: "prop" },
          { text: "=", tone: "plain" },
          { text: '"docker/ci-cd"', tone: "string" },
          { text: ",", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  retries", tone: "prop" },
          { text: "=", tone: "plain" },
          { text: "3", tone: "number" },
          { text: ",", tone: "plain" },
        ],
      },
      { tokens: [{ text: ")", tone: "plain" }] },
      { tokens: [] },
      {
        tokens: [
          { text: "pipeline.", tone: "plain" },
          { text: "monitor_logs", tone: "fn" },
          { text: "(alert=", tone: "prop" },
          { text: "True", tone: "number" },
          { text: ")", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "jatayu",
    filename: "jatayu_edge.py",
    status: "thermal lock · 30 fps",
    latency: "11 ms",
    lines: [
      {
        tokens: [
          { text: "detector", tone: "plain" },
          { text: " = ", tone: "plain" },
          { text: "EdgeDetector", tone: "fn" },
          { text: "(model=", tone: "plain" },
          { text: '"rescue-v4"', tone: "string" },
          { text: ", fp16=", tone: "prop" },
          { text: "True", tone: "number" },
          { text: ")", tone: "plain" },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: "for ", tone: "keyword" },
          { text: "frame ", tone: "plain" },
          { text: "in ", tone: "keyword" },
          { text: "drone.", tone: "plain" },
          { text: "stream", tone: "fn" },
          { text: "(thermal=", tone: "prop" },
          { text: "True", tone: "number" },
          { text: "):", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  targets", tone: "plain" },
          { text: " = detector.", tone: "plain" },
          { text: "locate", tone: "fn" },
          { text: "(frame, conf=", tone: "prop" },
          { text: "0.88", tone: "number" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  telemetry.", tone: "plain" },
          { text: "dispatch", tone: "fn" },
          { text: "(targets)", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "legal",
    filename: "legal_rag.py",
    status: "6 citations verified",
    latency: "42 ms",
    lines: [
      {
        tokens: [
          { text: "precedents", tone: "plain" },
          { text: " = index.", tone: "plain" },
          { text: "retrieve", tone: "fn" },
          { text: "(brief, top_k=", tone: "prop" },
          { text: "6", tone: "number" },
          { text: ")", tone: "plain" },
        ],
      },
      { tokens: [] },
      {
        tokens: [
          { text: "summary", tone: "plain" },
          { text: " = llm.", tone: "plain" },
          { text: "synthesize", tone: "fn" },
          { text: "(", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  context", tone: "prop" },
          { text: "=precedents,", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  citations", tone: "prop" },
          { text: "=", tone: "plain" },
          { text: '"strict"', tone: "string" },
          { text: ",", tone: "plain" },
        ],
      },
      { tokens: [{ text: ")", tone: "plain" }] },
    ],
  },
];

const TONE_CLASS: Record<TokenTone, string> = {
  keyword: "text-indigo-700 font-medium dark:font-normal dark:text-violet-300",
  string: "text-teal-700 dark:text-amber-200",
  number: "text-rose-600 dark:text-emerald-300",
  fn: "text-blue-700 dark:text-sky-300",
  prop: "text-slate-800 dark:text-zinc-200",
  plain: "text-slate-600 dark:text-zinc-400",
};

function totalLineChars(lines: CodeLine[]) {
  return lines.reduce(
    (sum, line) =>
      sum + line.tokens.reduce((ls, tok) => ls + tok.text.length, 0),
    0,
  );
}

/**
 * Interactive glassmorphic AI code window that types live system snippets
 * and tilts toward the pointer with an amber-violet radial spotlight.
 */
export function AgentTerminal() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const snippet = SNIPPETS[activeIdx];
  const fullLength = totalLineChars(snippet.lines);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setCharCount(fullLength);
      return;
    }

    setCharCount(0);
    let current = 0;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      current += 1;
      setCharCount(current);
      if (current >= fullLength) {
        clearInterval(interval);
        if (autoAdvance) {
          pauseTimer = setTimeout(() => {
            setActiveIdx((i) => (i + 1) % SNIPPETS.length);
          }, 2600);
        }
      }
    }, 24);

    return () => {
      clearInterval(interval);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [activeIdx, fullLength, autoAdvance, reducedMotion]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    el.style.transition = "transform 90ms linear";
    el.style.transform = `perspective(1000px) rotateX(${(py - 0.5) * -7}deg) rotateY(${(px - 0.5) * 9}deg)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform 450ms ease";
    el.style.transform = "";
  };

  const selectSnippet = (idx: number) => {
    setAutoAdvance(false);
    setActiveIdx(idx);
  };

  // Determine how many characters to show per line and where the blinking caret sits
  let remaining = charCount;
  const isComplete = charCount >= fullLength;

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[540px]">
      {/* Dark mode: amber + violet ambient aura behind glass window */}
      <div
        aria-hidden
        className="hidden dark:block pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_35%_30%,rgba(251,191,36,0.20),transparent_52%),radial-gradient(circle_at_75%_70%,rgba(139,92,246,0.22),transparent_55%)] blur-2xl"
      />
      {/* Light mode: clean architectural offset shadow card */}
      <div
        aria-hidden
        className="dark:hidden pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-50/80 via-slate-50/60 to-teal-50/80 transition-transform duration-500"
      />

      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-[0_24px_50px_-14px_rgba(15,23,42,0.14),0_4px_14px_-2px_rgba(15,23,42,0.06)] will-change-transform transition-colors duration-300 hover:border-indigo-400/50 dark:border-white/10 dark:bg-zinc-950/75 dark:backdrop-blur-xl dark:shadow-[0_28px_80px_rgba(0,0,0,0.55)] dark:hover:border-amber-300/30"
      >
        {/* Cursor-tracking spotlight: cool indigo on light, warm amber on dark */}
        <div
          aria-hidden
          className="hidden dark:block pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,196,92,0.14), transparent 48%)",
          }}
        />
        <div
          aria-hidden
          className="dark:hidden pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(79,70,229,0.055), transparent 52%)",
          }}
        />
        <ShimmerBorder
          shimmerColor="rgba(255, 204, 112, 0.45)"
          duration="5s"
          className="hidden dark:block opacity-45"
        />

        {/* Window Top Chrome + File Tabs */}
        <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-3 border-b border-zinc-200/80 bg-zinc-50/90 px-3 sm:px-4 py-2.5 sm:py-3 dark:border-white/10 dark:bg-transparent">
          <div className="hidden xs:flex sm:flex items-center gap-1.5 shrink-0" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
          </div>

          <div className="flex min-w-0 items-center gap-1 overflow-x-auto no-scrollbar">
            {SNIPPETS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSnippet(idx)}
                  className={`rounded-md px-1.5 sm:px-2 py-0.5 font-mono text-[10px] sm:text-[11px] transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-200/90 font-medium dark:bg-amber-300/15 dark:text-amber-200 dark:border-amber-300/25 dark:font-normal"
                      : "text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200 border border-transparent"
                  }`}
                >
                  {item.filename}
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Body */}
        <div className="relative z-10 min-h-[192px] sm:min-h-[214px] px-3.5 py-3.5 font-mono text-[11px] leading-5 sm:px-5 sm:py-4 sm:text-[13px] sm:leading-6 overflow-x-auto">
          {snippet.lines.map((line, lineIdx) => {
            const lineLen = line.tokens.reduce((s, t) => s + t.text.length, 0);
            const showOnLine = Math.max(0, Math.min(lineLen, remaining));
            const caretHere =
              !isComplete &&
              remaining >= 0 &&
              remaining <= lineLen &&
              (lineLen > 0 || remaining === 0);
            remaining -= lineLen;

            let left = showOnLine;
            return (
              <div key={lineIdx} className="flex items-baseline whitespace-pre">
                <span className="mr-3 sm:mr-4 inline-block w-4 select-none text-right text-[10px] sm:text-[11px] text-zinc-400 dark:text-zinc-600 tabular-nums">
                  {String(lineIdx + 1).padStart(2, "0")}
                </span>
                <span>
                  {line.tokens.map((tok, tokIdx) => {
                    if (left <= 0) return null;
                    const slice = tok.text.slice(0, left);
                    left -= slice.length;
                    return (
                      <span key={tokIdx} className={TONE_CLASS[tok.tone]}>
                        {slice}
                      </span>
                    );
                  })}
                  {caretHere && (
                    <span
                      aria-hidden
                      className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] animate-pulse bg-indigo-600 dark:bg-amber-300"
                    />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Telemetry Footer */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-zinc-200/80 bg-zinc-50/90 px-4 py-2.5 text-[11px] dark:border-white/10 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2 font-mono text-slate-700 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            </span>
            <span>{snippet.status}</span>
          </div>
          <span className="rounded bg-indigo-50 border border-indigo-200/70 px-1.5 py-0.5 font-mono text-indigo-700 dark:border-transparent dark:bg-violet-400/15 dark:text-violet-200 tabular-nums">
            {snippet.latency}
          </span>
        </div>
      </div>
    </div>
  );
}
