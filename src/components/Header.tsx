import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../i18n/I18nProvider';
import { Link } from '../router/Router';
import { NAV_PAGES, pathFor, type PageId } from '../router/routes';
import { IconClose, IconMenu } from './Icons';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

function NavList({ page, onNavigate, className }: { page: PageId; onNavigate?: () => void; className: string }) {
  const { lang, t } = useI18n();
  return (
    <ol className={className}>
      {NAV_PAGES.map((id, index) => (
        <li key={id}>
          <Link to={pathFor(lang, id)} aria-current={page === id ? 'page' : undefined} onClick={onNavigate}>
            <span className="nav-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="nav-label">{t(`common.nav.${id}`)}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function Header({ page }: { page: PageId }) {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Mobile menu: lock page scroll, close on Escape, keep focus inside while open.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    document.body.classList.add('no-scroll');
    menu?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      buttonRef.current?.focus();
    };
  }, [open]);

  // Close the menu when the screen becomes wide.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to={pathFor(lang, 'home')} className="logo" aria-label={t('meta.siteName')}>
          M<span className="logo__dot">.</span>Sklyar
        </Link>
        <nav aria-label={t('common.navLabel')} className="main-nav">
          <NavList page={page} className="main-nav__list" />
        </nav>
        <div className="header-tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('common.menu.close') : t('common.menu.open')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Rendered into <body>: the header's backdrop-filter would otherwise trap the fixed overlay. */}
      {open && createPortal(
        <div id="mobile-menu" ref={menuRef} className="mobile-menu" role="dialog" aria-modal="true" aria-label={t('common.menu.title')}>
          <nav aria-label={t('common.navLabel')}>
            <NavList page={page} onNavigate={close} className="mobile-menu__list" />
          </nav>
          <div className="mobile-menu__group">
            <p className="mobile-menu__label mono">{t('common.language')}</p>
            <LanguageSwitcher variant="full" onNavigate={close} />
          </div>
          <div className="mobile-menu__group">
            <p className="mobile-menu__label mono">{t('common.menu.themeLabel')}</p>
            <ThemeToggle withLabel />
          </div>
          <button type="button" className="btn btn--ghost mobile-menu__close" onClick={close}>
            <IconClose size={18} /> {t('common.menu.close')}
          </button>
        </div>,
        document.body,
      )}
    </header>
  );
}
