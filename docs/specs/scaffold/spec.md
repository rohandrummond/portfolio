# Scaffold

Replace the Next.js placeholder on `rebuild` with a Vite and React app that says "Hello
World". A fresh checkout can run the app, build it and check it locally. The live site
stays as it is. The tasks are in [plan.md](plan.md).

## Problem

The current app ties the placeholder, fonts, styles and checks to Next.js. The next slice
needs a clean starting point for comparing designs. Reviewers have no shared guide to what
matters in the app code.

## Solution

### The page

Show "Hello World" as an `h1` inside `main`. Set the document language to English and give
it a useful title. Remove the placeholder and its assets. Keep Vite demo content out.

Use [Tailwind v4's Vite plugin](https://tailwindcss.com/docs/installation/using-vite) and
one CSS entry point. Install `@base-ui/react` without shadcn. The page needs no widget.
Revisit [Base UI's popup and backdrop styles](https://base-ui.com/react/overview/quick-start)
when a component needs them.

### Local setup

Use [Vite's React and TypeScript template](https://vite.dev/guide/) as the baseline.
Pin [pnpm](https://pnpm.io/package_json#packagemanager) in `package.json` and keep one
lockfile. The README gives a supported Node.js version, setup steps including the
[Chromium install](https://playwright.dev/docs/browsers), and commands to run and check
this branch. Distinguish the local preview from the live site.

### Checks

`pnpm check` checks types, lint and formatting without rewriting files, builds the app and
runs one Playwright test against that build. A failure in any step fails the command.

[Vite transpiles without checking types](https://vite.dev/guide/features.html#transpile-only).
Run strict TypeScript checks over app code, tests and tooling.

Keep [Oxlint's default checks](https://oxc.rs/docs/guide/usage/linter/plugins) and enable
React, [Hooks](https://oxc.rs/docs/guide/usage/linter/rules/react/rules-of-hooks) and JSX
accessibility checks. Keep single quotes and no semicolons in TypeScript. Point
[Oxfmt's class sorter](https://oxc.rs/docs/guide/usage/formatter/sorting) at the Tailwind
entry stylesheet. Limit both tools to app, test and config files, not frozen docs.

[Playwright starts its own preview](https://playwright.dev/docs/test-webserver) so it
cannot pass against another worktree. At phone and desktop widths in Chromium, the test
finds the heading by role and name inside the main landmark and checks that it is visible.

### Verification

Verification is a separate stage between build and commits. The build skill finishes its
task checks and review loops, then stops. The user chooses whether the same agent or a
fresh one runs `verify-portfolio` against the approved spec.

`verify-portfolio` explains how to start the app with `pnpm dev` in the current worktree,
use the URL Vite prints and stop only servers the agent started.

For each promised change, choose a check that would fail if the change were missing.
For visible changes, use Playwright to exercise the page and inspect screenshots at phone
and desktop widths. Save them with a short `report.md` in `.context/verify/<run>/`, outside
Git. Record each claim, the check, its evidence and whether it passed, failed or was
inconclusive. Report blockers and link the report in chat.

### Standards and review

Write one short page per topic in `docs/standards/`. Each convention needs an example in
this slice and a reason it matters. Link to the official guidance behind it. Label local
choices as ours. Leave rules the tools enforce in their configuration.

Start with [pure React rendering](https://react.dev/reference/rules/components-and-hooks-must-be-pure),
[meaningful page structure](https://www.w3.org/WAI/tutorials/page-structure/) and
[tests of visible behaviour](https://playwright.dev/docs/best-practices). For example,
check that the heading describes the page, not which Tailwind classes it uses. A single
heading fits this page. It is not a rule for every future page.

`docs/review.md` tells reviewers what to flag. A finding names the problem, where it happens
and its effect. Link the guide and the check command from `AGENTS.md`.

## Files

```text
package.json                  ~ scripts, dependencies and pnpm version
pnpm-lock.yaml                + locked dependencies
.gitignore                    ~ build and test output
tsconfig.json                 ~ TypeScript projects
tsconfig.app.json             + browser code
tsconfig.node.json            + tooling and tests
.oxlintrc.json                + lint checks
.oxfmtrc.json                 + formatting and class order
vite.config.ts                + React and Tailwind
playwright.config.ts          + local preview and viewport sizes
index.html                    + document and app root
src/
├─ main.tsx                   + mount React and load CSS
├─ App.tsx                    + Hello World
└─ index.css                  + Tailwind entry
tests/home.spec.ts            + home page check
.agents/skills/
├─ verify-portfolio/SKILL.md  + local checks and evidence
└─ build-portfolio-slice/SKILL.md  ~ hand off for verification
README.md                     ~ local setup
AGENTS.md                     ~ verification stage and review links
docs/
├─ roadmap.md                 ~ link this spec
├─ review.md                  + what to flag
├─ standards/
│  ├─ react.md                + rendering
│  ├─ accessibility.md        + page structure
│  └─ testing.md              + browser checks
└─ specs/scaffold/            + spec, plan and decision log
```

Remove `package-lock.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`,
`.prettierrc` and the old contents of `src/` and `public/`.

## Done when

1. From a clean checkout, `pnpm install --frozen-lockfile` and
   `pnpm exec playwright install chromium` succeed with the documented versions.
2. `pnpm dev` serves "Hello World" at `/` and `pnpm build` writes the app to `dist/`.
3. `pnpm check` passes without changing tracked files. Both Chromium widths pass against
   the fresh build.
4. Temporary examples prove that a type error, a conditional Hook, an image missing alt
   text and unsorted Tailwind classes each fail their check. Remove the examples afterwards.
5. The app has no Next.js imports, dependencies or generated setup. The production build
   contains none of the old assets or Vite demo files.
6. The build skill names verification as the next stage without starting it.
7. Running `verify-portfolio` on the scaffold produces a local report and inspected
   screenshots of Hello World at both widths. `git check-ignore` confirms all three files
   are ignored.
8. A reviewer can trace each written standard to a working example and its rationale,
   and tell upstream guidance from a local choice.

## Out of scope

- Hosting and deployment. The placeholder stays live until the real page ships.
- Design choices and comparison controls. The next two slices cover those.
- Three.js and animation libraries. The page needs to work without the feature first.
- A unit test framework. The only behaviour so far is visible in the browser.
