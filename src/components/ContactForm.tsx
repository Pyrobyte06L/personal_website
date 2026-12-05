import { useRef, useState, type FormEvent } from 'react';
import { useI18n } from '../i18n/I18nProvider';

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>; // values are error codes, e.g. "email_invalid"
type Status = 'idle' | 'sending' | 'success' | 'error';

const LIMITS = { nameMin: 2, nameMax: 80, emailMax: 120, messageMin: 10, messageMax: 2000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KNOWN_CODES = new Set(['name_required', 'name_length', 'email_required', 'email_invalid', 'message_required', 'message_length']);
/** Length in Unicode code points, like PHP mb_strlen (review R-12). */
const len = (s: string) => [...s].length;

/** Same rules as the server (api/contact.php); the server stays authoritative. */
export function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  if (!name) errors.name = 'name_required';
  else if (len(name) < LIMITS.nameMin || len(name) > LIMITS.nameMax) errors.name = 'name_length';
  if (!email) errors.email = 'email_required';
  else if (len(email) > LIMITS.emailMax || !EMAIL_RE.test(email)) errors.email = 'email_invalid';
  if (!message) errors.message = 'message_required';
  else if (len(message) < LIMITS.messageMin || len(message) > LIMITS.messageMax) errors.message = 'message_length';
  return errors;
}

/** Contact form (FR-09, US-05, AC-06 – AC-08). Error messages are translated on the client. */
export function ContactForm() {
  const { lang, t } = useI18n();
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [statusCode, setStatusCode] = useState<string>('');
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const showErrors = (found: Errors) => {
    setErrors(found);
    setStatus('error');
    setStatusCode('summary');
    const firstInvalid = (['name', 'email', 'message'] as Field[]).find((f) => found[f]);
    if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return; // AC-06: no request is sent
    }
    setErrors({});

    setStatus('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          lang,
          hp_company: honeypot.current?.value ?? '',
        }),
        signal: controller.signal,
      });
      const data: { ok?: boolean; errors?: Errors; error?: string } = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        setStatus('success');
        setStatusCode('success');
        setValues({ name: '', email: '', message: '' }); // AC-07
      } else if (response.status === 422 && data.errors) {
        // Only known codes are shown; focus moves to the first invalid field like on the client (review R-12).
        const known: Errors = {};
        for (const f of ['name', 'email', 'message'] as Field[]) {
          const code = data.errors[f];
          if (code && KNOWN_CODES.has(code)) known[f] = code;
        }
        if (Object.keys(known).length > 0) showErrors(known);
        else {
          setStatus('error');
          setStatusCode('server');
        }
      } else {
        setStatus('error');
        setStatusCode(response.status === 429 ? 'rate_limited' : 'server');
      }
    } catch {
      setStatus('error');
      setStatusCode('network'); // AC-08: the text stays in the form
    } finally {
      window.clearTimeout(timer);
    }
  };

  const fieldProps = (field: Field) => ({
    id: `cf-${field}`,
    name: field,
    value: values[field],
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `cf-${field}-error` : undefined,
    required: true,
  });

  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`cf-${field}-error`} className="field__error">
        {t(`contact.errors.${errors[field]}`)}
      </p>
    ) : null;

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-label={t('contact.form.label')}>
      <div className="field">
        <label htmlFor="cf-name">
          {t('contact.form.name')} <span className="field__req">({t('contact.form.required')})</span>
        </label>
        <input type="text" autoComplete="name" maxLength={LIMITS.nameMax} {...fieldProps('name')} onChange={(e) => update('name', e.target.value)} />
        {errorText('name')}
      </div>
      <div className="field">
        <label htmlFor="cf-email">
          {t('contact.form.email')} <span className="field__req">({t('contact.form.required')})</span>
        </label>
        <input type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.emailMax} {...fieldProps('email')} onChange={(e) => update('email', e.target.value)} />
        {errorText('email')}
      </div>
      <div className="field">
        <label htmlFor="cf-message">
          {t('contact.form.message')} <span className="field__req">({t('contact.form.required')})</span>
        </label>
        <textarea rows={6} maxLength={LIMITS.messageMax} {...fieldProps('message')} onChange={(e) => update('message', e.target.value)} />
        <p className="field__counter mono" aria-hidden="true">
          {t('contact.form.counter', { n: len(values.message), max: LIMITS.messageMax })}
        </p>
        {errorText('message')}
      </div>
      {/* Honeypot: hidden from people, bots tend to fill it in. The name is chosen so that
          browser autofill does not recognise it (review R-13). */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-hp">{t('contact.form.honeypot')}</label>
        <input ref={honeypot} id="cf-hp" name="hp_company" type="text" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore />
      </div>
      <div className="form__actions">
        <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
          {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
        </button>
      </div>
      <div role="status" aria-live="polite" className={`form__status form__status--${status}`}>
        {status === 'success' && t('contact.success')}
        {status === 'error' && t(`contact.errors.${statusCode}`)}
      </div>
    </form>
  );
}
