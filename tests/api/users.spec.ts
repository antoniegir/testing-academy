import { test, expect } from '@playwright/test';
import { isValidEmail } from '../../src/week1';

import type { User } from '../../api/models';
import { ApiClient } from '../../api/ApiClient';
import { UserSchema } from '../../api/schemas';
import { z } from 'zod';

test.describe('Users API', () => {
  test('GET /users returns a list of 10 users', async ({ request }) => {
    const api = new ApiClient(request);
    const users = await api.get<User[]>('/users');
    expect(users).toHaveLength(10);
  });

  test('every user has a valid email', async ({ request }) => {
    const api = new ApiClient(request);
    const users = await api.get<User[]>('/users');
    expect(users.length).toBeGreaterThan(0);
    for (const user of users) {
      expect(isValidEmail(user.email), `bad email: ${user.email}`).toBe(true);
    }
  });

  test('GET /users/1 returns the expected shape', async ({ request }) => {
    const api = new ApiClient(request);
    const user = await api.get<User>('/users/1');
    expect(user.id).toBe(1);
    expect(typeof user.address.city).toBe('string');
    expect(user.address.city.length).toBeGreaterThan(0);
  });

  test('GET /users/999 returns 404', async ({ request }) => {
    const api = new ApiClient(request);
    await api.get('/users/999', 404);
  });

  test('GET /users matches the User schema', async ({ request }) => {
    const api = new ApiClient(request);
    const data = await api.get<unknown>('/users');
    const users = z.array(UserSchema).parse(data);
    expect(users).toHaveLength(10);
  });
});
