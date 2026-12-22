
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

async function enableMocking(): Promise<void> {
  if (import.meta.env.DEV) {
    // @ts-ignore MSW's browser entry is resolved by the development setup.

    //Dynamic import
    
    const { worker } = await import('./features/products/mocks/browser');

    await worker.start();
  }
}

enableMocking()
  .then(() => {
    const rootElement = document.getElementById('root');

    if (!rootElement) {
      throw new Error('Root element not found');
    }

    createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  })
  .catch((error: unknown) => {
    console.error('Failed to initialize application:', error);
  });
