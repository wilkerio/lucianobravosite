import { useEffect, useState } from 'react';
import { useScrolledPast } from '../hooks';
import { WhatsAppLink } from './WhatsApp';

const MENSAGEM = 'Olá! Quero estruturar a operação da minha empresa.';

/** Botão de WhatsApp com um aviso curto, que aparece uma vez e pode ser fechado. */
export function FloatingCta() {
  const passou = useScrolledPast(0.9);
  const [aviso, setAviso] = useState(false);
  const [fechado, setFechado] = useState(false);
  const [noFecho, setNoFecho] = useState(false);

  // aparece alguns segundos depois que a pessoa começa a ler
  useEffect(() => {
    if (!passou || aviso || sessionStorage.getItem('aviso-fechado')) return;
    const t = setTimeout(() => setAviso(true), 4000);
    return () => clearTimeout(t);
  }, [passou, aviso]);

  // recolhe sozinho para não ficar sobre o conteúdo
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setFechado(true), 9000);
    return () => clearTimeout(t);
  }, [aviso]);

  // não cobre o formulário
  useEffect(() => {
    const alvo = document.getElementById('contato');
    if (!alvo) return;
    const o = new IntersectionObserver(([e]) => setNoFecho(e.isIntersecting), { threshold: 0.2 });
    o.observe(alvo);
    return () => o.disconnect();
  }, []);

  const fechar = () => {
    setFechado(true);
    sessionStorage.setItem('aviso-fechado', '1');
  };
  const visivel = passou && !noFecho;
  const comAviso = visivel && aviso && !fechado;

  return (
    <div className={`flutua${visivel ? ' is-on' : ''}`}>
      {comAviso && (
        <div className="aviso" role="status">
          <button type="button" onClick={fechar} aria-label="Fechar aviso">×</button>
          <WhatsAppLink msg={MENSAGEM} onClick={fechar}>
            <strong>O que falta para estruturar sua operação?</strong>
            <span>Enviar mensagem →</span>
          </WhatsAppLink>
        </div>
      )}
      <div className="flutua__barra">
      <a className="btn flutua__diag" href="#contato" tabIndex={visivel ? 0 : -1}>Fazer meu diagnóstico</a>
      <WhatsAppLink className="flutua__botao" msg={MENSAGEM} onClick={fechar} aria-label="Enviar mensagem no WhatsApp" tabIndex={visivel ? 0 : -1}>
        <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
          <path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4a3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9 1 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3z" />
        </svg>
        {comAviso && <b aria-hidden="true">1</b>}
      </WhatsAppLink>
      </div>
    </div>
  );
}
