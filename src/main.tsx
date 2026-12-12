import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Width and weight axes: headings use the condensed width, body text the normal one.
import '@fontsource-variable/archivo/wdth.css';
import './styles/tokens.css';
import './styles/global.css';
import App from './App.tsx';
import { reportDrafts } from './content/drafts.ts';

if (import.meta.env.DEV) reportDrafts();

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element in index.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
