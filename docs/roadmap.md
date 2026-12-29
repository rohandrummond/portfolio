# Roadmap

A ground-up rebuild of rohandrummond.co.nz as a simple editorial page: very little on it, a
plain wordmark, and type and layout doing the design work. One small Three.js feature sits on
the page. The page ships first and has to be complete without the feature.

🔴 not started · 🟡 in progress · 🟢 done

Each slice is one pull request into `rebuild`. They are built in this order.

## 🟢 1. `agent-setup`: agents have rules, skills and guard rails

**Delivers:** an agent can pick up the next slice from the repo alone, and commits and
pushes to `main` are refused. [Spec](specs/agent-setup/spec.md)

## 🟢 2. `scaffold`: the new app runs

**Delivers:** Next.js is gone and a hello world Vite and React app is in its place. The
review page and the first standards for the app code are written from it.
[Spec](specs/scaffold/spec.md)

## 🔴 3. `prototyping-setup`: page options can be compared

**Delivers:** a place to see page options side by side, on phone and desktop.

## 🔴 4. `prototypes`: the page design is picked

**Delivers:** options for layout, fonts and colours, built with real text, and one chosen.

## Later

- Build the real page and ship it over the placeholder
- Pick a feature: wordmark, monogram, small text portrait or a quiet background

## Out of scope

- A 3D world, or several interactive pieces. One small feature keeps the content in front
- A backend or live data. None of the feature ideas needs one
- A terminal as the only way into the site. Research found it weak
- A feature big enough to turn the build into a grind
