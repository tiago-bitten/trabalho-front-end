# Documentação do projeto de refatoração

Grupo I — Isabelle Luiz Feltrin, Tiago Silveira de Bittencourt, Vanessa Feliciano Ugioni.

| Arquivo                                                              | Conteúdo                                              | Bloco da apresentação      | Quem apresenta |
| -------------------------------------------------------------------- | ----------------------------------------------------- | -------------------------- | -------------- |
| [01-analise-de-smells.md](01-analise-de-smells.md)                   | Smells encontrados e refatorações                     | Análise de smells          | Isabelle       |
| [02-cobertura-de-testes.md](02-cobertura-de-testes.md)               | Framework, números de cobertura e teste × refatoração | Cobertura de testes        | Isabelle       |
| [03-ferramentas.md](03-ferramentas.md)                               | Ferramentas, versões e onde rodam                     | Ferramentas                | Vanessa        |
| [04-arquitetura-e-dependencias.md](04-arquitetura-e-dependencias.md) | Camadas e dependências antes e depois                 | Arquitetura e dependências | Tiago          |
| [05-repositorio.md](05-repositorio.md)                               | Branches, PRs, reviews, CI e proteção                 | Repositório                | Vanessa        |
| [06-documentacao.md](06-documentacao.md)                             | README, CHANGELOG, licença e ADRs                     | Documentação               | Tiago          |
| [adr/](adr)                                                          | ADR 001 (prop-types) e ADR 002 (camada de services)   | Documentação               | Tiago          |

## Métricas antes × depois

Medido em `original` e em `main` com os commits `767a468` e `b3b49b3` (S10 e S05).

| Métrica                             | `original` | `main`              | Comando                                                                              |
| ----------------------------------- | ---------- | ------------------- | ------------------------------------------------------------------------------------ |
| Linhas JSX/JS em `src` (sem testes) | 985        | 1038                | `cloc src --include-lang=JSX,JavaScript --not-match-f='\.test\.' --exclude-dir=test` |
| Problemas do ESLint                 | 91         | 0                   | `npx eslint . --ext js,jsx`                                                          |
| Complexidade ciclomática máxima     | 5          | 4                   | ESLint `complexity`                                                                  |
| Maior função (linhas)               | 111        | 69                  | ESLint `max-lines-per-function`                                                      |
| Testes                              | 0          | 68 (20 arquivos)    | `npm test`                                                                           |
| Cobertura de linhas / branches      | 0% / 0%    | 80,1% / 95,3%       | `npm run test:coverage`                                                              |
| Arquivos com a URL da API           | 8          | 1 (`config/api.js`) | `git grep -l "localhost:5000" -- src`                                                |
| Smells eliminados                   | 0 / 15     | 15 / 15             | [01](01-analise-de-smells.md)                                                        |
| Defeitos corrigidos                 | 0 / 5      | 5 / 5               | [CHANGELOG](../CHANGELOG.md)                                                         |
