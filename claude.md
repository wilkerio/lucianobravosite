# PROMPT PARA O CLAUDE CODE — NOVO SITE OFICIAL DE LUCIANO BRAVO

> Cole este prompt inteiro no Claude Code, na raiz do projeto existente. Ele complementa o briefing original (pesquisa, posicionamento, identidade e desenvolvimento) e define **como cada página e seção deve ser apresentada**.

---

## 0. PAPEL E MODO DE TRABALHO

Você atua como uma agência digital internacional de branding executivo, reunindo pesquisa e inteligência digital, direção de arte, UI/UX, desenvolvimento full stack, SEO e comunicação estratégica.

Você vai construir o **site oficial e institucional de Luciano Bravo**, empresário do mercado de crédito internacional (ecossistema ACI, Savel Capital Partners, Inteligência Comercial). Isto **não é uma landing page de captação**. É a presença digital oficial de uma personalidade empresarial. A referência de tom é a de um site de executivo, family office ou consultoria global: sóbrio, editorial, confiante, sem estridência.

**Ordem obrigatória de trabalho. Não pule etapas e não programe antes de pesquisar:**

1. **Fase 1 — Diagnóstico técnico** do projeto existente (stack, estrutura, componentes, rotas, build, deploy, formulários, analytics). Gere `docs/00-diagnostico-tecnico.md`. Preserve toda funcionalidade ainda necessária.
2. **Fase 2 — Pesquisa** (pessoa, mídia, sites atuais, benchmark). Gere os arquivos de `docs/` descritos na seção 2.
3. **Fase 3 — Direção de arte e posicionamento.** Gere `docs/06-posicionamento.md` e `docs/07-identidade-visual.md`. **Pare e apresente um resumo para aprovação** antes de desenvolver.
4. **Fase 4 — Desenvolvimento** das páginas conforme a seção 5 deste prompt.
5. **Fase 5 — QA, SEO, performance, acessibilidade e pendências de validação.**

Ao final de cada fase, entregue um resumo curto do que foi feito, do que está pendente e das dúvidas que dependem de Luciano.

---

## 1. REGRAS INVIOLÁVEIS (VALEM PARA TUDO)

### 1.1 Veracidade
- **Nunca invente** datas, números, cargos, empresas, resultados, prêmios, depoimentos, matérias ou citações.
- Classifique **toda** informação com um destes níveis de confiança e guarde o nível junto do dado:
  - `COMPROVADO`: confirmado em fonte independente e confiável (veículo de imprensa, registro oficial, site da instituição).
  - `AUTODECLARADO`: divulgado pelo próprio Luciano ou por suas empresas (site, redes, vídeos), sem confirmação independente.
  - `NAO_VERIFICADO`: encontrado, mas sem fonte confiável, ou com divergência entre fontes.
- Quando houver **divergência**, registre as duas versões e as fontes em `docs/10-pendencias-validacao.md`. Não escolha uma sozinho.
- **No site público:** só publique `COMPROVADO` como fato. `AUTODECLARADO` pode aparecer redigido como declaração dele ("Luciano atua…", "segundo a própria empresa…") quando fizer sentido, ou aguardar aprovação dele. `NAO_VERIFICADO` **não vai ao ar**.
- Afirmações promocionais não são fatos. Evite superlativos sem prova ("o maior", "líder", "referência nacional") e números de resultado sem fonte e data.

### 1.2 Imagens e mídia
- Use **somente** fotos e vídeos de Luciano cuja origem e autorização estejam claras (acervo próprio dele, site oficial dele, material de imprensa liberado).
- **Nunca** use foto de outra pessoa como se fosse Luciano. Não baixe nem reutilize imagens de portais de notícias sem autorização: use link para a matéria original, o nome do veículo e, no máximo, o logotipo em texto ou o logotipo oficial se permitido.
- Onde não houver imagem verificada, use um **placeholder elegante e claramente marcado** (ver 3.6) e registre a pendência. Nunca use banco de imagens fingindo ser ele.
- Todo vídeo vem de embed oficial (YouTube etc.) com carregamento sob demanda.

