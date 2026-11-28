import { useEffect, useRef } from 'react';
import { REGISTRATION, SECTION_IDS } from '../../../content/siteContent';
import useReservationForm from '../../../features/registration/useReservationForm';
import { MAX_GUESTS, MAX_NOTES_LENGTH, MIN_GUESTS } from '../../../features/registration/validation';
import buttons from '../../../styles/buttons.module.css';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import FormField, { errorIdFor } from './FormField';
import styles from './RegistrationForm.module.css';

const { labels } = REGISTRATION;

/** Element ids, prefixed so they cannot collide with anything else on the page. */
const ids = {
  fullName: 'reservation-full-name',
  email: 'reservation-email',
  date: 'reservation-date',
  guests: 'reservation-guests',
  notes: 'reservation-notes',
};

/**
 * "Reserve a tasting" section with a controlled, client-side-only form.
 * Logic lives in useReservationForm; this component only renders.
 *
 * Accessibility: every control has a visible <label>; invalid controls get
 * aria-invalid and are linked to their message through aria-describedby; the
 * confirmation receives focus so screen readers announce it.
 */
export default function RegistrationForm() {
  const {
    values, errors, today, isConfirmed, handleChange, handleSubmit, reset,
  } = useReservationForm();

  const confirmationRef = useRef(null);
  const headingId = `${SECTION_IDS.registration}-heading`;

  useEffect(() => {
    if (isConfirmed) confirmationRef.current?.focus();
  }, [isConfirmed]);

  // Spreading props is against the Airbnb style, so each control sets these
  // two accessibility attributes explicitly from the helpers below.
  const isInvalid = (field) => Boolean(errors[field]);
  const describedBy = (field) => (errors[field] ? errorIdFor(ids[field]) : undefined);

  return (
    <section
      id={SECTION_IDS.registration}
      className={styles.section}
      aria-labelledby={headingId}
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <SectionHeading
            eyebrow={REGISTRATION.eyebrow}
            title={REGISTRATION.heading}
            headingId={headingId}
            tone="dark"
          />
          <p className={styles.lead}>{REGISTRATION.lead}</p>
        </div>

        <div className={styles.card}>
          {isConfirmed ? (
            <div ref={confirmationRef} className={styles.confirmation} role="status" tabIndex={-1}>
              <p className={styles.confirmationText}>{REGISTRATION.confirmation}</p>
              <button type="button" className={styles.resetButton} onClick={reset}>
                {REGISTRATION.resetLabel}
              </button>
            </div>
          ) : (
            // noValidate: show our own accessible messages instead of the
            // browser's tooltips; `required` etc. stay for semantics.
            <form className={styles.form} noValidate onSubmit={handleSubmit}>
              <FormField controlId={ids.fullName} label={labels.fullName} error={errors.fullName}>
                <input
                  id={ids.fullName}
                  name="fullName"
                  type="text"
                  className={styles.control}
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={handleChange}
                  aria-invalid={isInvalid('fullName')}
                  aria-describedby={describedBy('fullName')}
                />
              </FormField>

              <FormField controlId={ids.email} label={labels.email} error={errors.email}>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  inputMode="email"
                  className={styles.control}
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={isInvalid('email')}
                  aria-describedby={describedBy('email')}
                />
              </FormField>

              <div className={styles.row}>
                <FormField controlId={ids.date} label={labels.date} error={errors.date}>
                  <input
                    id={ids.date}
                    name="date"
                    type="date"
                    className={styles.control}
                    min={today}
                    required
                    value={values.date}
                    onChange={handleChange}
                    aria-invalid={isInvalid('date')}
                    aria-describedby={describedBy('date')}
                  />
                </FormField>

                <FormField controlId={ids.guests} label={labels.guests} error={errors.guests}>
                  <input
                    id={ids.guests}
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    className={styles.control}
                    min={MIN_GUESTS}
                    max={MAX_GUESTS}
                    step="1"
                    required
                    value={values.guests}
                    onChange={handleChange}
                    aria-invalid={isInvalid('guests')}
                    aria-describedby={describedBy('guests')}
                  />
                </FormField>
              </div>

              <FormField controlId={ids.notes} label={labels.notes} error={errors.notes}>
                <textarea
                  id={ids.notes}
                  name="notes"
                  className={`${styles.control} ${styles.textarea}`}
                  rows={3}
                  maxLength={MAX_NOTES_LENGTH}
                  value={values.notes}
                  onChange={handleChange}
                  aria-invalid={isInvalid('notes')}
                  aria-describedby={describedBy('notes')}
                />
              </FormField>

              <button type="submit" className={`${buttons.primary} ${styles.submit}`}>
                {REGISTRATION.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
