# Roadmap

A ground-up rebuild of rohandrummond.co.nz as a small site with two pages, About and Projects.
Type and layout do the design work, with a pixel face and pixel ink for character.

🔴 not started · 🟡 in progress · 🟢 done

Each slice is one pull request into `rebuild`. They are built in this order.

## 🟢 1. `agent-setup`: agents have rules, skills and guard rails

**Delivers:** an agent can pick up the next slice from the repo alone, and commits and
pushes to `main` are refused. [Spec](specs/agent-setup/spec.md)

## 🟢 2. `scaffold`: the new app runs

**Delivers:** Next.js is gone and a hello world Vite and React app is in its place. The
review page and the first standards for the app code are written from it.
[Spec](specs/scaffold/spec.md)

## 🟡 3. `prototypes`: the page design is picked

**Delivers:** page designs compared in the app, and one chosen.
[Spec](specs/prototypes/spec.md)

## Later

- Review the picked prototype's code, and swap hand built parts for a library where one does
  the job better
- Write the real about text and project summaries
- Build the real site from the picked prototype and ship it over the placeholder

## Out of scope

- 3D, or a terminal as the way into the site. Both were looked into and dropped
- A backend
