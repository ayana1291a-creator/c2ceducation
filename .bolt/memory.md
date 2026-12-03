# Project memory

## Product intent & audience

- Education-related website ("c2c education"); user refers to it as their institute website — exact content still unconfirmed
- Target repo is **`c2cedu`** (not `c2ceducation`): user explicitly asked to push new changes there; repo contains previous site code
- Site includes a WhatsApp enquiry form; leads route to user's WhatsApp **+91 98910 66751** (number confirmed in conversation)
- Public deployment via Cloudflare Pages

## Brand personality & voice

- Production-quality, non-cookie-cutter designs expected per global prompt instructions

## Visual design & UX direction

- Overlap/design fixes applied; user's favicon customizations must be preserved across any commits/pushes

## Decisions, constraints & rationale

- **Stack:** Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`
- **Hosting:** Cloudflare Pages; framework preset **Vite**, build `npm run build`, output `dist`; repo must be Public
- **GitHub account:** `ayana1291a-creator`; repos: `c2ceducation`, `c2cedu`, `Fluent-X`, `AYAN-s-portfolio`
- **Push permission blocked:** Bolt's GitHub integration has write access to `AYAN-s-portfolio` only; `c2cedu` (and the other newer repos) return 403 on writes. Fix requires user to re-authorize with "All repositories" or select `c2cedu` explicitly — instruction sent, awaiting "done" from user
- `AYAN-s-portfolio` is the user's personal portfolio and must **never** receive this site's code, even though it's writable
- Pending push to `c2cedu` once access granted: WhatsApp enquiry form, favicon changes, LICENSE (MIT), overlap/design fixes
- **Deploy skill** saved at `.bolt/skills/github-cloudflare-deploy/SKILL.md`; README documents Cloudflare Pages settings

## Open questions & assumptions

- Awaiting user's re-authorization of the GitHub connection to verify write access and push to `c2cedu`
- Older repo `c2ceducation` is apparently not the intended target — status unclear; `c2cedu` is authoritative
- Exact site content/details of the institute still unclarified