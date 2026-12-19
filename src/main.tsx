import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (import.meta.env.PROD && /^https?:$/.test(window.location.protocol)) {
  registerSW({ immediate: true });
} else if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => {
      for (const registration of registrations) {
        if (registration.active?.scriptURL.includes('dev-sw.js')) {
          registration.unregister();
        }
      }
    })
    .catch(() => {
      // ignore unregister errors in preview
    });
}

createRoot(document.getElementById('root')!).render(<App />);
