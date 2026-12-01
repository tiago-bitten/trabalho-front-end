# 01 — Análise de smells

A coluna "Onde estava" refere-se ao commit [`906cb6c`](https://github.com/tiago-bitten/trabalho-front-end/tree/906cb6c), que é a branch `original`.

## Catálogo e situação

| ID  | Smell                                          | Categoria              | Onde estava                                                      | PR            | Técnica (Tópico 11)                                                                       | Situação |
| --- | ---------------------------------------------- | ---------------------- | ---------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------- | -------- |
| S01 | Código Duplicado (`fetch`)                     | Dispensáveis           | 18 chamadas `fetch` em 8 arquivos                                | #6            | Extrair Classe, Mover Método                                                              | ✅       |
| S02 | Cirurgia de Espingarda                         | Impedidores de mudança | `const URL` em 8 arquivos                                        | #1, #6        | Extrair Classe, Substituir Número Mágico por Constante Simbólica                          | ✅       |
| S03 | Classe Grande                                  | Inchaços               | `SalesList.jsx:11-108`                                           | #7            | Extrair Método, Mover Método                                                              | ✅       |
| S04 | Método Longo                                   | Inchaços               | `SalesForm.jsx:34-72`                                            | #8            | Substituir Condicional Aninhada por Cláusulas de Guarda, Extrair Método                   | ✅       |
| S05 | Mudança Divergente                             | Impedidores de mudança | `SalesList.jsx:26-86`                                            | #7, `b3b49b3` | Mover Método, Extrair Classe (hook `useSalesData`)                                        | ✅       |
| S06 | Campo Temporário                               | Abusos de OO           | `ProductList.jsx:16-17`                                          | #11           | Extrair Classe (hook `useCrudModal`)                                                      | ✅       |
| S07 | Instruções Switch                              | Abusos de OO           | `ProductForm.jsx:55-56`, `CategoryForm.jsx:32-33`                | #9            | Extrair Superclasse (hook `useEntityForm`), Consolidar Fragmentos Condicionais Duplicados | ✅       |
| S08 | Classes Alternativas com Interfaces Diferentes | Abusos de OO           | `Button.jsx:4-6`, `ProductTableRow.jsx:13-14`, `Header.jsx:38`   | #11           | Renomear Método, Remover Parâmetro                                                        | ✅       |
| S09 | Aglomerado de Dados                            | Inchaços               | `SalesList.jsx:91-96`, `SalesFilters.jsx:5`                      | #10           | Introduzir Objeto Parâmetro                                                               | ✅       |
| S10 | Obsessão por Primitivos                        | Inchaços               | `R$` + `toFixed` em 3 telas                                      | `767a468`     | Extrair Método (`formatCurrency` em `domain/money.js`)                                    | ✅       |
| S11 | Código Morto                                   | Dispensáveis           | `main.jsx:4-9`, `SalesForm.jsx:14`, 21 imports                   | #4            | Remover Código Morto                                                                      | ✅       |
| S12 | Código Duplicado (gráficos e handlers)         | Dispensáveis           | `SalesCharts.jsx:13-35`, `ProductForm.jsx:32-50`, `Register.jsx` | #1, #9, #10   | Parametrizar Método                                                                       | ✅       |
| S13 | Inveja de Recursos                             | Acopladores            | `SalesForm.jsx:36-62`, `SalesList.jsx:70-86`                     | #7, #8        | Mover Método                                                                              | ✅       |
| S14 | Intimidade Inapropriada                        | Acopladores            | `SalesForm.jsx:55-61` (`product.stock -= quantity`)              | #8            | Encapsular Campo (cópia em `decreaseStock`)                                               | ✅       |
| S15 | Cadeia de Mensagens                            | Acopladores            | `SalesList.jsx:17-18`                                            | #7            | Ocultar Delegação (`currentMonthPeriod`)                                                  | ✅       |

**Resultado:** 15 de 15 smells eliminados, cobrindo as 5 categorias. Foram usados 6 grupos do catálogo: Composição de métodos, Movimentação de recursos, Organização de dados, Simplificação de condicionais, Simplificação de chamadas e Generalização.

## Top 5: antes e depois

### S03 + S13 — `SalesList` com tudo dentro (#7)

| Antes                                                                                             | Depois                                                                                                                        |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 9 `useState`, filtro de período, 2 agregações e render no mesmo componente (110 linhas)           | `isWithinPeriod`, `calculateTotalSales` e `calculateSalesByCategory` em `domain/`; total e gráficos com `useMemo` (85 linhas) |
| `calculateSalesByCategory` lia `products` e `categories` antigos e os gráficos vinham vazios (B2) | Gráficos derivados do estado atual                                                                                            |

Teste: `domain/salesMetrics.test.js`, `domain/period.test.js`, `pages/SalesList.test.jsx`.

### S04 + S14 — `SalesForm.handleSubmit` (#8)

```js
// antes
if (product && Number(product.stock) >= Number(quantity)) {
    ... if (response.ok) { product.stock -= quantity; ... } else { ... }
} else {
    alert(`... ${product.stock} ...`); // TypeError quando product é undefined (B3)
}

// depois
if (!product) { alert(NO_PRODUCT_MESSAGE); return; }
if (!hasEnoughStock(product, quantity)) { alert(outOfStockMessage(product, quantity)); return; }
await registerSale(product); // decreaseStock devolve uma cópia
```

Teste: `domain/stock.test.js`, `components/SalesForm.test.jsx`.

### S01 + S02 — `fetch` e URL espalhados (#6)

| Antes                                                                   | Depois                                                                                                                   |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 18 chamadas `fetch` + `response.json()` em 8 arquivos; `const URL` em 8 | `services/apiClient.js` (`get`, `post`, `put`, `remove`, `ApiError`) e um service por recurso; URL só em `config/api.js` |

Teste: `services/apiClient.test.js`.

### S07 — decisão PUT/POST repetida (#9)

| Antes                                                                      | Depois                                                           |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `method = id ? 'PUT' : 'POST'` e `url = id ? ... : ...` em cada formulário | `useEntityForm(api, id, emptyValues).save()` decide num lugar só |

Teste: `hooks/useEntityForm.test.js`, `components/ProductForm.test.jsx`, `components/CategoryForm.test.jsx`.

### S06 + S08 — modais e botões (#11)

| Antes                                                                        | Depois                                           |
| ---------------------------------------------------------------------------- | ------------------------------------------------ |
| `editProductId` nunca era limpo e "Novo produto" abria o último editado (B4) | `useCrudModal().open()` abre com `recordId` nulo |
| `Button type="submit"` virava classe CSS; 4 `<button>` crus                  | `Button variant htmlType`; um componente só      |

Teste: `hooks/useCrudModal.test.js`, `components/Button.test.jsx`, `pages/ProductList.test.jsx`.

### S05 + S10 — carga da tela de vendas e dinheiro (`767a468`, `b3b49b3`)

| Antes                                                                              | Depois                                                                 |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `SalesList` buscava os 4 recursos em sequência e filtrava o período (`fetchData`)  | Hook `useSalesData(api, period, version)` carrega em paralelo e filtra |
| `R$` + `toFixed` montado à mão em `SalesList`, `SalesTableRow` e `ProductTableRow` | `formatCurrency` em `domain/money.js`, usado nas 3 telas               |

Teste: `hooks/useSalesData.test.js`, `domain/money.test.js`, `pages/SalesList.test.jsx`.

## Evidências

- `git diff original..main -- src/pages/SalesList.jsx src/components/SalesForm.jsx`
- `npx eslint . --ext js,jsx` → 0 problemas (antes eram 91)
- `git log --oneline --merges original..main`

## Roteiro de 1 minuto

1. (10 s) 15 smells nas 5 categorias, todos eliminados.
2. (25 s) `SalesList`: 110 → 85 linhas, métricas em `domain/`, e isso também corrigiu o B2.
3. (20 s) `SalesForm`: guardas no lugar do `if` aninhado, sem mutar o produto, e isso também corrigiu o B3.
4. (5 s) Por último, a carga de dados saiu da `SalesList` (`useSalesData`) e o dinheiro ganhou `formatCurrency`.
