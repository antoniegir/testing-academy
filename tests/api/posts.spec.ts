import { test, expect } from '@playwright/test';
import type { Post } from '../../api/models';
import { ApiClient } from '../../api/ApiClient';

/**
 * REST API testing in Playwright: the same checks as postman/QA-Academy.postman_collection.json,
 * but in code, so they run in CI next to UI tests.
 * API under test: https://jsonplaceholder.typicode.com (fake API, writes are not persisted)
 */

test.describe('Posts API', () => {
  test('GET /posts returns a list of 100 posts', async ({ request }) => {
    const api = new ApiClient(request);
    const posts = await api.get<Post[]>('/posts');
    expect(posts).toHaveLength(100);
  });

  test('GET /posts/1 returns the correct schema', async ({ request }) => {
    const api = new ApiClient(request);
    const post = await api.get<Post>('/posts/1');
    expect(post).toMatchObject({ id: 1, userId: 1 });
    expect(typeof post.title).toBe('string');
    expect(post.body.length).toBeGreaterThan(0);
  });

  test('GET with query params filters results', async ({ request }) => {
    const api = new ApiClient(request);
    const posts = await api.get<Post[]>('/posts?userId=2');
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((p) => p.userId === 2)).toBe(true);
  });

  test('POST /posts creates a post (201)', async ({ request }) => {
    const api = new ApiClient(request);
    const payload = { title: 'QA Academy', body: 'Created by Playwright', userId: 1 };
    const created = await api.post<Post>('/posts', payload);
    expect(created).toMatchObject({ ...payload, id: expect.any(Number) });
  });

  test('PUT /posts/1 replaces a post', async ({ request }) => {
    const res = await request.put('/posts/1', {
      data: { id: 1, title: 'Updated', body: 'New body', userId: 1 },
    });
    expect(res.status()).toBe(200);
    expect((await res.json()).title).toBe('Updated');
  });

  test('PATCH /posts/1 updates one field', async ({ request }) => {
    const res = await request.patch('/posts/1', { data: { title: 'Patched' } });
    expect(res.status()).toBe(200);
    expect((await res.json()).title).toBe('Patched');
  });

  test('DELETE /posts/1 returns 200', async ({ request }) => {
    const res = await request.delete('/posts/1');
    expect(res.status()).toBe(200);
  });

  test('negative: GET non-existing post returns 404', async ({ request }) => {
    const res = await request.get('/posts/99999');
    expect(res.status()).toBe(404);
  });
});