### 1.3 Conformidade (mercado de crédito/financeiro)
- Não prometa aprovação de crédito, taxas, prazos ou retorno. Não use linguagem de "garantido", "sem burocracia", "dinheiro fácil".
- Inclua aviso institucional discreto no rodapé e nas páginas que falam de serviços: o site é **institucional e informativo**, não constitui oferta de crédito, consultoria de investimento ou promessa de resultado. Deixe o texto jurídico final como **pendência para validação por advogado**; entregue uma sugestão de redação.
- Crie `/privacidade` (LGPD): finalidade, base legal, retenção, direitos do titular, contato do encarregado (placeholder). Banner de consentimento para analytics e cookies não essenciais.

### 1.4 Originalidade
- Não copie layouts de outros sites. Use as referências (Apple, Stripe, Vercel, Linear, Framer, McKinsey, Goldman Sachs, BlackRock, J.P. Morgan, family offices) apenas para extrair princípios e adaptá-los a uma identidade própria.
- Não entregue um template com nome e foto trocados. Cada página precisa de composição própria.

### 1.5 Texto
- Português do Brasil, em tom institucional, direto e sofisticado, em terceira pessoa na biografia e primeira pessoa **apenas** em trechos explicitamente validados por Luciano (ex.: filosofia de negócios).
- Sem clichês de coach ("transforme sua vida", "mindset", "alta performance", "mentoria exclusiva", "só hoje").
- Frases curtas, voz ativa, sem jargão inflado. Todo texto gerado por você que dependa de fato não verificado deve ficar marcado como rascunho em `content/` e listado nas pendências.

---

## 2. FASE DE PESQUISA — ENTREGÁVEIS EM `docs/`

Siga integralmente as Etapas 1 a 4 do briefing original. Organize a saída em arquivos para alimentar o site:

| Arquivo | Conteúdo |
|---|---|
| `docs/01-biografia-documentada.md` | Biografia com cada afirmação ligada a fonte + nível de confiança |
| `docs/02-linha-do-tempo.json` | Eventos: `ano`, `titulo`, `descricao`, `fonte_url`, `confianca` |
| `docs/03-empresas-e-projetos.json` | Empresas, cargos, parcerias, projetos; relação com ACI e Savel Capital Partners; `periodo`, `papel`, `fonte_url`, `confianca` |
| `docs/04-midia-e-aparicoes.json` | Uma entrada por aparição (ver campos abaixo) |
| `docs/05-analise-sites-existentes.md` | Pontos fortes, fracos, conteúdo desatualizado, o que aproveitar de `lucianobravo.com`, `inteligenciacomercial.com`, `/quem-e-luciano-bravo/`, `/entrevistas/` |
| `docs/06-posicionamento.md` | Proposta de posicionamento, mensagens-chave, tom de voz, o que NÃO dizer |
| `docs/07-identidade-visual.md` | Paleta, tipografia, grid, motion, iconografia, uso de fotografia — **justificados pela pesquisa e benchmark** |
| `docs/08-benchmark-internacional.md` | Por referência: link, diferencial, estrutura, tipografia, cores, animações, apresentação do executivo, organização do conteúdo, o que adaptar |
| `docs/09-fontes.md` | Todos os links consultados, com data de acesso |
| `docs/10-pendencias-validacao.md` | Divergências, dados sem fonte, imagens sem autorização, textos a validar por Luciano e por jurídico |

**Campos de cada aparição na mídia** (`04-midia-e-aparicoes.json`):
`veiculo`, `titulo`, `data`, `url_original`, `tipo` (materia | entrevista_tv | podcast | artigo_assinado | video | palestra | evento | release | citacao), `resumo` (escrito por você, curto, sem copiar o texto do veículo), `midia_disponivel` (imagem/vídeo e sua origem), `autorizacao_imagem` (sim | nao | desconhecida), `confianca`.

Pesquise todos os veículos e consultas listados no briefing (Valor Econômico, Jovem Pan, Record News, Band, SBT, Pequenas Empresas & Grandes Negócios, podcasts, YouTube, Instagram, LinkedIn, eventos, associações). Registre também quando uma busca **não retornou resultado**, para não repetir.

