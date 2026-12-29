# Scaffold plan

The tasks for [spec.md](spec.md). The task list is for a quick look. Each block under Task
details is handed whole to one helper, with the spec and `AGENTS.md`.

## Task list

A box is ticked when the orchestrator has read the diff and run the task's check.

**First, alone**

- [x] 1. A Vite and React app replaces Next.js, which sets the files every other task uses

**Next, alone**

- [x] 2. Oxlint and Oxfmt check the app, and the task 1 files are formatted

**Together, once 2 is done**

- [x] 3. Playwright tests the built page at phone and desktop widths
- [x] 4. `README.md` covers local setup
- [x] 5. `verify-portfolio` skill
- [x] 6. The build skill and `AGENTS.md` name the verification stage

**Next, alone**

- [x] 7. The three standards pages

**Next, alone**

- [x] 8. `docs/review.md`, which points at the standards

**Last, alone**

- [x] 9. Prove the checks pass on the scaffold and fail on broken examples

**Review focus:** the lint, format and Playwright config, since a loose config passes
quietly. Then the standards pages. Check each one is short, has a working example and says
nothing a tool already enforces.

**Left for the user at the end:** choose who runs `verify-portfolio`, which covers done-when
7 in the spec. Then the commits.

## Task details

### 1. A Vite and React app replaces Next.js

- **Difficulty:** normal
- **Needs:** nothing
- **Files:** change `package.json`, `tsconfig.json`, `.gitignore`. Add `pnpm-lock.yaml`,
  `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `src/main.tsx`,
  `src/App.tsx`, `src/index.css`. Remove `package-lock.json`, `next.config.ts`,
  `postcss.config.mjs`, `eslint.config.mjs`, `.prettierrc` and everything now in `src/` and
  `public/`
- **Do:**
  - Make a fresh `react-ts` app with `pnpm create vite` in a scratch folder outside the
    worktree. Copy its TypeScript and Vite setup across. Leave its demo page, styles, assets,
    favicon, README and `.oxlintrc.json` behind. Task 2 adds ours
  - `package.json` keeps its name and gets `"type": "module"`, `"packageManager":
    "pnpm@10.32.1"`, `"engines": { "node": ">=24" }` and the scripts below
  - Dependencies are `react`, `react-dom` and `@base-ui/react`. Dev dependencies are what
    the template needs plus `tailwindcss`, `@tailwindcss/vite`, `oxlint`, `oxfmt` and
    `@playwright/test`, all at their latest versions. Nothing else stays
  - `vite.config.ts` loads the React and Tailwind plugins. `src/index.css` is the one line
    `@import 'tailwindcss';`
  - `tsconfig.node.json` also covers `playwright.config.ts` and `tests/`. Keep the
    template's settings and set `"strict": true` in both projects
  - `index.html` has `lang="en"`, the title `Rohan Drummond` and no favicon link
  - `src/App.tsx` renders `main` with an `h1` that says `Hello World`. Give `main` one
    Tailwind padding class so the build shows Tailwind works. Make no other design choice
  - In `.gitignore`, swap the Next.js lines for `/dist`, `/test-results/`,
    `/playwright-report/` and `/blob-report/`
  - Run `pnpm install` so the lockfile is written
- **Check:** `pnpm typecheck` and `pnpm build` pass. `pnpm dev` serves Hello World at `/`.
  `git status --short -- . ':!docs'` lists only this task's files.
  `grep -ri next package.json src index.html vite.config.ts` finds nothing.
  `find dist -type f` lists one HTML, one CSS and one JS file

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "typecheck": "tsc -b",
    "lint": "oxlint",
    "format": "oxfmt",
    "format:check": "oxfmt --check",
    "test": "playwright test",
    "check": "pnpm typecheck && pnpm lint && pnpm format:check && pnpm build && pnpm test"
  }
}
```

### 2. Oxlint and Oxfmt check the app

