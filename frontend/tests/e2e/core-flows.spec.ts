import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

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
  const reflection = page.locator("#wwg-learning-reflection-1-0");
  await reflection.fill("I will make one practical change this week.");
  await page.getByRole("button", { name: "Mark lesson as completed" }).click();
  await page.reload();
  await nav(page, "Learn").click();
  await expect(page.getByText("1 of 12 lessons completed")).toBeVisible();
  await expect(page.locator("#wwg-learning-reflection-1-0")).toHaveValue("I will make one practical change this week.");
});

test("all twelve foundational lesson reflections persist independently across reloads", async ({ page }) => {
  await nav(page, "Learn").click();
  const expected: string[] = [];
  for (let id = 1; id <= 12; id++) {
    const reflectionId = `#wwg-learning-reflection-${id}-0`;
    const value = `Foundational lesson ${id}: one practical step.`;
    await page.locator(reflectionId).fill(value);
    expected.push(value);
    if (id < 12) {
      await page.getByRole("button", { name: new RegExp(`^0?${id + 1}\\s`) }).click();
    }
  }
  await page.reload();
  await nav(page, "Learn").click();
  for (let id = 1; id <= 12; id++) {
    await expect(page.locator(`#wwg-learning-reflection-${id}-0`)).toHaveValue(expected[id - 1]);
    if (id < 12) {
      await page.getByRole("button", { name: new RegExp(`^0?${id + 1}\\s`) }).click();
    }
  }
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
    await page.getByRole("button", { name: "Next module" }).click();
    await page.getByRole("button", { name: "Previous module" }).click();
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


test("Journal backup restores validated app records through the real file input", async ({ page }) => {
  await nav(page, "Journal").click();
  await page.getByLabel("My vision and direction for the year").fill("A vision recovered from backup.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await page.getByRole("button", { name: "Download my data" }).click();
  const backup = {
    product: "Whole Woman Global",
    exportedAt: new Date().toISOString(),
    records: { "wow-vision": "Restored from a verified backup." },
  };
  page.on("dialog", dialog => dialog.accept());
  const restoreReload = page.waitForNavigation({ waitUntil: "load" });
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "whole-woman-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await restoreReload;
  await expect.poll(() => page.evaluate(() => localStorage.getItem("wow-vision"))).toBe("Restored from a verified backup.");
  await nav(page, "Journal").click();
  await expect(page.getByLabel("My vision and direction for the year")).toHaveValue("Restored from a verified backup.");
});

test("Journal reports a browser storage write failure without claiming the entry was saved", async ({ page }) => {
  await page.addInitScript(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "wow-vision" || key === "wow-anchor-word") throw new DOMException("Quota exceeded", "QuotaExceededError");
      return original.call(this, key, value);
    };
  });
  await page.goto("/");
  await nav(page, "Journal").click();
  await page.getByLabel("My vision and direction for the year").fill("This must not be reported as saved.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("alert")).toContainText("Could not save annual vision and planning entries");
});

test("clearing saved data removes app records but preserves unrelated browser storage", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem("wow-vision", "private plan");
    localStorage.setItem("wow-gratitude-2026-12-14", "private gratitude entry");
    localStorage.setItem("unrelated-site-setting", "keep me");
  });
  await nav(page, "Journal").click();
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Clear my saved data" }).click();
  await page.waitForLoadState("load");
  const values = await page.evaluate(() => ({
    app: localStorage.getItem("wow-vision"),
    gratitude: localStorage.getItem("wow-gratitude-2026-12-14"),
    unrelated: localStorage.getItem("unrelated-site-setting"),
  }));
  expect(values).toEqual({ app: null, gratitude: null, unrelated: "keep me" });
});

test("adult BMI calculator supports unit conversion and gives a bounded result", async ({ page }) => {
  await nav(page, "Food & Body").click();
  await page.getByLabel("Weight (kg)").fill("65");
  await page.getByLabel("Height (cm)").fill("170");
  await expect(page.getByText("22.5", { exact: true })).toBeVisible();
  await page.getByLabel("Weight unit").selectOption("lb");
  await expect(page.getByLabel("Weight (lb)")).toHaveValue("143.3");
  await page.getByLabel("Height unit").selectOption("in");
  await expect(page.getByLabel("Height (in)")).toHaveValue("66.93");
});

