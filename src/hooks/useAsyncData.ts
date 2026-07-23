import { useEffect, useState, useCallback } from 'react';

// -----------------------------------------------------------------------
// useAsyncData
// Delt loading/feil/data-håndtering for sider som henter fra mealApi
// (søk, kategori-, område- og ingrediensfiltrering). Kjører fetcher på
// nytt hver gang noe i deps-listen endres (f.eks. søkeord eller filternavn).
// -----------------------------------------------------------------------
export function useAsyncData<T>(fetcher: () => Promise<T>, deps: unknown[], fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetcher()
      .then((result) => setData(result))
      .catch(() => setError('Noe gikk galt. Sjekk internettforbindelsen og prøv igjen.'))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}