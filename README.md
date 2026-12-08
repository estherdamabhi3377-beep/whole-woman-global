# Whole Woman Global

**A whole-life learning and reflection platform for women.**

Whole Woman Global is designed to support women across different ages, cultures, family structures, professions, beliefs and life stages. The platform brings together learning, practical planning and personal reflection while respecting that each woman's circumstances and choices are different.

## Visit the platform

- **Live website:** https://estherdamabhi3377-beep.github.io/whole-woman-global/
- **Source repository:** https://github.com/estherdamabhi3377-beep/whole-woman-global

## Current website areas

| Area | What it offers |
|---|---|
| Home | Platform introduction, five pillars and navigation |
| Period | Cycle estimates, symptom notes and period history |
| Pregnancy | General pregnancy education, checklist, due-date estimate and week selector |
| Food & Body | Meal ideas, meal planning, shopping notes and BMI screening calculator |
| My Book | Five-pillar framework, selected chapter cards and devotional calendar |
| Learn | Twelve foundational lessons, reflections, related lessons and local completion progress |
| Relationships | Eight learning modules, saved reflections, practical exercises and local completion progress |
| Financial Empowerment | Ten-module learning pathway with saved reflections, practical exercises and local completion progress (deployed successfully in the latest verified workflow; professional review remains outstanding) |
| Career & Entrepreneurship | Nine-module career planning, job search, interview, negotiation and business learning pathway | Deployed successfully in the latest verified workflow; professional review remains outstanding |
| Journal | Annual vision, quarterly goals, daily planning, year review, diary, prayer and notes |
| About | Mission and transparent information about current services |

## Technology

- React 18
- TypeScript
- Vite
- GitHub Pages for static frontend hosting
- Node's built-in test runner for automated content and regression checks

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
cd frontend
npm install
npm run typecheck
npm test
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Publishing

Changes pushed to the `main` branch trigger the GitHub Pages workflow at `.github/workflows/pages.yml`. The workflow runs TypeScript validation, automated tests and a production build before deploying the frontend.

Check the latest result in the repository's Actions tab:
https://github.com/estherdamabhi3377-beep/whole-woman-global/actions

## Privacy and service boundaries

The current website is a static frontend. App information is stored in the visitor's browser using local storage. It is not encrypted by this application, is not synchronised between devices and is not backed by a personal account. The Journal provides a JSON export and a confirmation-protected option to clear app-owned browser data. Export files can contain sensitive information and should be stored privately.

There is no active account registration, password reset, cloud journal sync, email subscription provider, moderated community, payments, professional directory or AI coaching service. The Express backend currently exposes only a health endpoint and is not deployed as part of GitHub Pages.

Health, pregnancy, nutrition and relationship material is educational. It does not replace individual clinical, mental-health, legal, financial or safeguarding support. Country-specific emergency and support contacts should only be added after they have been verified.

## Content and release governance

See [CONTENT-MAP.md](./CONTENT-MAP.md) for the product scope, content roadmap, editorial principles, source-material handling and release boundaries.

The Relationships & Partnership Master Knowledge Base is in [content/relationships-partnership-master-knowledge-base.md](./content/relationships-partnership-master-knowledge-base.md). The Financial Empowerment curriculum draft is in [content/financial-empowerment-master-knowledge-base.md](./content/financial-empowerment-master-knowledge-base.md). Reflections and completion progress are stored in browser local storage on the current device and browser profile; they are not encrypted, account-backed or synchronised. Avoid entering safety-sensitive details on shared or monitored devices. Expert review remains necessary for clinical sexual-health, domestic-abuse, safeguarding and jurisdiction-specific legal material.

## Contributing

Preserve the existing architecture and user-facing functionality. Keep content original, accessible, non-shaming and safety-aware. Update the content map when adding or changing pathways. Never represent a planned service as active until its implementation, privacy requirements and operational readiness have been verified.


## Health & Wellness pathway

The first integrated Health & Wellness learning pathway contains seven modules covering health literacy, nutrition, movement and rest, mental and emotional wellbeing, reproductive and menstrual health, pregnancy/postpartum/menopause, and preventive care. Each module includes practical reflection and locally stored progress. The material is educational and requires qualified clinical review before being relied upon as clinical guidance. Progress and reflections remain in browser local storage; they are not encrypted or synchronised.
