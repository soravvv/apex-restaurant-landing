/**
 * All approved page copy (INPUT_FILES/CONTENT/BRAND_AND_COPY.md).
 * Menu dishes live in src/data/menuItems.json, as supplied by the client.
 *
 * Components render from these modules, so wording changes never touch JSX.
 */

/** In-page anchor ids, shared by the navigation and the sections. */
export const SECTION_IDS = Object.freeze({
  home: 'home',
  main: 'main-content',
  menu: 'menu',
  registration: 'registration',
  contact: 'contact',
});

const toHref = (id) => `#${id}`;

export const BRAND = Object.freeze({
  name: 'Apex Restaurant India',
  shortName: 'Apex Restaurant',
  tagline: 'Good food, great company.',
  contactEmail: 'hello@apexrestaurant.example',
  copyright: '© 2026 Apex Restaurant India. All rights reserved.',
});

/** Header links. "Our Story" from the design has no section or copy, so the
 *  third link goes to the footer contact details instead (no dead links). */
export const NAV_LINKS = Object.freeze([
  { label: 'Home', href: toHref(SECTION_IDS.home) },
  { label: 'Our Menu', href: toHref(SECTION_IDS.menu) },
  { label: 'Contact', href: toHref(SECTION_IDS.contact) },
]);

export const NAV_CTA = Object.freeze({
  label: 'Reserve a Tasting',
  href: toHref(SECTION_IDS.registration),
});

export const HERO = Object.freeze({
  eyebrow: 'Fresh flavours. Warm welcome.',
  headlineLines: ['Good food,', 'great company.'],
  body: 'Seasonal plates, thoughtfully prepared with bright ingredients and a relaxed spirit.',
  primaryCta: { label: 'Explore the Menu', href: toHref(SECTION_IDS.menu) },
  secondaryCta: { label: 'Reserve a Tasting', href: toHref(SECTION_IDS.registration) },
  image: {
    src: '/assets/hero_plate.webp',
    width: 1100,
    height: 850,
    alt: 'Illustration of a seasonal plate of roasted vegetables and greens in a white bowl.',
  },
});

export const MENU = Object.freeze({
  eyebrow: 'The Apex favourites',
  heading: 'Made to savour',
  pricePrefix: 'From',
});

export const REGISTRATION = Object.freeze({
  eyebrow: 'A seat at our table',
  heading: 'Reserve a tasting',
  lead: 'Share a few details and we’ll prepare a warm welcome.',
  labels: {
    fullName: 'Full name',
    email: 'Email address',
    date: 'Preferred date',
    guests: 'Guests (1–8)',
    notes: 'Dietary notes (optional)',
  },
  submitLabel: 'Request a Table',
  confirmation: 'Thanks! Your request has been recorded locally. A booking is not yet confirmed.',
  resetLabel: 'Make another request',
});

export const FOOTER = Object.freeze({
  links: [
    { label: 'Menu', href: toHref(SECTION_IDS.menu) },
    { label: 'Reservation', href: toHref(SECTION_IDS.registration) },
    { label: 'Contact', href: toHref(SECTION_IDS.contact) },
  ],
  contactNote: 'Reference address only: messages are not monitored.',
});
