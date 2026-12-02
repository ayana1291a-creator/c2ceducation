# Project memory

## Product intent & audience

- Web project intended for public deployment via Cloudflare Pages
- GitHub account: `ayana1291a-creator`; target repo: `c2ceducation` (Public) — name updated from earlier `c2c`
- Existing repo `AYAN-s-portfolio` is separate and must not receive project code
- Repo name "c2ceducation" suggests site may be education-related; exact content still unconfirmed

## Brand personality & voice

- Production-quality, non-cookie-cutter designs expected per global prompt instructions

## Visual design & UX direction

- Overlap bug and design polish issues were fixed and build verified in prior work
- No further specific design tokens inferred this turn

## Decisions, constraints & rationale

- **Stack:** Vite + React (JSX), Tailwind CSS, Lucide React icons, `@/` path alias → `src/`
- **Hosting:** Cloudflare Pages; framework preset **Vite**, build command `npm run build`, output directory `dist`
- **Repo must be Public** for Cloudflare Pages free plan
- **Repo creation remains blocked** — `c2ceducation` not found via direct name checks (`c2ceducation`, `C2CEducation`, `c2c-education`) or full account listing; only `AYAN-s-portfolio` visible
- **Possible causes flagged:** repo name globally taken on GitHub, wrong account, or creation didn't complete; suggested fallback name `c2c-education-institute`
- **Deploy skill** saved at `.bolt/skills/github-cloudflare-deploy/SKILL.md` encoding the safe push-and-host workflow
- README updated with Cloudflare Pages settings

## Open questions & assumptions

- Repo `c2ceducation` not yet visible as of last check; push is waiting on user confirmation
- Exact nature/content of the website (education institute, marketplace, portfolio, other) not yet clarified
- Whether GitHub push permissions will work once repo exists remains to be verified at runtime