test("mobile viewport keeps navigation and main content available without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
  await nav(page, "Pregnancy").click();
  await expect(page.getByRole("heading", { name: "Pregnancy, one step at a time." })).toBeVisible();
});


test("Journal rejects an invalid backup without replacing existing browser data", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("wow-vision", "keep the existing plan"));
  await nav(page, "Journal").click();
  page.on("dialog", dialog => dialog.accept());
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "invalid-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({
      product: "Not Whole Woman Global",
      records: { "wow-vision": "must not be imported" },
    })),
  });
  await expect.poll(() => page.evaluate(() => localStorage.getItem("wow-vision"))).toBe("keep the existing plan");
});

test("Journal failed browser storage restore does not claim success or replace previous data", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("wow-vision", "existing plan");
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === "wow-vision") throw new DOMException("Quota exceeded", "QuotaExceededError");
      return original.call(this, key, value);
    };
  });
  await page.goto("/");
  await nav(page, "Journal").click();
  page.on("dialog", dialog => dialog.accept());
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "valid-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({
      product: "Whole Woman Global",
      exportedAt: new Date().toISOString(),
      records: { "wow-vision": "replacement plan" },
    })),
  });
  await expect.poll(() => page.evaluate(() => localStorage.getItem("wow-vision"))).toBe("existing plan");
});

test("Pregnancy checklist rejects a future last-period date and retains the previous valid date", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("wow-last-period", "2026-11-01"));
  await page.reload();
  await nav(page, "Pregnancy").click();
  const date = page.getByLabel("First day of last period");
  await expect(date).toHaveValue("2026-11-01");
  await date.fill("2027-01-01");
  await expect(date).toHaveValue("2026-11-01");
  await expect(page.getByRole("alert")).toContainText("could not be saved");
});

test("BMI calculator does not display a result for zero or missing measurements", async ({ page }) => {
  await page.goto("/");
  await nav(page, "Food & Body").click();
  await page.getByLabel("Weight (kg)").fill("0");
  await page.getByLabel("Height (cm)").fill("170");
  await expect(page.getByText("Your BMI")).toHaveCount(0);
  await page.getByLabel("Weight (kg)").fill("65");
  await page.getByLabel("Height (cm)").fill("");
  await expect(page.getByText("Your BMI")).toHaveCount(0);
});


test("every Relationships, Finance, Career and Health module keeps its own reflection and completion after reload", async ({ page }) => {
  const pathways = [
    { name: "Relationships", nav: "Relationship learning modules", count: 8, selector: ".wwg-reflection textarea" },
    { name: "Financial Empowerment", nav: "Financial empowerment modules", count: 10, selector: ".wwg-reflection textarea" },
    { name: "Career & Entrepreneurship", nav: "Career and Entrepreneurship modules", count: 9, selector: ".wwg-reflection textarea" },
    { name: "Health & Wellness", nav: "Health and Wellness modules", count: 7, selector: ".wow-health-lesson textarea" },
  ];
  for (const pathway of pathways) {
    await nav(page, pathway.name).click();
    const moduleNav = page.getByRole("navigation", { name: pathway.nav });
    await expect(moduleNav.getByRole("button")).toHaveCount(pathway.count);
    const expected: string[] = [];
    for (let index = 0; index < pathway.count; index++) {
      await moduleNav.getByRole("button").nth(index).click();
      const value = `${pathway.name} module ${index + 1}: an independent reflection.`;
      await page.locator(pathway.selector).first().fill(value);
      expected.push(value);
      await page.getByRole("button", { name: "Mark module as completed" }).click();
    }
    await expect(page.getByText(`${pathway.count} of ${pathway.count} modules completed`)).toBeVisible();
    await page.reload();
    await nav(page, pathway.name).click();
    const restoredNav = page.getByRole("navigation", { name: pathway.nav });
    await expect(restoredNav.getByRole("button")).toHaveCount(pathway.count);
    await expect(restoredNav.locator('[aria-label="Completed"]')).toHaveCount(pathway.count);
    for (let index = 0; index < pathway.count; index++) {
      await restoredNav.getByRole("button").nth(index).click();
      await expect(page.locator(pathway.selector).first()).toHaveValue(expected[index]);
    }
    await expect(page.getByText(`${pathway.count} of ${pathway.count} modules completed`)).toBeVisible();
  }
});

