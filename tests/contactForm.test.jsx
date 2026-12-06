import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '../src/components/ContactForm';
import { budgetOptions, validateEnquiry as validate } from '../src/data/enquiry';
import { contact } from '../src/config/site';

function fillRequired(user) {
  return (async () => {
    await user.type(screen.getByLabelText('Name'), 'Abebe');
    await user.type(screen.getByLabelText('Email'), 'abebe@example.com');
    await user.type(screen.getByLabelText('What do you need built?'), 'Stock control for two shops.');
  })();
}

describe('ContactForm', () => {
  afterEach(() => {
    delete global.fetch;
  });

  test('without a Formspree ID it shows an email link instead of the form', () => {
    render(<ContactForm formId="" />);
    expect(screen.queryByRole('form')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: `Email ${contact.email}` })).toHaveAttribute('href', `mailto:${contact.email}`);
  });

  test('has labelled fields, including budget and timeline', () => {
    render(<ContactForm formId="abc123" />);
    const form = screen.getByRole('form', { name: 'Project enquiry' });
    expect(form).toHaveAttribute('action', 'https://formspree.io/f/abc123');
    expect(form).toHaveAttribute('method', 'POST');
    ['Name', 'Email', 'What do you need built?', /Budget range/, /Timeline/].forEach((label) => {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    });
    const budget = screen.getByLabelText(/Budget range/);
    expect([...budget.options].slice(1).map((o) => o.value)).toEqual(budgetOptions);
  });

  test('validates required fields inline and focuses the first problem', async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn();
    render(<ContactForm formId="abc123" />);

    await user.click(screen.getByRole('button', { name: /Send message/ }));
    expect(global.fetch).not.toHaveBeenCalled();
    const name = screen.getByLabelText('Name');
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Please enter your name.');
    expect(screen.getByText('Please describe what you need built.')).toBeInTheDocument();
  });

  test('rejects a malformed email address', () => {
    expect(validate({ name: 'A', email: 'not-an-email', message: 'x' })).toEqual({
      email: expect.stringMatching(/valid email/),
    });
    expect(validate({ name: 'A', email: 'a@b.co', message: 'x' })).toEqual({});
  });

  test('sends to Formspree and confirms inline', async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    render(<ContactForm formId="abc123" />);

    await fillRequired(user);
    await user.selectOptions(screen.getByLabelText(/Budget range/), '$500–$2,000');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(global.fetch).toHaveBeenCalledWith(
      'https://formspree.io/f/abc123',
      expect.objectContaining({ method: 'POST', headers: { Accept: 'application/json' } }),
    );
    const body = global.fetch.mock.calls[0][1].body;
    expect(body.get('email')).toBe('abebe@example.com');
    expect(body.get('budget')).toBe('$500–$2,000');
    expect(await screen.findByRole('status')).toHaveTextContent('Thanks, your message is on its way.');
  });

  test('shows an inline error with the email address when sending fails', async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 });
    render(<ContactForm formId="abc123" />);

    await fillRequired(user);
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('couldn’t be sent');
    expect(alert.querySelector('a')).toHaveAttribute('href', `mailto:${contact.email}`);
    await waitFor(() => expect(screen.getByRole('button', { name: /Send message/ })).not.toHaveAttribute('aria-disabled'));
  });
});
