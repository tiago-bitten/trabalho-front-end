# 04 — Arquitetura e dependências

## Antes (`original`)

```mermaid
flowchart TD
    main[main.jsx] --> App
    main --> AuthProvider1[AuthProvider duplicado]
    App --> AuthContext
    App --> pages[pages/*]
    pages --> components[components/*]
    pages -- "fetch + const URL" --> API[(json-server)]
    components -- "fetch + const URL" --> API
    components --> AuthContext
```

| Problema                                 | Onde                                                     |
| ---------------------------------------- | -------------------------------------------------------- |
| Tela e componente falam direto com a API | 18 chamadas `fetch` em 8 arquivos                        |
| Regra de negócio dentro do componente    | período, métricas e estoque em `SalesList` e `SalesForm` |
| Nada testável sem React                  | nenhuma função pura exportada                            |

## Depois (`main`)

```mermaid
flowchart TD
    main[main.jsx] --> App
    App --> AuthContext
    App --> pages
    subgraph UI
        pages[pages/*] --> components[components/*]
        pages --> hooks[hooks/*]
        components --> hooks
    end
    pages --> domain[domain/*]
    components --> domain
    pages --> services[services/*]
    components --> services
    services --> apiClient[services/apiClient]
    apiClient --> config[config/api]
    apiClient --> API[(json-server)]
```

## Direção das dependências

`pages` → `components` → `hooks` → `services` → `apiClient` → `config`; `domain` não depende de nada.

| Camada        | Depende de              | Não depende de       |
| ------------- | ----------------------- | -------------------- |
| `domain/`     | —                       | React, services, API |
| `services/`   | `apiClient`, `uuid`     | React, componentes   |
| `hooks/`      | React, domain           | componentes, páginas |
| `components/` | hooks, services, domain | páginas              |
| `pages/`      | todas as anteriores     | —                    |

Sem dependências circulares (`npx madge --circular --extensions js,jsx src`).

## Fan-in e fan-out (módulos principais)

| Módulo                   | Fan-in (quem usa) | Fan-out (o que usa, sem CSS) |
| ------------------------ | ----------------- | ---------------------------- |
| `services/apiClient.js`  | 4                 | 1                            |
| `components/Button.jsx`  | 12                | 0                            |
| `domain/period.js`       | 2                 | 0                            |
| `domain/money.js`        | 3                 | 0                            |
| `domain/salesMetrics.js` | 2                 | 0                            |
| `hooks/useEntityForm.js` | 2                 | 1                            |
| `pages/SalesList.jsx`    | 1                 | 15                           |
| `hooks/useSalesData.js`  | 1                 | 1                            |

## Evidências

- `npx madge --extensions js,jsx --image grafo.svg src/main.jsx`
- `npx madge --circular --extensions js,jsx src`
- [ADR 002](adr/002-camada-de-servicos.md)

## Roteiro de 1 minuto

1. (20 s) Antes, toda tela fazia `fetch` com a URL copiada.
2. (25 s) Agora a dependência tem uma direção só: UI → hooks → services → apiClient. As regras ficam em `domain/`, sem React.
3. (15 s) Sem ciclos; `domain` e `services` são testados sem renderizar tela.