---

## 3. SISTEMA DE DESIGN E COMPORTAMENTO GLOBAL

> A paleta e as fontes finais saem da pesquisa (`07-identidade-visual.md`) e dependem de aprovação. As diretrizes abaixo são **hipóteses de partida**, e você deve confirmar ou contestar com argumentos.

### 3.1 Princípios
Editorial, minimalista, premium. Muito espaço em branco (ou "espaço escuro"), hierarquia tipográfica forte, poucas cores, fotografia como protagonista, movimento discreto e funcional. Sensação de revista de negócios combinada com precisão de instituição financeira.

### 3.2 Tipografia (hipótese)
Par tipográfico: **serifada de display elegante** para títulos e manchetes (estilo editorial) + **sans-serif neutra e legível** para texto e interface. Escala fluida com `clamp()`. Números de indicadores em fonte tabular. Carregamento com `font-display: swap`, subset e self-hosting.

### 3.3 Cor (hipótese)
Base profunda (grafite/azul-noite ou preto quente) com superfícies claras em tom off-white para áreas de leitura, e **um único acento sóbrio** (ex.: dourado envelhecido ou bronze) usado com parcimônia para destaque, links e estados. Contraste mínimo WCAG AA (AAA para texto longo). Defina tokens (CSS variables) para claro/escuro de forma consistente e justifique a escolha com base no benchmark.

### 3.4 Layout e grid
Grid de 12 colunas com margens generosas, largura máxima de leitura ~68 caracteres, quebras editoriais assimétricas (imagem ocupando 7 colunas, texto 5, etc.). Seções com ritmo vertical consistente. Linhas finas (hairlines), numeração de seções (01, 02…) e legendas como elementos gráficos próprios.

### 3.5 Movimento
- Entradas suaves por scroll (fade + deslocamento curto), parallax muito leve na hero, transições de página discretas.
- Duração 300–700 ms, easing suave. Nada que atrapalhe a leitura.
- Respeitar `prefers-reduced-motion` (desativar parallax e animações não essenciais).
- Anime apenas `transform` e `opacity`. Sem bibliotecas pesadas se CSS ou uma lib leve resolver.

### 3.6 Placeholders de mídia pendente
Bloco com proporção correta, fundo em tom neutro e rótulo discreto (ex.: "Fotografia oficial — aguardando envio"), visível **apenas em ambiente de desenvolvimento/preview**. Em produção, a seção sem mídia deve se reorganizar para funcionar sem a imagem, e nunca exibir o placeholder.

### 3.7 Componentes reutilizáveis (componentização obrigatória)
`Header` (sticky, compacto ao rolar), `MobileMenu`, `Footer`, `SectionHeading` (número + título + subtítulo), `Hero`, `StatBlock` (indicador + fonte + nota de data), `Timeline` (interativa), `CompanyCard`, `PressCard`, `PressLogoStrip`, `VideoEmbed` (lazy), `QuoteBlock` (citação com fonte obrigatória), `ArticleCard`, `EventCard`, `CTABlock`, `ContactForm`, `Breadcrumb`, `LangSwitch` (se i18n), `ConsentBanner`, `SourceBadge` (indicador interno de nível de confiança, **visível só no modo de revisão**).

Crie um **modo de revisão** (ex.: `?review=1` protegido ou variável de ambiente) que exibe, sobre cada dado, o nível de confiança e a fonte. Isso permite a Luciano e à equipe validarem rapidamente antes de publicar.

### 3.8 Header e Footer
- **Header:** marca/assinatura (nome em tipografia refinada, não um logo genérico), navegação principal (Sobre, Trajetória, Imprensa, Palestras, Conteúdos, Contato), botão discreto "Contato institucional", seletor de idioma se existir. Ao rolar, reduz altura e ganha fundo translúcido.
- **Footer:** assinatura, navegação secundária, redes oficiais (LinkedIn, Instagram, YouTube — apenas as verificadas), contato institucional, links de Privacidade e Termos, aviso institucional (1.3), ano e CNPJ/razão social **somente se validados**.

