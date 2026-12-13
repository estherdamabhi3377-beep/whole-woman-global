# Whole Woman Global — Master Content & Product Map

Last reviewed: 12 December 2026

## Product purpose

Whole Woman Global is a whole-life learning and reflection platform for women across ages, cultures, family structures, professions, faith traditions and life stages. It should help women build knowledge, make informed choices, develop practical skills and find appropriate support. It must never imply that every woman has the same priorities or that a digital resource replaces qualified care.

The five foundational pillars currently used in the product are Faith, Family & Friends, Finance, Femininity and Fulfilment. Faith-centred material is an offered pathway, not a condition of belonging. Content should remain respectful of women with different beliefs and those who do not identify with a faith tradition.

## Current published application

The deployed frontend is a React + TypeScript + Vite application on GitHub Pages.

| Area | Current implementation | Honest status |
|---|---|---|
| Home | Platform introduction, five pillars and navigation | Published |
| Period | Cycle estimates, symptom notes and period history | Published; estimates are educational, not diagnostic |
| Pregnancy | General pregnancy information, checklist and week selector | Published; not a clinical pregnancy-care service |
| Food & Body | Meal ideas, meal planning, shopping notes and BMI calculator | Published; not individualised nutrition care |
| My Book | Five-pillar framework, selected chapter cards and devotional calendar | Published; not a complete transcription or full course |
| Learn | Twelve foundational lessons with four teaching sections each, reflections, related lessons and local progress | Published |
| Journal | Vision, goals, five-pillar monthly check-in, planning, reviews, diary, prayer and notes | Published; browser-local storage only |
| Relationships | Eight learning modules on discernment, communication, boundaries, trust, consent, shared responsibilities, transitions and safety | Published after the latest successful release; expert/local resource review remains required |
| Financial Empowerment | Ten modules on financial foundations, spending plans, savings, debt, financial safety, income, business, investing literacy and later-life planning | Published; qualified and jurisdiction-specific review remains outstanding |
| Career & Entrepreneurship | Nine modules on career direction, skills, CVs, job search, interviews, negotiation, workplace safety and business development | Published; qualified and jurisdiction-specific review remains outstanding |
| Health & Wellness | Seven modules on health literacy, nutrition, movement, mental wellbeing, reproductive health and prevention | Published; qualified clinical review remains outstanding |
| About | Mission and platform purpose | Published; email subscriptions are not active |

### Five-pillar monthly review

The Journal includes a monthly check-in with separate reflections for Faith, Family & Friends, Finance, Femininity and Fulfilment. Learners select the month being reviewed and save each pillar's reflection independently through the existing guarded browser-local storage handler. The review is a reflection aid, not a score, assessment or clinical/financial recommendation. Entries remain on the current device/browser profile, are not encrypted or synchronised, and are included in the app's personal-data export and clear-data controls because they use app-owned `wow-` keys.

### Devotional calendar editorial note

The My Book section presents the **WHOLE Women Devotional Calendar**. Each month pairs biblical women with relevant Scripture references. An unverified name previously present in the November list was removed rather than published with an unresolved identity or passage. Restore or replace it only after checking the user's original source material.

## Learn library

The twelve stable lesson IDs are:

1. You Are More Than What You Do
2. Know What Matters to You
3. Boundaries Are a Form of Wisdom
4. Name What You Feel
5. Rest Is Not Laziness
6. When Life Feels Heavy
7. Words Build or Break Relationships
8. Love Needs Grace and Responsibility
9. Purpose Can Grow With You
10. Money Is a Tool, Not Your Identity
11. Your Health Deserves a Place on the Calendar
12. Your Next Right Step

Each has four teaching sections, three reflection questions and three related lesson references. Automated tests validate lesson presence, section counts, reflections, related links and preservation of the original seven application areas.

## Data, privacy and technical boundaries

