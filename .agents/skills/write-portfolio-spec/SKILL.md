---
name: write-portfolio-spec
description: Turn a settled grilling session into docs/specs/<slice>/spec.md. Use when asked
  to write the spec for a slice, or after grilling when the decisions are confirmed.
---

# Write a portfolio spec

Turn the decisions in this conversation into a spec the user can approve. Follow the shape of
`docs/specs/agent-setup/spec.md`.

## Before writing

- Check that the user has confirmed the decisions. If not, stop and say which are open
- Something that was never decided becomes an open question, never a guess
- Work on the slice's branch. If there is none yet, agree a name with the user and branch from
  `rebuild`
- Write the spec to `docs/specs/<slice>/spec.md`

## Sections, in this order

1. **Summary:** two or three sentences under the title, with no heading
2. **Problem:** what is wrong or missing today
3. **Solution:** what will be true once the slice is done, and how it works. Only this section
   changes shape between slices
4. **Files:** a tree of touched files only. Mark new files `+` and changed files `~`, with a
   few words on the role of each
5. **Done when:** one numbered list. Checks a command can run come first, then checks only
   the user can do
6. **Out of scope:** each item has a one line reason
7. **Open questions:** leave this out when there are none

- Use only these sections. Add no others
- Leave out anything the builder would decide the same way without being told
- If the spec is still long, the slice is too big. Say so and suggest a split

## Finish

- In `docs/roadmap.md`, set the slice to 🟡 and link the spec from its entry
- Stop and ask the user to approve the spec. Write no plan and build nothing until they do
