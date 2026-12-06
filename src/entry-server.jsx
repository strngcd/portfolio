// Server entry, used only at build time by scripts/prerender.js to turn each
// route into static HTML. The browser entry is main.jsx.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './theme/ThemeProvider';

export { getRouteMeta, prerenderRoutes } from './config/routes';
export { site } from './config/site';

export function render(url) {
  return renderToString(
    <StrictMode>
      <ThemeProvider>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </ThemeProvider>
    </StrictMode>,
  );
}
