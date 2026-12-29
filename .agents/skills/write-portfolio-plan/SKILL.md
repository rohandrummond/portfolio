---
name: write-portfolio-plan
description: Turn an approved spec into docs/specs/<slice>/plan.md. Use when asked to write
  the plan for a slice, or once the user has approved its spec.
---

# Write a portfolio plan

Turn an approved spec into tasks that helpers can build. Follow the shape of
`docs/specs/agent-setup/plan.md`.

## Before writing

- Read `docs/specs/<slice>/spec.md`. If the user has not approved it, stop and say so
- Add a line to `docs/specs/<slice>/log.md` that says the user approved the spec
- Write the plan to `docs/specs/<slice>/plan.md`
- Link the plan from the spec's summary if the link is missing

## Sections, in this order

1. **Intro:** a line or two under the title that links the spec, with no heading
2. **Task list:** for the user to scan. Tick boxes sit under bold lines that say what runs
   alone and what runs together. Then **Review focus** names what reviewers should look
   hardest at. Last comes what is left for the user at the end
3. **Task details:** one block per task, handed whole to one helper. Each has Difficulty,
   Needs, Files, Do and Check

- Use only these sections. Add no others
- A task is one line in the task list. Its details stay in its block

## Tasks

- No two tasks that run together touch the same file
- A task that sets a pattern for others runs before them
- Every Check is something the orchestrator can run or read. Point at a done-when number in
  the spec where one applies
- End a block with real code only when the task has a contract worth reviewing ahead of time,
  such as a script, a schema, a type or exact file content. Never restate the Do line in code

Mark each task with one difficulty:

- **simple:** the block leaves nothing to work out
- **normal:** the helper has to use judgement
- **orchestrator:** the orchestrator does it itself, because it needs a decision or the user's
  say, or changes something outside the worktree

## Finish

- Have helpers review the spec and plan together. One checks the facts and commands the plan
  relies on. One checks the plan against the spec
- Fix what they find. Log anything dropped, with a reason
- Add a log line that says the plan is reviewed
- Do not wait for the user to approve the plan
