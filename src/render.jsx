import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

// Resolve page components before rendering so a crawler never sees a Suspense fallback.
const modules = import.meta.glob('./pages/*.jsx', { eager: true, import: 'default' });
const pages = Object.fromEntries(Object.entries(modules).map(([file, component]) =>
  [file.split('/').pop().slice(0, -4), component]
));

export function render(path) {
  return renderToString(<StaticRouter location={path}><App pages={pages} /></StaticRouter>);
}
