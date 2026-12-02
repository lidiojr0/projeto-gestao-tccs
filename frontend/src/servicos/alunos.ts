import type { Aluno } from '@/tipos';
import { montarConsulta, requisitar } from '@/servicos/api';

/** GET /alunos/?search= — a API busca por nome e matrícula. */
export function listarAlunos(busca?: string): Promise<Aluno[]> {
  return requisitar<Aluno[]>(`/alunos/${montarConsulta({ search: busca })}`);
}
