# 05 — Repositório

## Branches

| Branch                          | Papel                                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `original`                      | Código de partida (`906cb6c`, tag `v0.0.0-original`), travada em 01/12/2026                                        |
| `main`                          | Código refatorado; desde 01/12/2026 só recebe mudanças por PR com os 4 checks verdes (aprovação não é obrigatória) |
| `<integrante>/<tipo>-<assunto>` | Uma por PR                                                                                                         |

## Pull requests

| PR                                                                | Branch                                   | Tipo     | Smells / defeitos      | Autor    | Aprovação |
| ----------------------------------------------------------------- | ---------------------------------------- | -------- | ---------------------- | -------- | --------- |
| [#1](https://github.com/tiago-bitten/trabalho-front-end/pull/1)   | `refactor/clean-code-autenticacao`       | refactor | S02, S12 (usuários)    | Isabelle | —         |
| [#2](https://github.com/tiago-bitten/trabalho-front-end/pull/2)   | `tiago/chore-ferramentas`                | chore    | —                      | Tiago    | Vanessa   |
| [#3](https://github.com/tiago-bitten/trabalho-front-end/pull/3)   | `vanessa/test-caracterizacao`            | test     | —                      | Vanessa  | —         |
| [#4](https://github.com/tiago-bitten/trabalho-front-end/pull/4)   | `vanessa/refact-codigo-morto`            | refactor | S11                    | Tiago    | —         |
| [#5](https://github.com/tiago-bitten/trabalho-front-end/pull/5)   | `isabelle/ci-pipeline`                   | ci       | —                      | Isabelle | Vanessa   |
| [#6](https://github.com/tiago-bitten/trabalho-front-end/pull/6)   | `tiago/refact-cliente-api`               | refactor | S01, S02               | Tiago    | Isabelle  |
| [#7](https://github.com/tiago-bitten/trabalho-front-end/pull/7)   | `isabelle/refact-metricas-vendas-local`  | refactor | S03, S05, S13, S15, B2 | Isabelle | —         |
| [#8](https://github.com/tiago-bitten/trabalho-front-end/pull/8)   | `vanessa/refact-formulario-venda`        | refactor | S04, S13, S14, B3      | Vanessa  | —         |
| [#9](https://github.com/tiago-bitten/trabalho-front-end/pull/9)   | `tiago/refact-formularios-entidade`      | refactor | S07, S12               | Tiago    | —         |
| [#10](https://github.com/tiago-bitten/trabalho-front-end/pull/10) | `isabelle/refact-periodo-graficos-local` | refactor | S09, S12               | Isabelle | —         |
| [#11](https://github.com/tiago-bitten/trabalho-front-end/pull/11) | `vanessa/refact-botao-modal`             | refactor | S06, S08, B4           | Vanessa  | Isabelle  |
| [#12](https://github.com/tiago-bitten/trabalho-front-end/pull/12) | `isabelle/fix-valor-unitario-local`      | fix      | B1                     | Isabelle | —         |
| [#13](https://github.com/tiago-bitten/trabalho-front-end/pull/13) | `tiago/fix-atualizar-listas`             | fix      | B5                     | Tiago    | —         |
| [#14](https://github.com/tiago-bitten/trabalho-front-end/pull/14) | `tiago/docs-documentacao-final`          | docs     | —                      | Tiago    | —         |

Situação em 01/12/2026.

Commits que entraram direto na `main`, sem PR:

| Commit    | Mensagem                                                                |
| --------- | ----------------------------------------------------------------------- |
| `767a468` | refactor(domain): centraliza a formatação de dinheiro em formatCurrency |
| `b3b49b3` | refactor(hooks): extrai a carga da tela de vendas para useSalesData     |
| `7f5397a` | docs: atualiza smells e métricas com S05 e S10 resolvidos               |
| `98a990a` | docs: troca a referência ao PR #15 pelos commits de S05 e S10           |
| `f089897` | fix(auth): mantém a sessão ao recarregar a página                       |

| Integrante | PRs como autor           | Aprovações dadas |
| ---------- | ------------------------ | ---------------- |
| Isabelle   | #1, #5, #7, #10, #12     | #6, #11          |
| Tiago      | #2, #4, #6, #9, #13, #14 | —                |
| Vanessa    | #3, #8, #11              | #2, #5           |

## Review

| Regra                               | Como cumprir                                                                           |
| ----------------------------------- | -------------------------------------------------------------------------------------- |
| ≥ 1 aprovação de outro integrante   | Revisor marca _Approve_ antes do merge                                                 |
| ≥ 1 comentário substantivo          | Comentário em linha começando com `[bloqueante]` ou `[não bloqueante]`                 |
| Comentário resolvido antes do merge | Autor corrige ou responde; revisor marca _Resolve conversation_                        |
| Checklist                           | `.github/pull_request_template.md` (smell, técnica, teste, lint, cobertura, CHANGELOG) |

## CI e ganchos

| Onde           | O que valida                                                                                |
| -------------- | ------------------------------------------------------------------------------------------- |
| `pre-commit`   | ESLint + Prettier nos arquivos alterados                                                    |
| `commit-msg`   | Conventional Commits                                                                        |
| GitHub Actions | `lint` (ESLint + Prettier), `commitlint` (commits do PR), `test` (cobertura ≥ 70%), `build` |

## Desvios

| Desvio                                                              | Impacto                                                                           |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `main` e `original` sem proteção até 01/12/2026                     | PRs foram mergeados sem aprovação e houve commits direto na `main`                |
| #1, #3, #4, #7, #8, #9, #10, #12, #13 e #14 mergeados sem aprovação | Não contam como PR revisado                                                       |
| #3 mergeado em `vanessa/refact-codigo-morto`, não na `main`         | Entrou na `main` junto com o #4                                                   |
| Nenhum review com comentário em linha                               | A regra do comentário substantivo (bloqueante ou não bloqueante) não foi cumprida |
| Tiago não aprovou nenhum PR                                         | A regra de revisar ≥ 2 PRs foi cumprida só por Isabelle e Vanessa                 |
| 5 commits direto na `main` (`767a468` a `f089897`)                  | S05, S10, ajustes de docs e a correção do F5 entraram sem PR e sem review         |
| Nenhuma issue aberta                                                | O planejamento ficou no dossiê da Entrega 01, não em issues                       |

## Evidências

```bash
git log --oneline --graph original..main
git shortlog -sn original..main
```

- Aba **Pull requests** (fechados) e aba **Actions**

## Roteiro de 1 minuto

1. (15 s) `original` congelada; 14 PRs com merge commit e proteção da `main` ligada em 01/12. Os desvios estão na tabela acima.
2. (25 s) Abrir um PR: template preenchido, CI com 4 checks verdes.
3. (20 s) `git log --graph` mostra 1 merge por refatoração, e o `shortlog` mostra os 3 integrantes.
