# Jonatha Portfolio 2026

Bilingual professional portfolio of Jonatha L Teixeira, Business Analyst working across digital transformation, organisational change management and process improvement — presenting case studies for international recruiters, structured around business problems, processes and outcomes, with instructional and visual design as complementary strengths.

The site is bilingual, with English as the default language and Brazilian Portuguese available under `/pt-br`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- npm
- Vercel

## Main Routes

- `/` — Home
- `/work` — Project index
- `/work/[slug]` — Project case studies
- `/expertise` — Areas of expertise
- `/instructional-design`
- `/visual-design`
- `/digital-products`
- `/about`
- `/contact`
- `/pt-br` — Portuguese version

## Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The development script starts Next.js and opens the local server URL in the browser.

## Validation

Run lint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Project Content

Portfolio content is structured in typed TypeScript data:

- `src/lib/content.ts` — shared site copy, navigation, pages, and localization
- `src/lib/projects.ts` — real portfolio projects and case study content

Project media slots are prepared for real assets under `public/images/projects`, but the current implementation can render without those files.

## Notes

- Do not add dependencies unless they are clearly necessary.
- Keep English as the default language.
- Keep Brazilian Portuguese routes under `/pt-br`.
- Do not publish unconfirmed metrics, clients, responsibilities, or results.

## Business analysis positioning

This portfolio presents Jonatha L Teixeira's work as a Business Analyst in digital transformation, organisational change management and process improvement. Case studies are structured around the business problem, the process or user journey involved, the requirements and business rules behind the solution, and the outcome — with technical implementation shown as a differentiator rather than the headline.

The site is bilingual (English by default, Brazilian Portuguese under `/pt-br`) so that international recruiters and Brazilian stakeholders can each read the same evidence in their own language. Content follows an honesty rule already documented above: no unconfirmed metrics, clients, responsibilities or results are published.

Live site: https://jonatha-teixeira-portfolio.vercel.app/

## Author

Jonatha L Teixeira — Business Analyst working in digital transformation, organisational change management and process improvement.

- Portfolio: https://jonatha-teixeira-portfolio.vercel.app/
- LinkedIn: https://www.linkedin.com/in/jonatha-l-teixeira-jlt/
