import { useQuery } from '@tanstack/react-query';
import { api } from './client';

/** Lista de cualquier recurso; la clave de caché es la propia ruta (así se comparte entre pantallas).
 *  staleTime opcional: para listas que casi no cambian (especialidades, médicos). */
export function useLista<T>(ruta: string, staleTime?: number) {
  return useQuery({
    queryKey: [ruta],
    queryFn: () => api<T[]>(ruta),
    ...(staleTime !== undefined && { staleTime }),
  });
}