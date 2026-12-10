# Pendências de validação

Para Luciano e a equipe confirmarem antes de o site ir ao ar.

## Informações que divergem entre os materiais

| Assunto | Versões encontradas | O que o site mostra |
| --- | --- | --- |
| Tempo de experiência | "mais de 25 anos" (ForbesLife) · "+30 anos" (apresentação) | 25+ |
| R$ 4,5 bi | "em crédito aprovado" (site antigo e Instagram) · "em operações originadas" (LinkedIn) | "originadas" |
| Matérias na imprensa | "+3 mil" (site antigo) · "+55 no Valor" (apresentação) · 41 no guia, com 39 links diferentes | Só o acervo com link (39) |
| Prazos e valores das operações | A apresentação e o LinkedIn trazem faixas diferentes | Nenhuma faixa publicada |
| Cargo | Founder & CVO (LinkedIn) · CEO e Country Manager da Savel (matérias antigas) | Founder & CVO |

## Dados declarados por vocês, sem confirmação independente

- 400+ profissionais formados, presença em 19 estados.
- R$ 17 bi analisados por mês, € 2 bi e US$ 1,4 bi em underwriting.
- Parceria da Lumnis com a SSBM (Suíça).
- Faturamento a partir de R$ 54 milhões como perfil da formação para empresários.

## Ficou de fora até haver comprovação

- "Chancelada pelo MEC" (Lumnis).
- "Única e maior plataforma", "primeira instituição de ensino", "primeiro livro da América Latina".
- Título e dados do livro.
- Matérias da Jovem Pan e da Pequenas Empresas & Grandes Negócios (faltam os links).
- Savel Capital Partners (relação atual a confirmar).

## ForbesLife Canada

O site da publicação se declara **independente**. Confirmar como foi a inclusão na lista (houve pagamento?)
antes de usar o selo em material comercial. O site não usa o logotipo da Forbes.

## Imagens

- Confirmar a autorização de uso do retrato de camisa preta (obtido na matéria da ForbesLife); o ideal é receber o arquivo original.
- Foto de terno azul da apresentação: enviar o arquivo.
- Prints das matérias: são capturas de páginas de terceiros, com link para a fonte. Validar o uso.
- A vista de São Paulo foi gerada por IA (Gemini) e é usada apenas como fundo.

## Jurídico

- Revisar a política de privacidade e o aviso institucional (`src/data/site.ts`, `AVISO`).
- Revisar as respostas da seção de dúvidas da home, em especial "É permitido por lei?".

## Selo ForbesLife (09/12/2026)
- O selo "The World's Top CEOs 2026" foi publicado no hero e no bloco de reconhecimento a partir do arquivo enviado pela equipe. Confirmar que a ForbesLife autoriza o uso do selo no site.
- O arquivo tem 122×159 px. Pedir uma versão maior (SVG ou PNG com pelo menos 600 px).

## Material "RT-PFAI-PHL" (09/12/2026)
- O PDF é um relatório **confidencial de um cliente**. Só foram aproveitadas as páginas institucionais (logos, "Nossa Estrutura" e foto do fundador). Nenhum dado do cliente foi usado. Não guardar esse arquivo no repositório.
- Decisão de 09/12/2026: **não** publicar valores por operação, prazos nem taxas do PFAI e do PHL.
- Tempo de empresário: a equipe definiu **30 anos** (09/12/2026). O slide cita também "+55 matérias no Valor" e "+300 vídeos" (o site não publica esses números).
- Omitidos por falta de comprovação: "maior plataforma", "chancelada pelo MEC", "primeira instituição", "primeiro livro".
- Foto de terno azul (recorte do slide, 470 px): confirmar que é fotografia real, sem geração por IA, e enviar o arquivo original em alta.

## Painel de mercado (09/12/2026)
- Taxas e indicadores vêm de fontes oficiais; manchetes da Agência Brasil com link. Fotos e prints das matérias não foram copiados (o rodapé do portal reserva os direitos).
- **Jurídico:** validar a comparação entre juros no Brasil e taxas básicas no exterior (há aviso de que não é a taxa de uma operação).
- Os números envelhecem: rodar `npm run mercado` e revisar as manchetes periodicamente.

## Rota do Capital: mapa do caminho (09/12/2026)
- **Luciano / equipe:** validar as seis paradas, o que o cliente leva e recebe em cada uma, e a regra "PFAI direto" x "PHL, depois PFAI". Foram resumidas a partir de material interno do ecossistema.
- **Jurídico:** validar o quadro "No cenário / Na Rota do Capital", que associa problemas de mercado às soluções.

## Comparativo nacional x internacional (09/12/2026)
- A pedido da equipe, o quadro mostra só vantagens do internacional e desvantagens do nacional. A variação cambial é citada apenas na nota abaixo do quadro: **não remover essa nota**.
- **Jurídico:** revisar o quadro como publicidade comparativa. São generalizações de mercado (garantias, reciprocidade, dependência, governança, prazo); só as taxas têm fonte oficial.
- A pedido da equipe, o site não cita o número da lei. Referência para o jurídico: Lei nº 14.286/2021 (câmbio e capital estrangeiro).

## Copy de conversão e calculadora (09/12/2026)
- **Jurídico:** validar a calculadora de juros (valor × taxa, ilustrativa) e o título "O limite do banco, nem sempre".
- **Equipe:** o diagnóstico é gratuito? Se for, vale dizer no botão. Hoje o site não afirma isso.

## Seção "Nossa Estrutura" (desenho igual ao do slide do Ecossistema ACI)

Textos seguem o slide, exceto o que ficou de fora:

- "única e maior plataforma" (ACI Core): superlativo sem comprovação.
- "chancelada pelo MEC" (Lumnis): não verificado. Publicar só com o ato do MEC em mãos.
- "filiada à universidade SSBM": publicado como "em parceria com"; confirmar o vínculo correto.
- Valores por operação e prazos de PFAI e PHL: fora por decisão do projeto.

Validar também os logos coloridos (recortados do slide; pedir os arquivos originais).

## Simulação Brasil x PFAI (seção "O caminho")

Reproduz o quadro "Comparativo de cenários" do relatório, sem dados de cliente. Publica valores,
prazo de 10 anos e taxa de 7% a.a. associada ao PFAI. Antes de ir ao ar:

- Luciano: confirmar que o contrato do PFAI é a juros simples e que 7% a.a. serve de referência.
- Jurídico: aprovar a publicação de taxa, prazo e comparação.
- O Brasil é calculado a juros compostos sem pagamento algum em 10 anos; operações com
  amortização custam menos. Está escrito no aviso da tela.
- No slide original, o custo médio mensal internacional (R$ 9,87 mi) não bate com o custo total
  dividido por 120 meses (cerca de R$ 9 mi). O site calcula total / 120. Corrigir o relatório.
