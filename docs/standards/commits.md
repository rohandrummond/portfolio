# Commits

How commit subjects and bodies are written.

## Subject

- The subject is `type: what changes`, such as `chore: add the main branch hook`. No scope
- Types are `feat`, `fix`, `chore`, `docs` and `refactor`
- The subject is a command in lower case, 72 characters at most, with no full stop

## Body

- A commit has a body unless the subject says it all
- It starts with why, then says what changes, in a short paragraph or up to five bullets
- It uses plain words and the present tense, wrapped at 72 characters
- It describes only what the diff shows

## What goes in a commit

- One idea per commit. Docs are not mixed with code
- The spec, plan and log of a slice are committed, last

## Branches and merging

- Branches use the same words as types, as in `feat/scaffold`
- Pull requests are merged with a merge commit, so each commit lands as written

## Example

```text
chore: add the main branch hook

Work reaches main only through a pull request, but nothing stops a
direct commit there.

- Add a pre-commit hook that refuses a commit on main
```
