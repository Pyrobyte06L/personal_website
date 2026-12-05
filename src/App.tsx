import { useEffect, type ComponentType } from 'react';
import { Layout } from './components/Layout';
import { I18nProvider } from './i18n/I18nProvider';
import { detectLang } from './i18n/languages';
import { Activities } from './pages/Activities';
import { Contact } from './pages/Contact';
import { Education } from './pages/Education';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Plans } from './pages/Plans';
import { Privacy } from './pages/Privacy';
import { Projects } from './pages/Projects';
import { useRouter } from './router/Router';
import { parsePath, type PageId } from './router/routes';

const PAGES: Record<PageId, ComponentType> = {
  home: Home,
  projects: Projects,
  education: Education,
  activities: Activities,
  plans: Plans,
  contact: Contact,
  privacy: Privacy,
  notFound: NotFound,
};

export function App() {
  const { path, navigate } = useRouter();
  const parsed = parsePath(path);

  // "/" → saved or browser language (FR-03); "/projects" → "/<lang>/projects".
  useEffect(() => {
    const p = parsePath(path);
    if (p.kind === 'root') navigate(`/${detectLang()}/`, { replace: true });
    else if (p.kind === 'noLang' && p.isKnownPage) navigate(`/${detectLang()}/${p.firstSegment}`, { replace: true });
  }, [path, navigate]);

  if (parsed.kind === 'root' || (parsed.kind === 'noLang' && parsed.isKnownPage)) return null;

  const lang = parsed.kind === 'page' ? parsed.lang : detectLang();
  const page: PageId = parsed.kind === 'page' ? parsed.page : 'notFound';
  const Page = PAGES[page];
  return (
    <I18nProvider lang={lang}>
      <Layout page={page}>
        <Page />
      </Layout>
    </I18nProvider>
  );
}
