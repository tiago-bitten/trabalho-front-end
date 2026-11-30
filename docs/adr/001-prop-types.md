# ADR 001 — Desligar a regra `react/prop-types`

- **Situação:** aceita
- **Data:** 2026-11-30

## Contexto

No `original`, 66 dos 91 problemas do ESLint eram `react/prop-types`. O projeto não usa TypeScript nem PropTypes, e o PropTypes foi removido do React 19.

## Decisão

Desligar `react/prop-types` em `.eslintrc.cjs`. O contrato dos componentes fica coberto pelos testes.

## Consequências

| +                                         | −                                                             |
| ----------------------------------------- | ------------------------------------------------------------- |
| O lint passa a mostrar só problemas reais | Sem checagem de tipo das props em tempo de execução           |
| Sem dependência descontinuada             | Uma migração para TypeScript continua sendo um passo separado |
