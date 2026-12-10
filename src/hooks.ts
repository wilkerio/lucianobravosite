import { useEffect, useState } from 'react';

const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Entrada suave dos blocos .reveal e contagem dos números [data-count]. */
export function useMotion() {
  useEffect(() => {
    if (semMovimento()) return;

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        reveal.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      // o que já está na tela não pisca
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('is-wait');
        reveal.observe(el);
      }
    });

    const frames: number[] = [];
    const contar = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        contar.unobserve(e.target);
        const texto = e.target.firstChild!;
        const final = texto.nodeValue!;
        const achado = final.match(/\d+(,\d+)?/);
        if (!achado) return;
        const alvo = Number(achado[0].replace(',', '.'));
        const casas = achado[1] ? achado[1].length - 1 : 0;
        const inicio = performance.now();
        const passo = (agora: number) => {
          const t = Math.max(0, Math.min(1, (agora - inicio) / 1600));
          const v = (alvo * (1 - (1 - t) ** 3)).toFixed(casas).replace('.', ',');
          texto.nodeValue = t < 1 ? final.replace(achado[0], v) : final;
          if (t < 1) frames.push(requestAnimationFrame(passo));
        };
        frames.push(requestAnimationFrame(passo));
      }),
      { threshold: 0.6 },
    );
    document.querySelectorAll('[data-count]').forEach((el) => contar.observe(el));

    return () => {
      reveal.disconnect();
      contar.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, []);
}

/** true depois que a pessoa rola além de uma fração da tela. */
export function useScrolledPast(fracao: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * fracao);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [fracao]);
  return past;
}
