# Agent setup plan

The tasks for [spec.md](spec.md). The task list is for a quick look. Each block under Task
details is handed whole to one helper, with the spec, and `AGENTS.md` once it exists.

## Task list

A box is ticked when the orchestrator has read the diff and run the task's check.

**First, alone**

- [x] 1. `.gitignore` stops hiding the agent files

**Together, once 1 is done**

- [ ] 2. `main` refuses commits and pushes
- [x] 3. The commits standards page
- [x] 4. `write-portfolio-spec` skill, which sets the pattern for the other two

**Together, once 4 is done**

- [x] 5. `write-portfolio-plan` skill
- [x] 6. `build-portfolio-slice` skill

**Last, alone**

- [x] 7. `AGENTS.md` and `CLAUDE.md`, which name what the other tasks made

**Review focus:** the three skills. Check each one is short, and that no rule is written in
two places.

**Left for the user at the end:** done-when 5 and 6 in the spec.

## Task details

### 1. `.gitignore` stops hiding the agent files

- **Difficulty:** simple
- **Needs:** nothing
- **Files:** change `.gitignore`
- **Do:** hide `.context/`. Remove the rules for `PLAN.md`, `CLAUDE.md` and `.agents/`. Replace
  the `.claude/` rule with the two lines below, so the skills link is tracked and local
  settings stay hidden. Leave every other line alone
- **Check:** done-when 1 and 2 in the spec

```text
.claude/*
!.claude/skills
```

### 2. `main` refuses commits and pushes

- **Difficulty:** orchestrator
- **Needs:** task 1
- **Files:** add `.githooks/pre-commit`
- **Do:** write the script below and make it executable. Install it with the copy command
  below, run from the repo root. The copy goes in the hooks folder that every worktree
  shares, so it also covers branches that do not have `.githooks/` yet, such as `main`. If a
  `pre-commit` hook is already there, stop and tell the user. Then turn on branch protection
  for `main` with `gh`: a pull request is needed, no approvals are needed since the user works
  alone, and it applies to admins too. Ask the user before running it, because it changes a
  GitHub setting
- **Check:** done-when 3 and 4 in the spec

```sh
#!/bin/sh
# Work lands through pull requests, never straight on main
if [ "$(git symbolic-ref --short HEAD 2>/dev/null)" = "main" ]; then
  echo "Commits on main are refused. Make a branch." >&2
  exit 1
fi
```

```sh
cp .githooks/pre-commit "$(git rev-parse --git-common-dir)/hooks/pre-commit"
```

### 3. The commits standards page

- **Difficulty:** simple
- **Needs:** task 1
- **Files:** add `docs/standards/commits.md`
- **Do:** write the page. It covers the subject format and types, what a body says, one idea
  per commit, committing the slice docs last and merging with a merge commit. It stands alone
  and names no skill or tool
- **Check:** each rule appears once. `grep -ri skill docs/standards` finds nothing

### 4. `write-portfolio-spec` skill

- **Difficulty:** normal
- **Needs:** task 1
- **Files:** add `.agents/skills/write-portfolio-spec/SKILL.md`, add the link `.claude/skills`
- **Do:** the skill writes a spec with these sections in this order: summary, Problem,
  Solution, Files, Done when, Out of scope, Open questions. Open questions is left out when
  there are none. Solution is the only part that changes shape between slices. The skill
  sets the slice to 🟡 in the roadmap, links the spec there and stops for the user's
  approval. Make the link with the command below
- **Check:** under 60 lines. `ls .claude/skills/` lists the skill

```sh
mkdir -p .claude && ln -s ../.agents/skills .claude/skills
```

### 5. `write-portfolio-plan` skill

- **Difficulty:** normal
- **Needs:** task 4
- **Files:** add `.agents/skills/write-portfolio-plan/SKILL.md`
- **Do:** the skill writes a plan shaped like this one: a task list grouped by what
  runs together, then a block per task. A block ends with real code when the task has a
  contract worth reviewing ahead of time. Tasks are split so no two that run together touch
  the same file. It marks each task simple, normal or orchestrator. It ends by having
  helpers review the spec and plan, and does not wait for the user. Point at this plan as the
  example. Do not paste a template
- **Check:** under 60 lines. It follows the pattern task 4 set

### 6. `build-portfolio-slice` skill

- **Difficulty:** orchestrator
- **Needs:** task 4
- **Files:** add `.agents/skills/build-portfolio-slice/SKILL.md`
- **Do:** the skill covers, as short bullets:
  - building one group at a time, with one helper per task and every diff checked
  - review loops over general code review, clean code, `docs/standards/` and
    simplification, capped at two
  - which model orchestrates and which takes normal and simple tasks, in Claude and in Pi
  - ending with nothing committed, staged or pushed
- **Check:** under 100 lines. It never commits, and says so

### 7. `AGENTS.md` and `CLAUDE.md`

- **Difficulty:** normal
- **Needs:** tasks 2 to 6
- **Files:** add `AGENTS.md`, add `CLAUDE.md`
- **Do:** write `AGENTS.md` with what the site is, the rules, the two sizes of work, the slice
  stages, an index of the docs and the hook install command. Name only the three repo skills,
  so the repo and the user's own skills can change apart. `CLAUDE.md` is the single line
  `@AGENTS.md`
- **Check:** `wc -l AGENTS.md` is under 100. Every path it names exists. No rule from
  `docs/standards/` is repeated in it
