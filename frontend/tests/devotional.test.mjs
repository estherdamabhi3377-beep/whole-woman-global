import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const data = readFileSync(new URL("../src/devotionalData.ts", import.meta.url), "utf8");
const page = readFileSync(new URL("../src/Devotional.tsx", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/WOW.tsx", import.meta.url), "utf8");
const themeMatch = data.match(/export const devotionalThemes: Record<string,string> = (\{[\s\S]*?\});\nexport const devotionalEntries/);
const entriesMatch = data.match(/export const devotionalEntries: DevotionalEntry\[\] = (\[[\s\S]*?\]);\nexport const devotionalClosingMessage/);
assert.ok(themeMatch, "Twelve monthly themes are embedded as structured content");
assert.ok(entriesMatch, "The complete devotional dataset is embedded");
const themes = JSON.parse(themeMatch[1]);
const entries = JSON.parse(entriesMatch[1]);

test("Amazing Sisters devotional contains 365 unique, complete daily readings", () => {
  assert.equal(entries.length, 365);
  assert.deepEqual(entries.map(x => x.day), Array.from({length:365},(_,i)=>i+1));
  assert.equal(Object.keys(themes).length, 12);
  for (const entry of entries) {
    assert.ok(entry.month && themes[entry.month], "Day " + entry.day + " has a valid month");
    for (const field of ["title","scripture","teaching","prayer","declaration"]) {
      assert.equal(typeof entry[field], "string");
      assert.ok(entry[field].trim().length > 0, "Day " + entry.day + " is missing " + field);
    }
  }
  assert.equal(entries[0].title, "You Were Created with Purpose");
  assert.equal(entries[364].title, "A Woman of Thanksgiving and Purpose");
});

test("devotional reader exposes monthly navigation, search, progress and daily actions", () => {
  for (const text of ["AMAZING SISTERS","365 Days of Prayer, Purpose and Whole Womanhood","El Shaddai Women Hope","Search title, Scripture or topic","Mark today's reading complete","Browse all 365 days","READ AND MEDITATE","PRAYER","I SPEAK THIS INTO BEING"]) {
    assert.ok(page.includes(text), "Missing devotional reader feature: " + text);
  }
  assert.ok(app.includes('["devotional","365-Day Devotional"]'));
  assert.ok(app.includes('Bible Reading for the Year'));
});
