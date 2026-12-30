# Prototypes

Try page designs as real pages in the app, then pick one. They run locally, and the live site
stays as it is.

## Problem

The layout, fonts, colours and amount of content are all open. They affect each other, so they
have to be judged together, on real pages. The app is a single Hello World page with nowhere
to put them.

## Solution

This spec covers how prototypes are built and compared. The log records what was picked.

- While designs are compared, each prototype has its own address and folder, and imports
  nothing from another prototype
- The picked prototype is at `/prototype` and lives in `src/prototype/`. `/` keeps showing
  Hello World
- Only the picked prototype is committed. It is deleted once the real site is built from it
- React Router runs in its simplest mode, with the routes listed by hand
- The text is filler based on the old site
- Designs are compared in browser tabs, with phone width checked in Chrome Dev Tools

## Files

```text
package.json                 ~ React Router
pnpm-lock.yaml               ~ locked dependencies
src/
├─ main.tsx                  ~ lists the routes
└─ prototype/                + the picked prototype, with its filler text
public/                      + its fonts and the face picture
docs/
├─ roadmap.md                ~ one prototyping slice
└─ specs/prototypes/         + this spec and the log
```

## Done when

Checked by a command:

1. `pnpm check` passes, and `/` still shows Hello World

Checked by the user:

2. One design is picked, and the log says which and why

## Out of scope

- The real site. It is a later slice, built from the picked prototype
- Hosting, or a link to share
- Testing on a real phone. It waits until closer to launch
- Storybook. It suits components with many states, and these are whole pages
- New standards pages. Most of this code is deleted, so patterns are written down with the
  real site
