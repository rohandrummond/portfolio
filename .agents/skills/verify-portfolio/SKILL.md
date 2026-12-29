---
name: verify-portfolio
description: Prove a built slice does what its approved spec promised, with evidence saved
  outside Git. Use when asked to verify a slice, or after a build and before the commits.
---

# Verify a portfolio slice

Check the built slice against `docs/specs/<slice>/spec.md` and report what you find. Change no
code. Never commit, stage or push.

## Before verifying

- Read the spec and `AGENTS.md`. If the log does not say the spec is approved, stop and say so
- Work in the slice's worktree
- Write one claim for each change the spec promises. Use its done-when list to find them
- Give each claim a check that would fail if the change were missing
- Name the run folder `.context/verify/<run>/`, with the date and slice as `<run>`. Git ignores
  it

## Run folder

```text
.context/verify/<run>/
├─ report.md      the claims and results
├─ screenshots/   images you have looked at
├─ scripts/       checks written for this run
└─ output/        saved command output, one file per check
```

- Keep only `report.md` at the top. Make a folder when it gets its first file

## Running the app

- Start it with `pnpm dev` in the background and use the URL it prints
- Vite refuses a second dev server in one worktree. Its error gives the URL of the first one.
  Use that server and leave it running
- Stop only a server you started, by its process id
- If Chromium is missing, run `pnpm exec playwright install chromium`

## Visible changes

Take a screenshot at both widths, with the URL Vite printed:

```sh
pnpm exec playwright screenshot --device "Pixel 7" --viewport-size 390,844 <url> .context/verify/<run>/screenshots/phone.png
pnpm exec playwright screenshot --viewport-size 1280,800 <url> .context/verify/<run>/screenshots/desktop.png
```

- Open and read each image. A saved file proves nothing until you have looked at it
- When a check needs clicks or typing, write a short `.mjs` script in `scripts/`. Import
  `chromium` from `@playwright/test` and run it with `node`
- Do not use `pnpm test` as the evidence. It starts its own preview, not this server
- Use no MCP tools, so the skill works in both Claude and Pi

## Report

Save a short `report.md` at the top of the run folder, with one row per claim:

| Claim | Check | Evidence | Result |
|---|---|---|---|
| What the spec promised | What you ran or looked at | Output, or a file path in the run folder | passed, failed or inconclusive |

- Use inconclusive when the check could not run or did not settle the claim. Say why

## Finish

- Tell the user the result and any blockers, and link the report in chat
- Leave failures for the user to decide on. Do not fix them
