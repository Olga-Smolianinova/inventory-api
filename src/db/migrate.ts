import { loadConfig } from '../config.ts';
import { openDatabase } from './database.ts';
import { applyMigrations } from './migrations.ts';

const { DATABASE_PATH } = loadConfig();
const db = openDatabase(DATABASE_PATH);

applyMigrations(db);
db.$client.close();
console.log(`Migrations applied to ${DATABASE_PATH}`);
