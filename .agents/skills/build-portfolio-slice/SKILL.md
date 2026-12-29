---
name: build-portfolio-slice
description: Build a slice from its reviewed plan as an orchestrator, with helpers in parallel
  and review loops. Nothing is committed. Use when asked to build or implement a slice.
---

# Build a portfolio slice

Run the plan at `docs/specs/<slice>/plan.md` to the point where it is ready to verify.
You are the orchestrator. Helpers do the tasks, you check them. Never commit, stage or push.

## Before building

- Read the spec, the plan and `AGENTS.md`
- Work in the slice's worktree, on the slice's branch
- If the log does not say the spec is approved and the plan is reviewed, stop and say so

## Building

- Work through the task list one group at a time
- Give each task in a group its own helper, all at once, in the same worktree
- A helper gets its task block, the spec and `AGENTS.md`. It reports the files it changed and
  the result of its check
- Do orchestrator tasks yourself. Ask the user before anything that changes a setting outside
  the worktree
- Read each diff, new files included, and run the check yourself. Then tick the box in the
  plan
- A failed check, or an edit outside the task's files, goes back to the same helper once.
  After that, fix it yourself
- A blocked helper stops the build. Tell the user why
- Pi has no helpers built in. Without an extension for them, run the tasks one at a time

## Review loops

Start once every box is ticked.

- One loop is one helper per area, all at once, over the whole diff, new files included:
  - general code review
  - clean code
  - `docs/standards/`, with `docs/review.md`
  - simplification
- General code review gets one helper for each point in the plan's review focus, and at least
  one
- Review helpers use the model for normal tasks. They report and change nothing
- Fix or drop each finding yourself. A dropped finding goes in the log with a reason
- Run a second loop only if the first changed code, and only over the files it changed.
  There is no third. What is left goes in the log
- Ask the user only when a finding would change the spec or break a repo rule

## Models

This table wins over any other model guidance.

| Task | Claude | Pi |
|---|---|---|
| Orchestrator | Fable or Opus | Astra |
| Normal | Opus | Sol |
| Simple | Sonnet | Terra |

## Finish

- Check that nothing is committed, staged or pushed
- Add a line to `docs/specs/<slice>/log.md` for each decision made during the build
- Tell the user what was built, what was dropped and why, and that verification is next
- Tell the user to choose the same agent or a fresh one for `verify-portfolio`. The build
  does not start it
