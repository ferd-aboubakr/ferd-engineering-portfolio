# Ferd Aboubakr — Portfolio

Personal portfolio for Ferd Aboubakr, Full-Stack Web & Embedded Systems Engineer (Nador, Morocco).

Built with React 19, TypeScript and Vite. Deployed on Vercel.

## Develop

```bash
npm ci
cp .env.example .env     # optional: override the public contact email
npm run dev              # http://localhost:5173
```

## Quality checks

```bash
npm run typecheck        # strict TypeScript, no emit
npm run test             # data-integrity tests (Vitest)
npm run build            # production build into dist/
npm run check            # all of the above, as run in CI
```

## Content

All portfolio content lives in `src/data/`:

- `profile.ts`: name, contact links, focus areas
- `projects.ts`: projects, skill groups, credentials, leadership

Add or edit a project there. The tests check unique slugs, required fields, and that repository links point to the author's GitHub account.

## Deployment (Vercel)

1. Import this repository in Vercel. The framework preset is Vite. `vercel.json` sets the build command, output directory, and security headers.
2. Every push to `main` deploys to production. Pull requests get preview URLs.
3. Optional: set `VITE_CONTACT_EMAIL` in the Vercel project settings.

CI (`.github/workflows/ci.yml`) runs `npm run check` on every push and pull request.

## Security notes

- The Content-Security-Policy allows only same-origin scripts and styles, and blocks framing.
- No secrets belong in this repository. Anything prefixed `VITE_` is public in the browser bundle.

## Contact form

The form posts to `api/contact.js`, a Vercel serverless function. It validates input, drops messages that fill the hidden honeypot field, and rate-limits each IP address to five messages per minute.

To deliver messages, set these in Vercel's project settings (Environment Variables):

- `RESEND_API_KEY`: API key from [Resend](https://resend.com)
- `CONTACT_TO_EMAIL`: where messages should go
- `CONTACT_FROM_EMAIL` (optional): a sender address on a domain you've verified in Resend

Without them, the form shows a "not configured yet" message instead of failing silently.

## Theme

The site follows the system light or dark preference on first visit. The toggle in the header saves the choice in `localStorage`.