- The GitHub Pages frontend stores the current user's app data in browser localStorage on that device and browser profile.
- The journal provides a JSON export of app-owned browser data and a confirmed clear-data action.
- Browser localStorage is not encrypted by this application, is not an account-backed service, and does not synchronise between devices. A downloaded backup may contain sensitive information and must be stored privately.
- There is no live account registration, password reset, server-side journal sync, email subscription provider, moderated community, mentorship matching, payments or AI coaching integration.
- The Express backend currently exposes only a health endpoint and is not deployed as part of GitHub Pages. It is not an authentication or user-data backend.
- Do not place API secrets in frontend code or GitHub Pages assets. A future AI coach must use a protected server-side integration, clear consent, privacy disclosures, safety design and abuse monitoring.
- Do not claim encryption, clinical review, professional endorsement, secure cloud backup or live community moderation unless those services are implemented and independently verified.

## Master curriculum architecture — planned pathways

The uploaded framework describes a much larger curriculum than the currently published 12-lesson library. Its historic labels such as “complete”, “in progress” and “queued” are planning notes, not proof of current app delivery. Only mark a module published after its complete source content, safety review, learner experience and tests exist in this repository.

| Pathway | Planned scope | Current app status |
|---|---|---|
| Self-discovery, confidence & identity | Values, strengths, identity, self-trust and agency | Partly represented in Learn lessons 1–2 |
| Emotional healing | Emotional wounds, self-compassion, boundaries and support | Partly represented in Learn lessons 1, 3–6 |
| Mental health literacy | Common conditions, treatment literacy, support and crisis pathways | Not yet a dedicated app pathway |
| Marriage & intimacy | Partner choice, attachment, communication, conflict, trust, intimacy, consent and safety | Partly represented in Learn lessons 3, 7–8 |
| Parenting by life stage | Early childhood, school age, teens, adult children, co-parenting and caregiver wellbeing | Not yet a dedicated app pathway |
| Communication & relationships | Listening, assertiveness, repair, boundaries and difficult conversations | Partly represented in Learn lessons 3, 7–8 |
| Leadership & influence | Self-leadership, ethical influence, decision-making and teams | Not yet a dedicated app pathway |
| Career & entrepreneurship | Career planning, job search, CVs, interviews, negotiation, workplace safety and business foundations | Nine-module pathway published; automated release checks passed; professional and jurisdiction-specific review remains required |
| Financial empowerment | Budgeting, debt, savings, financial safety, investing literacy and retirement | Published: ten-module learning pathway; professional and jurisdiction-specific review remains required |
| Health & wellness | Preventive care, nutrition, movement, sleep and life-stage health | Partly represented in Period, Pregnancy, Food & Body and Learn lesson 11 |
| Pregnancy & postpartum | Antenatal care literacy, postpartum recovery, identity and mental health | Basic general information only; needs expert-reviewed pathway |
| Menopause & hormonal health | Menopause transition, symptoms, treatment conversations and quality of life | Not yet a dedicated app pathway |
| AI & digital skills | Digital confidence, AI literacy, productivity, safety and responsible income skills | Not yet a dedicated app pathway |
| Beauty & presence | Evidence-aware skincare, personal style, self-expression and aging | Not yet a dedicated app pathway |
| Grief & loss | Bereavement, relationship loss, identity changes and support | Partly represented in Learn lesson 6 |
| Spiritual growth | Optional faith-centred formation, prayer and Scripture study | Limited devotional content in My Book |
| Community & social connection | Friendship, belonging, isolation, caregiving and service | Mission-level content only; no live community |
| Generosity & legacy | Mentorship, contribution, stewardship and intergenerational impact | Not yet a dedicated app pathway |

## Content standard for every substantial pathway

Every pathway should have two linked layers:

### Layer 1 — Master knowledge base
- Clear scope, intended audience and learning outcomes.
- Substantial, original teaching with accurate concepts and definitions.
- Practical examples from varied life situations and cultures.
- Evidence notes and reputable references where factual or health claims require them.
- Trauma-informed, non-shaming and accessibility-aware language.
- Clear boundaries and referral guidance for health, mental health, legal, financial and safety matters.
- Worksheets, exercises, checklists, scripts, FAQs and assessment design.
- Cross-links to related pathways without duplicating the same teaching.
- Editorial review date, authoring status and reviewer requirements.

