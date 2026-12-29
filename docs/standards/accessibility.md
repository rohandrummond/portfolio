# Accessibility

How a page is structured so everyone can find their way around it. A convention comes from
the guidance it links, unless it is marked ours.

## The page sets its language

- **Rule:** the `html` element has a `lang` that matches the text
- **Example:** `lang="en"` in [index.html](../../index.html)
- **Why:** screen readers use it to pick the right pronunciation
- **Guidance:** [Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)

## The page has a useful title

- **Rule:** the `title` says what the page is about
- **Example:** `Rohan Drummond` in [index.html](../../index.html)
- **Why:** it tells people which page they are on, without reading the page
- **Guidance:** [Page Titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)

## The main content is in `main`

- **Rule:** the main content of the page sits inside a `main` element
- **Example:** `main` wraps the content in [src/App.tsx](../../src/App.tsx)
- **Why:** people using a screen reader can skip straight to it
- **Guidance:** [Page Regions](https://www.w3.org/WAI/tutorials/page-structure/regions/)

## A heading describes the page

- **Rule:** the `h1` says what the page is about. One heading fits this page. That is not a
  rule for every page
- **Example:** the `h1` in [src/App.tsx](../../src/App.tsx)
- **Why:** people use headings to find the part they want
- **Guidance:** [Page structure](https://www.w3.org/WAI/tutorials/page-structure/) and
  [Headings and Labels](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html)
