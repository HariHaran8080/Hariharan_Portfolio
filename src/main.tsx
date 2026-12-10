import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Load web fonts asynchronously after initial render so fonts never block First Paint or LCP
const loadFonts = () => {
  const isDesktop = window.matchMedia('(min-width: 768px)').matches;
  const families = isDesktop
    ? 'family=Caveat:wght@700&family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;700'
    : 'family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;700';
  const href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
};

if (typeof window !== 'undefined') {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(loadFonts, { timeout: 300 });
  } else {
    globalThis.setTimeout(loadFonts, 0);
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
