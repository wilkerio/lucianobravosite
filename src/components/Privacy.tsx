import { AVISO, CONTATO } from '../data/site';

/** Política de privacidade (LGPD) em uma janela sobre a própria página. */
export function Privacy() {
  return (
    <div id="privacidade" popover="auto" className="janela janela--texto texto">
      <button type="button" className="janela__fechar" popoverTarget="privacidade" popoverTargetAction="hide" aria-label="Fechar">×</button>
      <h2>Política de privacidade</h2>
      <p>Como este site trata os seus dados, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
      <h3>Dados que você envia</h3>
      <p>O formulário de contato não grava nada neste site. Ao enviar, o seu navegador abre uma conversa no WhatsApp com as respostas do diagnóstico, o seu nome, a empresa, o cargo e a mensagem que você digitou. A partir daí, o tratamento segue também a política do WhatsApp.</p>
      <p>Usamos essas informações somente para responder ao seu contato, e as mantemos pelo tempo necessário para o atendimento.</p>
      <h3>Cookies e serviços de terceiros</h3>
      <p>Este site não usa cookies de publicidade nem ferramentas de análise de audiência. Os vídeos do YouTube só são carregados quando você clica para assistir. Links externos levam a sites com políticas próprias.</p>
      <h3>Seus direitos</h3>
      <p>Você pode pedir confirmação, acesso, correção ou exclusão dos seus dados pelo e-mail <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>.</p>
      <h3>Aviso institucional</h3>
      <p>{AVISO}</p>
    </div>
  );
}
