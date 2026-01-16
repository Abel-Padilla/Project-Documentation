import { useState, useEffect, useCallback } from 'react';

interface UseFetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: HeadersInit;
  body?: any;
  skip?: boolean; // Para evitar la petición automática
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useFetch<T = any>(
  serviceUri: string,
  options: UseFetchOptions = {}
): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(!options.skip);
  const [error, setError] = useState<Error | null>(null);

  const getUrl = useCallback((uri: string): string => {
    const isProduction = process.env.NODE_ENV === 'production';
    
    if (isProduction) {
      return `/adc-service/v1/rest${uri}`;
    } else {
      // En desarrollo, apunta a los mocks locales
      // Limpia la URI para usarla como nombre de archivo
      const mockFileName = uri.replace(/^\//, '').replace(/\//g, '-');
      return `http://localhost:3000/mock/${mockFileName}.json`;
    }
  }, []);

  const fetchData = useCallback(async () => {
    if (options.skip) return;

    try {
      setLoading(true);
      setError(null);

      const url = getUrl(serviceUri);
      const fetchOptions: RequestInit = {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      };

      // Solo incluir body si no es GET
      if (options.body && options.method !== 'GET') {
        fetchOptions.body = JSON.stringify(options.body);
      }

      const response = await fetch(url, fetchOptions);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const jsonData = await response.json();
      setData(jsonData);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, [serviceUri, options.method, options.headers, options.body, options.skip, getUrl]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}