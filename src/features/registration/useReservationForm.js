import { useState } from 'react';
import { firstInvalidField, toLocalISODate, validateReservation } from './validation';

/** @type {import('./validation').ReservationValues} */
const EMPTY_VALUES = Object.freeze({
  fullName: '',
  email: '',
  date: '',
  guests: '',
  notes: '',
});

/**
 * Focuses a control and scrolls its label into view. A plain `.focus()` only
 * scrolls the control, which can leave its label under the sticky header.
 *
 * @param {HTMLElement | null} control
 */
function focusField(control) {
  if (!control) return;
  const label = control.labels?.[0] ?? control;
  label.scrollIntoView?.({ block: 'center' });
  control.focus({ preventScroll: true });
}

/**
 * State and behaviour for the reservation request form, kept apart from the
 * markup so RegistrationForm.jsx only describes what is on screen.
 *
 * - Controlled inputs: React state is the single source of truth.
 * - Errors appear on the first submit, then update live as fields are fixed.
 * - An invalid submit focuses the first invalid field (no page reload).
 * - A valid submit sends NOTHING anywhere (brief requirement): it shows a
 *   local confirmation and clears every personal field from state.
 */
export default function useReservationForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const today = toLocalISODate();

  /** One change handler for every field, keyed by the control's `name`. */
  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);
    if (hasAttemptedSubmit) {
      setErrors(validateReservation(nextValues, toLocalISODate()));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const nextErrors = validateReservation(values, toLocalISODate());
    setErrors(nextErrors);

    const invalidField = firstInvalidField(nextErrors);
    if (invalidField) {
      focusField(event.currentTarget.elements.namedItem(invalidField));
      return;
    }

    // Local confirmation only — clear personal data immediately.
    setValues(EMPTY_VALUES);
    setHasAttemptedSubmit(false);
    setIsConfirmed(true);
  };

  const reset = () => {
    setErrors({});
    setIsConfirmed(false);
  };

  return {
    values, errors, today, isConfirmed, handleChange, handleSubmit, reset,
  };
}
