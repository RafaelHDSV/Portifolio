# Frontend

> **Para que serve:** mapa da SPA do portfólio e regra de indexação.
> **Fonte da verdade:** `src/App.tsx`, `index.html`, `public/robots.txt`, `public/sitemap.xml`.

## Stats GitHub (About + Recrutador)

`useGetMe` lê REST `/user` com `VITE_GITHUB_ACCESS_TOKEN`. Tokens fine-grained costumam omitir `total_private_repos` mesmo listando privados — nesse caso `getOwnedPrivateRepoCount` busca o total via GraphQL (`repositories(privacy: PRIVATE)`). A UI mostra público · privado · total (`formatGithubRepoCounts`). Sem token / GraphQL falho, cai só na contagem pública.

## SEO e indexação

Site público no apex `https://getvieira.com`. Metadados de crawler (Open Graph, JSON-LD, canonical) ficam no `index.html`. A imagem OG canônica é `/og-pt.png` (1200×630, gerada no build com a marca e o avatar); `/api/og` redireciona por compatibilidade. Não usar um `og.png` genérico neste repo.

`public/robots.txt` permite `/` e aponta o sitemap. O sitemap lista home, `/privacidade`, `/termos` e imagens OG.

Query `?lang=en|pt` na home: Edge Middleware (`middleware.js`) responde **308** sem a query (redirects do `vercel.json` reanexavam `lang` mesmo com destino absoluto). O cliente ainda remove `lang` via `history.replaceState` em `src/i18n/index.ts`.

Ícones: o conjunto já existente em `public/` (`favicon.ico`, `icon-48.png`, `icon-192.png`, `icon.png` 512, `apple-touch-icon.png`) e `site.webmanifest`. A marca RV e o OG com foto não devem ser substituídos pelo gerador genérico dos outros apps.

`<Seo>` define o título da aba (`Portfólio` / `Recrutador`). `/privacidade` e `/termos` usam o `Seo` do `LegalPage`.
