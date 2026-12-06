import { useId, useRef, useState } from 'react';
import { FORMSPREE_ID } from '../config/env';
import { contact, engagement, site } from '../config/site';
import { budgetOptions, requiredFields, timelineOptions, validateEnquiry } from '../data/enquiry';
import { ArrowRight, ChevronDown } from './Icons';
import styles from './ContactForm.module.css';

function EmailFallback() {
  return (
    <div className={styles.fallback}>
      <p>
        Send a short description of what you need: what the business does, what isn’t working, and
        what you’d like instead.
      </p>
      <a href={`mailto:${contact.email}`} className="button button-primary">
        Email {contact.email} <ArrowRight size={16} />
      </a>
    </div>
  );
}

// Sends to Formspree, so no backend is needed. Without JavaScript the form
// still posts straight to Formspree. Without a form ID it falls back to email.
export default function ContactForm({ formId = FORMSPREE_ID }) {
  const id = useId();
  const statusRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});

  if (!formId) return <EmailFallback />;

  const endpoint = `https://formspree.io/f/${formId}`;
  const fieldId = (name) => `${id}-${name}`;
  const errorId = (name) => `${id}-${name}-error`;

  const fieldProps = (name) => ({
    id: fieldId(name),
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? errorId(name) : undefined,
    className: styles.input,
  });

  const fieldError = (name) =>
    errors[name] && (
      <p id={errorId(name)} className={styles.error}>
        {errors[name]}
      </p>
    );

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validateEnquiry(Object.fromEntries(data));
    setErrors(found);

    const firstInvalid = Object.keys(requiredFields).find((name) => found[name]);
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus('sent');
      // Move focus to the confirmation so screen-reader and keyboard users hear it.
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div ref={statusRef} className={styles.sent} role="status" tabIndex={-1}>
        <p className={styles.sentTitle}>Thanks, your message is on its way.</p>
        <p>I’ll reply {engagement.responseTime}, usually with a few questions or a suggested next step.</p>
        <button type="button" className="text-link" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form
      className={styles.form}
      action={endpoint}
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Project enquiry"
    >
      <input type="hidden" name="_subject" value={`New project enquiry from ${new URL(site.url).host}`} />
      {/* Spam trap: people never see or fill this field. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={fieldId('gotcha')}>Leave this field empty</label>
        <input id={fieldId('gotcha')} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={fieldId('name')} className={styles.label}>
            Name
          </label>
          <input type="text" autoComplete="name" required {...fieldProps('name')} />
          {fieldError('name')}
        </div>

        <div className={styles.field}>
          <label htmlFor={fieldId('email')} className={styles.label}>
            Email
          </label>
          <input type="email" autoComplete="email" required {...fieldProps('email')} />
          {fieldError('email')}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={fieldId('message')} className={styles.label}>
          What do you need built?
        </label>
        <p id={`${id}-message-hint`} className={styles.hint}>
          A few sentences is enough: what the business does, what isn’t working, and what you’d like instead.
        </p>
        <textarea
          rows={6}
          required
          {...fieldProps('message')}
          aria-describedby={[`${id}-message-hint`, errors.message && errorId('message')].filter(Boolean).join(' ')}
        />
        {fieldError('message')}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={fieldId('budget')} className={styles.label}>
            Budget range <span className={styles.optional}>(optional)</span>
          </label>
          <div className={styles.select}>
            <select {...fieldProps('budget')} defaultValue="">
              <option value="">Choose a range</option>
              {budgetOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown size={18} />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor={fieldId('timeline')} className={styles.label}>
            Timeline <span className={styles.optional}>(optional)</span>
          </label>
          <div className={styles.select}>
            <select {...fieldProps('timeline')} defaultValue="">
              <option value="">Choose a timeline</option>
              {timelineOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown size={18} />
          </div>
        </div>
      </div>

      {status === 'failed' && (
        <p className={styles.failed} role="alert">
          Your message couldn’t be sent. Please try again, or email me directly at{' '}
          <a href={`mailto:${contact.email}`} className="text-link">
            {contact.email}
          </a>
          .
        </p>
      )}

      <div className={styles.submitRow}>
        {/* aria-disabled rather than disabled, so keyboard focus stays on the button while sending. */}
        <button type="submit" className="button button-primary" aria-disabled={sending || undefined}>
          {sending ? 'Sending…' : 'Send message'}
          {!sending && <ArrowRight size={16} />}
        </button>
        <p className={styles.note}>I reply {engagement.responseTime}.</p>
      </div>
      <p className="visually-hidden" role="status">
        {sending ? 'Sending your message…' : ''}
      </p>
    </form>
  );
}
