import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/bodoni-moda/wght-italic.css';
import App from './App';
import { normalizar } from './routes';
import './styles/global.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={normalizar(location.pathname)} />
  </StrictMode>
);

// em produção o HTML já vem pré-renderizado; no dev o #root só tem o marcador
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
