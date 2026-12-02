import type { CodigoStatus, Estatisticas, Tcc } from '@/tipos';
import { montarConsulta, requisitar } from '@/servicos/api';

/** GET /tccs/?search= — a API busca por título e resumo. */
export function listarTccs(busca?: string): Promise<Tcc[]> {
  return requisitar<Tcc[]>(`/tccs/${montarConsulta({ search: busca })}`);
}

/** GET /tccs/{id}/ — lança ErroApi com status 404 se não existir. */
export function obterTcc(id: number | string): Promise<Tcc> {
  return requisitar<Tcc>(`/tccs/${encodeURIComponent(String(id))}/`);
}

/**
 * POST /tccs/ em multipart/form-data (permite enviar o PDF).
 * Não definir Content-Type: o navegador monta o cabeçalho com o "boundary" correto.
 */
export function criarTcc(dados: FormData): Promise<Tcc> {
  return requisitar<Tcc>('/tccs/', { method: 'POST', body: dados });
}

/** PATCH /tccs/{id}/ em multipart/form-data (atualização parcial, permite substituir o PDF). */
export function atualizarTcc(id: number, dados: FormData): Promise<Tcc> {
  return requisitar<Tcc>(`/tccs/${id}/`, { method: 'PATCH', body: dados });
}

/** PATCH /tccs/{id}/ com JSON { status } — altera apenas o status. */
export function alterarStatusTcc(id: number, status: CodigoStatus): Promise<Tcc> {
  return requisitar<Tcc>(`/tccs/${id}/`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
}

/** DELETE /tccs/{id}/ — a API responde 204 (sem conteúdo). */
export function excluirTcc(id: number): Promise<void> {
  return requisitar<void>(`/tccs/${id}/`, { method: 'DELETE' });
}

/** GET /tccs/estatisticas/ — dados agregados para o Painel. */
export function obterEstatisticas(): Promise<Estatisticas> {
  return requisitar<Estatisticas>('/tccs/estatisticas/');
}
