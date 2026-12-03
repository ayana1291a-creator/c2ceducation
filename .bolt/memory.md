# Project memory

## Product intent & audience

- Web project intended for public deployment via Cloudflare Pages
- GitHub account: `ayana1291a-creator`; target repo: `c2ceducation` (Public) — name updated from earlier `c2c`
- Existing repo `AYAN-s-portfolio` is separate and must not receive project code
- Repo name "c2ceducation" suggests education-related site; exact content still unconfirmed
- Site includes a WhatsApp enquiry form (pending push)

## Brand personality & voice

- Production-quality, non-cookie-cutter designs expected per global prompt instructions

## Visual design & UX direction

- Prior design polish issues fixed; user has favicon customizations that must be preserved across any commits/pushes
- No specific design tokens recorded beyond the above

## Decisions, constraints & rationale

- **Stack:** Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`
- **Hosting:** Cloudflare Pages; framework preset **Vite**, build command `npm run build`, output directory `dist`
- **Repo must be Public** for Cloudflare Pages free plan
- **Push permission blocked:** GitHub token has read access to `c2ceducation` but no write scope (403 on all write paths: tree creation, file update, collaborator listing), while other repos write fine. Fix requires user to reconnect/re-authorize the GitHub integration with access to all repos (or specifically include `c2ceducation`)
- A `LICENSE` file (MIT) was added locally as a harmless, non-visual change per user request; unpushed pending permission fix
- Pending commit contents when access is restored: LICENSE, WhatsApp enquiry form, favicon changes, latest fixes
- **Deploy skill** saved at `.bolt/skills/github-cloudflare-deploy/SKILL.md` encoding the safe push-and-host workflow
- README updated with Cloudflare Pages settings

## Open questions & assumptions

- Awaiting user to re-authorize GitHub connection so write access can be verified and push completed
- Exact nature/content of the website (education institute, marketplace, portfolio, other) not yet clarified
- Whether repo `c2ceducation` exists and is correct remains unconfirmed (earlier listing showed only `AYAN-s-portfolio`)