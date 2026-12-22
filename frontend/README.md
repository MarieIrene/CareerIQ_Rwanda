# CareerIQ Rwanda — Frontend

AI-powered career intelligence and labour market analytics platform for Rwanda (final-year project prototype).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion (animations) · Recharts (charts) · Lucide (icons)

## Structure

```
src/
  app/
    page.tsx                 Landing page
    (auth)/                  login · register (5-step, OTP, consent) · forgot-password
    (app)/                   Signed-in area (sidebar shell)
      dashboard              Role-specific dashboards (7 roles)
      profile, cv-builder, careers, skills-gap, training, jobs, applications
      assistant              AI career assistant (EN / RW / FR)
      labour-market, economy, forecasts, opportunities
      business, funding, employer, institution, reports
      notifications, admin, ussd, settings, help
  components/                UI kit, charts, app shell, filter bar
  lib/                       data (demo), navigation/roles, i18n, utils
```

Use the role switcher in the top bar to view the platform as a job seeker, student, entrepreneur,
employer, institution, policy analyst or administrator.

## Notes

- All figures, organisations and programmes are **illustrative demo data**, not official statistics.
- Kinyarwanda and French interface strings should be reviewed by native speakers.
- Brand colours are defined as tokens in `src/app/globals.css` (`@theme`).