test("desktop layout and essential accessibility landmarks remain available", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
  await expect(page.locator("main#main-content")).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  await nav(page, "Financial Empowerment").click();
  await expect(page.getByRole("navigation", { name: "Financial empowerment modules" })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "Completed financial empowerment modules" })).toHaveAttribute("aria-valuenow", "0");
  await expect(page.locator(".wwg-reflection textarea").first()).toBeVisible();
});


test("screen-reader essentials expose named controls, image alternatives and ordered headings", async ({ page }) => {
  const sections = ["Home", "Pregnancy", "Food & Body", "Learn", "Relationships", "Financial Empowerment", "Career & Entrepreneurship", "Health & Wellness", "Journal"];
  for (const section of sections) {
    await nav(page, section).click();
    const audit = await page.evaluate(() => {
      const visible = (element: Element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      };
      const controls = Array.from(document.querySelectorAll("button, a, input, select, textarea"))
        .filter(visible)
        .map(element => {
          const el = element as HTMLInputElement;
          const labelled = Boolean(
            el.getAttribute("aria-label") ||
            el.getAttribute("aria-labelledby") ||
            el.getAttribute("title") ||
            (el.labels && el.labels.length > 0) ||
            (el.tagName === "BUTTON" && el.textContent?.trim()) ||
            (el.tagName === "A" && el.textContent?.trim())
          );
          return { tag: el.tagName, type: el.type, labelled };
        });
      const images = Array.from(document.querySelectorAll("img")).filter(visible)
        .map(img => ({ alt: img.getAttribute("alt"), decorative: img.getAttribute("role") === "presentation" || img.getAttribute("aria-hidden") === "true" }));
      const headings = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).filter(visible).map(h => Number(h.tagName.slice(1)));
      return { controls, images, headings };
    });
    expect(audit.controls.filter(control => !control.labelled), `${section}: unnamed visible controls`).toEqual([]);
    expect(audit.images.filter(img => img.alt === null && !img.decorative), `${section}: images missing alt text`).toEqual([]);
    expect(audit.headings.length, `${section}: no visible heading`).toBeGreaterThan(0);
    expect(audit.headings[0], `${section}: first heading should be an h1`).toBe(1);
    for (let index = 1; index < audit.headings.length; index++) {
      expect(audit.headings[index] - audit.headings[index - 1], `${section}: heading level skipped`).toBeLessThanOrEqual(1);
    }
  }
});

test("keyboard focus can move through visible navigation and form controls on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Tab");
  const focused = await page.evaluate(() => {
    const element = document.activeElement;
    return {
      tag: element?.tagName,
      name: element?.getAttribute("aria-label") || element?.textContent?.trim() || "",
      visible: Boolean(element && element.getBoundingClientRect().width && element.getBoundingClientRect().height),
    };
  });
  expect(focused.tag).toBeTruthy();
  expect(focused.visible).toBe(true);
  await nav(page, "Journal").click();
  const journalEntry = page.getByLabel("Daily journal entries");
  await expect(journalEntry).toBeVisible();
  await journalEntry.focus();
  await expect(journalEntry).toBeFocused();
});


test("five-pillar reflections for multiple months survive a real backup and restore", async ({ page }) => {
  await nav(page, "Journal").click();
  const month = page.getByRole("textbox", { name: "Month under review", exact: true });
  const pillars = [
    { label: "Faith monthly reflection", key: "faith" },
    { label: "Family and Friends monthly reflection", key: "family" },
    { label: "Finance monthly reflection", key: "finance" },
    { label: "Femininity monthly reflection", key: "femininity" },
    { label: "Fulfilment monthly reflection", key: "fulfilment" },
  ];
  const expected = new Map<string, string[]>();

  for (const [monthValue, prefix] of [["2026-01", "January"], ["2026-02", "February"]]) {
    await month.fill(monthValue);
    const values = pillars.map(({ key }) => `${prefix} ${key} reflection preserved.`);
    for (let index = 0; index < pillars.length; index++) {
      await page.getByLabel(pillars[index].label).fill(values[index]);
    }
    await page.getByRole("button", { name: "Save my five-pillar review" }).click();
    await expect(page.getByRole("status")).toContainText("Saved five-pillar monthly review");
    expected.set(monthValue, values);
  }

  page.once("dialog", dialog => dialog.accept());
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my data" }).click();
  const download = await downloadPromise;
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();
  const backup = JSON.parse(await readFile(backupPath!, "utf8"));
  expect(backup.product).toBe("Whole Woman Global");
  for (const [monthValue, values] of expected) {
    for (let index = 0; index < pillars.length; index++) {
      expect(backup.records[`wow-pillar-review-${monthValue}-${pillars[index].key}`]).toBe(values[index]);
    }
  }

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await nav(page, "Journal").click();
  // Restore presents a confirmation and then a success alert before reloading.
  page.on("dialog", dialog => dialog.accept());
  const restoreReload = page.waitForNavigation({ waitUntil: "load" });
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "whole-woman-multi-month-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await restoreReload;
  await nav(page, "Journal").click();

  for (const [monthValue, values] of expected) {
    await month.fill(monthValue);
    for (let index = 0; index < pillars.length; index++) {
      await expect(page.getByLabel(pillars[index].label)).toHaveValue(values[index]);
    }
  }
});


