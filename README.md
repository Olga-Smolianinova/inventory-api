# inventory-api

Stock keeping API for one small store. The project is a skeleton: it has a database connection, tests and a health check, but no business logic yet.

Stack: TypeScript, Express, Drizzle, SQLite.

## Getting started

Requires Node.js 24 or later.

```sh
npm install
npm run db:migrate
npm run dev
```

Then open <http://localhost:3000/health>.

## Configuration

The defaults work without any setup. To change them, copy `.env.example` to `.env`.

| Variable        | Default               | Description                                                    |
| --------------- | --------------------- | -------------------------------------------------------------- |
| `PORT`          | `3000`                | HTTP port                                                      |
| `DATABASE_PATH` | `./data/inventory.db` | SQLite file. The file and its directory are created if missing |

The server does not start if a value is invalid.

## Commands

| Command               | Description                                   |
| --------------------- | --------------------------------------------- |
| `npm run dev`         | Start the server and restart it on changes    |
| `npm start`           | Start the server                              |
| `npm test`            | Run the tests                                 |
| `npm run test:watch`  | Run the tests on every change                 |
| `npm run typecheck`   | Check types                                   |
| `npm run lint`        | Check lint rules and formatting               |
| `npm run format`      | Fix formatting and safe lint problems         |
| `npm run db:generate` | Create a migration from changes in the schema |
| `npm run db:migrate`  | Apply migrations to the database              |

The server does not apply migrations when it starts. Run `npm run db:migrate` after you create or pull a migration, and commit the files in `drizzle/`.

## API

`GET /health` checks that the server runs and the database responds.

| Status | Body                 |
| ------ | -------------------- |
| 200    | `{"status":"ok"}`    |
| 503    | `{"status":"error"}` |

Other errors use one format:

```json
{ "error": { "code": "NOT_FOUND", "message": "Route not found" } }
```

## Structure

- `src/server.ts`: opens the database and the port
- `src/app.ts`: creates the Express app for a given database
- `src/config.ts`: environment variables
- `src/errors.ts`: 404 and 500 responses
- `src/db/`: database connection, schema and migrations
- `src/health/`: health check
- `drizzle/`: generated migrations
- `docs/adr/`: architecture decisions
