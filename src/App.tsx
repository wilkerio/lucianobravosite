import { FloatingCta } from './components/FloatingCta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Privacy } from './components/Privacy';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { useMotion } from './hooks';

/** Landing page de página única; qualquer outro endereço cai no 404. */
export default function App({ path }: { path: string }) {
  useMotion();

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <div className="progresso" aria-hidden="true" />
      <Header />
      <main id="conteudo">
        {path === '/' ? <Home /> : <NotFound />}
      </main>
      <Footer />
      <FloatingCta />
      <Privacy />
    </>
  );
}
