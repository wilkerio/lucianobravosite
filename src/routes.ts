/** Página única: título e descrição para o Google. */
export const ROTAS = {
  '/': { titulo: 'Luciano Bravo | Capital internacional para projetos de grande porte', descricao: 'Funding internacional para empresas brasileiras. Site oficial de Luciano Bravo, fundador do Ecossistema ACI.' },
} as const;

export const normalizar = (path: string) => `${path.replace(/index\.html$/, '').replace(/\/+$/, '')}/`;
