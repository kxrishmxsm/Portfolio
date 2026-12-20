"use client";

import { ArrowRight, CheckCheck, ChevronLeft, ChevronRight, FileJson, Fingerprint, Pause, Play, Workflow } from "lucide-react";
import { useEffect, useState } from "react";
import { WorkflowConnector } from "@/components/StoryMotion";
import { moveWorkflow, workflow } from "@/lib/workflow";

const icons = [Fingerprint, CheckCheck, Workflow, FileJson, ArrowRight];

export default function WorkflowVisualizer() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((previous) => moveWorkflow(previous, 1)), 3500);
    return () => window.clearInterval(timer);
  }, [playing]);
  const select = (index: number) => { setPlaying(false); setActive(index); };
  const step = workflow[active];
  return (
    <div className="workflow glass" id="workflow" tabIndex={-1}>
      <div className="workflow-header">
        <span className="mono-label">SYNTHETIC RUN / {String(active + 1).padStart(2, "0")} OF {workflow.length}</span>
        <button type="button" className="icon-button" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />} Auto-play
        </button>
      </div>
      <WorkflowConnector />
      <ol className="workflow-steps" aria-label="Workflow steps">
        {workflow.map(({ label }, index) => {
          const Icon = icons[index];
          return <li key={label}><button type="button" aria-controls="step-detail" aria-current={active === index ? "step" : undefined} onClick={() => select(index)}><Icon size={20} aria-hidden="true" /><span>{label}</span></button></li>;
        })}
      </ol>
      <div className="workflow-detail" id="step-detail" aria-live={playing ? "off" : "polite"}>
        <div key={step.label} className="step-content">
          <span className="mono-label">/{step.verb}</span>
          <h3>{step.label}</h3>
          <p>{step.description}</p>
          <dl className="trace"><div><dt>INPUT</dt><dd>{step.input}</dd></div><div><dt>OUTPUT</dt><dd>{step.output}</dd></div></dl>
        </div>
      </div>
      <div className="workflow-nav">
        <button type="button" className="icon-button" onClick={() => select(moveWorkflow(active, -1))}><ChevronLeft size={16} aria-hidden="true" /> Previous</button>
        <button type="button" className="icon-button" onClick={() => select(moveWorkflow(active, 1))}>Next <ChevronRight size={16} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
