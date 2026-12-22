/**
 * Base da API. Em dev e em produção o web fala com `/api` (proxy do Vite / Caddy),
 * então não há CORS nem URL fixa no código. `VITE_API_URL` permite sobrescrever.
 * O cliente tipado (openapi-fetch) entra no CA-05, gerado do openapi.json do api1.
 */
export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? '/api';

export async function getApiHealth(signal?: AbortSignal): Promise<{ status: string }> {
  const res = await fetch(`${API_BASE_URL}/health`, { signal });
  if (!res.ok) throw new Error(`API respondeu ${res.status}`);
  return (await res.json()) as { status: string };
}
