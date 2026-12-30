import request from 'supertest';
import { expect, test, vi } from 'vitest';
import { createApp } from '../app.ts';
import { createTestDatabase } from '../db/test-database.ts';

test('GET /health returns 200 when the database responds', async () => {
  const app = createApp(createTestDatabase());

  const response = await request(app).get('/health');

  expect(response.status).toBe(200);
  expect(response.body).toEqual({ status: 'ok' });
});

test('GET /health returns 503 without the cause when the database fails', async () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  const db = createTestDatabase();
  const app = createApp(db);
  db.$client.close();

  const response = await request(app).get('/health');

  expect(response.status).toBe(503);
  expect(response.body).toEqual({ status: 'error' });
  expect(consoleError).toHaveBeenCalled();
  consoleError.mockRestore();
});
