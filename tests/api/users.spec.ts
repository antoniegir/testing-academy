import { test, expect } from '@playwright/test';
import { isValidEmail } from '../../src/week1';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

test.describe('Users API', () => {
  test('GET /users returns a list of 10 users', async ({ request }) => {
    const res = await request.get('/users');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/json');

    const users: User[] = await res.json();
    expect(users).toHaveLength(10);
  });

  test('GET every user has a valid email', async ({ request }) => {
    const res = await request.get('/users');
    expect(res.status()).toBe(200);
    const users: User[] = await res.json();
    expect(users.length).toBeGreaterThan(0);
    for (const user of users) {
      expect(isValidEmail(user.email), `bad email: ${user.email}`).toBe(true);
    }
  });

  test('GET /users/1 returns the expected shape', async ({ request }) => {
    const res = await request.get('/users/1');
    expect(res.status()).toBe(200);
    const user: User = await res.json();
    expect(user.id).toBe(1);
    expect(typeof user.address.city).toBe('string');
    expect(user.address.city.length).toBeGreaterThan(0);
  });

  test('GET /users/999 returns 404', async ({ request }) => {
    const res = await request.get('/users/999');
    expect(res.status()).toBe(404);
  });
});
