import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SITUACAO } from './Pains';
import { waLink } from './WhatsApp';

const OBJETIVOS = ['Expandir a empresa', 'Obra ou empreendimento imobiliário', 'Agronegócio', 'Indústria', 'Infraestrutura', 'Outro assunto (parceria, imprensa, evento)'];
const FATURAMENTO = ['Até R$ 54 milhões', 'R$ 54 a 100 milhões', 'Acima de R$ 100 milhões', 'Prefiro conversar sobre isso'];
const CARGOS = ['CEO, sócio ou fundador', 'CFO ou diretor financeiro', 'Diretor ou gestor', 'Consultor ou outro'];
const TITULOS = ['Para que é o capital?', 'Qual o faturamento anual?', 'Com quem falamos?'];

function enviar(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const msg = `Olá! Vim pelo site do Luciano Bravo e quero um diagnóstico.\nObjetivo: ${d.get('objetivo')}\nFaturamento anual: ${d.get('faturamento')}\n${d.get('situacao') ? `Situação: ${d.get('situacao')}\n` : ''}Nome: ${d.get('nome')}\nEmpresa: ${d.get('empresa')}\nCargo: ${d.get('cargo')}\n\n${d.get('mensagem')}`;
  window.open(waLink(msg), '_blank', 'noopener,noreferrer');
}

function Opcoes({ name, opcoes, escolher }: { name: string; opcoes: string[]; escolher: () => void }) {
  return (
    <div className="opcoes">
      {opcoes.map((o) => (
        <label key={o}>
          {/* clique do mouse ou toque avança; pelo teclado, use o botão Continuar */}
          <input type="radio" name={name} value={o} required onClick={(e) => { if (e.detail > 0) escolher(); }} />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );
}

/** Diagnóstico em três passos; ao final, abre a conversa no WhatsApp já preenchida. */
export function ContactForm() {
  const [passo, setPasso] = useState(0);
  const campos = useRef<(HTMLFieldSetElement | null)[]>([]);
  const [situacao, setSituacao] = useState<string[]>([]);
  useEffect(() => {
    const ouvir = (e: Event) => setSituacao((e as CustomEvent<string[]>).detail);
    addEventListener(SITUACAO, ouvir);
    return () => removeEventListener(SITUACAO, ouvir);
  }, []);
  const avancar = () => {
    const invalido = campos.current[passo]?.querySelector<HTMLInputElement>('input:invalid, select:invalid');
    if (invalido) invalido.reportValidity();
    else setPasso((p) => Math.min(p + 1, TITULOS.length - 1));
  };
  // espera o clique marcar a opção antes de trocar de passo
  const aposEscolha = () => setTimeout(() => setPasso((p) => Math.min(p + 1, TITULOS.length - 1)), 220);

  return (
    <form className="form diag reveal" onSubmit={enviar}>
      <div className="diag__topo">
        <span>{`Passo ${passo + 1} de ${TITULOS.length}`}</span>
        <i><b style={{ width: `${((passo + 1) / TITULOS.length) * 100}%` }} /></i>
      </div>
      <h3 aria-live="polite">{TITULOS[passo]}</h3>
      <input type="hidden" name="situacao" value={situacao.join(', ')} />
      {situacao.length > 0 && <p className="diag__anotado">{`Você marcou: ${situacao.join(' · ')}`}</p>}

      <fieldset ref={(el) => { campos.current[0] = el; }} hidden={passo !== 0}>
        <Opcoes name="objetivo" opcoes={OBJETIVOS} escolher={aposEscolha} />
      </fieldset>
      <fieldset ref={(el) => { campos.current[1] = el; }} hidden={passo !== 1}>
        <Opcoes name="faturamento" opcoes={FATURAMENTO} escolher={aposEscolha} />
      </fieldset>
      <fieldset hidden={passo !== 2}>
        <label>Nome<input name="nome" required autoComplete="name" /></label>
        <label>Empresa<input name="empresa" required autoComplete="organization" /></label>
        <label>
          Cargo
          <select name="cargo" required defaultValue="">
            <option value="" disabled>Selecione</option>
            {CARGOS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>O projeto, em poucas linhas (opcional)<textarea name="mensagem" rows={3} /></label>
      </fieldset>

      <div className="diag__acoes">
        {passo > 0 && <button type="button" className="link" onClick={() => setPasso(passo - 1)}>← Voltar</button>}
        {passo < TITULOS.length - 1
          ? <button key="continuar" type="button" className="btn" onClick={avancar}>Continuar</button>
          : <button key="enviar" type="submit" className="btn">Enviar pelo WhatsApp</button>}
      </div>
      <p className="note">Ao enviar, abrimos uma conversa no WhatsApp com essas respostas. Nada é armazenado neste site. <button type="button" className="link" popoverTarget="privacidade">Privacidade</button></p>
    </form>
  );
}
