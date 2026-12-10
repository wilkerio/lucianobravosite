import { Children, useEffect, useRef, useState, type ReactNode } from 'react';

type Props = { rotulo: string; trilho: string; auto?: boolean; children: ReactNode };

/** Carrossel com setas. Com `auto`, avança sozinho e para quando a pessoa interage. */
export function Carousel({ rotulo, trilho, auto = false, children }: Props) {
  const track = useRef<HTMLUListElement>(null);
  const [rodando, setRodando] = useState(auto);

  const mover = (dir: number) => {
    const el = track.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (!el || !item) return;
    const fim = el.scrollWidth - el.clientWidth - 4;
    if (dir > 0 && el.scrollLeft >= fim) el.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    else el.scrollBy({ left: dir * (item.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')), behavior: 'smooth' });
  };

  useEffect(() => {
    const el = track.current;
    if (!el || !rodando) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRodando(false);
      return;
    }
    let visivel = false;
    const olho = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: 0.4 });
    olho.observe(el);
    const relogio = setInterval(() => {
      // não anda com o mouse em cima, com o foco dentro ou com uma matéria ampliada
      if (visivel && !el.matches(':hover, :focus-within') && !document.querySelector(':popover-open')) mover(1);
    }, 3500);
    const parar = () => setRodando(false);
    el.addEventListener('touchstart', parar, { passive: true });
    return () => {
      clearInterval(relogio);
      olho.disconnect();
      el.removeEventListener('touchstart', parar);
    };
  }, [rodando]);

  return (
    <div className="carrossel">
      <ul className={`carrossel__trilho ${trilho}`} ref={track} tabIndex={0} aria-label={rotulo}>
        {Children.map(children, (filho) => <li>{filho}</li>)}
      </ul>
      <div className="carrossel__nav">
        <button type="button" onClick={() => { setRodando(false); mover(-1); }} aria-label="Anterior">←</button>
        {auto && (
          <button type="button" onClick={() => setRodando(!rodando)} aria-label={rodando ? 'Pausar o carrossel' : 'Retomar o carrossel'}>{rodando ? '❚❚' : '▶'}</button>
        )}
        <button type="button" onClick={() => { setRodando(false); mover(1); }} aria-label="Próximo">→</button>
      </div>
    </div>
  );
}
