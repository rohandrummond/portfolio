# Scaffold log

## 2026-12-29

- Run the app and preview the production build locally. The live placeholder stays up until
  the real page is ready.
- Remove the old fonts, images and favicon. The prototypes will compare designs from a clean
  start, and Git keeps the old assets.
- Use Tailwind CSS v4 for styling and Base UI for interactive behaviour. Skip shadcn so the
  prototypes start without a component theme.
- Keep strict TypeScript and try Oxlint and Oxfmt. They cover the checks we want and sort
  Tailwind classes without a separate formatter plugin.
- Use pnpm with Node.js. Worktrees can share dependency files without changing runtimes.
- Test the built page with Playwright. There is no separate application logic to justify a
  unit test framework yet.
- Write standards from working examples and official guidance. Leave automated checks to
  the tools so reviewers can focus on problems that need judgement.
- Name the first Playwright test file `home.spec.ts` rather than `smoke.spec.ts` so the
  name still fits when the real page replaces Hello World.
- Add `verify-portfolio` now that the app can run. Keep a short report and screenshots
  locally so reviewers can inspect the result without a separate verification framework.
- Move verification out of the build skill into its own stage before commits. The user can
  choose a fresh agent for a larger slice without paying that cost on every build.
- The user approved the spec.
- Pin pnpm 10.32.1 and ask for Node.js 24 or later. The setup is tested with these versions.
- Oxfmt skips all Markdown. Frozen specs, skills and the README keep their hand-set line
  breaks.
- `pnpm test` previews the last build without rebuilding. `pnpm check` builds first, so it
  is the command to trust.
- The page title is `Rohan Drummond` and `main` gets one padding class. The title names
  the site, and the class shows Tailwind reaches the build without making a design choice.
- Test and verify at 390 by 844 and 1280 by 800. One common phone size and one laptop size
  are enough until the prototypes say otherwise.
- `verify-portfolio` uses the repo's Playwright and no MCP tool, so it works in Claude and
  in Pi.
- The plan is reviewed.
- Dropped from the plan review: leaving `strict` to TypeScript's default. Setting it in
  both projects keeps the promise visible if the default ever changes.
- Dropped from the plan review: a `pnpm check` must-pass rule in `AGENTS.md`. The spec only
  asks for a link to the command.
- Mark testing the built app as ours in `testing.md`. The plan only named the file naming
  as ours, but Playwright's guidance describes a dev server, so the build is a local choice.
- `react.md` states the whole purity rule and names what Oxlint misses. Oxlint catches part
  of it, such as a random value in render, so the page points reviewers at the rest.
- Match the heading name exactly in the test. The loose match passed on "Not hello
  worldwide".
- Pin `@types/node` to 24, not the latest 26 the plan asked for. Types for a newer Node.js
  would let tooling use an API that Node.js 24 lacks.
- Dropped from the build review: `forbidOnly` in the Playwright config. There is no CI, and
  it would block running one test alone locally.
- Dropped from the build review: removing the old yarn, pnp, `/build`, `/coverage` and
  Vercel lines from `.gitignore`. The slice did not touch them.
- Left as it is: `tsconfig.node.json` lists tooling files by name, so a new config file or
  script is not type checked until it is added there. Every TypeScript file today is covered.
- Left as it is: `pnpm check` does not prove Tailwind reaches the build. The spec promises
  a heading test only, and the `verify-portfolio` screenshots show styling.
- Give the verify run folder three subfolders, `screenshots/`, `scripts/` and `output/`,
  with `report.md` at the top. The old choice was one flat folder, which buried the report.
  The extra section takes the skill past the 60 lines the plan asked for.
- Set the line width to 100 in the Oxfmt config. It matches the default, and writing it down
  makes it a choice. At 80, JSX with Tailwind classes splits over too many lines.
- Keep single quotes and no semicolons. The main style guides disagree, and Vite's React
  template uses the same style.
- `docs/review.md` no longer lists what to leave alone. The old list named personal
  preference, what `pnpm check` reports and untouched code, and could keep a reviewer quiet
  about a real problem. Add to it once real reviews show what is noise.
