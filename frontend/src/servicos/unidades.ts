import type { UnidadeAcademica } from '@/tipos';
import { requisitar } from '@/servicos/api';

/** GET /unidades-academicas/ — a API não oferece busca neste recurso. */
export function listarUnidades(): Promise<UnidadeAcademica[]> {
  return requisitar<UnidadeAcademica[]>('/unidades-academicas/');
}
