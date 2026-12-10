/** Conteúdo das páginas. Para adicionar um item, inclua uma linha na lista. */

export const NUMEROS = [
  { valor: 'R$ 4,5 bi', texto: 'em operações de crédito originadas', curto: 'em operações de crédito originadas' },
  { valor: '400+', texto: 'profissionais formados em crédito internacional', curto: 'profissionais formados' },
  { valor: '19', texto: 'estados com presença no Brasil', curto: 'estados no Brasil' },
  { valor: '30+', texto: 'anos de experiência empresarial', curto: 'anos como empresário' },
];

/** Comparativo. {empresas}, {fed} e {bce} vêm de mercado.json. Não prometer taxa nem prazo. */
export const COMPARATIVO: { criterio: string; nacional: string; internacional: string }[] = [
  { criterio: 'Custo', nacional: 'Caro: média de {empresas} ao ano no crédito livre para empresas', internacional: 'Parte de taxas básicas menores: EUA {fed} e zona do euro {bce}' },
  { criterio: 'Volume', nacional: 'Trava no teto que cada banco aceita para a empresa', internacional: 'Fundos voltados a operações de grande porte' },
  { criterio: 'Prazo', nacional: 'Preso às linhas e à política do banco', internacional: 'Longo prazo, desenhado em torno do projeto' },
  { criterio: 'Análise', nacional: 'Olha para trás: balanço, histórico e relacionamento', internacional: 'Olha para o projeto: geração de caixa e ativos' },
  { criterio: 'Garantias', nacional: 'Costuma exigir garantias reais e aval dos sócios', internacional: 'Garantia estruturada para a operação, própria ou via CTG' },
  { criterio: 'Limite no banco', nacional: 'Consome o limite que a empresa já tem', internacional: 'Preserva as linhas locais e abre uma nova fonte' },
];

type Parada = {
  titulo: string;
  texto: string;
  leva?: string;
  recebe?: string;
  caminhos?: { quando: string; nome: string; texto: string }[];
};

export const ROTA: Parada[] = [
  { titulo: 'Diagnóstico', texto: 'Entendemos a empresa, o projeto e quanto ele precisa.', leva: 'O projeto, os documentos e os ativos', recebe: 'A análise de elegibilidade' },
  { titulo: 'Relatório técnico', texto: 'A análise vira um documento que os financiadores sabem ler.', leva: 'Dados financeiros e plano de investimento', recebe: 'O Relatório Técnico de Aporte de Capital Internacional' },
  { titulo: 'Garantias', texto: 'Define-se o que sustenta a operação.', leva: 'Imóvel ou ativos próprios, se tiver', recebe: 'A estrutura de garantia, própria ou via CTG' },
  {
    titulo: 'A escolha da rota', texto: 'Conforme o momento da empresa, o caminho se divide.',
    caminhos: [
      { quando: 'Se a empresa já sustenta a estruturação', nome: 'PFAI direto', texto: 'Project finance para o projeto de expansão.' },
      { quando: 'Se precisa de tração antes', nome: 'PHL, depois PFAI', texto: 'Um empréstimo-ponte com garantia imobiliária abre o caminho.' },
    ],
  },
  { titulo: 'Credencial internacional', texto: 'O projeto é preparado para o padrão de quem investe lá fora.', leva: 'Acesso para auditoria e verificações', recebe: 'Auditoria, parecer jurídico e avaliação de risco' },
  { titulo: 'Fundos e aporte', texto: 'O projeto é apresentado aos fundos, que analisam e decidem.', leva: 'A decisão sobre os termos propostos', recebe: 'Aprovada a operação, o capital entra no Brasil' },
];

/** Por decisão da equipe, não publicar valores por operação, prazos, taxas nem dados de clientes. */
export const ESTRUTURA = [
  {
    nome: 'ACI Core', tipo: 'Plataforma de análise', destaque: '19', legenda: 'estados com presença', logo: 'aci-core.png',
    texto: 'Analisa imóveis e empresas para o acesso ao crédito internacional.',
  },
  {
    nome: 'CTG', tipo: 'Cessão Temporária de Garantias', destaque: 'R$ 17 bi', legenda: 'analisados por mês', logo: 'ctg.png', url: 'https://landfinancebr.com',
    texto: 'Banco de imóveis (land bank) que estrutura a garantia usada nas operações PHL.',
  },
  {
    nome: 'Lumnis', tipo: 'Educação', destaque: '400+', legenda: 'profissionais formados', logo: 'lumnis.png', url: 'https://lumnis.com.br',
    texto: 'Formação em crédito internacional, em parceria com a SSBM, da Suíça.',
  },
  {
    nome: 'PFAI', tipo: 'Project Finance Assets Investment', destaque: '€ 2 bi', legenda: 'em underwriting',
    texto: 'Financiamento estruturado para grandes projetos de expansão.',
  },
  {
    nome: 'PHL', tipo: 'Private Hard Lending', destaque: 'US$ 1,4 bi', legenda: 'em underwriting',
    texto: 'Empréstimo-ponte (bridge loan) com garantia imobiliária.',
  },
];

export const EMPRESAS = [
  { nome: 'Inteligência Comercial', logo: 'ic.png', url: 'https://inteligenciacomercial.com' },
  { nome: 'Ecossistema ACI', logo: 'aci.png' },
  { nome: 'CTG, Cessão Temporária de Garantias', logo: 'ctg.png', url: 'https://landfinancebr.com' },
  { nome: 'Lumnis', logo: 'lumnis.png', url: 'https://lumnis.com.br' },
];

