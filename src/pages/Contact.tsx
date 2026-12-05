import { useState } from 'react';
import { ContactForm } from '../components/ContactForm';
import { ExternalLink } from '../components/ExternalLink';
import { IconBriefcase, IconCheck, IconCode, IconCopy, IconMail } from '../components/Icons';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SITE, revealEmail } from '../data/site';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { pathFor } from '../router/routes';

function EmailReveal() {
  const { t } = useI18n();
  const [email, setEmail] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!email) {
    return (
      <button type="button" className="btn btn--ghost" onClick={() => setEmail(revealEmail())}>
        <IconMail size={16} /> {t('contact.emailShow')}
      </button>
    );
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available: the address is visible and selectable anyway */
    }
  };
  return (
    <div className="email-reveal">
      <a href={`mailto:${email}`} className="email-reveal__addr mono">{email}</a>
      <button type="button" className="icon-btn" onClick={copy} aria-label={copied ? t('contact.emailCopied') : t('contact.emailCopy')} title={t('contact.emailCopy')}>
        {copied ? <IconCheck /> : <IconCopy />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? t('contact.emailCopied') : ''}</span>
    </div>
  );
}

export function Contact() {
  const { lang, t } = useI18n();
  return (
    <div className="container">
      <PageHeader kicker={t('contact.kicker')} title={t('contact.title')} intro={t('contact.intro')} />
      <div className="contact-grid">
        <Reveal className="card">
          <p className="mono form__signature" aria-hidden="true">send(name, email, message) → reply</p>
          <ContactForm />
        </Reveal>
        <Reveal as="aside" className="contact-side" delay={120} aria-labelledby="links-title">
          <h2 className="section-title section-title--sm" id="links-title">{t('contact.linksTitle')}</h2>
          <ul className="contact-links">
            <li><IconCode /><ExternalLink href={SITE.github}>GitHub</ExternalLink></li>
            <li><IconBriefcase /><ExternalLink href={SITE.linkedin}>LinkedIn</ExternalLink></li>
          </ul>
          <EmailReveal />
          <p className="muted small privacy-note">
            {t('contact.privacyNote')} <Link to={pathFor(lang, 'privacy')}>{t('contact.privacyLink')}</Link>
          </p>
        </Reveal>
      </div>
    </div>
  );
}
