import { suggestedQuestions } from "./agent.ts";
import { leadership, projects, skills } from "./content.ts";

export const askEvent = "portfolio:ask";

interface SearchEntry {
  type: "Project" | "Skill" | "Leadership" | "Ask the agent" | "Chapter";
  title: string;
  target: string;
  terms?: string;
  question?: string;
}

const impactQuestion = "How did she cut LLM tokens by 60%?";

const prompts: SearchEntry[] = [impactQuestion, ...suggestedQuestions].map((question) => ({
  type: "Ask the agent", title: question, target: "agent-terminal", question,
}));

const projectEntries = projects.map(({ id, title, type, summary, role, stack, highlights }): SearchEntry => ({
  type: "Project", title, target: id, terms: [type === "Proof of concept" ? "POC" : type, summary, role, ...stack, ...highlights].join(" "),
}));
const skillEntries = skills.map(({ title, items }, index): SearchEntry => ({
  type: "Skill", title, target: `skill-${index + 1}`, terms: items.join(" "),
}));
const leadershipEntries = leadership.map(({ title, body }, index): SearchEntry => ({
  type: "Leadership", title, target: `leadership-${index + 1}`, terms: body,
}));

const catalog: SearchEntry[] = [
  ...projectEntries, ...skillEntries, ...leadershipEntries,
  { type: "Chapter", title: "Impact at a glance", target: "impact", terms: "60% tokens 40% latency" },
  { type: "Chapter", title: "Synthetic workflow walkthrough", target: "workflow", terms: "MCP orchestration policy guardrails" },
  ...prompts,
];

const normalize = (value: string) => value.normalize("NFKC").toLowerCase().trim();

export function searchPortfolio(query: string): SearchEntry[] {
  const normalized = normalize(query).replace(/^(?:ask|search|jump to):\s*/, "");
  if (!normalized) return [prompts[0], projectEntries[0], skillEntries[0], leadershipEntries[0]];
  const words = normalized.split(/\s+/);
  return catalog.map((entry) => {
    const title = normalize(entry.title);
    const corpus = `${title} ${normalize(entry.type)} ${normalize(entry.terms ?? "")}`;
    const score = words.every((word) => corpus.includes(word))
      ? (title.includes(normalized) ? 3 : words.some((word) => title.includes(word)) ? 2 : 1)
      : 0;
    return { entry, score };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, 8).map(({ entry }) => entry);
}
