import { test, expect } from "@playwright/test";

const nav = (page, name: string) =>
  page.getByRole("navigation", { name: "Main navigation" }).getByRole("button", { name });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
});

test("pregnancy checklist and last-period date survive a real page reload", async ({ page }) => {
  await nav(page, "Pregnancy").click();
  await page.getByLabel("Nausea, with or without vomiting").check();
  const date = page.getByLabel("First day of last period");
  await date.fill("2026-11-01");
  await expect(page.getByText("1 of 19 signs selected.")).toBeVisible();
  await page.reload();
  await nav(page, "Pregnancy").click();
  await expect(page.getByLabel("Nausea, with or without vomiting")).toBeChecked();
  await expect(page.getByLabel("First day of last period")).toHaveValue("2026-11-01");
});

test("Journal annual planning entries survive reload and report saved status", async ({ page }) => {
  await nav(page, "Journal").click();
  await page.getByLabel("My vision and direction for the year").fill("Build a sustainable, purposeful year.");
  await page.getByLabel("My guiding word for the year").fill("Consistency");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("status")).toContainText("Saved annual vision and planning entries");
  await page.reload();
  await nav(page, "Journal").click();
  await expect(page.getByLabel("My vision and direction for the year")).toHaveValue("Build a sustainable, purposeful year.");
  await expect(page.getByLabel("My guiding word for the year")).toHaveValue("Consistency");
});

test("Food and Body meal notes and shopping list persist across reload", async ({ page }) => {
  await nav(page, "Food & Body").click();
  await page.getByLabel("My meal adjustments and family preferences").fill("No peanuts; family prefers local vegetables.");
  await page.getByLabel("My shopping list").fill("Beans, vegetables, eggs.");
  await page.getByRole("button", { name: "Save meal plan and shopping list" }).click();
  await page.reload();
  await nav(page, "Food & Body").click();
  await expect(page.getByLabel("My meal adjustments and family preferences")).toHaveValue("No peanuts; family prefers local vegetables.");
  await expect(page.getByLabel("My shopping list")).toHaveValue("Beans, vegetables, eggs.");
});

test("foundational learning reflections and completion restore after reload", async ({ page }) => {
  await nav(page, "Learn").click();
  await expect(page.getByText("0 of 12 lessons completed")).toBeVisible();
  const reflection = page.locator("#wwg-learning-reflection-1");
  await reflection.fill("I will make one practical change this week.");
  await page.getByRole("button", { name: "Mark lesson as completed" }).click();
  await page.reload();
  await nav(page, "Learn").click();
  await expect(page.getByText("1 of 12 lessons completed")).toBeVisible();
  await expect(page.locator("#wwg-learning-reflection-1")).toHaveValue("I will make one practical change this week.");
});

test("Relationships, Finance, Career and Health completion records persist independently", async ({ page }) => {
  const cases = [
    { name: "Relationships", heading: "0 of 8 modules completed", done: "1 of 8 modules completed", button: "Mark module as completed" },
    { name: "Financial Empowerment", heading: "0 of 10 modules completed", done: "1 of 10 modules completed", button: "Mark module as completed" },
    { name: "Career & Entrepreneurship", heading: "0 of 9 modules completed", done: "1 of 9 modules completed", button: "Mark module as completed" },
    { name: "Health & Wellness", heading: "0 of 7 modules completed", done: "1 of 7 modules completed", button: "Mark module as completed" },
  ];
  for (const item of cases) {
    await nav(page, item.name).click();
    await expect(page.getByText(item.heading)).toBeVisible();
    await page.getByRole("button", { name: item.button }).click();
    await expect(page.getByText(item.done)).toBeVisible();
    await page.reload();
    await nav(page, item.name).click();
    await expect(page.getByText(item.done)).toBeVisible();
  }
});

test("keyboard users can skip navigation and reach the main content", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
});
