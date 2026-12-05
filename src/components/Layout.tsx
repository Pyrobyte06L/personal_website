import { useEffect, useRef, type ReactNode } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { LANGS } from '../i18n/languages';
import { writeStorage } from '../lib/storage';
import { useRouter } from '../router/Router';
import { switchLangPath, type PageId } from '../router/routes';
import { Footer } from './Footer';
import { Header } from './Header';

function setMeta(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/**
 * LangLayout: keeps <html lang>, <title>, meta description and hreflang links in sync with the
 * current language and page (FR-14, NFR-08), remembers the language and moves focus on navigation.
 */
export function Layout({ page, children }: { page: PageId; children: ReactNode }) {
  const { lang, t } = useI18n();
  const { path } = useRouter();
  const firstRender = useRef(true);

  useEffect(() => {
    document.documentElement.lang = lang;
    const pageTitle = t(`meta.pages.${page}.title`);
    document.title = page === 'home' ? pageTitle : `${pageTitle} — ${t('meta.siteName')}`;
    setMeta('description', t(`meta.pages.${page}.description`));
    writeStorage('lang', lang);

    // hreflang alternates, x-default and canonical for real pages; 404 pages are not indexed (review R-04).
    document.querySelectorAll('link[data-seo], meta[data-seo]').forEach((el) => el.remove());
    const addLink = (rel: string, href: string, hreflang?: string) => {
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (hreflang) link.hreflang = hreflang;
      link.setAttribute('data-seo', '');
      document.head.appendChild(link);
    };
    if (page === 'notFound') {
      const robots = document.createElement('meta');
      robots.name = 'robots';
      robots.content = 'noindex';
      robots.setAttribute('data-seo', '');
      document.head.appendChild(robots);
    } else {
      const origin = window.location.origin;
      addLink('canonical', origin + path);
      for (const code of LANGS) addLink('alternate', origin + switchLangPath(path, code), code);
      addLink('alternate', origin + switchLangPath(path, 'en'), 'x-default');
    }
  }, [lang, page, path, t]);

  // After client-side navigation, move focus to the new page title so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const title = document.querySelector<HTMLElement>('[data-page-title]') ?? document.getElementById('main');
    title?.focus({ preventScroll: true });
  }, [path]);

  return (
    <>
      <a href="#main" className="skip-link">{t('common.skip')}</a>
      <Header page={page} />
      <main id="main" tabIndex={-1} key={path} className="page-enter">
        {children}
      </main>
      <Footer />
    </>
  );
}
