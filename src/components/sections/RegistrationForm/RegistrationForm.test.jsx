import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { REGISTRATION } from '../../../content/siteContent';
import { ERROR_MESSAGES, toLocalISODate } from '../../../features/registration/validation';
import RegistrationForm from './RegistrationForm';

const submit = (user) => user.click(screen.getByRole('button', { name: 'Request a Table' }));

/** A date `offset` days from today, as YYYY-MM-DD. */
const dayFromToday = (offset) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return toLocalISODate(date);
};

describe('RegistrationForm', () => {
  it('blocks an empty submission with linked errors and focuses the first field', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await submit(user);

    const name = screen.getByLabelText('Full name');
    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription(ERROR_MESSAGES.fullNameRequired);
    expect(screen.getByLabelText('Email address')).toHaveAccessibleDescription(
      ERROR_MESSAGES.emailRequired,
    );
    expect(screen.getByLabelText('Preferred date')).toHaveAccessibleDescription(
      ERROR_MESSAGES.dateRequired,
    );
    expect(screen.getByLabelText('Guests (1–8)')).toHaveAccessibleDescription(
      ERROR_MESSAGES.guestsRequired,
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('rejects an invalid email, a past date and too many guests', async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.type(screen.getByLabelText('Full name'), 'Asha Rao');
    await user.type(screen.getByLabelText('Email address'), 'asha@example');
    await user.type(screen.getByLabelText('Preferred date'), dayFromToday(-1));
    await user.type(screen.getByLabelText('Guests (1–8)'), '9');
    await submit(user);

    expect(screen.getByLabelText('Email address')).toHaveFocus();
    expect(screen.getByLabelText('Email address')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Preferred date')).toHaveAccessibleDescription(
      ERROR_MESSAGES.dateInPast,
    );
    expect(screen.getByLabelText('Guests (1–8)')).toHaveAccessibleDescription(
      ERROR_MESSAGES.guestsOutOfRange,
    );
  });

  it('shows the local confirmation, clears the form and sends no request', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() => {
      throw new Error('fetch must not be called');
    });
    const user = userEvent.setup();
    render(<RegistrationForm />);

    await user.type(screen.getByLabelText('Full name'), 'Asha Rao');
    await user.type(screen.getByLabelText('Email address'), 'asha@example.com');
    await user.type(screen.getByLabelText('Preferred date'), dayFromToday(3));
    await user.type(screen.getByLabelText('Guests (1–8)'), '4');
    await user.type(screen.getByLabelText('Dietary notes (optional)'), 'No nuts');
    await submit(user);

    const confirmation = screen.getByRole('status');
    expect(confirmation).toHaveFocus();
    expect(confirmation).toHaveTextContent(REGISTRATION.confirmation);
    expect(fetchSpy).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: REGISTRATION.resetLabel }));
    expect(screen.getByLabelText('Full name')).toHaveValue('');
    expect(screen.getByLabelText('Dietary notes (optional)')).toHaveValue('');

    fetchSpy.mockRestore();
  });
});
