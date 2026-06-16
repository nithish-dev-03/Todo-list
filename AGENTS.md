# AGENTS

**Project type** – Create React App (CRA) bootstrapped with React 19 (`react-scripts@5.0.1`) and Material‑UI (MUI) v9.

**Setup & dev workflow**
- Run `npm install` to install dependencies.
- `npm start` launches the dev server at **http://localhost:3000** (hot‑reload enabled).
- `npm test` runs Jest in watch mode; to run a single test file: `npm test -- src/App.test.js`.
- `npm run build` creates an optimized production build in `build/` (ignored by `.gitignore`).
- The backend lives in `server/`; run `npm start` inside `server/` to start the API on port 5000.

**Material‑UI (MUI) integration & UI design**
- Install core, emotion and icons: `npm i @mui/material @emotion/react @emotion/styled @mui/icons-material`.
- **Theme**: `src/theme.js` exports `getTheme(mode)` — returns a theme with adaptive primary/secondary palettes, a 16px border radius, `Inter` font family, and component overrides (transparent `AppBar`, glass `Paper`, pill‑shaped `Button`, 12px `TextField` outline, hover‑scale on `Checkbox`/`IconButton`, rounded `ListItem`).
- **Global styling**: Wrap the app in `<ThemeProvider theme={theme}>` (in `src/index.js` via `<Root />`) and add `<CssBaseline />`.
- **Components**: `Box`, `Button`, `TextField`, `List`, `ListItem`, `Checkbox`, `IconButton`, `Avatar`, `Autocomplete`, `Paper`, `InputAdornment`, `Typography`, `Chip`, `Fade`, `Tooltip`, `LinearProgress`.
- **Icons**: `EmailIcon`, `AssignmentIcon`, `AddIcon`, `DeleteIcon`, `Brightness4Icon`, `Brightness7Icon`, `EditIcon`, `CheckIcon`, `CloseIcon`, `NotesSharpIcon`, `TaskAltIcon`.
- **Layout**: Custom header with a gradient icon box + "Todo App" title; glassmorphism `Paper` container (backdrop‑filter, translucent background, subtle border); inline editing with save/cancel buttons; animated progress bar (`LinearProgress`); `Fade` transitions on list-items.

**Dark / light mode**
- Light/dark toggle lives in `src/index.js` inside a `<Root />` wrapper component.
- Detect system preference with `useMediaQuery('(prefers-color-scheme: dark)')`.
- Persist the chosen mode in `localStorage` under `themePreference` and apply it on startup.
- Toggle via a button (sun/moon icons) that calls `setMode`; the new mode is passed as `currentMode` prop to `<App>`.

**Email workflow & task data**
- The email input is a `freeSolo` `Autocomplete` (type‑able and selectable) with past emails from `localStorage` (`userEmails` key).
- A **Set user** button validates the email, adds new addresses to localStorage, sets the active user, then fetches that user's todos from the backend (`GET /api/todos?email=...`).
- Each todo object includes a `text`, `completed`, and `ownerEmail` field.
- Email format is validated with a simple regex before usage.
- Changing the email input away from the active email resets the session (clears todos and un-sets the email).

**Backend (`server/`)**
- A fully implemented plain Node.js HTTP server (no Express) providing a RESTful CRUD API.
- Starts on port **5000** (configurable via `PORT` env var).
- **API endpoints:**
  | Method | Endpoint | Description |
  |--------|----------|-------------|
  | `GET` | `/api/todos` | Return all todos |
  | `GET` | `/api/todos?email=...` | Filter by `ownerEmail` |
  | `POST` | `/api/todos` | Create a todo |
  | `PUT` | `/api/todos/:id` | Update a todo |
  | `DELETE` | `/api/todos/:id` | Delete a todo |
- **Structure**: `server.js` (CORS, OPTIONS), `routes/`, `controllers/`, `models/` (in-memory + `data/todos.json` persistence), `utils/` (logger, response helper).
- CORS is open (`Access-Control-Allow-Origin: *`) for local development.
- The frontend calls the API directly at `http://localhost:5000/api/todos`.

**Styling conventions**
- Do not hard‑code colors; reference the MUI theme palette (`theme.palette.*`).
- Use glassmorphism effects (backdrop‑filter, translucent backgrounds, subtle borders).
- Use gradient backgrounds (animated via `@keyframes`) for the page backdrop and buttons.
- Use `Inter` font family via `theme.typography`.
- Follow Material Design guidelines; avoid oversaturated custom colors.

**Testing**
- **Client**: `src/App.test.js` uses `ReactDOMServer.renderToString` within `<ThemeProvider>` and checks the rendered output. New component tests should import MUI components and wrap them in `<ThemeProvider>`. Mock `window.matchMedia` when testing dark‑mode logic.
- **Server**: `server/tests/server.test.js` starts the server, performs a `GET /api/todos`, asserts status 200 and a JSON array, then closes the server.

**Lint / type checks**
- ESLint config extends `react-app`; run `npx eslint src/**/*.js` as needed.
- No TypeScript in this repo; add a `tsconfig.json` only if migrating.

**Version control**
- `build/`, `node_modules/`, environment files (`.env.*`), and `todo.json` are listed in `.gitignore`.
