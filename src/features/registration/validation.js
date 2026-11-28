/**
 * Reservation-request validation rules (BRAND_AND_COPY.md → Validation).
 *
 * Pure functions with no React or DOM, so they are easy to unit-test
 * (see validation.test.js). "Today" is passed in rather than read inside,
 * which keeps the date rule deterministic in tests.
 */

export const MIN_NAME_LENGTH = 2;
export const MIN_GUESTS = 1;
export const MAX_GUESTS = 8;
export const MAX_NOTES_LENGTH = 300;

/** Syntax check only (name@domain.tld): it can't tell whether the inbox exists. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const ERROR_MESSAGES = Object.freeze({
  fullNameRequired: 'Enter your full name.',
  fullNameTooShort: `Full name must be at least ${MIN_NAME_LENGTH} characters.`,
  emailRequired: 'Enter your email address.',
  emailInvalid: 'Enter an email address in the format name@example.com.',
  dateRequired: 'Choose your preferred date.',
  dateInPast: 'Choose today or a future date.',
  guestsRequired: 'Enter the number of guests.',
  guestsOutOfRange: `Guests must be a whole number from ${MIN_GUESTS} to ${MAX_GUESTS}.`,
  notesTooLong: `Keep dietary notes under ${MAX_NOTES_LENGTH} characters.`,
});

/** Field names in on-screen order: decides which invalid field gets focus. */
export const FIELD_ORDER = Object.freeze(['fullName', 'email', 'date', 'guests', 'notes']);

/**
 * Today's date as YYYY-MM-DD in the visitor's local time zone (the same
 * format an <input type="date"> produces), so the two compare as strings.
 *
 * @param {Date} [now]
 */
export function toLocalISODate(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * @typedef {object} ReservationValues
 * @property {string} fullName
 * @property {string} email
 * @property {string} date    YYYY-MM-DD from <input type="date">
 * @property {string} guests  Raw text from <input type="number">
 * @property {string} notes
 */

/**
 * @param {ReservationValues} values
 * @param {string} today  YYYY-MM-DD; dates before this are rejected.
 * @returns {Partial<Record<keyof ReservationValues, string>>}
 *   One message per invalid field; an empty object means the form is valid.
 */
export function validateReservation(values, today) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const guests = values.guests.trim();

  if (!fullName) {
    errors.fullName = ERROR_MESSAGES.fullNameRequired;
  } else if (fullName.length < MIN_NAME_LENGTH) {
    errors.fullName = ERROR_MESSAGES.fullNameTooShort;
  }

  if (!email) {
    errors.email = ERROR_MESSAGES.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = ERROR_MESSAGES.emailInvalid;
  }

  if (!values.date) {
    errors.date = ERROR_MESSAGES.dateRequired;
  } else if (!ISO_DATE_PATTERN.test(values.date) || values.date < today) {
    errors.date = ERROR_MESSAGES.dateInPast;
  }

  if (!guests) {
    errors.guests = ERROR_MESSAGES.guestsRequired;
  } else {
    const count = Number(guests);
    if (!Number.isInteger(count) || count < MIN_GUESTS || count > MAX_GUESTS) {
      errors.guests = ERROR_MESSAGES.guestsOutOfRange;
    }
  }

  if (values.notes.length > MAX_NOTES_LENGTH) {
    errors.notes = ERROR_MESSAGES.notesTooLong;
  }

  return errors;
}

/**
 * @param {Partial<Record<string, string>>} errors
 * @returns {string | undefined} The first invalid field in on-screen order.
 */
export function firstInvalidField(errors) {
  return FIELD_ORDER.find((field) => Boolean(errors[field]));
}
