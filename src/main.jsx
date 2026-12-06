import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import './styles/tokens.css';
import './styles/base.css';
import App from './App';
import { routeKey } from './config/routes';
import { ThemeProvider } from './theme/ThemeProvider';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);

// Pages built by scripts/prerender.js record the route they were rendered for.
// Hydrate when it matches this URL; otherwise (the dev server, or a host that
// served a different page for this path) render from scratch.
if (container.dataset.route && container.dataset.route === routeKey(window.location.pathname)) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
