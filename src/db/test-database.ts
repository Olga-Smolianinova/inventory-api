import { type Database, openDatabase } from './database.ts';
import { applyMigrations } from './migrations.ts';

/** A new in-memory database with all migrations applied. */
export function createTestDatabase(): Database {
  const db = openDatabase(':memory:');
  applyMigrations(db);
  return db;
}