---

## 4. ARQUITETURA E ROTAS

Proponho a seguinte estrutura. **Você pode recomendar mudanças**, justificando-as pela pesquisa em `06-posicionamento.md`:

```
/                      Home
/sobre                 Sobre Luciano
/trajetoria            Trajetória empresarial
/imprensa              Imprensa e mídia
/imprensa/kit          Kit de imprensa (bio curta/longa, fotos autorizadas, contato)
/palestras             Palestras e eventos
/conteudos             Conteúdos (lista)
/conteudos/[slug]      Conteúdo individual (artigo, vídeo, entrevista)
/contato               Contato
/privacidade           Política de privacidade (LGPD)
/termos                Termos de uso e aviso institucional
/404                   Página de erro de marca
```

**Recomendações adicionais para avaliar durante a pesquisa:**
- Uma página ou seção dedicada ao **ecossistema ACI** e à relação com **Savel Capital Partners**, se a pesquisa confirmar que isso é central para o posicionamento e se houver informação verificável. Tratar com cuidado de conformidade (1.3).
- **Versão em inglês** (`/en`) ou ao menos bio e kit de imprensa em inglês, dado o público internacional. Estruture o projeto com i18n desde o início, mesmo que a tradução completa venha depois.
- Mantenha redirecionamentos 301 de URLs úteis dos sites antigos para preservar SEO.

---

## 5. ESPECIFICAÇÃO DE CADA PÁGINA

Em cada página, a ordem das seções abaixo é a ordem de apresentação. Se uma seção não tiver conteúdo verificado suficiente, **omita-a ou reduza-a** em vez de preencher com texto genérico.

### 5.1 HOME `/`
**Objetivo:** em até 10 segundos, um empresário, investidor, executivo ou parceiro internacional entende quem é Luciano, o que faz e por que é relevante.

1. **Hero cinematográfica**
   - Fotografia profissional de Luciano (verificada/autorizada) em composição editorial, com retrato recortado ou enquadramento amplo sobre fundo sofisticado e iluminação dramática, ocupando a altura da viewport.
   - Nome em destaque na tipografia display. Abaixo, **headline institucional** (máx. ~12 palavras) que sintetize o posicionamento, e um subtítulo de 1–2 linhas. Ofereça 3 opções de headline em `06-posicionamento.md`; use a aprovada.
   - Dois CTAs: primário "Conheça a trajetória" (→ `/sobre`) e secundário discreto "Contato institucional".
   - Indicador de rolagem sutil. Parallax leve na imagem.
2. **Apresentação breve** (parágrafo curto de 3–4 linhas + link "Ler biografia completa").
3. **Indicadores de trajetória** (3 a 5 `StatBlock`): só números `COMPROVADO` ou `AUTODECLARADO` com rótulo claro, ano de referência e fonte. Se não houver números defensáveis, substitua por marcos factuais (ex.: "Desde [ano] no mercado de crédito internacional"). **Sem números inventados.** Animação de contagem opcional, desativada com `prefers-reduced-motion`.
4. **Destaques da carreira:** 3 a 4 marcos selecionados da linha do tempo, em cards editoriais com ano grande, título e uma linha.
5. **Empresas e projetos:** grade de `CompanyCard` (nome, papel de Luciano, período, breve descrição, link para a página oficial da empresa quando existir).
6. **Na mídia:** faixa com os veículos (`PressLogoStrip`, texto ou logo autorizado) e 3 `PressCard` em destaque, com link à matéria original. CTA "Ver todas as aparições".
7. **Conteúdos recentes:** 3 `ArticleCard` (artigo/vídeo/entrevista) mais recentes.
8. **CTA institucional final:** bloco sóbrio convidando a contato institucional, convite para palestras ou imprensa (três portas de entrada claras), sem linguagem de venda.

**Mobile:** hero com a foto reenquadrada (rosto sempre visível), headline reduzida, CTA fixo no fim da hero. Carrosséis com swipe e indicadores acessíveis.