- **Difficulty:** normal
- **Needs:** task 1
- **Files:** add `.oxlintrc.json`, `.oxfmtrc.json`. Reformat the task 1 files if Oxfmt asks
- **Do:**
  - Write the two configs below. Oxfmt ignores keys it does not know, so only the failing
    examples in the Check prove the config
  - Setting `plugins` replaces Oxlint's default list, so the defaults are named beside
    `react` and `jsx-a11y`. `react/rules-of-hooks` is not in the default category, so it is
    turned on by name
  - Oxfmt skips all Markdown, so frozen docs and skills are never rewritten
  - Run `pnpm format` once. It may only touch task 1 files
- **Check:** `pnpm lint` and `pnpm format:check` pass. A hash of every Markdown
  file outside `node_modules`, taken before and after `pnpm format`, is the same. A
  temporary conditional Hook and an `img` with no `alt` each fail `pnpm lint`.
  Temporary unsorted classes fail `pnpm format:check`. Remove the examples

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["eslint", "typescript", "unicorn", "oxc", "react", "jsx-a11y"],
  "categories": { "correctness": "error" },
  "rules": { "react/rules-of-hooks": "error" },
  "ignorePatterns": ["dist"]
}
```

```json
{
  "$schema": "./node_modules/oxfmt/configuration_schema.json",
  "printWidth": 100,
  "singleQuote": true,
  "semi": false,
  "sortTailwindcss": { "stylesheet": "./src/index.css" },
  "ignorePatterns": ["dist", "pnpm-lock.yaml", "**/*.md"]
}
```

### 3. Playwright tests the built page

- **Difficulty:** simple
- **Needs:** task 2
- **Files:** add `playwright.config.ts`, `tests/home.spec.ts`
- **Do:** write the config below. Write one test that opens `/`, finds the level 1 heading
  named `Hello World` by role inside the `main` landmark and expects it to be visible. Run
  `pnpm exec playwright install chromium` first. Run `pnpm format`
- **Check:** `pnpm check` passes and reports 2 tests, one per width. With
  `pnpm exec vite preview --port 4173 --strictPort` already running, `pnpm test` fails
  instead of using that server

```ts
import { defineConfig, devices } from '@playwright/test'

const port = 4173
const baseURL = `http://localhost:${port}`

