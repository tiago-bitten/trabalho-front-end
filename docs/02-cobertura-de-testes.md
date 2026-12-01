# 02 — Cobertura de testes

## Configuração

| Item           | Valor                                                                           |
| -------------- | ------------------------------------------------------------------------------- |
| Framework      | Vitest 2.1 + Testing Library (React 16, user-event 14)                          |
| Ambiente       | jsdom                                                                           |
| Cobertura      | `@vitest/coverage-v8`, relatório `text`, `html` e `json-summary`                |
| Mínimo exigido | 70% de linhas e de branches (`vite.config.js`); abaixo disso o job `test` falha |
| API nos testes | `fetch` substituído por `src/test/mockFetch.js` (respostas por rota)            |
| Comandos       | `npm test` · `npm run test:coverage`                                            |

## Números

| Métrica           | `original` | `main` |
| ----------------- | ---------- | ------ |
| Arquivos de teste | 0          | 20     |
| Testes            | 0          | 68     |
| Linhas            | 0%         | 80,1%  |
| Branches          | 0%         | 95,3%  |
| Funções           | 0%         | 92,0%  |

| Pasta         | Linhas |
| ------------- | ------ |
| `domain/`     | 100%   |
| `services/`   | 100%   |
| `hooks/`      | 100%   |
| `contexts/`   | 100%   |
| `components/` | 78,8%  |
| `pages/`      | 75,6%  |

## Teste × refatoração

| Teste                                                                                                                  | Entrou em            | Protege              |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------- | -------------------- |
| `components/SalesForm.test.jsx`                                                                                        | #3 (caracterização)  | #6, #8               |
| `components/ProductForm.test.jsx`, `components/CategoryForm.test.jsx`                                                  | #3                   | #6, #9               |
| `pages/SalesList.test.jsx`                                                                                             | #3                   | #6, #7, #10          |
| `pages/ProductList.test.jsx`, `pages/CategoryList.test.jsx`                                                            | #3                   | #6, #11, #13         |
| `pages/Login.test.jsx`, `contexts/AuthContext.test.jsx`, `services/userService.test.js`, `hooks/useFormFields.test.js` | #3                   | #1, #6               |
| `services/apiClient.test.js`                                                                                           | #6                   | #6                   |
| `domain/period.test.js`, `domain/salesMetrics.test.js`                                                                 | #7                   | #7, #10, #12         |
| `domain/stock.test.js`                                                                                                 | #8                   | #8                   |
| `hooks/useEntityForm.test.js`                                                                                          | #9                   | #9                   |
| `components/Button.test.jsx`, `hooks/useCrudModal.test.js`                                                             | #11                  | #11                  |
| `components/SalesTableRow.test.jsx`                                                                                    | #12                  | #12, `767a468`       |
| `hooks/useSalesData.test.js`, `domain/money.test.js`                                                                   | `767a468`, `b3b49b3` | `767a468`, `b3b49b3` |

Os testes de caracterização entraram antes das refatorações. Cada defeito corrigido ganhou um teste próprio: B1 em #12, B2 em #7, B3 em #8, B4 em #11 e B5 em #13.

## O que não é coberto

| Arquivo                                                                  | Motivo                                                      |
| ------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `App.jsx`, `main.jsx`                                                    | Só ligam as rotas e o provider                              |
| `components/Header.jsx`                                                  | Só navegação; testado à mão                                 |
| `components/SalesFilters.jsx`, `SalesCharts.jsx`, `CategoryPieChart.jsx` | Sem teste próprio; o Recharts não desenha no jsdom          |
| `pages/Register.jsx`                                                     | Fluxo igual ao do Login, que já é coberto via `userService` |

## Evidências

- `npm run test:coverage` (resumo no job `test` do CI e artefato `cobertura`)
- `coverage/index.html`

## Roteiro de 1 minuto

1. (15 s) Vitest + Testing Library; começamos com 0 testes e terminamos com 68.
2. (20 s) Os testes de caracterização entraram antes de refatorar e travam o comportamento.
3. (15 s) 80% das linhas e 95% dos branches; `domain`, `services` e `hooks` estão em 100%.
4. (10 s) Cada defeito corrigido ganhou um teste que falha sem a correção.