### 5.2 SOBRE LUCIANO `/sobre`
**Objetivo:** biografia completa, confiável e envolvente.

1. **Abertura editorial:** retrato grande + texto de introdução (lide) em corpo ampliado.
2. **Biografia:** narrativa em seções curtas com intertítulos (origem, primeiros negócios, entrada no crédito internacional, consolidação, hoje). Cada afirmação factual ligada a fonte internamente (visível no modo revisão).
3. **Linha do tempo interativa** (`Timeline`): navegação horizontal no desktop com âncoras por ano, vertical no mobile. Cada marco tem ano, título, descrição curta, imagem opcional e fonte. Filtros por categoria (Empresas, Mercado, Mídia) se houver conteúdo suficiente. Acessível por teclado.
4. **Experiências e conquistas:** lista sóbria e verificável, **sem** inflar. Conquistas só com fonte.
5. **Filosofia de negócios:** 3 a 5 princípios, redigidos a partir de falas reais de Luciano (entrevistas, vídeos) com `QuoteBlock` e fonte. Se não houver falas verificadas, deixe em pendência.
6. **Visão de futuro:** parágrafo curto, apenas se houver base em declarações dele.
7. **Galeria:** fotos verificadas (retratos, bastidores, eventos) com legenda e crédito.
8. **CTA:** ver trajetória empresarial / falar com a equipe institucional.

### 5.3 TRAJETÓRIA EMPRESARIAL `/trajetoria`
**Objetivo:** mostrar a amplitude e a lógica do que Luciano construiu e integra.

1. **Introdução:** 2–3 frases explicando a lógica do conjunto (como as empresas e projetos se conectam).
2. **Mapa do ecossistema:** diagrama simples e elegante (SVG) mostrando Luciano, empresas, parcerias e o ecossistema ACI, **somente com relações comprovadas**. Cada nó é clicável e leva ao detalhe.
3. **Empresas:** `CompanyCard` expandido (nome, atividade, papel e cargo, período, mercados, link oficial, fonte).
4. **Projetos e parcerias estratégicas:** lista editorial com ano, parceiro, natureza da parceria.
5. **Atuação executiva e instituições:** cargos, conselhos, associações comerciais e participações.
6. **Mercados e áreas de atuação:** crédito internacional, ACI, funding global, corporate finance, internacionalização, estruturação financeira, mercado de capitais, expansão — cada um com 2–3 linhas, **descrevendo o tema e o papel dele conforme as fontes**, sem prometer serviço.
7. **CTA:** contato institucional.

### 5.4 IMPRENSA E MÍDIA `/imprensa`
**Objetivo:** ser o acervo de credibilidade mais forte do site, com tudo ligado à fonte original.

1. **Cabeçalho + contadores honestos:** número de aparições catalogadas (calculado do JSON, não digitado) e período coberto.
2. **Faixa de veículos:** logos/nomes dos veículos presentes no acervo.
3. **Destaques:** 3 a 6 aparições mais relevantes em formato grande (veículo, título, data, tipo, resumo, botão "Ler/Assistir na fonte").
4. **Acervo completo** com **filtros** (tipo: matéria, TV, podcast, artigo assinado, vídeo; veículo; ano) e busca. Ordem cronológica reversa. Paginação ou carregamento progressivo.
5. **Televisão e vídeos:** grade de `VideoEmbed` com carregamento sob demanda (miniatura primeiro, player apenas ao clicar).
6. **Podcasts:** lista com link para plataforma.
7. **Publicações e artigos assinados.**
8. **Galeria de participações:** fotos de bastidores e eventos, com crédito.
9. **Kit de imprensa:** link para `/imprensa/kit` e contato de assessoria.

**Regras:** cada card exige `url_original`; sem link, não publica. Resumos em palavras próprias, sem trechos longos copiados. Itens com imagem sem autorização exibem somente texto e logo do veículo.

