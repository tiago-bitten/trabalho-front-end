# 05 — Repositório

## Branches

| Branch                          | Papel                                                         |
| ------------------------------- | ------------------------------------------------------------- |
| `original`                      | Código de partida (`906cb6c`, tag `v0.0.0-original`)          |
| `main`                          | Código refatorado; recebe mudanças só por PR com merge commit |
| `<integrante>/<tipo>-<assunto>` | Uma por PR                                                    |

## Pull requests

| PR                                                                | Branch                                   | Tipo     | Smells / defeitos      | Autor    | Aprovação           |
| ----------------------------------------------------------------- | ---------------------------------------- | -------- | ---------------------- | -------- | ------------------- |
| [#1](https://github.com/tiago-bitten/trabalho-front-end/pull/1)   | `refactor/clean-code-autenticacao`       | refactor | S02, S12 (usuários)    | Isabelle | —                   |
| [#2](https://github.com/tiago-bitten/trabalho-front-end/pull/2)   | `tiago/chore-ferramentas`                | chore    | —                      | Tiago    | Vanessa             |
| [#3](https://github.com/tiago-bitten/trabalho-front-end/pull/3)   | `vanessa/test-caracterizacao`            | test     | —                      | Vanessa  | —                   |
| [#4](https://github.com/tiago-bitten/trabalho-front-end/pull/4)   | `vanessa/refact-codigo-morto`            | refactor | S11                    | Tiago    | —                   |
| [#5](https://github.com/tiago-bitten/trabalho-front-end/pull/5)   | `isabelle/ci-pipeline`                   | ci       | —                      | Isabelle | Vanessa             |
| [#6](https://github.com/tiago-bitten/trabalho-front-end/pull/6)   | `tiago/refact-cliente-api`               | refactor | S01, S02               | Tiago    | Isabelle            |
| [#7](https://github.com/tiago-bitten/trabalho-front-end/pull/7)   | `isabelle/refact-metricas-vendas-local`  | refactor | S03, S05, S13, S15, B2 | Isabelle | —                   |
| [#8](https://github.com/tiago-bitten/trabalho-front-end/pull/8)   | `vanessa/refact-formulario-venda`        | refactor | S04, S13, S14, B3      | Vanessa  | —                   |
| [#9](https://github.com/tiago-bitten/trabalho-front-end/pull/9)   | `tiago/refact-formularios-entidade`      | refactor | S07, S12               | Tiago    | —                   |
| [#10](https://github.com/tiago-bitten/trabalho-front-end/pull/10) | `isabelle/refact-periodo-graficos-local` | refactor | S09, S12               | Isabelle | —                   |
| [#11](https://github.com/tiago-bitten/trabalho-front-end/pull/11) | `vanessa/refact-botao-modal`             | refactor | S06, S08, B4           | Vanessa  | Isabelle            |
| [#12](https://github.com/tiago-bitten/trabalho-front-end/pull/12) | `isabelle/fix-valor-unitario-local`      | fix      | B1                     | Isabelle | —                   |
| [#13](https://github.com/tiago-bitten/trabalho-front-end/pull/13) | `tiago/fix-atualizar-listas`             | fix      | B5                     | Tiago    | Isabelle (pendente) |
| [#14](https://github.com/tiago-bitten/trabalho-front-end/pull/14) | `tiago/docs-documentacao-final`          | docs     | —                      | Tiago    | Vanessa (pendente)  |

Situação em 01/12/2026, antes do merge de #13 e #14.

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

| Desvio                                                      | Impacto                                                |
| ----------------------------------------------------------- | ------------------------------------------------------ |
| `main` e `original` sem regra de proteção                   | PRs puderam ser mergeados sem aprovação                |
| #1, #3, #4, #7, #8, #9, #10 e #12 mergeados sem aprovação   | Não contam como PR revisado                            |
| #3 mergeado em `vanessa/refact-codigo-morto`, não na `main` | Entrou na `main` junto com o #4                        |
| Nenhum review com comentário em linha até #12               | A regra do comentário substantivo vale a partir de #13 |

## Evidências

```bash
git log --oneline --graph original..main
git shortlog -sn original..main
```

- Aba **Pull requests** (fechados) e aba **Actions**

## Roteiro de 1 minuto

1. (15 s) `original` congelada e `main` alimentada só por PR: são 14 PRs, todos com merge commit.
2. (25 s) Abrir um PR: template preenchido, CI com 4 checks verdes.
3. (20 s) `git log --graph` mostra 1 merge por refatoração, e o `shortlog` mostra os 3 integrantes.
