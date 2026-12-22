import createClient from 'openapi-fetch';
import type { components, paths } from '../api/schema';

/**
 * Cliente tipado da API, gerado do openapi.json do api1 (`npm run api:types`).
 * Em dev e em produção o web fala com `/api` (proxy do Vite / Caddy): sem CORS nem URL fixa.
 * `VITE_API_URL` permite sobrescrever.
 */
export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? '/api';

export const api = createClient<paths>({
  // URL absoluta: o Request do Node (testes) não aceita caminho relativo.
  baseUrl: new URL(API_BASE_URL, globalThis.location?.origin ?? 'http://localhost').toString(),
  credentials: 'include',
  // Resolve o fetch global a cada chamada (permite stub nos testes).
  fetch: (request) => globalThis.fetch(request),
});

export type Schemas = components['schemas'];

/** Converte a resposta do openapi-fetch em valor ou exceção (para usar com TanStack Query). */
export async function unwrap<T>(
  promise: Promise<{ data?: T; error?: unknown; response: Response }>,
): Promise<T> {
  const { data, error, response } = await promise;
  if (error !== undefined || data === undefined) {
    throw new ApiError(response.status, error);
  }
  return data;
}

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`API respondeu ${status}`);
    this.status = status;
    this.body = body;
  }
}

export function getApiHealth(signal?: AbortSignal): Promise<Schemas['HealthDto']> {
  return unwrap(api.GET('/health', { signal }));
}