### 5.5 KIT DE IMPRENSA `/imprensa/kit`
Bio curta (50 palavras), média (150) e longa (400), em PT e EN; fatos-chave verificados; fotos oficiais para download **somente as autorizadas**, em resoluções variadas; logos; contatos de imprensa; diretrizes de uso do nome e da imagem.

### 5.6 PALESTRAS E EVENTOS `/palestras`
**Objetivo:** posicionar Luciano como palestrante e facilitar convites.

1. **Apresentação como palestrante:** fotografia em palco (se existir e autorizada) + texto curto sobre sua abordagem.
2. **Temas abordados:** 4 a 6 temas (ex.: crédito internacional, ACI, internacionalização de empresas, funding global, corporate finance, expansão), cada um com título, descrição de 2–3 linhas e público ideal. Baseie-se em palestras reais registradas.
3. **Eventos realizados:** lista cronológica (evento, local, data, tema, link). Só eventos comprovados.
4. **Fotos e vídeos:** galeria + vídeos de palestras (`VideoEmbed`).
5. **Formato e informações para organizadores:** formatos (keynote, painel, workshop), duração, idioma, necessidades técnicas — **apenas se validados por Luciano**.
6. **Formulário "Convite para evento":** nome, cargo, organização, evento, data, cidade/formato (presencial/online), público estimado, mensagem. Com validação, anti-spam, mensagem de sucesso clara.

### 5.7 CONTEÚDOS `/conteudos` e `/conteudos/[slug]`
**Objetivo:** mostrar conhecimento e manter o site vivo.

- **Lista:** destaque editorial do conteúdo principal + grade. Filtros por formato (artigo, vídeo, entrevista) e tema (crédito internacional, mercado financeiro, negócios e economia). Busca.
- **Página individual:** layout de leitura confortável (coluna única, tipografia generosa), tempo de leitura, data, autor, tags, compartilhamento, conteúdos relacionados, CTA discreto. Entrevistas e vídeos com `VideoEmbed` e transcrição/resumo.
- **Origem do conteúdo:** artigos assinados e entrevistas **reais**. Se necessário, reaproveite o conteúdo existente de `inteligenciacomercial.com/entrevistas/` com o devido link e crédito. **Não escreva artigos "em nome de Luciano"** sem aprovação dele. Se precisar de um texto de exemplo, deixe-o marcado como rascunho e fora da produção.
- Estruture com **MDX ou CMS headless** conforme o diagnóstico técnico (`docs/00`), para a equipe publicar sem programar.

### 5.8 CONTATO `/contato`
**Objetivo:** canalizar solicitações sem parecer captação agressiva.

1. **Introdução** curta e institucional.
2. **Três portas de entrada** (cards): Contato institucional/parcerias, Imprensa, Convite para palestras/eventos.
3. **Formulário profissional:** nome, e-mail, empresa, cargo, assunto (select), mensagem, consentimento LGPD. Validação no cliente e no servidor, proteção anti-spam (honeypot + rate limit; captcha acessível se necessário), envio por serviço transacional, e-mail de confirmação, mensagem de sucesso e erro claras. **Preserve o mecanismo de envio já existente** se funcionar.
4. **Canais:** e-mail institucional, telefone/WhatsApp **somente se validado**, endereço do escritório se aplicável, redes oficiais.
5. **Aviso:** o site é institucional; solicitações de crédito/funding são direcionadas ao canal comercial apropriado (definir com Luciano).

---

## 6. SEO, DADOS ESTRUTURADOS, PERFORMANCE, ACESSIBILIDADE, SEGURANÇA

**SEO técnico e de marca pessoal**
- `title` e `meta description` únicos por página; URLs limpas; canonical; `sitemap.xml`; `robots.txt`; Open Graph e Twitter Cards com imagens geradas (autorizadas); `hreflang` se houver EN.
- **JSON-LD:** `Person` (nome, `jobTitle`, `sameAs` com perfis oficiais verificados, `worksFor`/`affiliation` comprovados, `knowsAbout`), `Organization` para cada empresa verificada, `WebSite`, `BreadcrumbList`, `Article`/`VideoObject`/`Event` onde aplicável, `ContactPage`.
- Estrutura de headings correta (um `h1` por página). Linkagem interna entre bio, trajetória, imprensa e conteúdos.
- Palavra-chave de marca ("Luciano Bravo") e associações legítimas (crédito internacional, ACI) com copy natural, sem keyword stuffing.
- Preserve ou redirecione (301) as URLs relevantes dos sites antigos.

