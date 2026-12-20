"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowDownRight, CornerDownLeft, Search, Sparkles, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { maxQuestionLength } from "@/lib/agent";
import { askEvent, searchPortfolio } from "@/lib/search";

const openSearch = createContext<() => void>(() => undefined);
const hints = [
  "Ask: How did she cut LLM tokens by 60%?",
  "Search: LangGraph, FastAPI, guardrails…",
  "Jump to: AI Trade Compliance POC",
];
const staticHint = "Search projects, skills, or prompts";

function SearchHint() {
  const reduced = useReducedMotion();
  const [hint, setHint] = useState(staticHint);
  useEffect(() => {
    if (reduced) return;
    let index = 0;
    let length = 0;
    let pause = 0;
    let deleting = false;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (pause > 0) { pause--; return; }
      length += deleting ? -2 : 1;
      if (length >= hints[index].length) { deleting = true; pause = 34; }
      if (length <= 0) { index = (index + 1) % hints.length; deleting = false; length = 0; pause = 4; }
      setHint(hints[index].slice(0, length));
    }, 47);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return <span className="search-hint" aria-hidden="true">{reduced ? staticHint : hint}</span>;
}

export function SearchTrigger({ hero = false }: { hero?: boolean }) {
  const open = useContext(openSearch);
  return (
    <button className={hero ? "hero-search" : "search-trigger"} type="button" onClick={open} aria-label="Search portfolio" aria-haspopup="dialog">
      <Search size={hero ? 19 : 16} aria-hidden="true" />
      {hero ? <SearchHint /> : <span>Search</span>}
      {hero && <kbd title="Control or Command + K" aria-hidden="true">Ctrl/⌘ K</kbd>}
    </button>
  );
}

function jumpToResult(target: string, question?: string) {
  const element = document.getElementById(target);
  if (!element) return;
  if (question) window.dispatchEvent(new CustomEvent(askEvent, { detail: question }));
  window.history.pushState(null, "", `#${target}`);
  requestAnimationFrame(() => {
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: "start" });
  });
}

function SearchDialog({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const matches = searchPortfolio(query);
  const isAsk = /^\s*ask:\s*\S/i.test(query);
  const question = query.replace(/^\s*ask:\s*/i, "").trim();
  const go = (target: string, prompt?: string) => {
    dialog.current?.close();
    jumpToResult(target, prompt);
  };
  const moveFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const buttons = Array.from(results.current?.querySelectorAll("button") ?? []);
    if (!buttons.length) return;
    const focused = buttons.findIndex((button) => button === document.activeElement);
    if (focused < 0 && document.activeElement !== input.current) return;
    event.preventDefault();
    if (event.key === "ArrowDown") buttons[(focused + 1) % buttons.length].focus();
    else if (focused <= 0) input.current?.focus();
    else buttons[focused - 1].focus();
  };
  return (
    <dialog ref={dialog} className="command-dialog" aria-labelledby="command-title" onClose={() => setQuery("")} onKeyDown={moveFocus} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="command-panel">
        <div className="command-header"><h2 id="command-title"><Sparkles size={17} aria-hidden="true" /> Explore the portfolio</h2><button type="button" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></div>
        <form onSubmit={(event) => {
          event.preventDefault();
          if (isAsk) go("agent-terminal", question);
          else if (matches[0]) go(matches[0].target, matches[0].question);
        }}>
          <label className="command-input"><Search size={19} aria-hidden="true" /><input ref={input} autoFocus value={query} onChange={(event) => setQuery(event.target.value)} maxLength={maxQuestionLength} placeholder="Search projects, skills, or type Ask: …" aria-label="Search projects, skills, and prompts" autoComplete="off" /></label>
        </form>
        <p className="command-caption" aria-live="polite">{query.trim() ? (matches.length ? `${matches.length} matching results` : "No matching results") : "Suggested starting points"}</p>
        <ul ref={results} className="command-results">
          {isAsk && <li><button type="button" onClick={() => go("agent-terminal", question)}><span><small>Ask the agent</small>Run “{question}”</span><CornerDownLeft size={16} aria-hidden="true" /></button></li>}
          {matches.map(({ type, title, target, question }) => <li key={title}><button type="button" onClick={() => go(target, question)}><span><small>{type}</small>{title}</span><ArrowDownRight size={17} aria-hidden="true" /></button></li>)}
        </ul>
        {!matches.length && !isAsk && <p className="command-empty">Try “LangGraph,” “QA,” or “hackathon.” For a custom question, start with “Ask:”.</p>}
      </div>
    </dialog>
  );
}

export default function PortfolioSearch({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => { if (!dialog.current?.open) dialog.current?.showModal(); };
  useEffect(() => {
    const shortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      open();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return <openSearch.Provider value={open}>{children}<SearchDialog dialog={dialog} /></openSearch.Provider>;
}