### Layer 2 — App learning experience
- Short lessons derived from the approved knowledge base.
- Reflection questions and realistic action steps.
- Exercises, quizzes and progress tracking where appropriate.
- Printable or exportable resources.
- Accessible mobile and desktop presentation.
- Clear progress and privacy explanations.
- No simulated AI, community, professional service or clinical functionality presented as live.

## Primary source journal audit — 48-page scan identified

**Source located:** `CamScanner 12-04-2026 19.19.pdf` in the project Library. The PDF contains 48 scanned pages. Its scan order is not chronological, so the audit below uses the printed page numbers visible on the original pages wherever possible. The opening pages identify the work as the *Winning Woman* planner and journal and explicitly define the five pillars. This is the primary source to preserve when refining the platform; the duplicate scan should not be treated as a separate source.

### Original framework confirmed in the scan

The source names the five pillars as **Faith; Family/Friends; Finance; Femininity; Fulfilment**. It describes them as connected dimensions of womanhood and warns against neglecting one pillar while overdeveloping another. The platform's established labels should retain this framework and may use the current brand wording “Family & Friends” without changing the meaning.

- **Faith:** spiritual life, relationship with God, prayer, Bible study, fellowship, worship, service and spiritual growth.
- **Family & Friends:** intentional relationships, care, time together, encouragement, community, forgiveness and connection.
- **Finance:** financial capacity, assets and liabilities, savings, budgeting, investing literacy, negotiation and income-building skills.
- **Femininity:** whole-person body care and wellbeing across life stages, including hygiene, nutrition, movement, dental and skin care, self-care and appropriate preventive health.
- **Fulfilment:** purpose, service, contribution, generosity, legacy, mentoring, outreach and using one's gifts.

### Source-to-platform feature crosswalk

| Original source element | Evidence in the scan | Existing platform area to preserve or align | Audit status |
|---|---|---|---|
| Five pillars of womanhood | Printed pp. 14–16 | Five-pillar framework and pillar-linked learning | Framework confirmed; verify each current screen and activity against it |
| Annual goals and SMART goals | Printed pp. 17–19 | Vision board, annual/quarterly goals and planning tools | Source structure confirmed; exact interaction parity still needs testing |
| Year calendar and anchor word | Printed p. 6 | Calendar and annual planning | Source structure confirmed; check current calendar behaviour |
| Taking inventory and reflection questions | Printed pp. 7–12 | Personal journal, annual review and reflection tools | Source prompts confirmed; ensure reflections remain editable and independently saved |
| Monthly map and monthly review | Printed planner guide and monthly map pages | Monthly planner/review and budget review | Source structure confirmed; check all fields and save/export behaviour |
| Weekly map and daily map | Printed planner guide; daily map examples include priorities, people to contact, growth tasks, appointments and “Boss Move” | Weekly planner and daily time map | Source structure confirmed; preserve the distinct planning categories |
| Five-pillar monthly calendar review | Printed monthly review pages (including printed pp. 304–305) | Monthly review and five-pillar progress | Source structure confirmed; verify that all five pillars are represented independently |
| Winning with God daily devotionals | Monthly devotional calendars, including January, February, April, May, June, October, November and December in the scan | Devotional calendar and faith learning | Source material confirmed; preserve month/day structure and review scripture references before reuse |
| Weekend gratitude and reflection journals | Printed p. 300 and related planner pages | Gratitude journal and weekly reflection | Source structure confirmed; preserve separate gratitude and “what I will do differently” prompts |
| Mini-vision board | Printed p. 13 | Vision board | Source structure confirmed; verify saved board and export |
| Contemporary meal plan | Printed pp. 398–399 | Food and body tools / meal ideas | Source material confirmed; update for current nutrition guidance, allergies, affordability and diverse food cultures before publication |
| Travelling essentials for women | Printed p. 397 | Practical life resources | Source element confirmed; check whether a corresponding platform resource exists before marking integrated |
| End-of-year reflection gifts | Printed p. 400 | Annual reflection and gratitude | Source element confirmed; check whether the current annual review retains the people, habits, opportunities and gifts prompts |

### Preservation and modernization rules from this audit

