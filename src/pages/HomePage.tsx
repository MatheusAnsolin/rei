import { useQuery } from '@tanstack/react-query';
import { getApiHealth } from '../lib/api';

/** Página inicial provisória da fundação: prova a integração web → API. O cardápio entra no CA-15. */
export function HomePage() {
  const health = useQuery({ queryKey: ['health'], queryFn: ({ signal }) => getApiHealth(signal) });

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 p-6 text-center">
      <img src="/logo.png" alt="Rei do Açaí" className="h-28 w-auto" />
      <h1 className="text-3xl font-bold text-acai-700">Rei do Açaí</h1>
      <p className="text-acai-600">Peça seu açaí sem sair de casa.</p>
      <p role="status" className="text-sm">
        {health.isPending && 'Conectando à loja…'}
        {health.isSuccess && 'Loja conectada'}
        {health.isError && 'Não foi possível conectar à loja'}
      </p>
    </main>
  );
}
