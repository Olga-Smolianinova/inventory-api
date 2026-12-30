import { createApp } from './app.ts';
import { loadConfig } from './config.ts';
import { openDatabase } from './db/database.ts';

const { PORT, DATABASE_PATH } = loadConfig();
const db = openDatabase(DATABASE_PATH);

const server = createApp(db).listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server listening on http://localhost:${PORT}`);
});

function shutDown(): void {
  console.log('Shutting down');
  server.close(() => db.$client.close());
}

// "once" lets a second signal stop the process immediately.
process.once('SIGINT', shutDown);
process.once('SIGTERM', shutDown);
