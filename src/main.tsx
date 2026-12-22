import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { parsePathRoute } from './utils/router';
import './index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('The application root element was not found.');
}

const app = <App initialRoute={parsePathRoute(window.location.pathname)} />;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
