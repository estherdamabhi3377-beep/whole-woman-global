import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const map = readFileSync(new URL("../../CONTENT-MAP.md", import.meta.url), "utf8");
const enrichment = readFileSync(new URL("../src/lessonEnrichment.ts", import.meta.url), "utf8");
const learn = readFileSync(new URL("../src/Learn.tsx", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/WOW.tsx", import.meta.url), "utf8");

test("the documented foundational library contains all twelve lessons", () => {
  const titles = [
    "You Are More Than What You Do", "Know What Matters to You",
    "Boundaries Are a Form of Wisdom", "Name What You Feel",
    "Rest Is Not Laziness", "When Life Feels Heavy",
    "Words Build or Break Relationships", "Love Needs Grace and Responsibility",
    "Purpose Can Grow With You", "Money Is a Tool, Not Your Identity",
    "Your Health Deserves a Place on the Calendar", "Your Next Right Step"
  ];
  for (const title of titles) assert.ok(map.includes(title), `Missing documented lesson: ${title}`);
});

test("every stable lesson ID has teaching, reflection and related content", () => {
  for (let id = 1; id <= 12; id++) {
    assert.match(enrichment, new RegExp(`\\n  ${id}: \\{`), `Missing enrichment for lesson ${id}`);
  }
  assert.equal((enrichment.match(/\{ heading:/g) ?? []).length, 48, "Expected four teaching sections per lesson");
  assert.equal((enrichment.match(/reflectionQuestions:/g) ?? []).length, 12);
  assert.equal((enrichment.match(/related:/g) ?? []).length, 12);
});

test("all related-lesson links point to a real lesson", () => {
  const titles = [
    "You Are More Than What You Do", "Know What Matters to You",
    "Boundaries Are a Form of Wisdom", "Name What You Feel",
    "Rest Is Not Laziness", "When Life Feels Heavy",
    "Words Build or Break Relationships", "Love Needs Grace and Responsibility",
    "Purpose Can Grow With You", "Money Is a Tool, Not Your Identity",
    "Your Health Deserves a Place on the Calendar", "Your Next Right Step"
  ];
  const relatedBlocks = enrichment.split(/\n\s*related:\s*\[/).slice(1).map((block) => block.split("]")[0]);
  assert.equal(relatedBlocks.length, 12, "Every lesson should provide related lessons");
  for (const block of relatedBlocks) {
    const links = [...block[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
    assert.equal(links.length, 3, "Each lesson should offer three related lessons");
    for (const title of links) assert.ok(titles.includes(title), `Related lesson does not exist: ${title}`);
  }
});

test("Learn connects to the existing enrichment and preserves the seven original pages", () => {
  assert.ok(learn.includes('from "./lessonEnrichment"'));
  for (const page of ["home", "period", "pregnancy", "food", "book", "journal", "about"]) {
    assert.ok(app.includes(`"${page}"`), `Existing page ${page} is missing`);
  }
  assert.ok(app.includes('"learn"'), "Learn navigation is not connected");
});
