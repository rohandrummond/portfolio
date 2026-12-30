# Prototypes log

Only the decisions that stand are listed. Options that were passed on are left out.

## 29 December 2026

- There is no written plan. The code is thrown away once the real site is built, so a plan
  would cost more than it saves
- The text is filler based on the old site. The real text is written once a design is picked
- Two rounds of full page concepts, some with 3D, were rejected. The picked design grew from
  one plain base page instead, one question at a time

## 30 December 2026

Process:

- Each prototype answers one question, with the options to pick from on the page. A pick goes
  into a new prototype and never back into an older one
- Prototypes get no tests, because they are throwaway
- Only the last prototype is kept, at `/prototype`, because it holds every pick

Site shape:

- The site is for people who are hiring. The intro stays plain, and technical detail goes in
  the projects
- There are two pages, About and Projects. There is no contact page, work history, CV or
  writing page. LinkedIn holds the history
- The about text gets a line or two on the current job
- Four projects are shown, newest first: Mithrandir, Tip Tap Toe, TattGPT and Arbie Abroad
- There is no page per project. Each one links to its repo, where the detail is
- Contact is LinkedIn, GitHub and hi@rohandrummond.co.nz, as icons in the header. No other
  address is used, because the repo is public
- Icons come from Phosphor

Header and footer:

- The header is sticky, so the nav stays in reach down the projects page. Its backing is a
  full width blur that only shows while the header is stuck
- The face leans towards the mouse. It shrinks and stops leaning once the header is stuck
- The footer shows the place, weather and time, and holds the theme switch. It fades in with
  the page on a page change
- The theme switch is a half circle icon that turns over
- Contact icons and the theme switch have a Base UI tooltip, a solid chip in the text colour.
  It closes at once

Projects page:

- Each project is a full width picture, then the name and stack on one line, then the summary
- The name is 18px and the summary is 16px and grey. The year is left off
- The name links to the repo. An arrow slides in beside it on hover or keyboard focus, and
  always shows on a touch screen
- The stack is outlined tags, 12px apart and 16px from the name
- Projects sit 96px apart, with 24px under the picture and 12px above the summary

Hover and motion:

- One rule covers every hover, so the effects read as a set. Every link and button sheds ink,
  nav links scramble, and icons and the face grow by 15%
- The link in the about text also fades to grey, but does not move
- The role in the intro changes on a timer. A change takes 500ms and the main role holds
  for 3s
- A click anywhere splats ink
- A page change starts the next page at the top. Back and forward keep the scroll place

Phone and tablet:

- The phone layout applies under 700px. From 700px a tablet gets the desktop layout
- The phone header is a 32px face and an icon menu button, and it sticks
- The menu drops down from the top edge and the button turns into a cross. It is built on the
  Base UI dialog, which brings the focus trap and scroll lock
- The menu holds the page links and contact icons, stacked on the right. It leaves out the
  location and theme switch, because the footer has them
- A short page fills the screen height, with the text at the top and the footer at the bottom
- On a phone the space under the footer is 24px, the same as the side margins
- On a phone the footer drops the sky words, so it fits on one line
- The nav links in the header get a 44px tap area
