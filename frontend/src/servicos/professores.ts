import type { Professor } from '@/tipos';
import { montarConsulta, requisitar } from '@/servicos/api';

/** GET /professores/?search= — a API busca por nome. */
export function listarProfessores(busca?: string): Promise<Professor[]> {
  return requisitar<Professor[]>(`/professores/${montarConsulta({ search: busca })}`);
}