test("daily time maps remain separate by date and restore after reload", async ({ page }) => {
  await nav(page, "Journal").click();
  const date = page.getByLabel("Planning date");
  const outcome = page.getByLabel("My main outcome for today");
  const morning = page.getByLabel("Morning schedule and activities");

  await date.fill("2026-12-14");
  await outcome.fill("Finish the December planning review.");
  await morning.fill("08:00 — focused writing.");
  await page.getByRole("button", { name: "Save my daily plan and time map" }).click();
  await expect(page.getByRole("status")).toContainText("Saved daily plan and time map");

  await date.fill("2026-12-15");
  await expect(outcome).toHaveValue("");
  await expect(morning).toHaveValue("");
  await outcome.fill("Prepare the next day's priorities.");
  await morning.fill("09:00 — project preparation.");
  await page.getByRole("button", { name: "Save my daily plan and time map" }).click();

  await date.fill("2026-12-14");
  await expect(outcome).toHaveValue("Finish the December planning review.");
  await expect(morning).toHaveValue("08:00 — focused writing.");
  await date.fill("2026-12-15");
  await expect(outcome).toHaveValue("Prepare the next day's priorities.");
  await expect(morning).toHaveValue("09:00 — project preparation.");

  await page.reload();
  await nav(page, "Journal").click();
  await expect(date).toHaveValue("2026-12-15");
  await expect(outcome).toHaveValue("Prepare the next day's priorities.");
  await expect(morning).toHaveValue("09:00 — project preparation.");
  await date.fill("2026-12-14");
  await expect(outcome).toHaveValue("Finish the December planning review.");
  await expect(morning).toHaveValue("08:00 — focused writing.");
});


