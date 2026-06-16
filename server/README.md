# Server (Plain Node.js)

A minimal Node.js backend (no external frameworks like Express) using the built-in `http` module. Provides a RESTful API for todo-list CRUD operations, scoped by user email.

```
server/
├─ package.json            # npm metadata, scripts (start, dev, test)
├─ server.js                # Core HTTP server with CORS handling
├─ config/
│   └─ config.js           # Port (env PORT or 5000) & data file path
├─ routes/
│   └─ index.js            # URL+method router → controller dispatch
├─ controllers/
│   └─ todoController.js   # CRUD handlers for /api/todos
├─ models/
│   └─ todoModel.js        # In-memory + JSON-file persistence layer
├─ utils/
│   ├─ logger.js          # Timestamped console logger
│   └─ responseHelper.js   # JSON response helper
├─ data/
│   └─ todos.json          # Persistent storage (JSON array)
└─ tests/
    └─ server.test.js      # Jest test for GET /api/todos
```

**API Endpoints**

| Method   | Endpoint                  | Description                        |
|----------|---------------------------|------------------------------------|
| `GET`    | `/api/todos`              | Return all todos                   |
| `GET`    | `/api/todos?email=...`    | Filter todos by `ownerEmail`       |
| `POST`   | `/api/todos`              | Create a new todo                  |
| `PUT`    | `/api/todos/:id`          | Update a todo by ID                |
| `DELETE` | `/api/todos/:id`          | Delete a todo by ID                |

**Key files**

- **server.js** – Creates an `http` server, adds CORS headers (`Access-Control-Allow-Origin: *`), handles `OPTIONS` preflight, and forwards every request to the router.
- **routes/index.js** – Parses URL and method, extracts an optional `:id` from the path, checks for an `email` query param, and dispatches to the appropriate controller method.
- **controllers/todoController.js** – Implements `getAll`, `getAllByEmail`, `create`, `update`, and `remove` using the model. Request bodies are collected via `data`/`end` events and parsed as JSON.
- **models/todoModel.js** – Keeps todos in memory and persists them to `data/todos.json`. Each todo has an auto-generated `id` (timestamp string), `text`, `completed`, and `ownerEmail` fields. Loads existing data from the file on startup.
- **utils/logger.js** – Exports `log(message)` that prints a timestamped message.
- **utils/responseHelper.js** – Exports `sendJSON(res, statusCode, payload)` for consistent JSON responses with correct `Content-Type` and `Content-Length`.
- **data/todos.json** – Starts with sample todos (or `[]`). The model reads from and writes to this file.
- **tests/server.test.js** – Starts the server, performs a `GET /api/todos`, asserts a 200 status and a JSON array response, then closes the server.

**Scripts**

```
npm start     # node server.js
npm run dev   # nodemon server.js (auto-restart on changes)
npm test      # jest
```

The project scaffolds cleanly for future extensions (auth, more resources, Express migration) without changing the overall layout.
