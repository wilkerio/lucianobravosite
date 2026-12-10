import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { ROTAS } from './routes';
export { DOMINIO } from './data/site';

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
