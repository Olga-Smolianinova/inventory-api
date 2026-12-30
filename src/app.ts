import express, { type Express } from 'express';
import type { Database } from './db/database.ts';
import { errorHandler, notFoundHandler } from './errors.ts';
import { createHealthRouter } from './health/health.router.ts';

export function createApp(db: Database): Express {
  const app = express();

  app.use(createHealthRouter(db));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
