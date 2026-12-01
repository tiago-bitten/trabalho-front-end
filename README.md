# Sistema de Estoque e Vendas

Front-end em React para uma loja de ferramentas: cadastro de produtos e categorias, registro de vendas com baixa de estoque e painel de vendas por período.

Projeto refatorado na disciplina **Clean Code (SATC, 2026.2)** pelo Grupo I. A versão de partida está congelada na branch [`original`](https://github.com/tiago-bitten/trabalho-front-end/tree/original) (tag `v0.0.0-original`).

## Stack

| Camada       | Tecnologia                                             |
| ------------ | ------------------------------------------------------ |
| UI           | React 18, React Router 6, Recharts                     |
| Build        | Vite 5                                                 |
| API simulada | json-server (`db.json`, porta 5000)                    |
| Qualidade    | ESLint 8, Prettier 3, Husky, lint-staged, commitlint   |
| Testes       | Vitest, Testing Library, jsdom, cobertura v8           |
| CI           | GitHub Actions (`lint`, `commitlint`, `test`, `build`) |

## Como rodar

Requisito: Node.js 20 ou superior.

```bash
npm install
npm run server   # API em http://localhost:5000
npm run dev      # app em http://localhost:5173
```

Login de teste: `tiago@gmail.com` / `123` (em `db.json`).

## Scripts

| Script                            | O que faz                                        |
| --------------------------------- | ------------------------------------------------ |
| `npm run dev`                     | Servidor de desenvolvimento                      |
| `npm run build`                   | Build de produção em `dist/`                     |
| `npm run server`                  | json-server com `db.json`                        |
| `npm run lint`                    | ESLint em todo o projeto                         |
| `npm run format` / `format:check` | Prettier (escreve / só confere)                  |
| `npm test`                        | Testes uma vez                                   |
| `npm run test:coverage`           | Testes com relatório de cobertura em `coverage/` |

## Estrutura

```
src/
├── pages/       telas (rotas)
├── components/  componentes visuais
├── hooks/       estado reutilizável (formulários, modais, recarga, dados de vendas)
├── domain/      regras puras (período, métricas, estoque, dinheiro)
├── services/    acesso à API (apiClient + um service por recurso)
├── contexts/    sessão do usuário
└── config/      URL da API
```

## Documentação

- [`CHANGELOG.md`](CHANGELOG.md)
- [`docs/`](docs/README.md): smells, testes, ferramentas, arquitetura, repositório e documentação
- [`docs/adr/`](docs/adr): decisões de arquitetura

## Grupo I

| Integrante                    |
| ----------------------------- |
| Isabelle Luiz Feltrin         |
| Tiago Silveira de Bittencourt |
| Vanessa Feliciano Ugioni      |

## Licença

[MIT](LICENSE)
