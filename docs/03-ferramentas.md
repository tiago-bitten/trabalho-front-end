# 03 — Ferramentas

| Ferramenta      | Versão                       | Finalidade                                                             | Configuração                             | Onde roda                                       |
| --------------- | ---------------------------- | ---------------------------------------------------------------------- | ---------------------------------------- | ----------------------------------------------- |
| ESLint          | 8.57                         | Erros, hooks do React, `complexity` ≤ 6, `max-lines-per-function` ≤ 80 | `.eslintrc.cjs`                          | `pre-commit` (arquivos alterados) e CI (`lint`) |
| Prettier        | 3.3.3                        | Formatação                                                             | `.prettierrc.json`, `.prettierignore`    | `pre-commit` e CI (`format:check`)              |
| Husky           | 9.1.6                        | Ganchos do Git                                                         | `.husky/pre-commit`, `.husky/commit-msg` | Local (`npm install` instala)                   |
| lint-staged     | 15.2.10                      | Roda ESLint e Prettier só no que foi para o stage                      | `package.json` → `lint-staged`           | `pre-commit`                                    |
| commitlint      | 19.5.0                       | Conventional Commits                                                   | `commitlint.config.js`                   | `commit-msg` e CI (`commitlint`)                |
| Vitest          | 2.1.8                        | Testes e cobertura                                                     | `vite.config.js` → `test`                | Local e CI (`test`)                             |
| Testing Library | React 16.0 / user-event 14.5 | Testes pelo que o usuário vê                                           | `src/test/setup.js`                      | Local e CI                                      |
| GitHub Actions  | —                            | `lint`, `commitlint`, `test`, `build` em todo PR para a `main`         | `.github/workflows/ci.yml`               | GitHub                                          |
| cloc            | 2.11                         | Contagem de linhas                                                     | —                                        | Medição manual                                  |
| madge           | 8.0                          | Grafo de dependências                                                  | —                                        | Medição manual                                  |

## Linter em 2 etapas

| Etapa           | Comando                                       | Bloqueia                            |
| --------------- | --------------------------------------------- | ----------------------------------- |
| 1. `pre-commit` | `lint-staged` → `eslint` + `prettier --write` | O commit                            |
| 2. CI           | `npm run lint` + `npm run format:check`       | O merge, se o check for obrigatório |

## Uso de IA

| Ferramenta                    | Uso                                                                                                       | Revisão                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Claude Code (Claude Opus 5.5) | Medições com cloc, ESLint e madge; primeira versão de parte das refatorações, dos testes e dos documentos | Os integrantes ajustaram o código antes de cada PR e o CI validou cada um |

## Evidências

- Commit recusado pelo hook: `git commit -m "arruma coisa"` → `✖ subject may not be empty` / `✖ type may not be empty`
- Commit recusado pelo lint: import sem uso → `husky - pre-commit script failed`
- Aba **Actions** do repositório

## Roteiro de 1 minuto

1. (15 s) ESLint e Prettier rodam no `pre-commit` e de novo no CI, que são as 2 etapas.
2. (20 s) Demonstração ao vivo: o commit `arruma coisa` é recusado pelo commitlint.
3. (15 s) O CI tem 4 jobs em todo PR.
4. (10 s) A IA foi usada em medições e rascunhos, e o código foi revisado antes de cada PR.
