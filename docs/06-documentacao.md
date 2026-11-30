# 06 — Documentação

| Documento                                                                 | Conteúdo                                                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| [`README.md`](../README.md)                                               | O que é, stack, como rodar, scripts, estrutura, grupo e licença                                        |
| [`CHANGELOG.md`](../CHANGELOG.md)                                         | Formato Keep a Changelog; versão 1.0.0 com _Added_, _Changed_, _Fixed_ e _Removed_, cada item com o PR |
| [`LICENSE`](../LICENSE)                                                   | MIT                                                                                                    |
| [`docs/`](README.md)                                                      | 6 documentos da apresentação + métricas antes × depois                                                 |
| [`docs/adr/`](adr)                                                        | Decisões de arquitetura                                                                                |
| [`.github/pull_request_template.md`](../.github/pull_request_template.md) | Checklist do PR                                                                                        |

## Instalação e execução

```bash
npm install
npm run server
npm run dev
```

## Licença

| Escolha | Motivo                                          |
| ------- | ----------------------------------------------- |
| MIT     | Projeto acadêmico; permite reuso com atribuição |

## ADRs

| ADR                                  | Decisão                                              | Situação |
| ------------------------------------ | ---------------------------------------------------- | -------- |
| [001](adr/001-prop-types.md)         | Desligar `react/prop-types`                          | Aceita   |
| [002](adr/002-camada-de-servicos.md) | Acesso à API só por `services/`, regras em `domain/` | Aceita   |

## Evidências

- `README.md` renderizado na página do repositório
- `CHANGELOG.md` → seção _Fixed_ com B1–B5

## Roteiro de 1 minuto

1. (20 s) O README mostra como rodar o projeto em 3 comandos.
2. (20 s) O CHANGELOG lista o que mudou, com o número do PR, e os 5 defeitos corrigidos.
3. (20 s) Os 2 ADRs explicam por que desligamos o prop-types e por que criamos a camada de services.
