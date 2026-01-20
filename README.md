# API REST - Seleções

API REST simples para cadastro e gerenciamento de seleções (CRUD), construída com Node.js, Express e MySQL. Ideal para estudos de rotas, controllers, repositories e integração com banco de dados.

## Sumário
- [Visão geral](#visão-geral)
- [Stack](#stack)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Requisitos](#requisitos)
- [Configuração do banco](#configuração-do-banco)
- [Instalação](#instalação)
- [Execução](#execução)
- [Rotas da API](#rotas-da-api)
- [Exemplos de requisição](#exemplos-de-requisição)
- [Troubleshooting](#troubleshooting)
- [Licença](#licença)

## Visão geral
Esta API expõe endpoints para listar, criar, atualizar e remover seleções. O projeto segue um padrão simples de camadas com `Controller` e `Repository`.

## Stack
- Node.js (ES Modules)
- Express: https://expressjs.com
- MySQL (driver): https://www.npmjs.com/package/mysql
- Nodemon: https://nodemon.io

## Estrutura do projeto
```
src/
  app.js
  routes.js
  server.js
  app/
    controllers/
      SelecaoController.js
    repositories/
      SelecaoRepository.js
    database/
      conexao.js
```

## Requisitos
- Node.js 18+ (recomendado)
- MySQL 5.7+ ou 8+

## Configuração do banco
A conexão está definida em `src/app/database/conexao.js`. Por padrão:
- host: `localhost`
- porta: `3306`
- usuário: `root`
- senha: `root`
- banco: `bdcopa`

Crie o banco e a tabela `selecoes`. Exemplo mínimo (ajuste os campos conforme sua necessidade):

```sql
CREATE DATABASE IF NOT EXISTS bdcopa;
USE bdcopa;

CREATE TABLE IF NOT EXISTS selecoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  grupo VARCHAR(1) NOT NULL
);
```

## Instalação
```bash
npm install
```

## Execução
```bash
npm run dev
```
A API iniciará em: http://localhost:3000

## Rotas da API
| Método | Rota | Descrição |
|---|---|---|
| GET | `/selecoes` | Lista todas as seleções |
| GET | `/selecoes/:id` | Busca seleção por id |
| POST | `/selecoes` | Cria uma seleção |
| PUT | `/selecoes/:id` | Atualiza uma seleção |
| DELETE | `/selecoes/:id` | Remove uma seleção |

## Exemplos de requisição
### Criar seleção
```bash
curl -X POST http://localhost:3000/selecoes \
  -H "Content-Type: application/json" \
  -d '{"nome":"Brasil","grupo":"G"}'
```

### Listar seleções
```bash
curl http://localhost:3000/selecoes
```

### Buscar por id
```bash
curl http://localhost:3000/selecoes/1
```

### Atualizar seleção
```bash
curl -X PUT http://localhost:3000/selecoes/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Brasil","grupo":"G"}'
```

### Remover seleção
```bash
curl -X DELETE http://localhost:3000/selecoes/1
```

## Troubleshooting
- **Erro de conexão com MySQL**: verifique host, porta, usuário e senha em `src/app/database/conexao.js`.
- **Tabela não encontrada**: confirme a criação da tabela `selecoes`.
- **Porta 3000 em uso**: defina `PORT` via variável de ambiente.

## Licença
ISC