**Performance**
- Meta: LCP < 2,5 s, CLS < 0,1, INP < 200 ms em mobile; Lighthouse ≥ 90 em Performance, Acessibilidade, Boas Práticas e SEO.
- Imagens em AVIF/WebP com `srcset`/`sizes`, dimensões fixas, `loading="lazy"` abaixo da dobra, prioridade apenas na imagem da hero.
- Vídeos por facade (miniatura + clique). Fontes self-hosted com subset. Code splitting, JS mínimo, sem dependências desnecessárias.

**Acessibilidade (WCAG 2.2 AA)**
- Navegação completa por teclado, foco visível, `skip link`, landmarks, `alt` descritivo, legendas/transcrições, contraste adequado, formulários com labels e erros anunciáveis, `prefers-reduced-motion`.

**Segurança**
- Cabeçalhos (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), sanitização e validação server-side nos formulários, rate limiting, sem segredos no repositório (`.env`), dependências auditadas, `rel="noopener noreferrer"` em links externos.

**Responsividade:** teste em 360, 390, 768, 1024, 1280, 1536 e 1920 px. Mobile-first. Alvos de toque ≥ 44 px.

---

## 7. ORGANIZAÇÃO DO CÓDIGO E DO CONTEÚDO

- Descubra a stack no diagnóstico e **respeite-a**. Se for recomendável migrar (ex.: para Next.js/Astro), proponha em `docs/00` com prós e contras e **aguarde aprovação**.
- Conteúdo separado do código em `content/` (JSON/MDX), com os campos `confianca` e `fonte_url` presentes nos dados. Os componentes só renderizam dados; nenhum texto factual fica "hardcoded" no JSX.
- Design tokens centralizados. Componentes pequenos, tipados e reutilizáveis. Nomes claros, comentários onde a regra não é óbvia.
- Testes mínimos: build, lint, tipos, links quebrados, checagem de acessibilidade automatizada (axe) e Lighthouse CI se viável.
- Commits pequenos e descritivos, por fase.

---

## 8. CRITÉRIOS DE ACEITE

O trabalho só está concluído quando:

- [ ] Todos os arquivos de `docs/` existem, com fontes e níveis de confiança.
- [ ] Nenhum fato público no site tem nível `NAO_VERIFICADO`.
- [ ] Toda matéria na seção de imprensa tem link original funcional.
- [ ] Nenhuma imagem sem origem/autorização clara está em produção.
- [ ] Nenhum número, cargo, prêmio ou citação foi inventado.
- [ ] Todas as páginas da seção 5 estão implementadas, responsivas e acessíveis.
- [ ] O modo de revisão exibe confiança e fonte de cada dado.
- [ ] Formulários funcionam, com validação, anti-spam e confirmação.
- [ ] SEO técnico, JSON-LD, sitemap e redirecionamentos implementados.
- [ ] As metas de performance e acessibilidade foram medidas e registradas.
- [ ] Funcionalidades antigas necessárias continuam funcionando.
- [ ] `docs/10-pendencias-validacao.md` lista, de forma objetiva, tudo o que Luciano e o jurídico precisam validar.

---

## 9. COMO ME ENTREGAR O RESULTADO

Ao fim de cada fase:
1. Resumo de 5–10 linhas do que foi feito.
2. Lista das **decisões que precisam da minha aprovação**.
3. Lista de **pendências de validação** (o que depende de Luciano, do jurídico ou de material que preciso enviar: fotos, vídeos, autorizações).
4. Como rodar e ver o resultado (comandos).

**Comece agora pela Fase 1 (diagnóstico técnico) e pela Fase 2 (pesquisa). Não escreva código de interface antes de me apresentar o posicionamento e a direção visual na Fase 3.**