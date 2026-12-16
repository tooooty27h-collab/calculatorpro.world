import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root')!;
const ssr = container.hasChildNodes();

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (ssr) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
