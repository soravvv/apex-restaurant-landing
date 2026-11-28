import {
  ERROR_MESSAGES,
  firstInvalidField,
  toLocalISODate,
  validateReservation,
} from './validation';

const TODAY = '2026-11-29';

const VALID = Object.freeze({
  fullName: 'Asha Rao',
  email: 'asha@example.com',
  date: '2026-12-05',
  guests: '4',
  notes: '',
});

const validate = (overrides) => validateReservation({ ...VALID, ...overrides }, TODAY);

describe('validateReservation', () => {
  it('accepts valid input', () => {
    expect(validate({})).toEqual({});
  });

  it('requires a full name of at least two characters after trimming', () => {
    expect(validate({ fullName: '  ' }).fullName).toBe(ERROR_MESSAGES.fullNameRequired);
    expect(validate({ fullName: ' A ' }).fullName).toBe(ERROR_MESSAGES.fullNameTooShort);
    expect(validate({ fullName: 'Al' })).toEqual({});
  });

  it('requires a syntactically valid email', () => {
    expect(validate({ email: '' }).email).toBe(ERROR_MESSAGES.emailRequired);
    ['asha', 'asha@', 'asha@example', 'as ha@example.com'].forEach((email) => {
      expect(validate({ email }).email).toBe(ERROR_MESSAGES.emailInvalid);
    });
  });

  it('accepts today but rejects past dates', () => {
    expect(validate({ date: TODAY })).toEqual({});
    expect(validate({ date: '2026-11-28' }).date).toBe(ERROR_MESSAGES.dateInPast);
    expect(validate({ date: '' }).date).toBe(ERROR_MESSAGES.dateRequired);
    expect(validate({ date: 'tomorrow' }).date).toBe(ERROR_MESSAGES.dateInPast);
  });

  it.each(['0', '9', '-1', '2.5', 'two'])('rejects %j guests', (guests) => {
    expect(validate({ guests }).guests).toBe(ERROR_MESSAGES.guestsOutOfRange);
  });

  it('accepts 1 and 8 guests and requires a value', () => {
    expect(validate({ guests: '1' })).toEqual({});
    expect(validate({ guests: '8' })).toEqual({});
    expect(validate({ guests: '' }).guests).toBe(ERROR_MESSAGES.guestsRequired);
  });

  it('keeps dietary notes optional but bounded', () => {
    expect(validate({ notes: 'No nuts, please.' })).toEqual({});
    expect(validate({ notes: 'x'.repeat(301) }).notes).toBe(ERROR_MESSAGES.notesTooLong);
  });
});

describe('helpers', () => {
  it('formats a local date as YYYY-MM-DD', () => {
    expect(toLocalISODate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('finds the first invalid field in on-screen order', () => {
    expect(firstInvalidField({ guests: 'x', email: 'y' })).toBe('email');
    expect(firstInvalidField({})).toBeUndefined();
  });
});
