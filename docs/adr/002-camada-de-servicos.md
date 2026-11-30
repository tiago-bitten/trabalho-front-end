# ADR 002 — Camada de services e de domínio

- **Situação:** aceita
- **Data:** 2026-11-30

## Contexto

No `original`, cada componente montava a URL, chamava `fetch`, tratava a resposta e aplicava a regra de negócio. Eram 18 chamadas `fetch` em 8 arquivos, com a URL copiada em todos eles (S01, S02, S13).

## Decisão

| Pasta                          | Responsabilidade                               | Regra                                               |
| ------------------------------ | ---------------------------------------------- | --------------------------------------------------- |
| `services/apiClient.js`        | URL base, cabeçalhos, JSON e erro (`ApiError`) | Único lugar que chama `fetch`                       |
| `services/<recurso>Service.js` | Endpoints de um recurso                        | Só usa o `apiClient`                                |
| `domain/`                      | Regras puras (período, métricas, estoque)      | Sem React e sem API                                 |
| `hooks/`                       | Estado de tela reutilizável                    | Recebe os services por parâmetro; não chama `fetch` |

## Consequências

| +                                                    | −                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| Trocar a API ou a URL mexe em 1 arquivo              | Mais arquivos no projeto                                     |
| `domain/` e `services/` testados sem renderizar tela | Quem chega precisa conhecer as camadas (descritas no README) |
| Erro HTTP padronizado                                | —                                                            |
