<div align="center">

  <img src="https://upload.wikimedia.org/wikipedia/en/b/bf/UEFA_Champions_League_logo_2.svg" alt="Champions League Logo" height="150">

  <h1 align="center"><strong>Champions League API</strong></h1>
  <p align="center">
    API RESTful desenvolvida com <b>Node.js</b> e <b>Express</b> para consulta e gerenciamento de <b>jogadores</b> e <b>clubes</b> da UEFA Champions League.<br>
    Projeto desenvolvido durante o <b>Bootcamp Node.JS</b> da <a href="https://www.dio.me/">DIO</a>.
  </p>

</div>

<br />

<div align="center">

  [![TypeScript version][ts-badge]][typescript]
  [![Node.js version][nodejs-badge]][nodejs]
  [![Express version][express-badge]][express]

</div>

---

## 📋 Sobre o Projeto

Esta API simula um backend para a UEFA Champions League, oferecendo endpoints para:

- Listar todos os **jogadores** cadastrados
- Buscar um **jogador por ID**
- **Criar**, **atualizar** e **deletar** jogadores
- Listar todos os **clubes** participantes

A aplicação segue a arquitetura em camadas (**Controller → Service → Repository**), com uso de modelos TypeScript fortemente tipados.

---

## 🚀 Tecnologias

### 📦 Dependências

| Pacote | Descrição |
|---|---|
| [express](https://www.npmjs.com/package/express) | Framework web minimalista para Node.js |
| [typescript](https://www.npmjs.com/package/typescript) | Superset tipado do JavaScript |
| [tsx](https://www.npmjs.com/package/tsx) | Executa TypeScript diretamente no Node.js |
| [tsup](https://www.npmjs.com/package/tsup) | Bundler TypeScript com zero configuração |
| [nodemon](https://www.npmjs.com/package/nodemon) | Reinicia o servidor automaticamente ao detectar mudanças |
| [@types/express](https://www.npmjs.com/package/@types/express) | Tipagens para o Express |
| [@types/node](https://www.npmjs.com/package/@types/node) | Tipagens para as APIs do Node.js |

### 📄 Arquivos de Configuração

| Arquivo | Descrição |
|---|---|
| `.gitignore` | Ignora `node_modules` e outros arquivos desnecessários |
| `.env` | Variáveis de ambiente (ex.: `PORT`) |
| `tsconfig.json` | Configurações do compilador TypeScript |

---

## 🗂️ Estrutura do Projeto

```
src/
├── app.ts                  # Configuração do Express e middlewares
├── server.ts               # Inicialização do servidor
├── routes.ts               # Definição de todas as rotas da API
├── controllers/
│   ├── players-controller.ts
│   └── clubs-controllers.ts
├── services/
│   ├── players-service.ts
│   └── clubs-service.ts
├── repositories/
│   ├── players-repository.ts
│   └── clubs-repository.ts
├── models/
│   ├── player-model.ts
│   ├── clubs-model.ts
│   ├── statistics-models.ts
│   └── http-statuscode-model.ts
├── utils/
│   ├── http-helper.ts      # Helpers para respostas HTTP padronizadas
│   └── status-code.ts      # Enumeração de status codes HTTP
└── data/
    └── clubs.json          # Base de dados local dos clubes
```

---

## 🛣️ Endpoints da API

Base URL: `http://localhost:{PORT}/api`

### 🧑‍⚽ Players

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/players` | Retorna todos os jogadores |
| `GET` | `/players/:id` | Retorna um jogador pelo ID |
| `POST` | `/players` | Cadastra um novo jogador |
| `PATCH` | `/players/:id` | Atualiza as estatísticas de um jogador |
| `DELETE` | `/players/:id` | Remove um jogador pelo ID |

#### Modelo de Jogador (`PlayerModel`)

```json
{
  "id": 1,
  "name": "Vinicius Junior",
  "club": "Real Madrid",
  "nationality": "Brasil",
  "position": "Atacante",
  "statistics": {
    "Overall": 90,
    "Pace": 95,
    "Shooting": 85,
    "Passing": 80,
    "Dribbling": 94,
    "Defending": 30,
    "Physical": 75
  }
}
```

### 🏟️ Clubs

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/clubs` | Retorna todos os clubes |

---

## ⚡ Scripts

| Script | Descrição |
|---|---|
| `npm run dist` | Compila os arquivos TypeScript para JavaScript na pasta `dist` |
| `npm run start:dev` | Inicia o servidor em modo de desenvolvimento carregando o `.env` |
| `npm run start:watch` | Inicia com **hot reload** — reinicia automaticamente ao salvar arquivos `.ts` |
| `npm run start:dist` | Compila e executa a versão de produção em `dist` |

---

## 👨‍💻 Como Usar

Você precisa ter instalado: [Git](https://git-scm.com), [Node.js v20+](https://nodejs.org/en/) e [NPM v10+](https://nodejs.org/en/).

```bash
# 1. Clone o repositório
$ git clone https://github.com/seu-usuario/champions-league-api

# 2. Acesse a pasta do projeto
$ cd champions-league-api

# 3. Instale as dependências
$ npm install

# 4. Configure as variáveis de ambiente
# Crie um arquivo .env na raiz com:
# PORT=3000

# 5. Inicie o servidor em modo de desenvolvimento
$ npm run start:watch
```

O servidor estará rodando em `http://localhost:3000`.

---

## 📬 Exemplo de Requisição

```bash
# Listar todos os jogadores
curl http://localhost:3000/api/players

# Buscar clube por ID
curl http://localhost:3000/api/players/1

# Criar um novo jogador
curl -X POST http://localhost:3000/api/players \
  -H "Content-Type: application/json" \
  -d '{"name":"Bellingham","club":"Real Madrid","nationality":"Inglaterra","position":"Meia","statistics":{"Overall":89,"Pace":78,"Shooting":85,"Passing":86,"Dribbling":88,"Defending":70,"Physical":80}}'
```

---

## 🏫 Bootcamp

Projeto desenvolvido como desafio final do **Bootcamp Node.JS** da [DIO (Digital Innovation One)](https://www.dio.me/).

---

[typescript]: https://www.typescriptlang.org/
[ts-badge]: https://img.shields.io/badge/TypeScript-5.4-3178C6.svg?style=flat&logo=typescript&logoColor=white
[nodejs-badge]: https://img.shields.io/badge/Node.js-%3E%3D%2020.0-339933.svg?style=flat&logo=node.js&logoColor=white
[nodejs]: https://nodejs.org/
[express-badge]: https://img.shields.io/badge/Express-5.x-000000.svg?style=flat&logo=express&logoColor=white
[express]: https://expressjs.com/
