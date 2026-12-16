import { useContext, useEffect, useState } from 'react';
import { Switch } from 'pirates-ui-kit';
// Not exported by the package; the docs read it to theme their own chrome.
import { ThemeContext } from '../../src/components/theme-context/ThemeContext';
import { navGroups, routes } from './pages';

const DEFAULT_ROUTE = routes[0].id;

function readRoute() {
  const id = window.location.hash.replace(/^#\/?/, '');
  return routes.some((r) => r.id === id) ? id : DEFAULT_ROUTE;
}

function useHashRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export default function App() {
  const routeId = useHashRoute();
  const { isDark } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const index = routes.findIndex((r) => r.id === routeId);
  const current = routes[index];
  const prev = routes[index - 1];
  const next = routes[index + 1];

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  }, [isDark]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    document.title = `${current.title} · Pirates UI Kit`;
  }, [current]);

  const { Page } = current;

  return (
    <div className="doc-shell">
      <header className="doc-topbar">
        <button
          type="button"
          className="doc-menu-btn"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <a className="doc-brand" href={`#/${DEFAULT_ROUTE}`}>
          <span className="doc-brand__mark" aria-hidden="true">P</span>
          Pirates UI Kit
          <span className="doc-brand__version">v1.0.0</span>
        </a>
        <div className="doc-topbar__end">
          <span className="doc-muted doc-hide-sm">{isDark ? 'Dark' : 'Light'} theme</span>
          <Switch />
        </div>
      </header>

      <nav className={`doc-sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Documentation">
        {navGroups.map((group) => (
          <div key={group.title} className="doc-nav-group">
            <p className="doc-nav-group__title">{group.title}</p>
            <ul>
              {group.routes.map((r) => (
                <li key={r.id}>
                  <a
                    href={`#/${r.id}`}
                    className={r.id === routeId ? 'is-active' : undefined}
                    aria-current={r.id === routeId ? 'page' : undefined}
                  >
                    {r.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      {menuOpen && <div className="doc-scrim" onClick={() => setMenuOpen(false)} />}

      <main className="doc-main">
        <Page key={routeId} />
        <footer className="doc-pager">
          {prev ? (
            <a href={`#/${prev.id}`}>
              <span>Previous</span>
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next && (
            <a href={`#/${next.id}`} className="doc-pager__next">
              <span>Next</span>
              {next.title}
            </a>
          )}
        </footer>
      </main>
    </div>
  );
}
