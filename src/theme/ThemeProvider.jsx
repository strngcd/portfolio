import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';

export const STORAGE_KEY = 'theme';
const ThemeContext = createContext(null);

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

// The theme lives on <html data-theme>, which the inline script in index.html
// sets before first paint. React reads it from there instead of keeping its own
// copy, so prerendered HTML can hydrate without a mismatch.
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  const current = document.documentElement.dataset.theme;
  if (current === 'light' || current === 'dark') return current;
  return readStoredTheme() ?? systemTheme();
}

// Prerendered HTML is built for the dark theme; the client corrects it right after hydrating.
const getServerSnapshot = () => 'dark';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Normally the inline script has already set data-theme. If it has not (for
  // example in tests), store the resolved theme so later reads agree. This must
  // not write `theme` itself: while hydrating it holds the server's value.
  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current !== 'light' && current !== 'dark') applyTheme(getSnapshot());
  }, []);

  // Follow the operating system until the visitor picks a theme themselves.
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: light)');
    if (!query) return undefined;
    const onChange = (event) => {
      if (!readStoredTheme()) applyTheme(event.matches ? 'light' : 'dark');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 500);

    const next = getSnapshot() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies for this visit.
    }
    applyTheme(next);
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
