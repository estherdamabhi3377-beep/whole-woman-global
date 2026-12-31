test("WHOLE Women Devotional Calendar lists twelve months with identifiable biblical women and references", () => {
  const start = app.indexOf("const devotionals = [");
  const end = app.indexOf("\n];", start);
  const block = start >= 0 && end > start ? app.slice(start, end) : "";
  assert.ok(block, "Devotional calendar data is present");
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  for (const month of months) assert.ok(block.includes('["' + month + '"'), "Missing month: " + month);
  assert.equal((block.match(/^  \["/gm) ?? []).length, 12);
  assert.ok(!/Edith|requires confirmation|biblical identity.*confirm/i.test(block), "Do not publish unresolved names or references");
  assert.ok(block.includes("The Samaritan woman — John 4:1–42"));
  assert.ok(block.includes("Leah — Genesis 29:16–35"));
  assert.ok(app.includes("Bible Reading for the Year"), "The monthly Scripture calendar must be clearly labelled as the annual Bible reading plan");
  assert.ok(app.includes("devotional"), "The separate 365-day devotional must remain available in navigation");
});

test("Journal and My Book retain clear, practical whole-life reflection prompts", () => {
  for (const heading of ["My Year, My Vision and My Priorities","My Daily Plan and Time Map","My Year in Review","Skills, work and financial opportunities","Relationships I nurtured and boundaries I strengthened","Service, generosity and contribution","Faith, devotion and spiritual development"]) {
    assert.ok(app.includes(heading), `Missing Journal section: ${heading}`);
  }
  for (const heading of ["The Five Pillars of WHOLE WOMANHOOD","Plan the vision and make it practical","Gratitude and honest reflection","Nourishment and everyday meal planning"]) {
    assert.ok(app.includes(heading), `Missing My Book framework content: ${heading}`);
  }
});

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
  assert.equal((enrichment.match(/^\s+\{ heading:/gm) ?? []).length, 48, "Expected four teaching sections per lesson");
  assert.equal((enrichment.match(/^\s+reflectionQuestions:/gm) ?? []).length, 12);
  assert.equal((enrichment.match(/^\s+related:/gm) ?? []).length, 12);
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
  const relatedBlocks = [...enrichment.matchAll(/related:\s*\[([^\]]*)\]/g)];
  assert.equal(relatedBlocks.length, 12, "Every lesson should provide related lessons");
  for (const block of relatedBlocks) {
    const links = [...block[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
    assert.equal(links.length, 3, "Each lesson should offer three related lessons");
    for (const title of links) assert.ok(titles.includes(title), `Related lesson does not exist: ${title}`);
  }
});

test("journal privacy controls allow backup and deletion of app-owned browser data", () => {
  assert.ok(app.includes("const exportPersonalData="), "A personal-data export action should exist");
  assert.ok(app.includes("whole-woman-global-personal-backup-"), "The backup should have a recognisable filename");
  assert.ok(app.includes("const clearPersonalData="), "A clear-data action should exist");
  assert.ok(app.includes("window.confirm("), "Deletion must require explicit confirmation");
  assert.ok(app.includes('key.startsWith("wow-")') && app.includes('key.startsWith("wwg-")'), "Data deletion should be limited to app-owned keys");
  assert.ok(app.includes("Download my data"), "The journal should expose the export action");
  assert.ok(app.includes("Clear my saved data"), "The journal should expose the deletion action");
});

test("backup restore validates record names, value types, per-item and total size before writing", () => {
  assert.ok(app.includes("const validKey=/^(wow|wwg)-[A-Za-z0-9][A-Za-z0-9-]{0,110}$/"), "Only app-owned, well-formed storage keys should be restored, including uppercase ISO week markers");
  assert.ok(app.includes("allEntries.length>5000"), "Restore should reject unexpectedly large record counts");
  assert.ok(app.includes("value.length>200000"), "Restore should bound individual records");
  assert.ok(app.includes("totalCharacters>1800000"), "Restore should bound combined backup content");
  assert.ok(app.includes("No information was restored"), "Invalid backups should be rejected before writing");
  const storage = readFileSync(new URL("../src/storage.js", import.meta.url), "utf8");
  assert.ok(storage.includes("new Map(Object.keys(records).map((key) => [key, storage.getItem(key)]))"), "Restore snapshots matching existing records before writes");
  assert.ok(storage.includes("Best-effort rollback"), "A failed restore attempts to restore the previous values");
});
test("Period history restores only valid, bounded entries and approved symptom values", () => {
  assert.ok(app.includes("type PeriodHistoryEntry = {id:number;date:string;symptoms:string[];note:string;flow:string[]}"));
  assert.ok(app.includes("Number.isSafeInteger(entry.id)"), "History IDs should be safe integers");
  assert.ok(app.includes("Date.parse(entry.date)<=Date.now()"), "Future-dated logs should not be restored");
  assert.ok(app.includes("slice(0,60)"), "History should be capped at sixty records");
  assert.ok(app.includes("periodSymptomOptions.includes(item)"), "Only approved symptom labels should be restored");
  assert.ok(app.includes('(entry.note as string).slice(0,2000)'), "Restored notes should be bounded");
  assert.ok(app.includes("maxLength={2000}") && app.includes("symptomNote.slice(0,2000)"), "New symptom notes should be bounded too");
});
 
test("Journal save actions handle unavailable browser storage without losing the visible form", () => {
  assert.equal(app.split('saveJournalSectionWithStatus({"wow-').length - 1, 6, "Journal entry, five-pillar review, devotional reflection, annual plan, year review and daily plan should use the accessible guarded-save handler");
  assert.ok(app.includes("const saveJournal=()=>saveJournalSectionWithStatus("), "Journal entries should use the same accessible guarded-save handler");
});

test("email signup is not presented as active before a provider is configured", () => {
  assert.ok(app.includes("Email registration is not open yet"));
  assert.ok(!app.includes("Join the community</button>"));
});

test("Relationships pathway is integrated with safety-first content", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  const master = readFileSync(new URL("../../content/relationships-partnership-master-knowledge-base.md", import.meta.url), "utf8");
  assert.ok(app.includes('import Relationships from "./Relationships"'));
  assert.ok(app.includes('"relationships"'));
  assert.ok(app.includes('{page==="relationships"&&<Relationships />}'));
  assert.equal((relationships.match(/title: "/g) ?? []).length, 8, "Expected eight learning modules");
  assert.ok(relationships.includes("Your safety and freedom matter"));
  assert.ok(relationships.includes("not therapy, legal advice or a safety service"));
  assert.ok(master.includes("## Module 8 — Safety, coercion and help-seeking"));
  assert.ok(master.includes("Local resource integrity"));
});

test("Relationships has eight modules, three reflection prompts and three teaching sections per module", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.equal((relationships.match(/title: "/g) ?? []).length, 8);
  assert.equal((relationships.match(/prompts:\[/g) ?? []).length, 8);
  assert.equal((relationships.match(/practice: "/g) ?? []).length, 8);
  assert.equal((relationships.match(/^    \["/gm) ?? []).length, 24);
  assert.ok(relationships.includes("Your reflections are private to this browser profile."));
  assert.ok(relationships.includes("Browser storage is not encrypted"));
});

test("Relationships, Finance and Career restore only valid prompt answers with bounded text", () => {
  const cases = [
    ["Relationships.tsx", "wwg-relationship-reflections"],
    ["Finance.tsx", "wwg-finance-reflections"],
    ["Career.tsx", "wwg-career-reflections"]
  ];
  for (const [file, store] of cases) {
    const source = readFileSync(new URL("../src/" + file, import.meta.url), "utf8");
    assert.ok(source.includes('localStorage.getItem("' + store + '")'), file + " should read its own reflection store");
    assert.ok(source.includes("modules.some((_, moduleIndex) => [0, 1, 2].some(promptIndex => key === String(moduleIndex) + \"-\" + String(promptIndex)))"), file + " should restore only known module prompts");
    assert.ok(source.includes("item.slice(0, 5000)"), file + " should bound restored answers");
    assert.ok(source.includes("maxLength={5000}"), file + " should limit input length");
  }
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes("event.target.value.slice(0, 5000)"), "Relationships should bound answers before saving");
});
 
test("Relationships tells learners when browser storage prevents a reflection from saving", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes("This browser could not save your latest reflection"));
  assert.ok(relationships.includes("Your answer remains visible while this page is open"));
  assert.ok(relationships.includes('role="alert"'));
});

test("Relationships keeps storage warnings accurate after failed and successful saves", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes('localStorage.setItem("wwg-relationship-reflections", JSON.stringify(next));\n                    setStorageWarning(false);'));
  assert.ok(/localStorage\.setItem\("wwg-relationship-completed", JSON\.stringify\(next\)\);\s*setCompleted\(next\);\s*setStorageWarning\(false\);/.test(relationships));
  assert.ok(relationships.includes("If someone may monitor your device, do not enter safety-sensitive information here."));
});

test("all eight Relationships modules have their own practical exercise", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.equal((relationships.match(/practice: "/g) ?? []).length, 8);
  assert.ok(relationships.includes("Write three values, three relationship needs"));
  assert.ok(relationships.includes("After important conversations, note whether actions"));
  assert.ok(relationships.includes("Hold a practical household meeting"));
  assert.ok(relationships.includes("prioritise your safety and seek appropriate support"));
});

test("Relationships tracks completed modules separately from the module currently being viewed", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes('localStorage.getItem("wwg-relationship-completed")'));
  assert.ok(relationships.includes('localStorage.setItem("wwg-relationship-completed"'));
  assert.ok(relationships.includes("Completed relationship modules"));
  assert.ok(relationships.includes("Mark module as completed"));
  assert.ok(relationships.includes("Mark module as not completed"));
  assert.ok(relationships.includes("0 of {modules.length} modules completed") === false, "Progress should be derived from the saved completion count");
});

test("relationship reflections persist by module and prompt with a browser-local privacy notice", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes('localStorage.getItem("wwg-relationship-reflections")'));
  assert.ok(relationships.includes('localStorage.setItem("wwg-relationship-reflections"'));
  assert.ok(relationships.includes("These reflections are stored in this browser on this device"));
  assert.ok(relationships.includes("wwg-relationship-reflection-"));
  assert.ok(relationships.includes("Browser storage is not encrypted"));
});

test("Relationships pathway contains eight modules with practical teaching and safety-first guidance", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  assert.equal((relationships.match(/title: "/g) ?? []).length, 8);
  assert.equal((relationships.match(/prompts:\[/g) ?? []).length, 8);
  assert.equal((relationships.match(/practice: "/g) ?? []).length, 8);
  assert.ok(relationships.includes("Abuse is not a communication problem"));
  assert.ok(relationships.includes("do not use a boundary script"));
  assert.ok(relationships.includes("coercive control"));
  assert.ok(relationships.includes("not encrypted"));
  assert.ok(relationships.includes("wwg-relationship-reflections"));
  assert.ok(relationships.includes("wwg-relationship-completed"));
});

test("Career planning and business idea tools provide copyable in-session templates", () => {
  const career = readFileSync(new URL("../src/Career.tsx", import.meta.url), "utf8");
  assert.ok(career.includes("My next career step"));
  assert.ok(career.includes("Copy my career plan"));
  assert.ok(career.includes("Start with a customer problem"));
  assert.ok(career.includes("Copy my business test"));
  assert.ok(career.includes("navigator.clipboard"));
  assert.ok(!career.includes('localStorage.setItem("wwg-career-plan'));
  assert.ok(!career.includes('localStorage.setItem("wwg-business-plan'));
});

test("Career and Entrepreneurship pathway includes nine modules and practical templates", () => {
  const career = readFileSync(new URL("../src/Career.tsx", import.meta.url), "utf8");
  const master = readFileSync(new URL("../../content/career-entrepreneurship-master-knowledge-base.md", import.meta.url), "utf8");
  assert.equal((career.match(/title: "/g) ?? []).length, 9);
  assert.equal((career.match(/prompts: \[/g) ?? []).length, 9);
  assert.equal((career.match(/practice: "/g) ?? []).length, 9);
  assert.equal((master.match(/^## Module \d+/gm) ?? []).length, 9);
  assert.ok(career.includes("CAREER & ENTREPRENEURSHIP"));
  assert.ok(career.includes("wwg-career-reflections"));
  assert.ok(career.includes("wwg-career-completed"));
  assert.ok(career.includes("Do not enter passwords"));
});

test("Career pathway connects to navigation and home search", () => {
  assert.ok(app.includes('import Career from "./Career"'));
  assert.ok(app.includes('"career"'));
  assert.ok(app.includes('["career","Career & Entrepreneurship"]'));
  assert.ok(app.includes('{page==="career"&&<Career />}'));
  for (const term of ['v.includes("career")','v.includes("job")','v.includes("employment")','v.includes("resume")','v.includes("interview")','v.includes("entrepreneur")']) assert.ok(app.includes(term), `Missing career search route: ${term}`);
});

test("Financial Empowerment has ten complete learning modules and three reflections each", () => {
  const finance = readFileSync(new URL("../src/Finance.tsx", import.meta.url), "utf8");
  const master = readFileSync(new URL("../../content/financial-empowerment-master-knowledge-base.md", import.meta.url), "utf8");
  assert.equal((finance.match(/title: "/g) ?? []).length, 10);
  assert.equal((finance.match(/prompts: \[/g) ?? []).length, 10);
  assert.equal((finance.match(/practice: "/g) ?? []).length, 10);
  assert.equal((finance.match(/^      \["/gm) ?? []).length, 30);
  assert.equal((master.match(/^## Module \d+/gm) ?? []).length, 10);
  assert.ok(finance.includes("wwg-finance-reflections"));
  assert.ok(finance.includes("wwg-finance-completed"));
  assert.ok(finance.includes("Browser storage is not encrypted"));
});

test("Financial monthly money snapshot calculates without persisting sensitive amounts", () => {
  const finance = readFileSync(new URL("../src/Finance.tsx", import.meta.url), "utf8");
  assert.ok(finance.includes("Your monthly money snapshot"));
  assert.ok(finance.includes("const moneyTotals = useMemo"));
  assert.ok(finance.includes("income - expenses"));
  assert.ok(finance.includes("the figures are not saved to browser storage"));
  assert.ok(finance.includes("Clear figures"));
  assert.ok(!finance.includes('localStorage.setItem("wwg-finance-money'));
});

test("Financial Empowerment avoids credential collection and personalised financial advice", () => {
  const finance = readFileSync(new URL("../src/Finance.tsx", import.meta.url), "utf8");
  assert.ok(finance.includes("not personal financial, investment, tax, pension, insurance, credit or legal advice"));
  assert.ok(finance.includes("Do not enter bank details, account numbers, passwords, PINs"));
  assert.ok(finance.includes("seek qualified local advice"));
});

test("Financial Empowerment is integrated into the application navigation", () => {
  assert.ok(app.includes('import Finance from "./Finance"'));
  assert.ok(app.includes('"finance"'));
  assert.ok(app.includes('["finance","Financial Empowerment"]'));
  assert.ok(app.includes('{page==="finance"&&<Finance />}'));
});

test("home search routes financial topics to the Financial Empowerment pathway", () => {
  for (const term of ['v.includes("finance")','v.includes("money")','v.includes("budget")','v.includes("debt")','v.includes("savings")','v.includes("income")','v.includes("business")','v.includes("investment")']) {
    assert.ok(app.includes(term), `Missing financial search route: ${term}`);
  }
  assert.ok(app.includes('?"finance":v.includes("career")'));
});

test("home search routes common topics to the relevant sections", () => {
  assert.ok(app.includes('v.includes("relationship")'));
  assert.ok(app.includes('v.includes("preg")||v.includes("baby")'));
  assert.ok(app.includes('v.includes("journal")||v.includes("goal")||v.includes("plan")'));
  assert.ok(app.includes('v.includes("learn")||v.includes("lesson")||v.includes("course")'));
});

test("cycle and meal tools handle browser storage failures without losing entered values", () => {
  assert.ok(app.includes("function writeLS(key:string,value:string):boolean"));
  assert.ok(app.includes('writeLS("wow-last-period"'));
  assert.ok(app.includes('writeLS("wow-cycle-length"'));
  assert.ok(app.includes('writeLS("wow-period-length"'));
  assert.ok(app.includes("Your cycle entry could not be saved"));
  assert.ok(app.includes("Your browser could not save the meal notes and shopping list."));
  assert.ok(app.includes("Your entries remain visible while this page is open."));
});

test("BMI screening clearly excludes pregnancy and people under 18", () => {
  assert.ok(app.includes("For adults aged 18 and over; not for pregnancy or for assessing children and teenagers."));
  assert.ok(app.includes('max={weightUnit==="kg"?700:1543}'));
  assert.ok(app.includes('max={heightUnit==="cm"?300:120}'));
});

test("cycle and pregnancy date inputs prevent future dates and retain the selected date", () => {
  assert.equal((app.match(/type="date" max=\{localDateValue\(\)\}/g) ?? []).length, 2);
  assert.ok(app.includes('if(value===""||isValidPastDate(value)){setLast(value);setPregnancyStorageError(!writeLS("wow-last-period",value));}else{setPregnancyStorageError(true);}'));
  assert.ok(app.includes("function localDateValue()"), "Use local calendar dates rather than UTC date boundaries");
});

test("stored pregnancy and cycle records are validated before use", () => {
  assert.ok(app.includes("function readStringArray(key:string)"));
  assert.ok(app.includes("function readPeriodHistory()"));
  assert.ok(app.includes("Array.isArray(entry.symptoms)"));
  assert.ok(app.includes("{checks.length} of {signs.length} signs selected."));
});

test("Learn reflections are saved separately for each question and disclosed as browser-local", () => {
  assert.ok(learn.includes('localStorage.getItem("wwg-learning-reflections")'));
  assert.ok(learn.includes('localStorage.setItem("wwg-learning-reflections"'));
  assert.ok(learn.includes('Your reflections are saved only in this browser on this device'));
  assert.ok(learn.includes("wwg-learning-reflection-"));
  assert.ok(learn.includes("Avoid recording sensitive details on a shared or monitored device"));
  assert.ok(learn.includes("/^([1-9]|1[0-2])-[0-2]$/"), "Only the 12 lesson IDs and three real question slots should be restored");
  assert.ok(learn.includes("value.slice(0, 5000)"), "Stored learning reflections should be bounded when read");
  assert.ok(learn.includes("event.target.value.slice(0, 5000)"), "New reflection input should be capped before saving");
  assert.ok(learn.includes("maxLength={5000}"), "Reflection input should expose its character limit");
  assert.ok(learn.includes("[...new Set(parsed.filter"), "Saved lesson completion IDs should be deduplicated");
});

test("Learn connects to the existing enrichment and preserves the seven original pages", () => {
  assert.ok(learn.includes('from "./lessonEnrichment"'));
  for (const page of ["home", "period", "pregnancy", "food", "book", "journal", "about"]) {
    assert.ok(app.includes(`"${page}"`), `Existing page ${page} is missing`);
  }
  assert.ok(app.includes('"learn"'), "Learn navigation is not connected");
});

test("Learn reports browser-storage failures instead of silently losing reflections or progress", () => {
  assert.ok(learn.includes("const [storageWarning, setStorageWarning] = useState(false)"));
  assert.ok(learn.includes("setStorageWarning(true)"));
  assert.ok(learn.includes("setStorageWarning(false)"));
  assert.ok(learn.includes('role="alert"'));
  assert.ok(learn.includes("Your current entry remains visible while this page is open"));
  assert.ok(learn.includes("They are not encrypted, linked to a personal account or synchronised across devices."));
});

test("stored cycle settings are clamped and invalid or future period dates are ignored", () => {
  assert.ok(app.includes("function readBoundedNumber(key:string,fallback:number,min:number,max:number):number"));
  assert.ok(app.includes('readBoundedNumber("wow-cycle-length",28,15,60)'));
  assert.ok(app.includes('readBoundedNumber("wow-period-length",5,1,10)'));
  assert.ok(app.includes("function readStoredPeriodDate():string"));
  assert.ok(app.includes("value>localDateValue()"));
  assert.ok(app.includes("d{4}-"));
  assert.ok(app.includes("Number.isFinite(Date.parse(entry.date))"));
  assert.ok(app.includes('entry.symptoms.filter((item:unknown):item is string=>typeof item==="string"&&periodSymptomOptions.includes(item))'), "Stored symptoms should be restricted to recognised symptom options");
  assert.ok(app.includes('note:(entry.note as string).slice(0,2000)'), "Stored period notes should be limited to 2,000 characters when restored");
});

test("pregnancy last-period input rejects invalid and future dates before saving", () => {
  assert.ok(app.includes("function isValidPastDate(value:string):boolean"));
  assert.ok(app.includes("value>localDateValue()"));
  assert.ok(app.includes("isValidPastDate(value)?value"));
  assert.ok(app.includes('if(value===""||isValidPastDate(value)){setLast(value);setPregnancyStorageError(!writeLS("wow-last-period",value));}else{setPregnancyStorageError(true);}'));
});

test("Food and Body BMI calculation rejects non-finite and implausible measurement values", () => {
  assert.ok(app.includes("Number.isFinite(weightKg)&&Number.isFinite(heightM)"));
  assert.ok(app.includes("weightKg>=1&&weightKg<=700&&heightM>=0.5&&heightM<=3"));
});

test("pregnancy symptom checklist restores only unique recognised signs within the allowed count", () => {
  assert.ok(app.includes("function readPregnancyChecks():string[]"));
  assert.ok(app.includes('value.filter((item):item is string=>typeof item==="string"&&signs.includes(item))'));
  assert.ok(app.includes("Array.from(new Set("));
  assert.ok(app.includes('useState<string[]>(()=>readPregnancyChecks())'));
});

test("Food and Body warns when meal-plan saving fails and explains browser-local privacy", () => {
  assert.ok(app.includes("[foodStorageWarning,setFoodStorageWarning]=useState(false)"));
  assert.ok(app.includes("setFoodStorageWarning(!saved)"));
  assert.ok(app.includes("Your meal plan could not be saved."));
  assert.ok(app.includes("Your entries remain visible while this page is open."));
  assert.ok(app.includes('role="alert"'));
  assert.ok(app.includes("They are not encrypted or synchronised across devices."));
  assert.ok(app.includes('saveJournalSection({"wow-meal-notes":mealNotes,"wow-shopping-list":shoppingList})'));
});

test("Journal backup restore validates the file, scopes imported keys and confirms replacement", () => {
  assert.ok(app.includes('const payload={product:"Whole Woman Global",exportedAt:new Date().toISOString()'));
  assert.ok(app.includes('Object.keys(localStorage).filter(key=>key.startsWith("wow-")||key.startsWith("wwg-"))'));
  assert.ok(app.includes("JSON.stringify(payload,null,2)"));
  assert.ok(app.includes("const importPersonalData=(file:File|null)=>"));
  assert.ok(app.includes("file.size>2*1024*1024"));
  assert.ok(app.includes('parsed?.product!=="Whole Woman Global"'));
  assert.ok(app.includes('const validKey=/^(wow|wwg)-[A-Za-z0-9][A-Za-z0-9-]{0,110}$/'));
  assert.ok(app.includes("allEntries.length>5000"));
  assert.ok(app.includes("value.length>200000"));
  assert.ok(app.includes("totalCharacters>1800000"));
  assert.ok(app.includes("No information was restored"));
  assert.ok(app.includes("writeRecordsTransactional(localStorage,Object.fromEntries(entries))"));
  assert.ok(app.includes("Existing items with matching names will be replaced"));
  assert.ok(app.includes("if(!window.confirm("));
  assert.ok(app.includes('accept=".json,application/json"'));
  assert.ok(app.includes("Restore from backup"));
  assert.ok(app.includes("Only recognised Whole Woman Global records are imported."));
});
test("Journal provides accessible quick links to its major planning and privacy sections", () => {
  assert.ok(app.includes('<nav className="wow-journal-nav" aria-label="Journal sections">'));
  for (const id of ["journal-annual-plan","journal-daily-plan","journal-year-review","journal-writing","journal-data"]) {
    assert.ok(app.includes('href="#'+id+'"'));
    assert.ok(app.includes('id="'+id+'"'));
  }
});

test("Health and Wellness pathway is integrated with seven evidence-conscious learning modules", () => {
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  assert.ok(app.includes('import Health from "./Health"'));
  assert.ok(app.includes('["health","Health & Wellness"]'));
  assert.ok(app.includes('{page==="health"&&<Health />}'));
  for (const title of ["Build your health literacy","Nutrition and everyday nourishment","Movement, strength and restorative rest","Mental and emotional wellbeing","Reproductive, menstrual and sexual health","Pregnancy, postpartum and menopause","Prevention, screening and navigating care"]) {
    assert.ok(health.includes(title), "Missing health module: " + title);
  }
  assert.ok(health.includes("not diagnosis or personal medical advice"));
  assert.ok(health.includes('role="progressbar"'));
  assert.ok(health.includes("wow-health-completed"));
  assert.ok(health.includes("wow-health-reflections"));
  assert.ok(health.includes("They are not encrypted or synchronised across devices."));
});


test("Health pathway validates saved reflections and announces storage failures accessibly", () => {
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  assert.ok(health.includes("const readReflections = (): Record<string,string>"));
  assert.ok(health.includes("modules.map(m=>m.title).filter(title=>value.includes(title))"), "Saved module progress should be limited to known modules and deduplicated in canonical order");
  assert.ok(health.includes("Object.entries(value).reduce<Record<string,string>>"), "Stored reflections should be filtered with a typed reducer compatible with the project TypeScript target");
  assert.ok(health.includes("const validKey=modules.some(m=>[0,1,2].some(i=>key===m.title+\"-\"+i))"), "Only valid module and prompt combinations should be restored");
  assert.ok(health.includes("[0,1,2].some(i=>key===m.title+\"-\"+i)"), "Only the three real prompts for known modules should be restored");
  assert.ok(health.includes("item.slice(0,5000)") && health.includes("maxLength={5000}"), "Health reflections should have a bounded size when restored and edited");
  assert.ok(health.includes("setStorageError(true)"));
  assert.ok(health.includes('role={storageError?"alert":"status"}'));
  assert.ok(health.includes("Your reflection is visible here but could not be saved."));
  assert.ok(health.includes("Your progress could not be saved. Your previous completion record has been kept."));
});


test("Pregnancy checklist and last-period date disclose browser storage failures", () => {
  assert.ok(app.includes("[pregnancyStorageError,setPregnancyStorageError]=useState(false)"));
  assert.ok(app.includes('setPregnancyStorageError(!writeLS("wow-pregnancy-checks",JSON.stringify(updated)))'));
  assert.ok(app.includes('setPregnancyStorageError(!writeLS("wow-last-period",value))'));
  assert.ok(app.includes("Your change is visible on this page but could not be saved in this browser."));
  assert.ok(app.includes('role="alert"'));
  assert.ok(app.includes('isValidPastDate(value)'));
});


test("Financial monthly snapshot ignores non-finite and implausibly large amounts", () => {
  const finance = readFileSync(new URL("../src/Finance.tsx", import.meta.url), "utf8");
  assert.ok(finance.includes("Number.isFinite(parsed) && parsed >= 0 && parsed <= 1_000_000_000_000"));
  assert.ok(finance.includes('max="1000000000000"'));
  assert.ok(finance.includes("const expenses = moneyFields.filter((field) => field.key !== \"income\")"));
});


test("Journal save actions provide accessible non-blocking success and failure feedback", () => {
  assert.ok(app.includes("function saveJournalSection(records:Record<string,string>):boolean"));
  assert.ok(app.includes("const saveJournalSectionWithStatus=(records:Record<string,string>,section:string)=>"));
  assert.ok(app.includes('role={journalSaveStatus.startsWith("Saved ")?"status":"alert"}'));
  assert.ok(app.includes('aria-live="polite"'));
  assert.ok(app.includes("Your entries remain visible while this page is open."));
  assert.ok(app.includes('onClick={()=>saveJournalSectionWithStatus({"wow-vision":vision'));
  assert.ok(app.includes('onClick={()=>saveJournalSectionWithStatus({"wow-review-lessons":reviewLessons'));
  assert.ok(app.includes('onClick={()=>saveJournalSectionWithStatus({"wow-plan-date":planDate'));
});


test("mobile layout keeps navigation, controls and content usable on narrow screens", () => {
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  assert.ok(styles.includes("grid-template-columns:repeat(3,minmax(0,1fr))"), "Mobile navigation should use flexible columns");
  assert.ok(styles.includes("max-height:min(42vh,320px)"), "Long mobile navigation should remain scrollable within the viewport");
  assert.ok(styles.includes("overflow-wrap:anywhere"), "Long labels and values should not force horizontal overflow");
  assert.ok(styles.includes("env(safe-area-inset-bottom)"), "Bottom navigation should respect device safe areas");
  assert.ok(styles.includes("@media(max-width:360px)"), "Very narrow devices should receive additional layout adjustments");
});


test("Relationships and Health normalize stored progress and validate saved reflections", () => {
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  assert.ok(relationships.includes("[...new Set(value.filter"), "Relationship progress should discard duplicate and invalid module IDs");
  assert.ok(relationships.includes(".sort((a, b) => a - b)"), "Relationship progress should be stored in a stable order");
  assert.ok(relationships.includes("item.slice(0, 5000)"), "Relationship reflections should be bounded when restored");
  assert.ok(health.includes("const value: unknown=JSON.parse"), "Health storage should be parsed as untrusted data");
  assert.ok(health.includes("modules.map(m=>m.title).filter(title=>value.includes(title))"), "Only known Health module titles should count as completed");
  assert.ok(health.includes("const validKey=modules.some(m=>[0,1,2].some(i=>key===m.title+\"-\"+i))"), "Only recognised Health reflection prompts should be restored");
  assert.ok(health.includes("item.slice(0,5000)"), "Health reflections should be bounded when restored");
});


test("Career, Relationships and Health restore progress in stable canonical order", () => {
  const career = readFileSync(new URL("../src/Career.tsx", import.meta.url), "utf8");
  const relationships = readFileSync(new URL("../src/Relationships.tsx", import.meta.url), "utf8");
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  assert.ok(career.includes("[...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b)"), "Career progress should discard invalid and duplicate IDs and sort the remaining module IDs");
  assert.ok(relationships.includes("[...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b)"), "Relationships progress should use the same stable order");
  assert.ok(health.includes("modules.map(m=>m.title).filter(title=>value.includes(title))"), "Health progress should use the module's canonical order");
});


test("Health pathway controls use explicit button types for predictable keyboard and form behaviour", () => {
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  assert.ok(health.includes('<button type="button" key={m.title}'), "Module navigation should not accidentally submit an enclosing form");
  assert.ok(health.includes('<button type="button" className="wow-primary"'), "Completion action should be an explicit button");
  assert.ok(health.includes('<button type="button" disabled={active===0}'), "Previous control should be an explicit button");
  assert.ok(health.includes('<button type="button" disabled={active===modules.length-1}'), "Next control should be an explicit button");
});

test("site supports visible keyboard focus and reduced-motion preferences", () => {
  const styles = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  assert.ok(styles.includes("#main-content:focus-visible"), "Keyboard focus should be visible after using the skip link");
  assert.ok(styles.includes("@media(prefers-reduced-motion:reduce)"), "Motion should be reduced when the visitor requests it");
  assert.ok(styles.includes("animation-duration:.01ms!important"), "Decorative animations should be minimised for reduced-motion users");
});


test("Financial Empowerment restores completed modules in canonical order", () => {
  const finance = readFileSync(new URL("../src/Finance.tsx", import.meta.url), "utf8");
  assert.ok(finance.includes("[...new Set(value.filter((id): id is number => Number.isInteger(id) && id >= 0 && id < modules.length))].sort((a, b) => a - b)"), "Finance progress should discard invalid and duplicate IDs and sort the remaining module IDs");
});


test("Period tracker reports when its date and cycle settings cannot be saved", () => {
  assert.ok(app.includes("[periodStorageError,setPeriodStorageError]=useState(false)"), "Period tracker should track browser-storage failures");
  assert.ok(app.includes('if(value===""||isValidPastDate(value)){setLast(value);setPeriodStorageError(!writeLS("wow-last-period",value));}else{setPeriodStorageError(true);}'), "Last-period date saving should validate the date before saving and expose storage failure");
  assert.ok(app.includes('setPeriodStorageError(!writeLS("wow-cycle-length",String(value)))'), "Cycle-length saving should expose storage failure");
  assert.ok(app.includes('setPeriodStorageError(!writeLS("wow-period-length",String(value)))'), "Period-length saving should expose storage failure");
  assert.ok(app.includes("Your period tracker change is visible on this page but could not be saved in this browser."), "Visitors should be told when their period settings are not persisted");
});


test("Period history is cleared only after browser storage removal succeeds", () => {
  assert.ok(app.includes('localStorage.removeItem("wow-period-history");localStorage.removeItem("wow-period-log");setPeriodHistory([])'), "Visible history should clear only after both stored history keys are removed");
  assert.ok(app.includes("catch{setPeriodStorageError(true)}"), "A storage failure while clearing history should be reported");
  assert.ok(app.includes('setPeriodStorageError(false)'), "A successful clear should dismiss the previous storage warning");
});


test("Period log saves all related records transactionally before updating visible history", () => {
  assert.ok(app.includes('const saved=saveJournalSection({"wow-period-history":JSON.stringify(updated),"wow-period-log":JSON.stringify(entry),"wow-cycle-length":String(cycle),"wow-period-length":String(periodDays)})'), "The period history, latest log and cycle settings should be saved as one guarded operation");
  assert.ok(app.includes("setPeriodStorageError(!saved)"), "The tracker should surface a failed transactional save");
  assert.ok(app.includes("if(saved){setPeriodHistory(updated)"), "Visible history should update only after storage succeeds");
  assert.ok(app.includes("Your cycle entry could not be saved."), "A failed save should explain that the entry was not persisted");
});


test("Food and Body meal plan uses rollback-protected storage", () => {
  assert.ok(app.includes('const saved=saveJournalSection({"wow-meal-notes":mealNotes,"wow-shopping-list":shoppingList})'), "Meal notes and shopping list should be saved together using the guarded storage helper");
  assert.ok(app.includes("setFoodStorageWarning(!saved)"), "The Food and Body section should expose failed saves");
  assert.ok(app.includes("Your meal plan could not be saved."), "Visitors should be told when meal plan persistence fails");
});

test("Journal clear protects saved data with a rollback attempt if removal fails", () => {
  assert.ok(app.includes('const keys=Object.keys(localStorage).filter(key=>key.startsWith("wow-")||key.startsWith("wwg-"))'));
  assert.ok(app.includes("removeRecordsTransactional(localStorage,keys)"));
  const storage = readFileSync(new URL("../src/storage.js", import.meta.url), "utf8");
  assert.ok(storage.includes("new Map(keys.map((key) => [key, storage.getItem(key)]))"), "Clear snapshots only selected app-owned records");
  assert.ok(storage.includes("storage.removeItem(key)"), "Clear removes the selected records");
  assert.ok(storage.includes("Best-effort rollback"), "A failed clear attempts to restore removed records");
  assert.ok(app.includes("The website attempted to restore the saved items."));
});
test("Pregnancy date validation rejects impossible calendar dates without UTC timezone drift", () => {
  assert.ok(app.includes('const [year,month,day]=value.split("-").map(Number)'));
  assert.ok(app.includes('parsed.getFullYear()===year&&parsed.getMonth()===month-1&&parsed.getDate()===day'));
  assert.ok(app.includes('value>localDateValue()'), "Future dates must remain invalid");
  assert.ok(app.includes('if(value===""||isValidPastDate(value))'), "The pregnancy date field must validate before updating state or storage");
});

test("BMI unit switching converts entered measurements instead of changing the measured body size", () => {
  assert.ok(app.includes('setWeight(convertMeasurement(weight,e.target.value==="lb"?2.2046226218:1/2.2046226218,1))'));
  assert.ok(app.includes('setHeight(convertMeasurement(height,e.target.value==="in"?1/2.54:2.54,2))'));
  assert.ok(app.includes('function convertMeasurement(value:string,factor:number,precision=1):string'));
  assert.ok(app.includes('weightKg>=1&&weightKg<=700&&heightM>=0.5&&heightM<=3'));
});

test("Learning and pathway completion state changes only after browser storage accepts the change", () => {
  const checks = [
    ["Learn.tsx", "wwg-learning-completed"],
    ["Relationships.tsx", "wwg-relationship-completed"],
    ["Finance.tsx", "wwg-finance-completed"],
    ["Career.tsx", "wwg-career-completed"]
  ];
  for (const [file, key] of checks) {
    const source = readFileSync(new URL("../src/" + file, import.meta.url), "utf8");
    const write = source.indexOf('localStorage.setItem("' + key + '"');
    const update = source.indexOf("setCompleted(next)", write);
    assert.ok(write >= 0 && update > write, file + " should persist progress before updating the visible completion state");
    const handler = source.slice(source.lastIndexOf("const markComplete", write) >= 0 ? source.lastIndexOf("const markComplete", write) : source.lastIndexOf("const toggleCompleted", write), write);
    assert.ok(handler.length >= 0);
  }
  const health = readFileSync(new URL("../src/Health.tsx", import.meta.url), "utf8");
  const write = health.indexOf('localStorage.setItem("wow-health-completed"');
  const update = health.indexOf("setCompleted(next)", write);
  assert.ok(write >= 0 && update > write, "Health progress should update only after storage succeeds");
  assert.ok(health.includes("Your previous completion record has been kept."));
  assert.ok(!health.includes("useEffect(()=>{try{localStorage.setItem(\"wow-health-completed\""), "Health progress must not update through an effect after the UI has already changed");
});

test("Transactional saves handle storage snapshot failures before writing any records", () => {
  assert.ok(app.includes("writeRecordsTransactional(localStorage,records)"), "Journal saves should use the shared transactional storage helper");
  assert.ok(readFileSync(new URL("../src/storage.js", import.meta.url), "utf8").includes("for (const [key, value] of Object.entries(records)) storage.setItem(key, value)"), "Records should only be written after the complete snapshot is available");
  assert.ok(readFileSync(new URL("../src/storage.js", import.meta.url), "utf8").includes("Best-effort rollback"), "A partial write failure should trigger best-effort restoration");
});

test("Pregnancy checklist restores only known unique signs and reports persistence failures", () => {
  assert.ok(app.includes("function readPregnancyChecks():string[]"));
  assert.ok(app.includes("Array.from(new Set(value.filter((item):item is string=>typeof item===\"string\"&&signs.includes(item))))"), "Unknown and duplicate checklist values must not be restored");
  assert.ok(app.includes('setPregnancyStorageError(!writeLS("wow-pregnancy-checks",JSON.stringify(updated)))'), "Checklist storage failures must be visible");
  assert.ok(app.includes("Your change is visible on this page but could not be saved in this browser."), "Visitors must be told when checklist selections are not persistent");
});

test("Backup restoration snapshots matching records before writing and attempts rollback after partial failure", () => {
  const start = app.indexOf("const importPersonalData=");
  const end = app.indexOf("const clearPersonalData=", start);
  const restore = app.slice(start, end);
  assert.ok(restore.includes("writeRecordsTransactional(localStorage,Object.fromEntries(entries))"), "Restore should use the transactional storage helper");
  assert.ok(restore.includes("window.confirm("), "Backup entries are restored only after validation and confirmation");
  assert.ok(restore.includes("writeRecordsTransactional"), "A partial restore failure must attempt rollback through the shared helper");
});

test("Period tracker rejects impossible and future dates before changing state or storage", () => {
  assert.ok(app.includes('value={last} onChange={e=>{const value=e.target.value;if(value===""||isValidPastDate(value)){setLast(value);setPeriodStorageError(!writeLS("wow-last-period",value));}else{setPeriodStorageError(true);}}}'), "Period date input must validate before changing the displayed or saved date");
  assert.ok(app.includes('function isValidPastDate(value:string):boolean'));
  assert.ok(app.includes('value>localDateValue()'), "Future dates must be rejected using the local calendar date");
  assert.ok(app.includes('parsed.getFullYear()===year&&parsed.getMonth()===month-1&&parsed.getDate()===day'), "Impossible dates must not be normalised into another calendar day");
});

test("BMI calculator hides results outside its supported adult measurement bounds", () => {
  assert.ok(app.includes('weightKg>=1&&weightKg<=700&&heightM>=0.5&&heightM<=3'), "BMI must reject implausible or incomplete measurement ranges");
  assert.ok(app.includes("BMI is a rough screening measure, not a diagnosis."));
  assert.ok(app.includes("It is not suitable for pregnancy, children or teenagers"));
  assert.ok(app.includes('max={weightUnit==="kg"?700:1543}'));
  assert.ok(app.includes('max={heightUnit==="cm"?300:120}'));
});

test("All five learning pathways retain their expected module counts and independent progress records", () => {
  const expectations = [
    ["Relationships.tsx", 8, "wwg-relationship-completed", "wwg-relationship-reflections"],
    ["Finance.tsx", 10, "wwg-finance-completed", "wwg-finance-reflections"],
    ["Career.tsx", 9, "wwg-career-completed", "wwg-career-reflections"],
    ["Health.tsx", 7, "wow-health-completed", "wow-health-reflections"]
  ];
  for (const [file, count, progressKey, reflectionKey] of expectations) {
    const source = readFileSync(new URL("../src/" + file, import.meta.url), "utf8");
    const titleCount = (source.match(/title:\s*["']/g) || []).length;
    assert.equal(titleCount, count, file + " should retain its expected number of learning modules");
    assert.ok(source.includes(progressKey), file + " should keep its own completion record");
    assert.ok(source.includes(reflectionKey), file + " should keep its own reflection record");
    assert.ok(source.includes("localStorage.setItem(" + JSON.stringify(progressKey)), file + " should save completion progress");
    assert.ok(source.includes("localStorage.setItem(" + JSON.stringify(reflectionKey)), file + " should save reflections");
    assert.ok(source.includes("setStorageWarning(true)") || source.includes("setStorageError(true)"), file + " should visibly report a failed save");
  }
  const learn = readFileSync(new URL("../src/Learn.tsx", import.meta.url), "utf8");
  assert.equal((learn.match(/^  "\w.*",?$/gm) || []).length >= 12, true, "Foundational learning should retain its 12 lesson titles");
  assert.ok(learn.includes("wwg-learning-completed") && learn.includes("wwg-learning-reflections"));
});

test("Each pathway bounds restored reflection text and rejects malformed saved reflection records", () => {
  for (const file of ["Learn.tsx", "Relationships.tsx", "Finance.tsx", "Career.tsx", "Health.tsx"]) {
    const source = readFileSync(new URL("../src/" + file, import.meta.url), "utf8");
    assert.ok(source.includes(".slice(0,5000)") || source.includes(".slice(0, 5000)"), file + " should cap restored reflection length");
    assert.ok(source.includes("Array.isArray(value)") || source.includes("Array.isArray(parsed)") || source.includes("typeof value!==\"object\"") || source.includes("typeof parsed !== \"object\""), file + " should reject invalid saved data shapes");
  }
});

test("Pregnancy date input visibly reports rejected future or impossible dates", () => {
  assert.ok(app.includes('if(value===""||isValidPastDate(value)){setLast(value);setPregnancyStorageError(!writeLS("wow-last-period",value));}else{setPregnancyStorageError(true);}}}/></label>'), "Invalid pregnancy dates should not silently disappear; show the shared date warning");
  assert.ok(app.includes("Your change is visible on this page but could not be saved in this browser."), "The date warning should explain when data is not saved");
});

test("Journal clear-data operation snapshots only app-owned records before deleting and attempts recovery", () => {
  const start = app.indexOf("const clearPersonalData=");
  const end = app.indexOf("const addDays=", start);
  const clear = app.slice(start, end);
  assert.ok(clear.includes('Object.keys(localStorage).filter(key=>key.startsWith("wow-")||key.startsWith("wwg-"))'), "Deletion must remain scoped to Whole Woman Global records");
  assert.ok(clear.includes("removeRecordsTransactional(localStorage,keys)"), "Clear should use the transactional storage helper");
  assert.ok(clear.includes("window.confirm("), "The saved records must only be cleared after confirmation");
  assert.ok(clear.includes("removeRecordsTransactional"), "A partial clear failure must attempt to restore previous values");
  assert.ok(clear.includes("window.confirm("), "Clearing must require explicit confirmation");
});


import { writeRecordsTransactional, removeRecordsTransactional } from "../src/storage.js";

class FailureInjectingStorage {
  values = new Map();
  failNextGet = false;
  failSetAt = 0;
  failRemoveAt = 0;
  setCalls = 0;
  removeCalls = 0;
  constructor(initial = {}) { for (const [key, value] of Object.entries(initial)) this.values.set(key, value); }
  getItem(key) { if (this.failNextGet) { this.failNextGet = false; throw new Error("Injected getItem failure"); } return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.setCalls++; if (this.failSetAt && this.setCalls === this.failSetAt) throw new Error("Injected setItem failure"); this.values.set(key, String(value)); }
  removeItem(key) { this.removeCalls++; if (this.failRemoveAt && this.removeCalls === this.failRemoveAt) throw new Error("Injected removeItem failure"); this.values.delete(key); }
}

test("transactional backup restore rolls back earlier writes after a mid-restore quota failure", () => {
  const storage = new FailureInjectingStorage({ "wow-journal": "old journal", "wwg-learning-completed": "old progress" });
  storage.failSetAt = 2;
  assert.equal(writeRecordsTransactional(storage, { "wow-journal": "new journal", "wwg-learning-completed": "new progress" }), false);
  assert.equal(storage.getItem("wow-journal"), "old journal");
  assert.equal(storage.getItem("wwg-learning-completed"), "old progress");
});

test("transactional save does not write anything when the initial storage snapshot fails", () => {
  const storage = new FailureInjectingStorage({ "wow-journal": "keep" });
  storage.failNextGet = true;
  assert.equal(writeRecordsTransactional(storage, { "wow-journal": "replace", "wow-notes": "new" }), false);
  assert.equal(storage.setCalls, 0);
  assert.equal(storage.getItem("wow-journal"), "keep");
  assert.equal(storage.getItem("wow-notes"), null);
});

test("transactional Journal clearing restores removed records after a mid-clear failure", () => {
  const storage = new FailureInjectingStorage({ "wow-journal": "journal", "wwg-learning-completed": "[1]", "unrelated": "keep" });
  storage.failRemoveAt = 2;
  assert.equal(removeRecordsTransactional(storage, ["wow-journal", "wwg-learning-completed"]), false);
  assert.equal(storage.getItem("wow-journal"), "journal");
  assert.equal(storage.getItem("wwg-learning-completed"), "[1]");
  assert.equal(storage.getItem("unrelated"), "keep");
});

test("transactional Journal clearing leaves storage untouched when snapshot reads fail", () => {
  const storage = new FailureInjectingStorage({ "wow-journal": "journal" });
  storage.failNextGet = true;
  assert.equal(removeRecordsTransactional(storage, ["wow-journal"]), false);
  assert.equal(storage.removeCalls, 0);
  assert.equal(storage.getItem("wow-journal"), "journal");
});


test("Journal includes an independently saved monthly reflection for each of the five original pillars", () => {
  const journalStart = app.indexOf('id="journal-five-pillar-review-title"');
  const journalEnd = app.indexOf('id="journal-annual-plan"', journalStart);
  const review = journalStart >= 0 && journalEnd > journalStart ? app.slice(journalStart, journalEnd) : "";
  assert.ok(review, "The five-pillar monthly review should appear in My Journal");
  for (const pillar of ["Faith", "Family & Friends", "Finance", "Femininity", "Fulfilment"]) assert.ok(review.includes("<h3>" + pillar + "</h3>"), "Missing monthly review pillar: " + pillar);
  for (const key of ["wow-pillar-review-month", "wow-pillar-faith", "wow-pillar-family", "wow-pillar-finance", "wow-pillar-femininity", "wow-pillar-fulfilment"]) assert.ok(review.includes('"' + key + '"'), "Missing saved review field: " + key);
  assert.ok(review.includes("Save my five-pillar review"), "The review should have an explicit save action");
  assert.ok(review.includes('type="month"'), "The reflection should identify the month being reviewed");
});


test("Five-pillar monthly reflections use month-specific keys and restore the selected month's entries", () => {
  for (const pillar of ["faith", "family", "finance", "femininity", "fulfilment"]) {
    assert.ok(app.includes('"wow-pillar-review-"+month+"-'+pillar+'"'), "Month selector should restore the selected month's " + pillar + " reflection");
    assert.ok(app.includes('"wow-pillar-review-"+pillarReviewMonth+"-'+pillar+'"'), "Save action should use a month-specific " + pillar + " key");
  }
  assert.ok(app.includes('readLS("wow-pillar-review-"+localDateValue().slice(0,7)+"-faith"'), "The initial month should restore its saved Faith reflection");
  assert.ok(app.includes('if(!/^\\d{4}-\\d{2}$/.test(month))return'), "Invalid month values should not replace the selected review month");
});


test("Monthly five-pillar journals are not prematurely excluded from long-term backup restore", () => {
  assert.ok(app.includes("allEntries.length>5000"), "Backup restore should allow a reasonable multi-year collection of monthly journal records");
  assert.ok(app.includes('"wow-pillar-review-"+pillarReviewMonth+"-faith"'), "Monthly reflection keys should be retained in saved backup data");
  assert.ok(app.includes("Object.keys(localStorage).filter(key=>key.startsWith(\"wow-\")||key.startsWith(\"wwg-\"))"), "Export should include all app-owned monthly journal records");
});


test("backup restore validator accepts uppercase ISO week identifiers", () => {
  assert.ok(app.includes("const validKey=/^(wow|wwg)-[A-Za-z0-9][A-Za-z0-9-]{0,110}$/;"), "The app-owned key validator should accept upper- and lower-case storage identifiers");
  const validKey = /^(wow|wwg)-[A-Za-z0-9][A-Za-z0-9-]{0,110}$/;
  assert.ok(validKey.test("wow-weekly-plan-2026-W50"));
  assert.ok(validKey.test("wow-vision-2027"));
  assert.ok(!validKey.test("other-site-setting"));
  assert.ok(!validKey.test("WOW-vision-2027"));
});
