"use client";

import { Code2, CornerDownLeft, Terminal } from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { getAgentReply, maxQuestionLength, promptBlueprint, suggestedQuestions, type AgentReply } from "@/lib/agent";
import { askEvent } from "@/lib/search";

function useAnswerReveal(reply: AgentReply | null): number {
  const reduced = useReducedMotion();
  const [cursor, setCursor] = useState(0);
  useEffect(() => {
    if (!reply || reduced || reply.kind === "error") return;
    let position = 0;
    const step = Math.ceil(reply.text.length / 20);
    const tick = window.setInterval(() => {
      position += step;
      setCursor(position);
      if (position >= reply.text.length) window.clearInterval(tick);
    }, 23);
    return () => window.clearInterval(tick);
  }, [reply, reduced]);
  if (!reply) return 0;
  return reduced || reply.kind === "error" ? reply.text.length : cursor;
}

function Answer({ reply }: { reply: AgentReply | null }) {
  const cursor = useAnswerReveal(reply);
  if (!reply) return <p className="response-idle"><span aria-hidden="true">❯ </span>Pick a question below or type your own to explore my work.</p>;
  const complete = cursor >= reply.text.length;
  if (reply.kind === "error") return <p className="response-note" aria-hidden="true">{reply.text}</p>;
  if (!complete) return <p className="response-preview" aria-hidden="true">{reply.text.slice(0, cursor)}<span className="typing-caret" /></p>;
  return (
    <>
      {reply.sections.length > 0 && <ul className="response-facts">{reply.sections.map(({ title, text, source }) => (
        <li key={title}>
          <h4>{title}</h4>
          <p>{text} <a className="response-source" href={source.href}>{source.label}</a></p>
        </li>
      ))}</ul>}
      {reply.note && <p className="response-note">{reply.note}</p>}
      {reply.links.length > 0 && <div className="response-links">
        {reply.links.map(({ label, href }) => <a className="response-source" href={href} key={href}>{label}</a>)}
      </div>}
    </>
  );
}

export default function AgentTerminal() {
  const [question, setQuestion] = useState("");
  const [turn, setTurn] = useState<{ id: number; reply: AgentReply } | null>(null);
  const run = useCallback((input: string) => {
    setQuestion(input);
    const reply = getAgentReply(input);
    setTurn((previous) => ({ id: (previous?.id ?? 0) + 1, reply }));
  }, []);
  useEffect(() => {
    const ask = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string") {
        run(event.detail);
      }
    };
    window.addEventListener(askEvent, ask);
    return () => window.removeEventListener(askEvent, ask);
  }, [run]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(question);
  };
  const reply = turn?.reply ?? null;
  const followUps = reply?.followUps.length ? reply.followUps : suggestedQuestions;
  return (
    <div className="terminal glass" id="agent-terminal" tabIndex={-1}>
      <div className="terminal-bar">
        <div className="terminal-title"><Terminal size={17} aria-hidden="true" /> portfolio-agent.ts</div>
        <span className="live-badge">OFFLINE · PUBLIC SOURCES</span>
      </div>
      <div className="terminal-body">
        <div className="terminal-output" data-error={reply?.kind === "error"}>
          <span className="mono-label">AGENT RESPONSE</span>
          <Answer key={turn?.id ?? 0} reply={reply} />
          <span className="sr-only" role="status">{reply ? `${reply.text} Source: ${reply.source}` : ""}</span>
        </div>
        <div className="prompt-chips" role="group" aria-label={reply?.followUps.length ? "Follow-up questions" : "Suggested questions"}>
          {reply?.followUps.length ? <span className="mono-label">ASK NEXT</span> : null}
          {followUps.map((prompt) => <button key={prompt} type="button" onClick={() => run(prompt)}>{prompt}</button>)}
        </div>
        <form className="terminal-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="prompt">Ask about Karishma’s work</label>
          <input id="prompt" placeholder="Ask about projects, skills, or leadership…" autoComplete="off" maxLength={maxQuestionLength} value={question} onChange={(event) => setQuestion(event.target.value)} />
          <button type="submit"><span>Send</span><CornerDownLeft size={15} aria-hidden="true" /></button>
        </form>
        <div className="telemetry"><span>SIMULATED TELEMETRY</span><span>~{reply ? Math.ceil(reply.text.length / 4) : "—"} tokens</span><span>{reply ? "12 ms" : "— ms"}</span></div>
        <details className="prompt-inspector">
          <summary><Code2 size={17} aria-hidden="true" /> Inspect System Prompt <span aria-hidden="true" className="drawer-icon">+</span></summary>
          <p>This blueprint explains how the browser-only demo retrieves and cites public facts. It is not sent to a model, and your question never leaves the page.</p>
          <pre tabIndex={0} aria-label="Recruiter Q&A retrieval blueprint"><code>{JSON.stringify(promptBlueprint, null, 2)}</code></pre>
        </details>
      </div>
    </div>
  );
}
