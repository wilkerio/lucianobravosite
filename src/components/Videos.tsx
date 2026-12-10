import { useEffect, useRef, useState } from 'react';
import { VIDEOS } from '../data/content';
import { asset } from '../lib/asset';

const capa = (id: string) => asset(`videos/${id}.webp`);

/** Um vídeo em destaque e a lista ao lado, passando sozinhos. O player do YouTube só é carregado no clique. */
export function Videos() {
  const caixa = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const [tocando, setTocando] = useState(false);
  const [rodando, setRodando] = useState(true);
  const [visivel, setVisivel] = useState(false);
  const video = VIDEOS[atual];
  const avancando = rodando && !tocando;

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRodando(false);
      return;
    }
    const el = caixa.current;
    if (!el) return;
    const olho = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.35 });
    olho.observe(el);
    return () => olho.disconnect();
  }, []);

  // rola só a lista, nunca a página, para mostrar o item da vez
  useEffect(() => {
    const ul = lista.current;
    const li = ul?.children[atual] as HTMLElement | undefined;
    if (ul && li) ul.scrollTo({ top: li.offsetTop, left: li.offsetLeft, behavior: 'smooth' });
  }, [atual]);

  return (
    <div className={`tv${visivel ? ' is-visivel' : ''}`} ref={caixa}>
      <div className="tv__destaque">
        <div className="tv__tela">
          {tocando ? (
            <iframe
              key={video.id}
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.titulo}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setTocando(true)} aria-label={`Assistir: ${video.titulo}`}>
              <img key={video.id} src={capa(video.id)} alt="" width={1280} height={720} loading="lazy" />
              <span className="tv__play" />
            </button>
          )}
        </div>
        <div className="tv__rodape">
          <p className="tv__titulo">{video.titulo}</p>
          {!tocando && (
            <button type="button" className="tv__pausa" onClick={() => setRodando(!rodando)} aria-label={rodando ? 'Pausar a troca de vídeos' : 'Retomar a troca de vídeos'}>
              {rodando ? '❚❚' : '▶'}
            </button>
          )}
        </div>
      </div>

      <div className="tv__coluna">
        <ul className="tv__lista" ref={lista} aria-label="Outros vídeos">
          {VIDEOS.map((v, i) => (
            <li key={v.id}>
              <button type="button" aria-current={i === atual || undefined} onClick={() => { setAtual(i); setTocando(true); }}>
                <img src={capa(v.id)} alt="" width={1280} height={720} loading="lazy" />
                <span>{v.titulo}</span>
                {avancando && i === atual && (
                  <i className="tv__tempo" aria-hidden="true" onAnimationEnd={() => setAtual((a) => (a + 1) % VIDEOS.length)} />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
