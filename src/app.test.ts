import request from 'supertest';
import { expect, test } from 'vitest';
import { createApp } from './app.ts';
import { createTestDatabase } from './db/test-database.ts';

test('an unknown address returns 404 in the JSON error format', async () => {
  const app = createApp(createTestDatabase());

  const response = await request(app).get('/unknown');

  expect(response.status).toBe(404);
  expect(response.body).toEqual({
    error: { code: 'NOT_FOUND', message: 'Route not found' },
  });
});
