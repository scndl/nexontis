import { APIRequestContext, APIResponse } from '@playwright/test';

const REQRES_API_KEY = 'reqres-free-v1'; // you can move this to env later

export class ReqresClient {
  constructor(private readonly api: APIRequestContext, private readonly baseUrl = 'https://reqres.in/api') {}

  async listUsers(params?: { page?: number; delay?: number }): Promise<APIResponse> {
    const searchParams = new URLSearchParams();
    if (params?.page !== undefined) searchParams.set('page', String(params.page));
    if (params?.delay !== undefined) searchParams.set('delay', String(params.delay));

    const query = searchParams.toString();
    const url = `${this.baseUrl}/users${query ? `?${query}` : ''}`;

    return this.api.get(url, {
      headers: {
        'x-api-key': REQRES_API_KEY,
      },
    });
  }

  async createUser(payload: { name: string; job: string }): Promise<APIResponse> {
    return this.api.post(`${this.baseUrl}/users`, {
      data: payload,
      headers: {
        'x-api-key': REQRES_API_KEY,
      },
    });
  }

  async updateUser(id: number, payload: { name?: string; job?: string }): Promise<APIResponse> {
    return this.api.put(`${this.baseUrl}/users/${id}`, {
      data: payload,
      headers: {
        'x-api-key': REQRES_API_KEY,
      },
    });
  }

  async login(payload: { email?: string; password?: string }): Promise<APIResponse> {
    return this.api.post(`${this.baseUrl}/login`, {
      data: payload,
      headers: {
        'x-api-key': REQRES_API_KEY,
      },
    });
  }
}