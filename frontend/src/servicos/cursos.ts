import type { Curso } from '@/tipos';
import { requisitar } from '@/servicos/api';

/** GET /cursos/ — a API não oferece busca neste recurso. */
export function listarCursos(): Promise<Curso[]> {
  return requisitar<Curso[]>('/cursos/');
}
