# Project memory

## Product intent & audience

- Web project intended for public deployment via Cloudflare Pages
- GitHub account: `ayana1291a-creator`; target repo: `c2c` (Public)
- Existing repo `AYAN-s-portfolio` is separate and must not receive `c2c` project code

## Brand personality & voice

- Production-quality, non-cookie-cutter designs expected per global prompt instructions

## Visual design & UX direction

- Overlap bug and design polish issues were fixed and build verified in prior work
- No further specific design tokens inferred this turn

## Decisions, constraints & rationale

- **Stack:** Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`
- **Hosting:** Cloudflare Pages; framework preset **Vite**, build command `npm run build`, output directory `dist`
- **Repo must be Public** for Cloudflare Pages free plan
- **Repo creation is blocked** — platform/GitHub access denies creating repositories; user must create `c2c` manually before push can occur
- **Deploy skill** saved at `.bolt/skills/github-cloudflare-deploy/SKILL.md` encoding the safe push-and-host workflow (verify repo exists, never overwrite unrelated work, single commit push, include deploy settings)
- README updated with Cloudflare Pages settings

## Open questions & assumptions

- Repo `c2c` not yet created as of last check; push is waiting on user confirmation ("done")
- Exact nature/content of the `c2c` website (marketplace, portfolio, other) not yet clarified from context
- Whether GitHub push permissions will work once repo exists remains to be verified at runtime