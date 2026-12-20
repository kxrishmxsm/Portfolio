import assert from "node:assert/strict";
import { test } from "node:test";
import { getAgentReply, maxQuestionLength, suggestedQuestions } from "../src/lib/agent.ts";
import { parseSiteUrl } from "../src/lib/site.ts";
import { moveWorkflow, workflow } from "../src/lib/workflow.ts";

test("each suggested prompt provides a grounded answer", () => {
  for (const question of suggestedQuestions) assert.equal(getAgentReply(question).kind, "answer");
});
test("custom questions match topics without case sensitivity", () => {
  assert.match(getAgentReply("  What was the QUERY LATENCY?  ").source, /analytics/);
});
test("out-of-scope questions get a transparent fallback", () => {
  assert.equal(getAgentReply("What is the weather?").kind, "fallback");
});
test("blank and oversized questions return validation errors", () => {
  assert.equal(getAgentReply("  ").kind, "error");
  assert.equal(getAgentReply("a".repeat(maxQuestionLength + 1)).kind, "error");
});
test("workflow loops forward and backward", () => {
  assert.equal(moveWorkflow(workflow.length - 1, 1), 0);
  assert.equal(moveWorkflow(0, -1), workflow.length - 1);
});
test("SEO resolves production and absent origins", () => {
  assert.equal(parseSiteUrl(undefined, "example.vercel.app")?.origin, "https://example.vercel.app");
  assert.equal(parseSiteUrl(" https://example.com ", "example.vercel.app")?.origin, "https://example.com");
  assert.equal(parseSiteUrl(), undefined);
});
test("SEO rejects malformed, insecure, and credentialed origins", () => {
  for (const url of ["nonsense", "http://example.com", "https://user:pass@example.com", "https://example.com/path"]) {
    assert.equal(parseSiteUrl(url), undefined);
  }
});