1. Treat the scanned journal as the source of the original framework and planning architecture, not as a reason to replace the current website with a static reproduction.
2. Preserve the five pillars, their distinct meanings, the annual-to-quarterly-to-monthly-to-weekly-to-daily planning rhythm, the devotional calendar, reflection prompts, gratitude practice and practical tools.
3. Clearly distinguish original journal-derived structures from new WHOLE WOMAN GLOBAL additions. Do not label new generic content as original journal material.
4. The scan contains historical 2023/2024 examples and calendars. Keep their historical context if archived; create new dated calendars rather than silently relabelling old dates.
5. The meal-plan pages contain culturally specific food examples and general wellness statements. They are historical source material, not current clinical nutrition guidance. Have qualified reviewers check health claims and offer culturally adaptable options before presenting recommendations as authoritative.
6. Some source pages include handwritten personal reflections and entries. Do not reproduce private handwritten details in public website content; use only the blank template structures and generalised design principles.
7. This is a first-pass source identification and structural audit, not a claim that every original page has been transcribed or every feature has been verified in the live application.

## Editorial and safety principles

1. Use original writing. Extract ideas and principles from uploaded materials; do not reproduce copyrighted passages or large portions of books.
2. Review claims rather than accepting source-document assertions as medical or scientific fact.
3. Health content must distinguish general education from diagnosis and treatment. Include urgent-care guidance where appropriate and require qualified clinical review before presenting detailed clinical protocols.
4. Mental health content must avoid diagnosis by quiz, guaranteed recovery timelines, medication instructions or coercive advice. Crisis resources must be localised and kept current before publication.
5. Relationship content must distinguish ordinary conflict from coercion, abuse and immediate danger. Never instruct a woman to remain in an unsafe relationship.
6. Financial content must explain risk and uncertainty, avoid promised returns and distinguish general education from regulated advice.
7. Include diverse family structures, single women, widows, women without children, disabled women, women with chronic conditions and women from different cultural and religious backgrounds.
8. Do not infer a woman's identity, beliefs, health status or life stage from browsing behaviour.

## Financial Empowerment pathway — master curriculum draft

- Master knowledge base: `content/financial-empowerment-master-knowledge-base.md` (ten modules, practical worksheets, FAQs, safety and editorial guidance).
- Status: ten-module app learning experience is published and passed the latest release checks. Qualified financial and jurisdiction-specific review remains outstanding.
- Covers financial foundations, spending plans, savings, debt and credit, financial safety, income and skills, entrepreneurship, investing literacy, insurance and retirement, and decisions across life stages.
- All content is general education, not individual financial, investment, tax, pension, insurance, credit or legal advice.
- Country-specific financial rules and consumer-protection resources must be checked against current official sources before publication. Do not recommend products, promise returns or imply that any business or investment will succeed.
- App experience: `frontend/src/Finance.tsx` (ten navigable modules, three saved reflection questions per module, practical exercises and local completion progress). Reflections and progress are browser-local, not encrypted, account-backed or synchronised. Do not enter sensitive financial credentials or use on a shared or monitored device.
- Do not collect bank credentials, account numbers, PINs, one-time codes or identity documents.

## Career & Entrepreneurship pathway — master curriculum

- Master knowledge base: `content/career-entrepreneurship-master-knowledge-base.md`.
- App component: `frontend/src/Career.tsx`.
- Nine modules are published: strengths and direction; career goals; CV and portfolio; job search; interviews; pay and negotiation; workplace rights and safety; business idea validation; business operations and ethical growth. Professional and jurisdiction-specific review remains outstanding.
- Includes browser-local reflections and progress tracking. The current app is a static frontend; it does not provide job placement, recruitment, legal representation, business funding or guaranteed outcomes.
- Country-specific employment, tax, company registration, intellectual property and consumer rules require current official sources and qualified local advice.

## Resources identified in the project library

- framework.docx: large curriculum and platform strategy source. It contains useful topic structures but also inconsistent status claims and some medical assertions that require independent verification. Its content is source material, not evidence that the corresponding pathways have been implemented.
- Additional books and resources should be indexed and reviewed when supplied. Record which principles were integrated, where they were placed and which claims require verification.

## Delivery roadmap

