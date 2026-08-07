const API_ROOT = '/api/v1';
const TOKEN_KEY = 'mentex_access_token';

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

type ApiEnvelope<T> = { success: boolean; data: T; message?: string };

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem(TOKEN_KEY);
  const response = await fetch(`${API_ROOT}${path}`, {
    ...init,
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  const payload = await response.json().catch(() => null) as ApiEnvelope<T> | null;
  if (!response.ok) {
    throw new ApiError(payload?.message || 'The server could not complete the request.', response.status);
  }
  return payload?.data as T;
}

export interface AuthSession {
  token: string;
  user: { id: string; email: string; name: string; role: 'Admin' | 'Teacher' | 'Student' };
}

export const authApi = {
  async login(email: string, password: string) {
    const session = await request<AuthSession>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    sessionStorage.setItem(TOKEN_KEY, session.token);
    return session;
  },
  async register(input: { email: string; password: string; name: string; role: AuthSession['user']['role'] }) {
    const session = await request<AuthSession>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    sessionStorage.setItem(TOKEN_KEY, session.token);
    return session;
  },
  clear() {
    sessionStorage.removeItem(TOKEN_KEY);
  },
};
