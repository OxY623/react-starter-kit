import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import './styles.scss';

// React 18+ creates a root once, instead of rendering directly into the DOM.
// This enables concurrent rendering and is the recommended entry point.
createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
