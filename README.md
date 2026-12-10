# Site do Luciano Bravo

React + TypeScript + Vite. Cada página é gerada como HTML pronto no build.

## Comandos

Requer Node.js 22.12 ou superior.

```bash
npm install      # só na primeira vez
npm run dev      # ambiente local em http://localhost:5173
npm run build    # gera a versão final em dist/
npm run preview  # confere a versão final localmente
```

Para publicar, envie o conteúdo de `dist/` para a hospedagem.
Em Vercel, Netlify ou Cloudflare Pages: comando `npm run build`, pasta de saída `dist`.

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| WhatsApp, e-mail, endereço, redes, menu, aviso | `src/data/site.ts` |
| Números, estrutura, notícias, vídeos, temas, dúvidas | `src/data/content.ts` |
| Acervo de publicações | `src/data/publicacoes.ts` |
| Páginas (a home é o funil) | `src/pages/` |
| Endereços e textos para o Google | `src/routes.ts` |
| Cores, fontes e estilos | `src/styles/global.css` |
| Imagens | `public/assets/` (prints das notícias em `midia/`) |

Pendências a validar antes de publicar: `docs/10-pendencias-validacao.md`.

## Landing page (página única)
Desde 09/12/2026 o site é uma única página; o menu rola até as seções. Não há mais as rotas `/sobre/`, `/estrutura/`, `/imprensa/`, `/palestras/`, `/contato/` e `/privacidade/`.

## Dados de mercado
`npm run mercado` atualiza `src/data/mercado.json` a partir do Banco Central do Brasil, FRED e Banco Central Europeu. Rodar antes de publicar e após cada reunião do Copom. As manchetes são editadas à mão em `src/sections/Market.tsx`.
