import assert from "node:assert/strict";
import { test } from "node:test";
import { getAgentReply } from "../src/lib/agent.ts";
import { searchPortfolio } from "../src/lib/search.ts";

test("empty search suggests a prompt, project, skill and leadership entry", () => {
  assert.deepEqual(searchPortfolio("  ").map(({ type }) => type), ["Ask the agent", "Project", "Skill", "Leadership"]);
});

test("search finds projects, tools, and leadership without case or order dependence", () => {
  assert.equal(searchPortfolio("jump to: AI Trade Compliance POC")[0]?.target, "trade-validation");
  assert.equal(searchPortfolio("Jump to: AI Trade Compliance")[0]?.target, "trade-validation");
  assert.ok(searchPortfolio("FASTapi langgraph").some(({ target }) => target === "enterprise-analytics"));
  assert.ok(searchPortfolio("LangGraph").some(({ target }) => target === "skill-1"));
  assert.ok(searchPortfolio("hackathon").some(({ target }) => target === "leadership-1"));
});

test("the rotating impact prompt can be submitted to the existing agent", () => {
  const [result] = searchPortfolio("Ask: How did she cut LLM tokens by 60%?");
  assert.equal(getAgentReply(result.question ?? "").kind, "answer");
});

test("unmatched input yields no results", () => {
  assert.deepEqual(searchPortfolio("weather in another galaxy"), []);
});
