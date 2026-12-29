# Agent setup log

Decisions made on this slice, one line each, grouped by day, newest last. When a decision
changes, add a new line that names the old choice. Leave the old line as it is.

## 2026-12-29

- Spec folders are named after their branch without the prefix, so `chore/agent-setup` is
  `agent-setup`. Numbers would clash between open branches, and the roadmap holds the order.
- Plans are committed and frozen at merge, not kept in `.context/`, because the repo is
  meant to show how the work gets done.
- The repo has three skills, for the spec, the plan and the build. The user's own skills
  cover the other stages, because copies would have to be kept in step.
- The user approves the spec by hand and agents review the plan, because the plan is how,
  and the user reviews the real code at the commit stage.
- A plan is a short task list plus one block per task, because a helper gets one block with
  no other history.
- Nothing is committed during a build. The user commits in small steps, so they never review
  one huge pull request.
- The build ends with at most two review loops. Review helpers only report, and the
  orchestrator applies fixes.
- The user is asked only when a helper is blocked, or a finding would change the spec or
  break a repo rule, because reviews must not become a queue for them.
- A plan marks tasks by difficulty, not by model name, because the work runs in both Claude
  and Pi. The build skill's table maps difficulty to models.
- Code standards live in `docs/standards/` and the review page in `docs/review.md`, not in
  skills or one long `AGENTS.md`, because skills load unreliably across tools and long files
  are followed less well.
- Code standards and the review page are written in `scaffold`, from real code and tooling.
- The rule against commits on `main` is a git hook, not a Claude hook, because a Claude hook
  would not stop Pi or a commit made by hand.
- The hook is copied into the hooks folder all worktrees share, not set with
  `core.hooksPath`, because a branch without `.githooks/` would have no hook.
- Pushes to `main` are refused by GitHub branch protection, because a local hook only guards
  a clone that has it and `--no-verify` skips it.
- Skills live in `.agents/skills/` with a link from `.claude/skills`, so both tools read one
  copy.
- `.claude/` stays ignored apart from `.claude/skills`, because local settings must not land
  in a public repo.
- Commit subjects are `type: what changes` with no scope, because the type matches the branch
  prefix and a site this small has no real areas to scope by.
- Commit rules are written out in full in `docs/standards/commits.md`, so the repo and the
  user's own skills do not depend on each other.
- `AGENTS.md` names only the three repo skills, and describes the other stages by what
  happens.
- `AGENTS.md` names the site's owner once, so an agent knows whose site it is. Elsewhere the
  docs say "the user".
- `AGENTS.md` names two sizes of work, so a small change is not held to the full stages.
- The stage table has no verification row, because there is no app to verify until
  `scaffold`.
- The docs writing rules and what a log holds live in `AGENTS.md` alone, so no skill repeats
  them.
- The plan and build skills read the log to know that the spec is approved and the plan is
  reviewed, because nothing else in the repo records them.
- The user approved the spec.
- The plan is reviewed.
- Dropped from the plan review: moving normal tasks to Terra, as Pi's own guidance suggests.
  The user chose Opus or Sol.
- Dropped from the build review: cutting "Nothing is committed during a build" from
  `AGENTS.md`, because agents that never load the build skill need it.
- Dropped from the build review: cutting the spec and plan paths from the skill bodies,
  because the body is what gets followed.
