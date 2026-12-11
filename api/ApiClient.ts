import { expect, type APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get<T>(path: string, expectedStatus = 200): Promise<T> {
    const res = await this.request.get(path);
    expect(res.status(), `GET ${path}`).toBe(expectedStatus);
    expect(res.headers()['content-type']).toContain('application/json');
    return (await res.json()) as T;
  }

  async post<T>(path: string, data: unknown, expectedStatus = 201): Promise<T> {
    const res = await this.request.post(path, { data });
    expect(res.status(), `POST ${path}`).toBe(expectedStatus);
    expect(res.headers()['content-type']).toContain('application/json');
    return (await res.json()) as T;
  }
}