export default defineConfig({
  testDir: 'tests',
  use: { baseURL },
  projects: [
    {
      name: 'phone',
      use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 } },
    },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: `pnpm exec vite preview --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: false,
  },
})
```

### 4. `README.md` covers local setup

- **Difficulty:** normal
- **Needs:** task 2
- **Files:** change `README.md`
- **Do:** keep the title, the live link and the note that the site is being rebuilt. Say
  the live site is still the placeholder from `main`, and that this branch only runs
  locally. Add setup: Node.js 24 or later, pnpm through the `packageManager` pin,
  `pnpm install` and `pnpm exec playwright install chromium`. List `pnpm dev`, `pnpm build`,
  `pnpm preview` and `pnpm check` with one line each. Say `pnpm test` uses the last build,
  so `pnpm check` is the one to trust, and that a running `pnpm preview` must be stopped
  before either. Update the tech stack to Vite, React, Tailwind CSS
  and Base UI. Keep the deployment section, since hosting is out of scope
- **Check:** every command in it exists in `package.json`. It names no Next.js setup for
  this branch. No em dashes or semicolons

### 5. `verify-portfolio` skill

- **Difficulty:** normal
- **Needs:** task 2
- **Files:** add `.agents/skills/verify-portfolio/SKILL.md`
- **Do:** follow the shape of the other three skills, front matter included. Cover, as
  short bullets:
  - verifying against the approved spec, one claim per promised change
  - picking a check that would fail if the change were missing
  - starting the app with `pnpm dev` in the current worktree, using the URL Vite prints and
    stopping only servers the agent started. Vite refuses a second dev server in one
    worktree, so a server already running here is used and left running
  - for visible changes, taking screenshots of the `pnpm dev` URL at 390 by 844 and 1280 by
    800 with `pnpm exec playwright screenshot --viewport-size`, then reading them. A
    short script in the run folder drives the page when a check needs clicks or typing
  - not using `pnpm test` for this, since it starts its own preview. And no MCP tool, so
    the skill works in Claude and in Pi
  - saving screenshots and a short `report.md` in `.context/verify/<run>/`
  - the report rows: claim, check, evidence and passed, failed or inconclusive
  - reporting blockers and linking the report in chat
  - changing no code and committing nothing
- **Check:** under 60 lines. `ls .claude/skills/` lists it. `git check-ignore
  .context/verify/x/report.md` prints the path

### 6. The build skill and `AGENTS.md` name the verification stage

- **Difficulty:** simple
- **Needs:** task 2
- **Files:** change `.agents/skills/build-portfolio-slice/SKILL.md`, `AGENTS.md`
- **Do:**
  - Build skill: the intro and the Finish section say verification is next, not
    committing. Finish tells the user to choose the same agent or a fresh one for
    `verify-portfolio`, and says the build does not start it. Drop "once it exists" after
    `docs/review.md`
  - `AGENTS.md`: add the row below to the stage table, between Build and Commits. Under
    Docs, link `docs/review.md` as what reviewers flag and what a finding says, and name
    `pnpm check` as the command that runs every check
- **Check:** done-when 6 in the spec. `wc -l AGENTS.md` is under 100

```text
| Verification | `verify-portfolio`, run by the same agent or a fresh one, as the user chooses |
```

### 7. The three standards pages

- **Difficulty:** normal
- **Needs:** task 3
- **Files:** add `docs/standards/react.md`, `docs/standards/accessibility.md`,
  `docs/standards/testing.md`
- **Do:** each page is a short list of conventions. Each convention has the rule, a link to
  the file in this slice that shows it, why it matters and a link to the official guidance.
  Mark a local choice with the word "ours". Leave out anything Oxlint, Oxfmt or TypeScript
  already enforces
  - `react.md`: components render purely. The example is `src/App.tsx`
  - `accessibility.md`: the page has a language, a title, a `main` landmark and a heading
    that describes it. The examples are `index.html` and `src/App.tsx`. Say one heading
    fits this page and is not a rule for every page
  - `testing.md`: tests check what a visitor sees, found by role and name, against the
    built app. The example is `tests/home.spec.ts`. Say class names are not tested. Naming
    the file after the page is ours
- **Check:** done-when 8 in the spec. Every file a page links exists. Each page is under 40
  lines. `grep -ri skill docs/standards` finds nothing

### 8. `docs/review.md`

- **Difficulty:** normal
- **Needs:** task 7
- **Files:** add `docs/review.md`
- **Do:** write what a reviewer flags: broken behaviour, a spec promise not met, a
  standard in `docs/standards/` not followed, and a test that would still pass with the
  feature missing. A finding names the problem, where it happens and its effect. Link
  `docs/standards/` as a folder, not page by page
- **Check:** under 40 lines. It repeats no rule from `docs/standards/`. No em dashes or
  semicolons

### 9. Prove the checks

- **Difficulty:** orchestrator
- **Needs:** tasks 1 to 8
- **Files:** none kept
- **Do:**
  - Copy every file `git ls-files -co --exclude-standard` lists and that still exists to a
    scratch folder. There, check `node -v` and `pnpm -v` against the README, then run
    `pnpm install --frozen-lockfile`, `pnpm exec playwright install chromium` and
    `pnpm check`
  - The rest runs in the worktree. Hash the contents of the same file list. Nothing is
    committed, so `git diff` alone would miss the new files
  - Run `pnpm check`, then hash again. The two hashes match
  - Run `pnpm dev`, fetch the URL it prints and find Hello World. Stop the server
  - Add a type error to `src/App.tsx`, `tests/home.spec.ts` and `vite.config.ts` in turn.
    Each fails `pnpm typecheck`
  - Add a conditional Hook, then an `img` with no `alt`. Each fails `pnpm lint`
  - Put Tailwind classes out of order. `pnpm format:check` fails
  - Confirm `pnpm check` exits non-zero for one of them. Remove every example and hash
    again. It matches the first hash
  - Search `package.json`, the root config files, `index.html`, `.gitignore`, `src/` and
    `dist/` for Next.js, the old fonts and image, and Vite demo files
  - Check that every path `AGENTS.md` names exists
- **Check:** done-when 1 to 5 in the spec
