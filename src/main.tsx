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

// Load AdSense after first render so it never blocks initial paint or inflates unused-JS on load.
window.addEventListener('load', () => {
  const s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8257552616022852';
  document.head.appendChild(s);
});
