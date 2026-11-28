# Ambiente e operação

> **Para que serve:** como rodar, configurar e publicar Portifolio
> **Fonte da verdade:** `package.json`, `.env.example`, scripts de CI/deploy
> **Relacionados:** [context](context.md) · [seguranca](seguranca.md)

## Setup

```bash
git clone https://github.com/RafaelHDSV/Portifolio.git
cd Portifolio
yarn
yarn dev
```

Servidor de desenvolvimento: [http://localhost:5173](http://localhost:5173)

## Lint

`yarn lint` roda ESLint 9 com flat config (`eslint.config.js`), zero warnings, via `node -r ./scripts/eslint-ts6.cjs`.

- **Por que o shim:** o `typescript` 7 não expõe a API JS do compilador que o `typescript-eslint` usa. `scripts/eslint-ts6.cjs` aponta só o processo do ESLint para `@typescript/typescript6`; `tsc`, build e Vite seguem no TS 7. Remover quando o `typescript-eslint` suportar TS 7.
- **Ignorados:** dotfolders (`.ai`, `.claude`, `.cursor`, `.opencode`, ...), `dist`, `vendor`, `public`, `playwright-report`, `test-results`.
- **Regra desligada:** `react-hooks/set-state-in-effect` (regra do React Compiler, que o projeto não usa).
- **Dependabot:** o CI não roda lint; rode `yarn lint` antes de aceitar bumps de ESLint, `typescript-eslint` ou plugins.
