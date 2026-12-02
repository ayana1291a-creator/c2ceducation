---
name: github-cloudflare-deploy
description: Workflow for pushing a Bolt project's code to the user's GitHub repo (via the GitHub MCP tools) and preparing it for free hosting on Cloudflare Pages. Use whenever the user asks to "push to GitHub", "connect to my repo", "upload code to GitHub", or to "host on Cloudflare" / "deploy to Cloudflare Pages" — even if they just give a repo link with no other detail.
---

# GitHub push + Cloudflare Pages deploy

Push a finished Bolt project to the user's GitHub repository so they can host it on Cloudflare Pages, without using git in the shell (git is blocked in the Bolt workspace).

## Verify access before pushing

1. Confirm the target repo exists with `search_repositories` using `user:<their-username>` (get the username from the repo link they gave, or `get_me`).
2. If the repo does not exist, STOP and tell the user to create it themselves at github.com/new — the Bolt GitHub token usually cannot create repositories (403). Never push into a different repo as a workaround, especially not one holding their other work.
3. If the repo exists but has content, list its files first and warn the user before overwriting anything.

## Pushing the code

Use `push_files` in a single commit — never shell git commands, they are blocked and wiped.

- Build and typecheck locally first (`npm run build`, `npm run typecheck`) so you never push a broken site.
- Push all source files, configs (`package.json`, lockfile, `vite.config.ts`, tailwind/postcss/tsconfig, `index.html`) and a README with deploy steps. Skip `node_modules`, `dist`, and local dumps.
- File contents must be read fresh from disk and passed verbatim. Read files in small batches — dumping the whole project into one read blows the output budget; instead read a few files per tool call and push incrementally if needed, or read sizes first and batch small files together.
- If a test push touched a repo that holds unrelated user work, restore the original files immediately from the previous commit (`get_file_contents` with the old commit sha as `ref`) before doing anything else.

## Cloudflare Pages handoff

Cloudflare cannot be configured via API from here — the user connects the repo in their dashboard. Put these exact settings in the README so they never have to ask:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`

Steps for the user: dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → pick the repo and branch → apply the settings above → Save and Deploy. Each push to the default branch auto-redeploys.

## Example

User: "push this to https://github.com/me/my-site and I'll host it on Cloudflare."
Flow: `get_me` or parse username → `search_repositories user:me` to confirm `my-site` exists → build passes → `push_files` with every project file in one commit → reply with the exact Cloudflare Pages settings.