test("weekly priorities remain separate by ISO week and restore after reload", async ({ page }) => {
  await nav(page, "Journal").click();
  const week = page.getByLabel("Week beginning");
  const weeklyPlan = page.getByLabel("My weekly priorities and schedule");

  await week.fill("2026-W50");
  await weeklyPlan.fill("Week 50: finish the current project and make time for rest.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("status")).toContainText("Saved annual vision and planning entries");

  await week.fill("2026-W51");
  await expect(weeklyPlan).toHaveValue("");
  await weeklyPlan.fill("Week 51: review progress and prepare the next quarter.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();

  await week.fill("2026-W50");
  await expect(weeklyPlan).toHaveValue("Week 50: finish the current project and make time for rest.");
  await week.fill("2026-W51");
  await expect(weeklyPlan).toHaveValue("Week 51: review progress and prepare the next quarter.");

  await page.reload();
  await nav(page, "Journal").click();
  await expect(week).toHaveValue("2026-W51");
  await expect(weeklyPlan).toHaveValue("Week 51: review progress and prepare the next quarter.");
  await week.fill("2026-W50");
  await expect(weeklyPlan).toHaveValue("Week 50: finish the current project and make time for rest.");
});


test("annual and monthly planning histories remain separate by period", async ({ page }) => {
  await nav(page, "Journal").click();
  const year = page.getByLabel("Planning year");
  const vision = page.getByLabel("My vision and direction for the year");
  const q1 = page.getByLabel("Quarter 1 goals and action plan");
  const month = page.getByLabel("Month under review for personal planning");
  const monthly = page.getByLabel("Monthly reflection and progress review");

  await year.fill("2026");
  await vision.fill("2026: build a stable and purposeful year.");
  await q1.fill("2026 Q1: complete the first learning milestone.");
  await month.fill("2026-01");
  await monthly.fill("January 2026: establish consistent routines.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("status")).toContainText("Saved annual vision and planning entries");

  await year.fill("2027");
  await expect(vision).toHaveValue("");
  await expect(q1).toHaveValue("");
  await vision.fill("2027: develop the next stage of the platform.");
  await q1.fill("2027 Q1: complete the next development milestone.");
  await month.fill("2027-01");
  await expect(monthly).toHaveValue("");
  await monthly.fill("January 2027: review new priorities.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();

  await year.fill("2026");
  await expect(vision).toHaveValue("2026: build a stable and purposeful year.");
  await expect(q1).toHaveValue("2026 Q1: complete the first learning milestone.");
  await month.fill("2026-01");
  await expect(monthly).toHaveValue("January 2026: establish consistent routines.");
  // Persist the selected 2026 year and January review as the active planning context.
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("status")).toContainText("Saved annual vision and planning entries");

  await page.reload();
  await nav(page, "Journal").click();
  await expect(year).toHaveValue("2026");
  await expect(vision).toHaveValue("2026: build a stable and purposeful year.");
  await expect(q1).toHaveValue("2026 Q1: complete the first learning milestone.");
  await month.fill("2027-01");
  await expect(monthly).toHaveValue("January 2027: review new priorities.");
});


test("legacy annual and monthly journal backups migrate into the selected period records", async ({ page }) => {
  await nav(page, "Journal").click();
  const backup = {
    product: "Whole Woman Global",
    exportedAt: new Date().toISOString(),
    records: {
      "wow-planning-year": "2024",
      "wow-vision": "Legacy vision from the 2024 journal.",
      "wow-anchor-word": "Steadfast",
      "wow-quarter-1": "Legacy Q1 action plan.",
      "wow-quarter-2": "Legacy Q2 action plan.",
      "wow-quarter-3": "Legacy Q3 action plan.",
      "wow-quarter-4": "Legacy Q4 action plan.",
      "wow-monthly-review-month": "2024-06",
      "wow-monthly-review": "Legacy June 2024 monthly reflection.",
    },
  };

  page.on("dialog", dialog => dialog.accept());
  const restoreReload = page.waitForNavigation({ waitUntil: "load" });
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "whole-woman-legacy-planning-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await restoreReload;
  await nav(page, "Journal").click();

  const year = page.getByLabel("Planning year");
  const vision = page.getByLabel("My vision and direction for the year");
  const q1 = page.getByLabel("Quarter 1 goals and action plan");
  const month = page.getByLabel("Month under review for personal planning");
  const monthly = page.getByLabel("Monthly reflection and progress review");
  await expect(year).toHaveValue("2024");
  await expect(vision).toHaveValue("Legacy vision from the 2024 journal.");
  await expect(q1).toHaveValue("Legacy Q1 action plan.");
  await expect(month).toHaveValue("2024-06");
  await expect(monthly).toHaveValue("Legacy June 2024 monthly reflection.");

  await year.fill("2025");
  await expect(vision).toHaveValue("");
  await month.fill("2024-07");
  await expect(monthly).toHaveValue("");
  await year.fill("2024");
  await expect(vision).toHaveValue("Legacy vision from the 2024 journal.");
  await month.fill("2024-06");
  await expect(monthly).toHaveValue("Legacy June 2024 monthly reflection.");
});


test("annual, monthly, weekly and daily planning periods survive a full backup and restore", async ({ page }) => {
  await nav(page, "Journal").click();
  const year = page.getByLabel("Planning year");
  const vision = page.getByLabel("My vision and direction for the year");
  const monthlyPeriod = page.getByLabel("Month under review for personal planning");
  const monthly = page.getByLabel("Monthly reflection and progress review");
  const week = page.getByLabel("Week beginning");
  const weekly = page.getByLabel("My weekly priorities and schedule");
  const day = page.getByLabel("Planning date");
  const daily = page.getByLabel("My main outcome for today");

  await year.fill("2026");
  await vision.fill("2026 annual vision retained after restore.");
  await monthlyPeriod.fill("2026-01");
  await monthly.fill("January 2026 monthly review retained.");
  await week.fill("2026-W50");
  await weekly.fill("Week 50 priorities retained.");
  await day.fill("2026-12-14");
  await daily.fill("December 14 daily outcome retained.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await expect(page.getByRole("status")).toContainText("Saved annual vision and planning entries");
  await page.getByRole("button", { name: "Save my daily plan and time map" }).click();
  await expect(page.getByRole("status")).toContainText("Saved daily plan and time map");

  await year.fill("2027");
  await vision.fill("2027 annual vision retained after restore.");
  await monthlyPeriod.fill("2027-02");
  await monthly.fill("February 2027 monthly review retained.");
  await week.fill("2027-W05");
  await weekly.fill("Week 5 priorities retained.");
  await day.fill("2027-02-02");
  await daily.fill("February 2 daily outcome retained.");
  await page.getByRole("button", { name: "Save my annual plan" }).click();
  await page.getByRole("button", { name: "Save my daily plan and time map" }).click();

  page.once("dialog", dialog => dialog.accept());
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my data" }).click();
  const download = await downloadPromise;
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();
  const backup = JSON.parse(await readFile(backupPath!, "utf8"));
  expect(backup.records["wow-vision-2026"]).toBe("2026 annual vision retained after restore.");
  expect(backup.records["wow-vision-2027"]).toBe("2027 annual vision retained after restore.");
  expect(backup.records["wow-monthly-review-2026-01"]).toBe("January 2026 monthly review retained.");
  expect(backup.records["wow-monthly-review-2027-02"]).toBe("February 2027 monthly review retained.");
  expect(backup.records["wow-weekly-plan-2026-W50"]).toBe("Week 50 priorities retained.");
  expect(backup.records["wow-weekly-plan-2027-W05"]).toBe("Week 5 priorities retained.");
  expect(backup.records["wow-plan-2026-12-14-goal"]).toBe("December 14 daily outcome retained.");
  expect(backup.records["wow-plan-2027-02-02-goal"]).toBe("February 2 daily outcome retained.");

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await nav(page, "Journal").click();
  page.on("dialog", dialog => dialog.accept());
  const restoreNavigation = page.waitForNavigation({ waitUntil: "load" });
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "whole-woman-all-planning-periods-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await restoreNavigation;
  await nav(page, "Journal").click();

  await expect(year).toHaveValue("2027");
  await expect(vision).toHaveValue("2027 annual vision retained after restore.");
  await expect(monthlyPeriod).toHaveValue("2027-02");
  await expect(monthly).toHaveValue("February 2027 monthly review retained.");
  await expect(week).toHaveValue("2027-W05");
  await expect(weekly).toHaveValue("Week 5 priorities retained.");
  await expect(day).toHaveValue("2027-02-02");
  await expect(daily).toHaveValue("February 2 daily outcome retained.");

  await year.fill("2026");
  await expect(vision).toHaveValue("2026 annual vision retained after restore.");
  await monthlyPeriod.fill("2026-01");
  await expect(monthly).toHaveValue("January 2026 monthly review retained.");
  await week.fill("2026-W50");
  await expect(weekly).toHaveValue("Week 50 priorities retained.");
  await day.fill("2026-12-14");
  await expect(daily).toHaveValue("December 14 daily outcome retained.");
});


test("monthly devotional reflections save independently and restore after reload", async ({ page }) => {
  await nav(page, "Journal").click();
  const month = page.getByLabel("Devotional month under review");
  const reflection = page.getByLabel("My devotional reflection");

  await month.fill("2026-01");
  await expect(page.getByRole("heading", { name: "January reading focus" })).toBeVisible();
  await reflection.fill("January: Ruth's story reminds me to practise loyalty and wise care.");
  await page.getByRole("button", { name: "Save my devotional reflection" }).click();
  await expect(page.getByRole("status")).toContainText("Saved monthly devotional reflection");

  await month.fill("2026-02");
  await expect(page.getByRole("heading", { name: "February reading focus" })).toBeVisible();
  await expect(reflection).toHaveValue("");
  await reflection.fill("February: Deborah and Hannah encourage prayer, courage and decisive action.");
  await page.getByRole("button", { name: "Save my devotional reflection" }).click();
  await expect(page.getByRole("status")).toContainText("Saved monthly devotional reflection");

  await month.fill("2026-01");
  await expect(reflection).toHaveValue("January: Ruth's story reminds me to practise loyalty and wise care.");
  await month.fill("2026-02");
  await expect(reflection).toHaveValue("February: Deborah and Hannah encourage prayer, courage and decisive action.");

  await page.reload();
  await nav(page, "Journal").click();
  await expect(month).toHaveValue("2026-02");
  await expect(reflection).toHaveValue("February: Deborah and Hannah encourage prayer, courage and decisive action.");
  await month.fill("2026-01");
  await expect(reflection).toHaveValue("January: Ruth's story reminds me to practise loyalty and wise care.");

  page.once("dialog", dialog => dialog.accept());
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my data" }).click();
  const download = await downloadPromise;
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();
  const backup = JSON.parse(await readFile(backupPath!, "utf8"));
  expect(backup.records["wow-devotional-reflection-2026-01"]).toBe("January: Ruth's story reminds me to practise loyalty and wise care.");
  expect(backup.records["wow-devotional-reflection-2026-02"]).toBe("February: Deborah and Hannah encourage prayer, courage and decisive action.");
});


test("gratitude journal keeps entries separate by date and includes them in backups", async ({ page }) => {
  await nav(page, "Journal").click();
  const date = page.getByLabel("Gratitude date");
  const entry = page.getByLabel("What am I grateful for today?");

  await date.fill("2026-12-14");
  await entry.fill("I am grateful for the encouragement and progress I experienced.");
  await page.getByRole("button", { name: "Save my gratitude entry" }).click();
  await expect(page.getByRole("status")).toContainText("Saved gratitude journal entry");

  await date.fill("2026-12-15");
  await expect(entry).toHaveValue("");
  await entry.fill("I appreciate the opportunity to learn and serve.");
  await page.getByRole("button", { name: "Save my gratitude entry" }).click();
  await expect(page.getByRole("status")).toContainText("Saved gratitude journal entry");

  await date.fill("2026-12-14");
  await expect(entry).toHaveValue("I am grateful for the encouragement and progress I experienced.");
  await date.fill("2026-12-15");
  await expect(entry).toHaveValue("I appreciate the opportunity to learn and serve.");

  await page.reload();
  await nav(page, "Journal").click();
  await expect(date).toHaveValue("2026-12-15");
  await expect(entry).toHaveValue("I appreciate the opportunity to learn and serve.");
  await date.fill("2026-12-14");
  await expect(entry).toHaveValue("I am grateful for the encouragement and progress I experienced.");

  page.once("dialog", dialog => dialog.accept());
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my data" }).click();
  const download = await downloadPromise;
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();
  const backup = JSON.parse(await readFile(backupPath!, "utf8"));
  expect(backup.records["wow-gratitude-2026-12-14"]).toBe("I am grateful for the encouragement and progress I experienced.");
  expect(backup.records["wow-gratitude-2026-12-15"]).toBe("I appreciate the opportunity to learn and serve.");
});


test("gratitude entries restore from backup and clear without affecting unrelated browser data", async ({ page }) => {
  await page.goto("/");
  const backup = {
    product: "Whole Woman Global",
    exportedAt: "2026-12-15T00:00:00.000Z",
    records: {
      "wow-gratitude-2026-12-14": "Restored gratitude entry for December 14.",
      "wow-gratitude-2026-12-15": "Restored gratitude entry for December 15.",
    },
  };
  await page.evaluate(() => localStorage.setItem("unrelated-site-setting", "preserve this"));
  page.on("dialog", dialog => dialog.accept());
  const restoreNavigation = page.waitForNavigation({ waitUntil: "load" });
  await page.getByLabel("Choose a Whole Woman Global backup file").setInputFiles({
    name: "gratitude-restore-backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await restoreNavigation;
  await nav(page, "Journal").click();

  const date = page.getByLabel("Gratitude date");
  const entry = page.getByLabel("What am I grateful for today?");
  await date.fill("2026-12-14");
  await expect(entry).toHaveValue("Restored gratitude entry for December 14.");
  await date.fill("2026-12-15");
  await expect(entry).toHaveValue("Restored gratitude entry for December 15.");

  await page.evaluate(() => {
    localStorage.setItem("wow-gratitude-2026-12-14", "Restored gratitude entry for December 14.");
    localStorage.setItem("wow-gratitude-2026-12-15", "Restored gratitude entry for December 15.");
  });
  await page.getByRole("button", { name: "Clear my saved data" }).click();
  await page.waitForLoadState("load");
  const result = await page.evaluate(() => ({
    first: localStorage.getItem("wow-gratitude-2026-12-14"),
    second: localStorage.getItem("wow-gratitude-2026-12-15"),
    unrelated: localStorage.getItem("unrelated-site-setting"),
  }));
  expect(result).toEqual({ first: null, second: null, unrelated: "preserve this" });
});
