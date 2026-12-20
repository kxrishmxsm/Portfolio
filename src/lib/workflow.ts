export const workflow = [
  {
    label: "User intent", verb: "Understand", description: "Translate a reviewer’s goal into an explicit task. Ask which policy to check or which document to use when that context is missing.",
    input: "“Review this sample document against the selected policy.”", output: "Task: review · Source: example.pdf · Scope: selected policy",
  },
  {
    label: "Policy guardrails", verb: "Constrain", description: "Define the allowed scope, make the response schema explicit, and require source evidence before returning any policy finding.",
    input: "Task, allowed policy list, and expected response shape", output: "Evidence required · No unsupported findings · Missing inputs block the run",
  },
  {
    label: "MCP tool orchestration", verb: "Retrieve", description: "Select a scoped read-only tool, validate its typed arguments, and pass only the evidence needed for the current step.",
    input: "Document reference and allowed retrieval scope", output: "Synthetic document excerpts with source references",
  },
  {
    label: "Deterministic validation", verb: "Verify", description: "Evaluate rule-checkable evidence in code. Keep rule outcomes separate from model judgments, and fail closed if a required input is absent.",
    input: "Evidence excerpts and explicit validation rules", output: "Rule results with one of: pass, flag, or needs input",
  },
  {
    label: "Structured output", verb: "Explain", description: "Return a reviewer-friendly result linked to the evidence. Surface the next action and make uncertainty obvious.",
    input: "Rule results and evidence trace", output: "{ status: ‘needs review’, evidence: [‘example.pdf, p. 2’] }",
  },
] as const;

export function moveWorkflow(current: number, delta: number): number {
  return ((current + delta) % workflow.length + workflow.length) % workflow.length;
}
