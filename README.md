<div align="center">

  <!-- Project Title -->
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19"/>
  <img src="https://img.shields.io/badge/MUI-v9-007FFF?logo=mui&logoColor=white" alt="MUI v9"/>
  <img src="https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/status-active-success" alt="Status"/>

  <br/><br/>

  <h1>✅ Todo App</h1>
  <p><strong>A beautiful, modern task manager built with React 19 + Material-UI v9</strong></p>

  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#api-endpoints">API</a> •
    <a href="#project-structure">Structure</a>
  </p>

  <br/>

  <img src="https://placehold.co/800x450/6366f1/ffffff?text=Todo+App+Screenshot&font=montserrat" alt="App Screenshot" width="100%" style="border-radius:16px;"/>

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **📧 Email‑based sessions** | Set your email to load personal todos; sessions persist via localStorage |
| **🌙 Dark / Light mode** | System‑aware toggle with animated glassmorphism UI |
| **➕ CRUD tasks** | Add, edit (inline), complete, and delete tasks effortlessly |
| **📊 Progress tracking** | Animated `LinearProgress` bar with real‑time completion stats |
| **💾 Persistent storage** | Todos saved on a Node.js REST API with JSON file persistence |
| **🎨 Glassmorphism design** | Frosted glass panels, gradient backdrops, smooth transitions |
| **⌨️ Keyboard shortcuts** | `Enter` to add/save, `Escape` to cancel edits |

## 🛠️ Tech Stack

**Frontend** — [React 19](https://react.dev/) + [Material-UI v9](https://mui.com/) + [Emotion](https://emotion.sh/)

**Backend** — [Node.js](https://nodejs.org/) (plain HTTP, no Express)

**Testing** — [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/react)

---

## 🚀 Getting Started

### Prerequisites

- Node.js **≥ 18**
- npm **≥ 9**

### 1. Install client dependencies

```bash
npm install
```

### 2. Start the frontend (port 3000)

```bash
npm start
```

Opens [http://localhost:3000](http://localhost:3000) with hot‑reload.

### 3. Start the backend API (port 5000)

Open a second terminal:

```bash
cd server
npm install
npm start
```

The API serves on [http://localhost:5000](http://localhost:5000).

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/todos` | List all todos (optional `?email=...` filter) |
| `POST` | `/api/todos` | Create a new todo |
| `PUT` | `/api/todos/:id` | Update a todo (text / completed) |
| `DELETE` | `/api/todos/:id` | Delete a todo |

CORS is open for local development (`Access-Control-Allow-Origin: *`).

---

## 📁 Project Structure

```
Todo-list/
├── public/                  # Static assets
├── src/                     # React frontend
│   ├── App.js              # Main app component (state, API calls, UI)
│   ├── App.test.js         # Client test suite
│   ├── index.js            # Entry point + theme toggle logic
│   ├── theme.js            # MUI theme (light/dark palettes, overrides)
│   ├── index.css           # Global styles / keyframes
│   └── reportWebVitals.js
├── server/                  # Node.js REST API
│   ├── server.js           # Server entry (CORS, routing)
│   ├── controllers/        # Request handlers
│   ├── models/             # In‑memory + JSON file persistence
│   ├── routes/             # URL routing
│   ├── utils/              # Logger, response helpers
│   └── tests/              # Server test suite
└── package.json            # Client dependencies & scripts
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run dev server (port 3000) |
| `npm test` | Launch Jest in watch mode |
| `npm run build` | Production build to `build/` |
| `npx eslint src/**/*.js` | Lint frontend code |

---

## 🧪 Testing

```bash
# Run all client tests
npm test

# Run a specific test file
npm test -- src/App.test.js

# Run server tests
cd server && npm test
```

---

## 🎨 Theme Customization

Edit [`src/theme.js`](src/theme.js) to tweak:

- **Palette** — Primary (indigo), secondary (pink), backgrounds
- **Border radius** — Default `16px`
- **Typography** — `Inter` font family
- **Component overrides** — Glass `Paper`, pill `Button`, hover effects

Dark / light mode is persisted in `localStorage` under `themePreference`.

---

<div align="center">
  <sub>Built with React 19 + MUI v9</sub>
</div>
