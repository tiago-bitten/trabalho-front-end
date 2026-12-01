# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versionamento [SemVer](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-01

### Added

- Prettier, Husky, lint-staged e commitlint (`pre-commit` e `commit-msg`) (#2).
- Regras `complexity` (6) e `max-lines-per-function` (80) no ESLint (#2).
- Template de pull request e licença MIT (#2).
- Vitest, Testing Library e cobertura v8, com testes de caracterização (#3).
- Pipeline de CI com `lint`, `commitlint`, `test` e `build` (#5).
- `services/apiClient` e services de produtos, categorias, vendas e usuários (#6).
- `domain/period`, `domain/salesMetrics` (#7) e `domain/stock` (#8).
- Hooks `useEntityForm` (#9), `useCrudModal` (#11), `useReload` (#13) e `useSalesData` (`b3b49b3`).
- `domain/money` com `formatCurrency` (`767a468`).
- Componente `CategoryPieChart` (#10).
- `docs/` e ADRs 001 e 002 (#14).

### Changed

- Componentes deixam de chamar `fetch` e passam a usar os services (#6).
- `SalesList` deriva total e gráficos com `useMemo` (#7) e carrega os dados por `useSalesData` (`b3b49b3`).
- Valores em reais formatados por `formatCurrency` nas 3 telas (`767a468`).
- `SalesForm` valida com cláusulas de guarda e não muta mais o produto (#8).
- `ProductForm` e `CategoryForm` usam `useEntityForm` (#9).
- `SalesFilters` recebe `period` e `onPeriodChange` no lugar de 4 props (#10).
- `Button` troca `type` por `variant` (classe) e `htmlType` (padrão `button`) (#11).
- `ReactDOM.render` trocado por `createRoot` (#4).

### Fixed

- Gráficos por categoria vazios no primeiro carregamento — B2 (#7).
- `TypeError` ao registrar venda sem produto escolhido — B3 (#8).
- "Novo produto" abria o último produto editado — B4 (#11).
- Coluna "Valor unitário" mostrava o total da venda — B1 (#12).
- Listas não atualizavam depois de salvar no modal — B5 (#13).
- Recarregar a página (F5) numa tela logada voltava para o login: a sessão agora é lida no primeiro render.

### Removed

- 21 imports de `React` sem uso, a variável `isAuthenticated` sem uso e o `AuthProvider` duplicado em `main.jsx` (#4).
- As constantes `URL` duplicadas nos componentes (#6).

## [0.0.0] - 2024-06-25

Versão original, preservada na branch `original` e na tag `v0.0.0-original`.

[1.0.0]: https://github.com/tiago-bitten/trabalho-front-end/compare/v0.0.0-original...main
[0.0.0]: https://github.com/tiago-bitten/trabalho-front-end/tree/v0.0.0-original
