# Portfolio

## What this is

- Rohan Drummond's developer portfolio, rohandrummond.co.nz
- A simple editorial page, with type and layout doing the design work

## Rules

- Never commit on `main` or push to it. A slice branches from `rebuild` and its pull request
  goes into `rebuild`
- Nothing is committed during a build. The user commits
- Docs use plain words, short sentences and short bullets
- Use no em dashes and no semicolons

## How work gets done

The user says whether the work is a small change or a slice. If they don't and it isn't on
the roadmap, it is a small change.

- **Small change:** a fix or tweak that needs no decisions. Branch, change, commit, pull
  request. No spec, plan or log
- **Slice:** work on the roadmap. It follows the stages below

| Stage | How |
|---|---|
| Grilling | The user is asked one decision at a time until all are settled |
| Spec | `write-portfolio-spec` |
| Plan | `write-portfolio-plan` |
| Build | `build-portfolio-slice` |
| Verification | `verify-portfolio`, run by the same agent or a fresh one, as the user chooses |
| Commits | The user commits in small steps, to `docs/standards/commits.md` |
| Code review | an agent reviews the commits and fixes what it finds |
| Pull request | a draft that sets the slice to 🟢 in the roadmap |

## Docs

- [docs/roadmap.md](docs/roadmap.md): direction, the ordered slices and which one is next
- [docs/standards/commits.md](docs/standards/commits.md): commit messages, branches and merging
- [docs/review.md](docs/review.md): what reviewers flag and what a finding says
- `docs/specs/<slice>/`: `spec.md`, `plan.md` and `log.md` for each slice
- A spec folder is named after its branch without the prefix, so `chore/agent-setup` gives
  `docs/specs/agent-setup/`. It is frozen at merge
- Code rules live in `docs/standards/`, one page per topic. A slice that sets a new pattern
  writes it down in the same pull request
- `pnpm check` runs every check
- A log has one bullet per decision and why, grouped by day, newest last. Never a status
  update. A changed decision gets a new bullet naming the old choice

## Setup

Install the hook that refuses commits on `main`. Run this from the repo root once per clone,
and again if the script changes. All worktrees share it:

```sh
cp .githooks/pre-commit "$(git rev-parse --git-common-dir)/hooks/pre-commit"
```
