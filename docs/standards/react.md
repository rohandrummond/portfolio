# React

How components are written. A convention comes from the guidance it links, unless it is
marked ours.

## Components render purely

- **Rule:** rendering only works out what to show. The same props, state and context give the
  same result. It does not fetch, write to storage or change anything made outside the
  component, and that includes props
- **Example:** [src/App.tsx](../../src/App.tsx) returns its markup and does nothing else
- **Why:** React can render a component more than once and at any time. A side effect in
  there can run twice or at the wrong moment
- **Guidance:** [Components and Hooks must be pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure)

Oxlint catches some of this, such as a random value in render. It misses a fetch, a storage
write and a `push` or `sort` on a prop or shared array, so look for those.