export const MATERIAS = [
  { id: 'forbeslife', veiculo: 'ForbesLife Canada', titulo: 'The international credit revolution: how Luciano Bravo built the ACI Ecosystem', data: 'nov 2026', url: 'https://forbeslife.ca/money/the-international-credit-revolution-how-luciano-bravo-built-the-aci-ecosystem-latin-americas-first-cross-border-financial-ecosystem/' },
  { id: 'valor-lumnis', veiculo: 'Valor Econômico', nota: 'Conteúdo de marca', titulo: 'Lumnis e Conta Black anunciam aliança sobre crédito internacional', data: 'set 2025', url: 'https://valor.globo.com/patrocinado/pressworks/noticia/2025/09/02/lumnis-educacional-e-conta-black-anunciam-alianca-estrategica-para-democratizar-o-credito-internacional-e-formar-milionarios-conscientes-no-brasil.ghtml' },
  { id: 'valor-ctg', veiculo: 'Valor Econômico', nota: 'Conteúdo de marca', titulo: 'CTG pode ajudar empresas a obter crédito internacional', data: 'jul 2025', url: 'https://valor.globo.com/patrocinado/dino/noticia/2025/07/30/ctg-pode-ajudar-empresas-a-obter-credito-internacional-1.ghtml' },
  { id: 'bpmoney', veiculo: 'BP Money', titulo: 'Juros baixos e prazos maiores: vantagens do empréstimo no exterior', data: 'mai 2025', url: 'https://bpmoney.com.br/noticias/juros-baixos-e-prazos-maiores-vantagens-do-emprestimo-no-exterior/' },
  { id: 'valor-aci', veiculo: 'Valor Econômico', nota: 'Conteúdo de marca', titulo: 'ACI Academy promove formação sobre crédito internacional', data: 'abr 2025', url: 'https://valor.globo.com/patrocinado/dino/noticia/2025/04/30/aci-academy-promove-formacao-sobre-credito-internacional.ghtml' },
  { id: 'agrolink', veiculo: 'Agrolink', titulo: 'Empréstimo de fora é mais vantajoso para o produtor rural, defende consultor', data: 'abr 2025', url: 'https://www.agrolink.com.br/noticias/emprestimo-de-fora-e-mais-vantajoso-para-o-produtor-rural--defende-consultor-de-credito_501413.html' },
  { id: 'gazetasp', veiculo: 'Gazeta de S.Paulo', titulo: 'Luciano Bravo ministrará evento da Rede Nacional de Contabilidade', data: 'mar 2024', url: 'https://www.gazetasp.com.br/cotidiano/luciano-bravo-ministrara-evento-de-rede-nacional-de-contabilidade-e/1135506' },
  { id: 'correiodamanha', veiculo: 'Correio da Manhã', titulo: 'Luciano Bravo ministrará workshop ACI: Linha de Crédito Internacional', data: 'out 2023', url: 'https://www.correiodamanha.com.br/economia/2023/10/100146-luciano-bravo-ministrara-workshop-aci-linha-de-credito-internacional.html' },
];

/** O primeiro vídeo aparece em destaque. A capa fica em public/assets/videos/<id>.webp */
export const VIDEOS = [
  { id: 'gdAZhLY0hMc', titulo: 'Palestra: Ecossistema ACI, potencializando o crescimento global de empresas brasileiras' },
  { id: 'QGw7GM58XWM', titulo: 'Podcast: por que buscar crédito fora do país?' },
  { id: 'mtsGJacFuis', titulo: 'Entrevista no programa Agronegócio, SBT Goiás' },
  { id: 'PGdbE6UTfJE', titulo: 'A profissão escondida que paga em dólar e quase ninguém conhece' },
  { id: 'uNNDFC_1Rh4', titulo: 'Apresentação Luciano Bravo' },
  { id: '31F9yiMeArA', titulo: 'Fórum Técnico ACI' },
  { id: 'KMlb1ZpR884', titulo: 'Conheça o curso de formação de agentes de crédito internacional' },
  { id: 'bq7O-4FidfU', titulo: 'ACI: Jantar dos Leões' },
];

/** Funil da home */
export const DORES = [
  { titulo: 'Limite de crédito', texto: 'O banco chega ao teto antes de o projeto estar financiado.' },
  { titulo: 'Tempo de decisão', texto: 'A oportunidade tem data. O comitê de crédito nem sempre acompanha.' },
  { titulo: 'Caixa comprometido', texto: 'Sem capital de longo prazo, resta vender ativos ou adiar a expansão.' },
];

export const DUVIDAS = [
  { p: 'Minha empresa se encaixa?', r: 'O foco são empresas com projetos de grande porte em áreas como imóveis, infraestrutura, agronegócio e indústria. A formação voltada a empresários considera faturamento anual a partir de R$ 54 milhões.' },
  { p: 'É legal?', r: 'Sim. O aporte de capital internacional é um mecanismo previsto na legislação brasileira. Cada operação segue as regras aplicáveis ao seu formato.' },
  { p: 'De onde vem o capital?', r: 'De fundos e instituições no exterior, em mercados como Estados Unidos, Europa, Oriente Médio e Ásia.' },
  { p: 'O que preciso apresentar?', r: 'Um projeto consistente, documentação organizada e garantias ou ativos compatíveis com a operação. Tudo começa por um diagnóstico.' },
  { p: 'A aprovação é garantida?', r: 'Não. Toda operação passa por análise e depende da aprovação de quem fornece o capital. Taxas e prazos variam conforme o caso.' },
];

export const VEICULOS = ['ForbesLife Canada', 'Valor Econômico', 'Gazeta de S.Paulo', 'Correio da Manhã', 'BP Money', 'Agrolink'];
