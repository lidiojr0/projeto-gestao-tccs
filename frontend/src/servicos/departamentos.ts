import type { Departamento } from '@/tipos';
import { requisitar } from '@/servicos/api';

/** GET /departamentos/ — a API não oferece busca neste recurso. */
export function listarDepartamentos(): Promise<Departamento[]> {
  return requisitar<Departamento[]>('/departamentos/');
}
