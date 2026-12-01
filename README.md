# gmsbarbara.github.io

Meu site de portfólio: quem sou, projetos, experiência e contato.

**Acesse:** https://gmsbarbara.github.io

## Stack

Next.js (exportação estática) · React · TypeScript · CSS Modules · Vitest + Testing Library · GitHub Actions · GitHub Pages

## Como funciona

- O conteúdo (projetos, experiência e stack) fica em `src/data/profile.ts`. Para adicionar um projeto, basta incluir um item na lista.
- O build gera HTML estático na pasta `out`.
- A cada push na `main`, o GitHub Actions roda lint, checagem de tipos, testes e build, e publica no GitHub Pages.

## Rodando localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run build
```
