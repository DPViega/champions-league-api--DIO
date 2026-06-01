<div align="center">

  <img src="https://imgs.search.brave.com/XcWv65y71SPa8jC_Q9TtWSk2WOKxfZZmxu_xPBSQKxg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jaXR5/LXBuZy5iLWNkbi5u/ZXQvdGh1bWJuYWls/L3RodW1ibmFpbF9w/dWJsaWMvdXBsb2Fk/cy9wcmV2aWV3L2hk/LXVlZmEtY2hhbXBp/b25zLWxlYWd1ZS13/aGl0ZS1sb2dvLXRy/YW5zcGFyZW50LWJh/Y2tncm91bmQtNzAx/NzUxNzEyMjQxNTM3/em8yZmd5c2pzYy5w/bmc_dj0yMDI2MDEx/NTE2" alt="Champions League Logo" height="150">

  <h1 align="center"><strong>Champions League API</strong></h1>
  <p align="center">
    A RESTful API built with <b>Node.js</b> and <b>Express</b> to manage and query <b>players</b> and <b>clubs</b> from the UEFA Champions League.<br>
    Developed as a final challenge of the <b>Node.JS Bootcamp</b> by <a href="https://www.dio.me/">DIO</a>.
  </p>

</div>

<br />

<div align="center">

  [![TypeScript version][ts-badge]][typescript]
  [![Node.js version][nodejs-badge]][nodejs]
  [![Express version][express-badge]][express]

</div>

---

## 📋 About

This API simulates a backend for the UEFA Champions League, providing endpoints to:

- List all registered **players**
- Fetch a **player by ID**
- **Create**, **update**, and **delete** players
- List all participating **clubs**

The application follows a layered architecture (**Controller → Service → Repository**) with strongly-typed TypeScript models.

---

## 🚀 Technologies

### 📦 Dependencies

| Package | Description |
|---|---|
| [express](https://www.npmjs.com/package/express) | Minimal and flexible Node.js web framework |
| [cors](https://www.npmjs.com/package/cors) | Middleware for enabling Cross-Origin Resource Sharing |
| [typescript](https://www.npmjs.com/package/typescript) | Typed superset of JavaScript |
| [tsx](https://www.npmjs.com/package/tsx) | Run TypeScript directly in Node.js |
| [tsup](https://www.npmjs.com/package/tsup) | Zero-config TypeScript bundler powered by esbuild |
| [nodemon](https://www.npmjs.com/package/nodemon) | Auto-restart the server on file changes |
| [@types/express](https://www.npmjs.com/package/@types/express) | Type definitions for Express |
| [@types/node](https://www.npmjs.com/package/@types/node) | Type definitions for Node.js APIs |

### 📄 Configuration Files

| File | Description |
|---|---|
| `.gitignore` | Excludes `node_modules`, `dist`, and other unnecessary files |
| `.env` | Environment variables (e.g., `PORT`) |
| `tsconfig.json` | TypeScript compiler options |

---

## 🗂️ Project Structure

```
src/
├── app.ts                  # Express setup and middlewares
├── server.ts               # Server initialization
├── routes.ts               # All API route definitions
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
│   ├── http-helper.ts      # Helpers for standardized HTTP responses
│   └── status-code.ts      # HTTP status code enumerations
└── data/
    └── clubs.json          # Local clubs database
```

---

## 🛣️ API Endpoints

Base URL: `http://localhost:{PORT}/api`

### 🧑‍⚽ Players

| Method | Route | Description |
|---|---|---|
| `GET` | `/players` | Returns all players |
| `GET` | `/players/:id` | Returns a player by ID |
| `POST` | `/players` | Creates a new player |
| `PATCH` | `/players/:id` | Updates a player's statistics |
| `DELETE` | `/players/:id` | Removes a player by ID |

#### Player Model (`PlayerModel`)

```json
{
  "id": 1,
  "name": "Vinicius Junior",
  "club": "Real Madrid",
  "nationality": "Brazil",
  "position": "Forward",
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

| Method | Route | Description |
|---|---|---|
| `GET` | `/clubs` | Returns all clubs |

---

## ⚡ Scripts

| Script | Description |
|---|---|
| `npm run dist` | Compiles TypeScript files to JavaScript in the `dist` folder |
| `npm run start:dev` | Starts the server in development mode loading variables from `.env` |
| `npm run start:watch` | Starts with **hot reload** — auto-restarts on `.ts` file changes |
| `npm run start:dist` | Compiles and runs the production build from `dist` |

---

## 👨‍💻 Getting Started

Requirements: [Git](https://git-scm.com), [Node.js v20+](https://nodejs.org/en/) and [NPM v10+](https://nodejs.org/en/).

```bash
# 1. Clone the repository
$ git clone https://github.com/DPViega/champions-league-api--DIO.git

# 2. Navigate into the project folder
$ cd champions-league-api--DIO

# 3. Install dependencies
$ npm install

# 4. Set up environment variables
# Create a .env file at the root with:
# PORT=3000

# 5. Start the development server
$ npm run start:watch
```

The server will be running at `http://localhost:3000`.

---

## 📬 Request Examples

```bash
# List all players
curl http://localhost:3000/api/players

# Get player by ID
curl http://localhost:3000/api/players/1

# Create a new player
curl -X POST http://localhost:3000/api/players \
  -H "Content-Type: application/json" \
  -d '{"name":"Bellingham","club":"Real Madrid","nationality":"England","position":"Midfielder","statistics":{"Overall":89,"Pace":78,"Shooting":85,"Passing":86,"Dribbling":88,"Defending":70,"Physical":80}}'

# List all clubs
curl http://localhost:3000/api/clubs
```

---

## 🏫 Bootcamp

Project developed as a final challenge of the **Node.JS Bootcamp** by [DIO (Digital Innovation One)](https://www.dio.me/).

---

[typescript]: https://www.typescriptlang.org/
[ts-badge]: https://img.shields.io/badge/TypeScript-5.4-3178C6.svg?style=flat&logo=typescript&logoColor=white
[nodejs-badge]: https://img.shields.io/badge/Node.js-%3E%3D%2020.0-339933.svg?style=flat&logo=node.js&logoColor=white
[nodejs]: https://nodejs.org/
[express-badge]: https://img.shields.io/badge/Express-5.x-000000.svg?style=flat&logo=express&logoColor=white
[express]: https://expressjs.com/
