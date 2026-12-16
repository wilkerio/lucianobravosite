import { ContactForm } from '../components/ContactForm';
import { Dobra } from '../components/Dobra';
import { Bridge, Steps } from '../components/Funnel';
import { Heading } from '../components/Heading';
import { Pains } from '../components/Pains';
import { PressPhones } from '../components/PressPhones';
import { Publications } from '../components/Publications';
import { Route } from '../components/Route';
import { Simulacao } from '../components/Simulacao';
import { Videos } from '../components/Videos';
import { WhatsAppLink } from '../components/WhatsApp';
import { DUVIDAS, VEICULOS } from '../data/content';
import { CONTATO, FORBES, WHATSAPP } from '../data/site';
import { asset } from '../lib/asset';
import { Market } from '../sections/Market';
import { Numbers } from '../sections/Numbers';
import { Structure } from '../sections/Structure';

/** Funil: promessa → prova → problema → solução → quem é → estrutura → mídia → dúvidas → contato. */
export function Home() {
  return (
    <>
      <Steps />
      <section className="hero dark">
        <div className="hero__palco">
          <div className="hero__foto">
            <img src={asset('foto/luciano-retrato.webp')} alt="Luciano Bravo" width={1200} height={675} fetchPriority="high" />
          </div>
          <div className="wrap hero__txt">
            <p className="eyebrow">Para CEOs, CFOs e donos de empresa</p>
            <h1>
              <span>Seu projeto é grande. </span>
              <span>O limite do banco, </span>
              <span><em>nem sempre.</em></span>
            </h1>
            <p className="lead">Capital internacional para empresas brasileiras.<span> Luciano Bravo, fundador do Ecossistema ACI, conecta o seu projeto a fundos no exterior.</span></p>
            <div className="actions">
              <a className="btn" href="#contato">Fazer meu diagnóstico</a>
              <a className="btn btn--ghost" href="#desafio">Ver como funciona ↓</a>
            </div>
            <p className="hero__facil">3 perguntas · menos de 1 minuto</p>
            <a className="selo" href={FORBES.lista} target="_blank" rel="noopener noreferrer">
              <img src={asset('marca/forbeslife-top-ceos-2026.png')} alt="" width={122} height={159} />
              <span>
                <strong>The World’s Top CEOs</strong>
                <small>2026 · ForbesLife Canada ↗</small>
              </span>
            </a>
          </div>
          <a className="role" href="#desafio">
            <span>Role para descobrir</span>
            <i aria-hidden="true" />
          </a>
        </div>
        <Numbers hero />
      </section>

      <div className="veiculos dark">
        <div className="wrap">
          <p>Na mídia</p>
          <div className="veiculos__janela">
            {[0, 1].map((copia) => (
              <ul key={copia} aria-hidden={copia === 1 || undefined}>{VEICULOS.map((v) => <li key={v}>{v}</li>)}</ul>
            ))}
          </div>
        </div>
      </div>

      <section className="section ivory" id="desafio">
        <div className="wrap">
          <Heading n="01" eyebrow="O desafio" lead="Quando o capital não chega, o projeto atrasa, o ativo sai antes da hora ou a oportunidade passa.">
            Algum destes é o seu <em>momento?</em>
          </Heading>
          <Pains />
          <Bridge pergunta="Quanto esse dinheiro custa hoje?" para="mercado" />
        </div>
      </section>

      <Market n="02" />

      <section className="section caminho dark" id="caminho">
        <div className="wrap">
          <Heading n="03" eyebrow="O caminho" lead="Compare o crédito nacional com o internacional e veja o caminho até ele.">
            A saída é a <em>Rota do Capital.</em>
          </Heading>
          <Simulacao />
          <Route />
          <div className="caminho__fim">
            <Bridge pergunta="E quem conduz essa travessia?" para="quem" />
            <a className="btn" href="#contato">Fazer meu diagnóstico</a>
          </div>
        </div>
      </section>

      <section className="section ivory" id="quem">
        <div className="wrap quem">
          <figure className="quem__foto reveal">
            {/* no celular o retrato ocupa a tela inteira: usa a foto de maior definição */}
            <picture>
              <source media="(max-width: 640px)" srcSet={asset('foto/luciano-vinho.webp')} width={919} height={919} />
              <img src={asset('foto/luciano-terno.webp')} alt="Luciano Bravo" width={470} height={474} loading="lazy" />
            </picture>
            <figcaption><strong>Luciano Bravo</strong>Founder &amp; CVO · Inteligência Comercial</figcaption>
          </figure>
          <div className="reveal">
            <p className="eyebrow"><span>04</span>Quem conduz</p>
            <h2>Quem está do <em>seu lado da mesa.</em></h2>
            <p className="lead">Empresário há mais de 30 anos, hoje dedicado a levar capital internacional a empresas brasileiras.</p>
            <Dobra rotulo="Ver o perfil">
            <dl className="quem__ficha">
              <div><dt>Lidera</dt><dd>Inteligência Comercial e Ecossistema ACI</dd></div>
              <div><dt>Setores</dt><dd>Indústria, agronegócio, logística e marinha mercante</dd></div>
              <div><dt>Reconhecimento</dt><dd>The World’s Top CEOs 2026, <a href={FORBES.lista} target="_blank" rel="noopener noreferrer">ForbesLife Canada</a> · <a href={FORBES.artigo} target="_blank" rel="noopener noreferrer">artigo ↗</a></dd></div>
              <div><dt>Voz no tema</dt><dd>Palestrante, mentor e autor sobre crédito internacional</dd></div>
            </dl>
            </Dobra>
            <div className="actions">
              <a className="btn" href="#contato">Fazer meu diagnóstico</a>
            </div>
          </div>
        </div>
        <div className="wrap">
          <Bridge pergunta="Com que estrutura ele trabalha?" para="estrutura" />
        </div>
      </section>

      <Structure n="05" />

      <section className="section dark midia" id="midia">
        <div className="wrap">
          <Heading n="06" eyebrow="Na mídia" lead="Sobre Luciano Bravo, o Ecossistema ACI e o crédito internacional.">
            O que a imprensa <em>publica.</em>
          </Heading>
          <PressPhones />
          <h3 className="tv__cabeca">Em vídeo</h3>
          <Videos />
          <details className="mais">
            <summary>Publicações no Valor e O Globo</summary>
            <Publications />
          </details>
          <Bridge pergunta="Ficou alguma dúvida antes de avançar?" para="duvidas" />
        </div>
      </section>

      <section className="section dark" id="duvidas">
        <div className="wrap split">
          <Heading n="07" eyebrow="Dúvidas">Antes de <em>avançar.</em></Heading>
          <figure className="pergunte reveal">
            <img src={asset('foto/palco.webp')} alt="Luciano Bravo falando em um evento" width={900} height={1125} loading="lazy" />
            <figcaption>
              <strong>Sua dúvida não está aqui?</strong>
              <WhatsAppLink className="btn" msg="Olá! Vim pelo site do Luciano Bravo e tenho uma dúvida: ">Perguntar no WhatsApp</WhatsAppLink>
            </figcaption>
          </figure>
          <div className="duvidas">
            {DUVIDAS.map((d) => (
              <details key={d.p} className="reveal">
                <summary>{d.p}</summary>
                <p>{d.r}</p>
              </details>
            ))}
          </div>
          <Bridge pergunta="Pronto para o seu diagnóstico?" para="contato" />
        </div>
      </section>

      <section className="faixa dark" id="contato" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,10,12,.95), rgba(10,10,12,.62)), url(${asset('foto/sao-paulo.webp')})` }}>
        <div className="wrap split fecho">
          <div className="reveal">
            <p className="eyebrow"><span>08</span>Próximo passo</p>
            <h2>Seu diagnóstico em <em>3 passos.</em></h2>
            <p className="lead">Leva menos de um minuto. A equipe recebe suas respostas e continua a conversa pelo WhatsApp.</p>
          </div>
          <ContactForm />
          <ul className="canais">
            <li><span>WhatsApp</span><WhatsAppLink>{WHATSAPP.exibicao}</WhatsAppLink></li>
            <li><span>Telefone</span><a href={CONTATO.telefone.href}>{CONTATO.telefone.exibicao}</a></li>
            <li><span>E-mail</span><a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a></li>
            <li><span>Endereço</span><a href={CONTATO.endereco.mapa} target="_blank" rel="noopener noreferrer">{CONTATO.endereco.exibicao}</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
