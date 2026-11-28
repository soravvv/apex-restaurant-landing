# Apex Restaurant India — Landing Page

A responsive single-page React application for Apex Restaurant India's seasonal
campaign. It replaces the legacy marketing page and was built from the supplied
1440px desktop and 390px mobile designs. It includes a client-side-only
"Reserve a tasting" form.

- **Live preview:** https://apex-restaurant-landing.vercel.app
- **Lighthouse (mobile):** Performance **100**, Accessibility 100, Best Practices
  100, SEO 100 in three runs. See [docs/lighthouse](docs/lighthouse/README.md).
- **Stack:** React 18 (function components + hooks) · Vite 5 · CSS Modules
- **Quality:** ESLint with the Airbnb React/JSX config · Vitest + Testing Library
- **Runtime dependencies:** `react`, `react-dom`, `prop-types`. Nothing else.

---

## Setup

Requires **Node.js 18+** (`.nvmrc` pins 20).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script               | What it does                                         |
| -------------------- | ---------------------------------------------------- |
| `npm run dev`        | Development server with hot reload                   |
| `npm run build`      | Production build into `dist/`                        |
| `npm run preview`    | Serve the production build locally                   |
| `npm run lint`       | ESLint (Airbnb rules), fails on any warning          |
| `npm test`           | Run all unit and component tests once                |
| `npm run check`      | Lint + tests + build: run before every commit        |

No environment variables, API keys or backend are needed.

---

## Project structure

```
src/
├── main.jsx                    Entry: mounts <App/>, loads tokens + reset
├── app/App.jsx                 Layout shell: skip link, Header, <main>, Footer
├── components/
│   ├── layout/
│   │   ├── Header/             Logo, nav, accessible mobile menu    (+ tests)
│   │   └── Footer/             Brand line, links, reference contact
│   ├── sections/
│   │   ├── Hero/               <h1>, two CTAs, preloaded hero WebP
│   │   ├── Menu/               Menu.jsx + MenuCard.jsx, from JSON    (+ tests)
│   │   └── RegistrationForm/   Form UI + FormField.jsx               (+ tests)
│   └── ui/SectionHeading/      Shared eyebrow + <h2>
├── features/registration/      Form logic, independent of the UI
│   ├── validation.js           Pure validation rules                 (+ tests)
│   └── useReservationForm.js   State, submit flow, focus handling
├── content/siteContent.js      All approved page copy, links and ids
├── data/menuItems.json         Menu dishes (the client's MENU_ITEMS.json)
├── styles/
│   ├── tokens.css              Brand colours, type scale, spacing, radii
│   ├── global.css              The one small global reset
│   ├── layout.module.css       Shared .container / .eyebrow
│   └── buttons.module.css      Shared .primary / .secondary pill buttons
├── assets/apex_logo.svg        Supplied logo
└── test/setup.js               Test environment setup
public/assets/*.webp            Supplied optimised artwork (served as-is)
docs/                           QA matrix, Lighthouse reports, screenshots
```

**Design decisions**

- **One folder per component**, holding its `.jsx`, its `.module.css` and its
  tests where it has behaviour. Nothing is monolithic.
- **Content is data.** Copy lives in `siteContent.js` and dishes in
  `menuItems.json`, so wording changes never touch JSX.
- **Logic is separated from markup.** `validation.js` is pure and unit-tested,
  `useReservationForm` holds the state, and the component only renders.
- **Styling is CSS Modules only**, with values from `tokens.css`, shared rules
  pulled in with `composes:`, and Flexbox/Grid layouts. The only global CSS is
  the permitted reset.

---

## Responsive breakpoints

Mobile-first: base styles target phones, and `min-width` queries add layout.

| Range         | Layout                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------ |
| 320 – 767px   | 70px header with menu button; everything stacked; full-width hero buttons                  |
| 768 – 1023px  | 100px header with inline nav; 3 menu cards per row; date and guests side by side           |
| 1024px and up | Two-column hero (copy + artwork) and two-column reservation band (intro + form)            |

Content is centred at a maximum width of 1256px. Verified at 320, 390, 768,
1024 and 1440px with no horizontal overflow.

---

## Reservation form behaviour

Fields: **Full name**, **Email address**, **Preferred date**, **Guests (1–8)**
and **Dietary notes (optional)**. All inputs are controlled React state.

| Field   | Rule                                                                    |
| ------- | ----------------------------------------------------------------------- |
| Name    | Required; at least 2 characters after trimming                          |
| Email   | Required; `name@domain.tld` format (syntax only, not deliverability)    |
| Date    | Required; today or later (visitor's local date); the picker blocks past days |
| Guests  | Required; whole number from 1 to 8                                      |
| Notes   | Optional; up to 300 characters                                          |

- Validation runs on submit, with no page reload, then updates live as fields
  are corrected.
- Each error is linked to its field (`aria-invalid` + `aria-describedby`), and
  focus moves to the first invalid field.
- **Nothing is transmitted or stored.** A valid submit shows the approved
  confirmation, "Thanks! Your request has been recorded locally. A booking is
  not yet confirmed.", and clears every field from memory.
  `RegistrationForm.test.jsx` asserts that `fetch` is never called.

---

## Accessibility

- Landmarks `header`, `nav` (main and footer), `main`, `section` (each
  labelled by its heading), `form`, `address` and `footer`; one `h1`.
- Skip link; mobile menu button with `aria-expanded`/`aria-controls`. It closes
  on Escape (focus returns to the button), on link selection and on resize.
- Visible amber/forest focus ring; brand secondary text darkened slightly
  (#56695F) to meet WCAG AA contrast on cream; respects reduced motion.
- Descriptive `alt` text on every image (from the brief and `menuItems.json`).

---

## Deployment

Deployed on Vercel (framework preset **Vite**: build `npm run build`, output
`dist`). Netlify works the same way. No environment variables are required.

## Notes and deviations

- The design's header link **"Our Story"** has no section or approved copy, so
  the link points to **Contact** (the footer contact details) instead, to avoid
  dead links.
- The design merges date and guests into one box; they are two labelled fields
  here, as the copy document specifies.
- `hello@apexrestaurant.example` is shown as plain text, not a `mailto:` link,
  because the brief marks it reference-only.
- The supplied starter imported `../../data/menuItems.json`, a path one level
  too high that failed to build. It is fixed here.
