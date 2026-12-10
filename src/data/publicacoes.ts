/**
 * Publicações no Valor Econômico e no O Globo, na área de conteúdo patrocinado (releases).
 * Fonte: "Guia de Matérias publicadas no Valor Econômico". Para incluir uma nova, adicione uma linha.
 * data = AAAA-MM-DD (ou AAAA-MM) | empresa: true destaca as notícias sobre o ecossistema.
 */
export type Publicacao = { data: string; titulo: string; url: string; veiculo?: 'O Globo'; empresa?: true };

const V = 'https://valor.globo.com/patrocinado/';
const D = `${V}dino/noticia/`;
const P = `${V}pressworks/noticia/`;
const d = (data: string, slug: string, titulo: string, empresa?: true): Publicacao => ({
  data,
  titulo,
  url: `${D}${data.replaceAll('-', '/')}/${slug}.ghtml`,
  empresa,
});

const LISTA: Publicacao[] = [
  d('2022-06-30', 'sugestoes-para-marco-legal-do-cambio-acabam-em-1o-de-julho', 'Sugestões para Marco Legal do Câmbio acabam em 1º de julho'),
  d('2022-08-29', 'numero-de-empresas-que-buscam-credito-tem-menor-avanco-anual', 'Número de empresas que buscam crédito tem menor avanço anual'),
  d('2022-11-01', 'lei-de-cambio-e-capitais-internacionais-aguarda-avaliacao', 'Lei de Câmbio e Capitais Internacionais aguarda avaliação'),
  d('2022-11-29', 'investimento-estrangeiro-direto-aumentou-em-us-972-bilhoes', 'Investimento estrangeiro direto aumentou em US$ 972 bilhões'),
  d('2022-12-16', 'agro-encerra-outubro-com-um-superavit-de-us-128-bilhoes', 'Agro encerra outubro com um superávit de US$ 12,8 bilhões'),
  d('2023-01-20', 'brasil-atinge-maior-fluxo-cambial-em-uma-decada-em-2022', 'Brasil atinge maior fluxo cambial em uma década em 2022'),
  { data: '2023-02', veiculo: 'O Globo', titulo: 'Taxa Selic deve se manter alta nos próximos meses', url: 'https://oglobo.globo.com/patrocinado/dino/noticia/2023/02/taxa-selic-deve-se-manter-alta-nos-proximos-meses.ghtml' },
  d('2023-03-29', 'nova-lei-cambial-muda-valor-de-dinheiro-vivo-em-viagens', 'Nova Lei Cambial muda valor de dinheiro vivo em viagens'),
  d('2023-04-28', 'internacionalizar-empresas-pode-evitar-recuperacao-judicial', 'Internacionalizar empresas pode evitar recuperação judicial'),
  d('2023-05-29', 'aporte-de-capital-internacional-e-opcao-com-taxa-selic-alta', 'Aporte de capital internacional é opção com Taxa Selic alta'),
  d('2023-06-29', 'concentracao-bancaria-e-a-menor-das-ultimas-duas-decadas', 'Concentração bancária é a menor das últimas duas décadas'),
  d('2023-07-26', 'empresas-de-medio-porte-podem-obter-credito-no-exterior', 'Empresas de médio porte podem obter crédito no exterior'),
  d('2023-08-28', 'brasil-somou-648-milhoes-de-empresas-inadimplentes-em-maio', 'Brasil somou 6,48 milhões de empresas inadimplentes em maio'),
  d('2023-09-22', 'recuperacao-judicial-47-dos-credores-sao-pequenos-negocios', 'Recuperação judicial: 47% dos credores são pequenos negócios'),
  d('2023-10-26', 'empresas-devem-captar-r-40-bi-com-melhora-da-economia', 'Empresas devem captar R$ 40 bi com melhora da economia'),
  d('2023-11-30', 'workshop-aborda-esg-e-credito-internacional', 'Workshop aborda ESG e crédito internacional', true),
  d('2024-01-05', 'pais-registra-162-pedidos-de-recuperacao-judicial-em-outubro', 'País registra 162 pedidos de recuperação judicial em outubro'),
  d('2024-01-30', 'mais-de-64-das-empresas-querem-ampliar-presenca-no-exterior', 'Mais de 64% das empresas querem ampliar presença no exterior'),
  d('2024-03-07', 'mercado-de-credito-privado-chega-a-r-236-bilhoes-em-2023', 'Mercado de crédito privado chega a R$ 236 bilhões em 2023'),
  d('2024-04-02', 'crescem-pedidos-de-recuperacao-judicial-de-produtores-rurais', 'Crescem pedidos de recuperação judicial de produtores rurais'),
  d('2024-04-23', 'numero-de-milionarios-no-brasil-chega-a-413-mil-em-2023', 'Número de milionários no Brasil chega a 413 mil em 2023'),
  d('2024-05-21', 'pesquisa-revela-o-perfil-da-internacionalizacao-no-brasil', 'Pesquisa revela o perfil da internacionalização no Brasil'),
  d('2024-06-11', 'numero-de-empresas-que-fecharam-cresce-25-em-2023', 'Número de empresas que fecharam cresce 25% em 2023'),
  d('2024-07-16', 'ocde-indica-deficit-na-educacao-financeira-entre-estudantes', 'OCDE indica déficit na educação financeira entre estudantes'),
  d('2024-08-13', 'indice-de-demanda-por-credito-cai-26-na-comparacao-anual', 'Índice de Demanda por Crédito cai 26% na comparação anual'),
  d('2024-09-12', 'especialista-explica-o-papel-do-ceo-no-credito-internacional', 'Especialista explica o papel do CEO no crédito internacional'),
  d('2024-10-15', 'investimentos-de-empresas-dos-eua-no-brasil-batem-recorde', 'Investimentos de empresas dos EUA no Brasil batem recorde'),
  d('2024-11-29', 'acesso-a-credito-ainda-e-desafio-para-empresarios', 'Acesso a crédito ainda é desafio para empresários'),
  d('2024-12-17', 'brasil-tem-o-desafio-de-reverter-desindustrializacao', 'Brasil tem o desafio de reverter desindustrialização'),
  d('2025-02-13', 'especialista-aponta-desafios-para-novos-ipos-na-b3', 'Especialista aponta desafios para novos IPOs na B3'),
  d('2025-03-27', 'busca-por-credito-cresce-mas-2025-pode-ter-desaceleracao', 'Busca por crédito cresce, mas 2025 pode ter desaceleração'),
  d('2025-04-30', 'aci-academy-promove-formacao-sobre-credito-internacional', 'ACI Academy promove formação sobre crédito internacional', true),
  d('2025-05-22', 'aci-academy-lanca-formacao-on-line-em-credito-internacional', 'ACI Academy lança formação on-line em crédito internacional', true),
  d('2025-07-02', 'lumnis-lanca-jornada-educacional-sobre-credito-internacional-1', 'Lumnis lança jornada educacional sobre crédito internacional', true),
  d('2025-07-30', 'ctg-pode-ajudar-empresas-a-obter-credito-internacional-1', 'CTG pode ajudar empresas a obter crédito internacional', true),
  d('2025-09-02', 'lumnis-promove-educacao-financeira-a-clientes-de-fintechs-1', 'Lumnis promove educação financeira a clientes de fintechs', true),
  { data: '2025-09-02', empresa: true, titulo: 'Lumnis Educacional e Conta Black anunciam aliança estratégica para democratizar o crédito internacional', url: `${P}2025/09/02/lumnis-educacional-e-conta-black-anunciam-alianca-estrategica-para-democratizar-o-credito-internacional-e-formar-milionarios-conscientes-no-brasil.ghtml` },
  d('2025-10-01', 'setor-financeiro-profissionais-buscam-diversificar-atuacao-1', 'Setor financeiro: profissionais buscam diversificar atuação'),
  { data: '2025-10-13', titulo: 'Nordeste brasileiro atrai investidores estrangeiros no turismo', url: `${P}2025/10/13/nordeste-brasileiro-atrai-investidores-estrangeiros-no-turismo-uniao-dos-estados-cria-marca-para-impulsionar-o-setor.ghtml` },
];

/** Mais recentes primeiro. */
export const PUBLICACOES = [...LISTA].sort((a, b) => b.data.localeCompare(a.data));
