# Agent setup

Gives agents the rules, skills and guard rails to build this site one slice at a time, in
Claude or in Pi. Nothing on the site changes. The tasks are in [plan.md](plan.md).

## Problem

The repo gives an agent nothing to go on. There are no rules, no skills, and nothing stops a
commit on `main`. `.gitignore` also hides the agent files, so none of them can be committed.
The repo is public and should show how the work gets done.

## Solution

A fresh agent in either tool can read the rules, the workflow and the next slice from the
repo alone. Three skills cover the stages that need this repo's own rules: writing a spec,
writing a plan, and building a slice with helpers. The user's own skills cover the rest.

Only a slice on the roadmap follows the whole workflow: grilling, spec, plan, build, commits,
code review and pull request, as set out in [`AGENTS.md`](../../../AGENTS.md). A small change
that needs no decisions is a branch, a commit and a pull request, under the same rules.

Two things guard `main` for Claude, Pi and the user alike. A git hook refuses a commit on
`main`. It is installed once per clone. GitHub branch protection refuses a push to `main`,
so `main` only changes through a merged pull request.

## Files

```text
AGENTS.md                         + short map: rules, the workflow, index of the docs
CLAUDE.md                         + imports AGENTS.md
.gitignore                        ~ hides .context/, shows the agent files
.githooks/pre-commit              + refuses a commit on main
.agents/skills/
├─ write-portfolio-spec/SKILL.md  + turns a grilling session into a spec
├─ write-portfolio-plan/SKILL.md  + turns a spec into a task list and task blocks
└─ build-portfolio-slice/SKILL.md + runs the plan with helpers and review loops
.claude/skills                    + link to .agents/skills
docs/
├─ roadmap.md                     + direction and the ordered slices
├─ standards/commits.md           + how commit subjects and bodies are written
└─ specs/agent-setup/             + this spec, the plan and the log
```

## Done when

Checked by a command:

1. `git check-ignore --no-index .context/x .claude/settings.local.json` prints both paths
2. `git check-ignore --no-index CLAUDE.md .agents/skills/x/SKILL.md .claude/skills
   docs/specs/agent-setup/plan.md` prints nothing
3. In a throwaway clone with the hook installed, `git commit` on `main` is refused, and the
   same commit on a slice branch goes through
4. GitHub reports `main` as protected

Checked by the user:

5. A fresh Claude session and a fresh Pi session each list the three skills
6. A fresh session in either tool can name the next slice and the order of the workflow

## Out of scope

- The review page, `docs/review.md`, which tells reviewers what to flag and what to leave
  alone. It is written in `scaffold`, when hosting and tooling are set up
- Coding standards for the app. They are written from real code, starting in `scaffold`
- A skill that verifies a slice with the app running. There is no new app until `scaffold`
- Formatting and lint checks. Same reason. Once they exist, rules they can check are not
  written as prose
- An agent review that runs on GitHub. Reviews happen before the pull request
- A labelled GitHub issue that starts an agent. The next slice does not need it
