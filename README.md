# Timewise Labs

Data analytics + AI consulting landing site for **Timewise Labs E.A.S. Unipersonal** (Asunción, Paraguay). Targets the LATAM market — primarily Paraguay, Argentina, and Brazil. Published in Spanish (`/es`) and Brazilian Portuguese (`/pt`).

Domain: **timewiselabs.io**

## Stack

- Next.js 16 (App Router, Turbopack)
- next-intl for i18n (`/es`, `/pt`)
- Tailwind CSS v4
- Resend for the contact / application forms
- TypeScript

## Routes

Each route is mirrored in both locales.

| Path                                       | Purpose                                           |
| ------------------------------------------ | ------------------------------------------------- |
| `/[locale]`                                | Landing page                                      |
| `/[locale]/services`                       | Services overview                                 |
| `/[locale]/services/data-analytics`        | Data analytics service detail                     |
| `/[locale]/services/ai-consulting`         | AI consulting service detail                      |
| `/[locale]/about`                          | About + legal entity info                         |
| `/[locale]/contact`                        | Contact form (Resend)                             |
| `/[locale]/anthropic-program`              | Recruitment landing — 10 freelance certification spots toward Anthropic partner status |
| `/[locale]/privacy`                        | Privacy policy                                    |
| `/[locale]/terms`                          | Terms                                             |

## Local dev

```bash
bun install
cp .env.example .env.local   # fill RESEND_API_KEY if you want forms to send mail
bun run dev
```

Visit:
- http://localhost:3000/es
- http://localhost:3000/pt
- http://localhost:3000/es/anthropic-program

## Resend contacts

Set `RESEND_API_KEY` to a key in the shared Resend account with access to emails
and contacts. Set `RESEND_AUDIENCE_ID` to the same audience/segment ID used by
Labs4Change and Dream Hatch Labs, locally and in the hosting environment.
Set `RESEND_FROM_ADDRESS` to a sender on a verified Resend domain. Production
uses `Timewise Labs <hello@updates.labs4change.com>` until `timewiselabs.io` is
verified; replies still go to the submitter's email address.
Both the contact form and program application save the sender's email and name
to that segment after delivering the inquiry to `CONTACT_FORM_TO`. Existing
unsubscribe preferences are not explicitly changed. Resend now calls audiences
[segments](https://resend.com/docs/dashboard/segments/migrating-from-audiences-to-segments).

Contact synchronization failures are logged without rejecting an already delivered
inquiry; the inquiry email retains the sender's details for recovery. This captures
future submissions; older inquiry emails are not imported automatically.

## Content

All copy lives in `messages/es.json` and `messages/pt.json`. Edit there to change site text without touching components.

## Branding

Logos are placeholders (see `app/icon.svg`, `app/apple-icon.svg`, `public/logo-placeholder.svg`). Replace with the real Timewise Labs marks when ready.

## Deferred

- Blog / case studies / guides (intentionally out of MVP — port from l4c when needed).
- Real logo / OG image.
- Argentine vs. neutral Spanish split (currently neutral LATAM Spanish for `/es`; Brazilian Portuguese for `/pt`).