### Priority 1 — Stabilise the current release
- Keep TypeScript, automated lesson tests and production build in the publishing workflow.
- Review dependency advisories and upgrade compatible packages deliberately.
- Add reliable functional tests for the main user journeys and storage/export behaviour.
- Verify the live Pages site after each production deployment.
- Improve keyboard navigation, semantic headings, accessible labels, contrast and small-screen usability.
- Review date calculations, input validation, storage failure handling and health disclaimers.

### Priority 2 — Strengthen and professionally review Relationships & Partnership
The first eight-module app pathway is published and connected to its master knowledge base. Continue editorial alignment between the app lessons and the source curriculum; deepen practical exercises and examples where needed; and obtain qualified review for clinical sexual-health, domestic-abuse, safeguarding and jurisdiction-specific legal material. Keep consent, personal agency, safety and help-seeking central. Do not present expert review as complete until it has actually been obtained.

### Priority 3 — Improve Financial Empowerment and Career & Entrepreneurship
Both pathways are now published: Financial Empowerment has ten modules and Career & Entrepreneurship has nine. Continue quality assurance, jurisdiction-aware examples, practical templates, financial safety, employment-rights boundaries and qualified professional review. Do not imply job placement, funding, regulated advice or guaranteed outcomes.

### Priority 4 — Build parenting and life-stage wellbeing
Build Parenting by Life Stage and expert-reviewed pathways for pregnancy/postpartum, menopause, nutrition, movement and preventive health. Design for women who are not mothers as well as mothers and caregivers.

### Priority 5 — Add services only when ready
Secure accounts, cloud synchronisation, email subscriptions, AI coaching, moderated community, payments, reminders and professional directories require backend infrastructure, privacy/security review, operations and user support. Do not simulate these services in the static frontend.

## Release verification

A GitHub Actions deployment completed successfully on 13 December 2026 for commit `a72d25820b777c1f78a068ece2e7b2eb624aea32` (workflow run #273, ID `49112027892`). The workflow's build job, production build, Chromium installation, browser-level regression tests, publishing preparation and GitHub Pages deployment job all completed successfully. The detailed test counts were not re-read from this run's logs during this documentation update; refer to the workflow run for its authoritative results. Continue to verify the live site after every subsequent release.

Repository: https://github.com/estherdamabhi3377-beep/whole-woman-global
Live site: https://estherdamabhi3377-beep.github.io/whole-woman-global/


## Relationships & Partnership pathway — published first release

- Master knowledge base: `content/relationships-partnership-master-knowledge-base.md` (eight modules; original editorial draft).
- App experience: `frontend/src/Relationships.tsx` (eight navigable modules, three saved reflection prompts per module, optional practical exercises, locally stored completion progress, and safety-first guidance).
- Reflections and completion progress are stored in browser local storage on the current device and browser profile. They are not encrypted, account-backed or synchronised. Do not enter safety-sensitive details on a shared or monitored device.
- Integrated into the main application as the Relationships section.
- Covers self-knowledge, discernment, communication and boundaries, conflict and trust, consent and intimacy, parenting and shared responsibilities, relationship transitions, and safety/help-seeking.
- Expert review remains required for clinical sexual-health, domestic-abuse, safeguarding and jurisdiction-specific legal material. Country-specific emergency and support contacts must be verified before publication.


## Health & Wellness pathway — first integrated release (8 December 2026)

- App experience: `frontend/src/Health.tsx` (seven modules covering health literacy, nutrition, movement and rest, mental and emotional wellbeing, reproductive and menstrual health, pregnancy/postpartum/menopause, and prevention and navigating care).
- Each module includes concise teaching sections, a practical activity and reflection prompts. Learners can mark modules complete and save reflections locally.
- Integrated into the main application navigation as Health & Wellness.
- General education only; it does not diagnose, prescribe, or replace qualified care. Emergency warning signs are signposted in broad terms; local emergency contacts are not listed until verified.
- Completion and reflections use browser local storage on the current device and browser profile. They are not encrypted, account-backed or synchronised. Avoid entering sensitive health information on shared or monitored devices.
- Clinical review by qualified health professionals is required before treating this pathway as authoritative clinical guidance, particularly for reproductive, maternity, postpartum and menopause content. Review against current WHO and relevant national guidance before broad public promotion.
