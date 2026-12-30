# Synchronous better-sqlite3 driver

The API serves one small store from one local SQLite file, so Drizzle uses `better-sqlite3`, the simplest driver for that case. Its calls are synchronous: queries return values, not promises, and block the event loop while they run.

## Considered Options

- `@libsql/client`: asynchronous and able to use a remote database, which one store does not need.
- `node:sqlite`: built into Node, but Drizzle 0.45 has no driver for it.

## Consequences

Moving to an asynchronous driver or another database later means adding `await` to every query and its callers.
