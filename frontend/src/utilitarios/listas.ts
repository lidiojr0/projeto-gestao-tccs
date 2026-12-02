import { ITENS_POR_PAGINA } from '@/utilitarios/constantes';

/** Cria um Map para achar itens pelo id rapidamente: mapa.get(37) → item */
export function criarMapaPorId<T extends { id: number }>(lista: T[]): Map<number, T> {
  return new Map(lista.map((item) => [item.id, item]));
}

/** Conta quantos itens há para cada chave. Ex.: alunos por curso → Map<idCurso, quantidade> */
export function contarPor<T, K>(lista: T[], obterChave: (item: T) => K | null | undefined): Map<K, number> {
  const contagem = new Map<K, number>();
  for (const item of lista) {
    const chave = obterChave(item);
    if (chave === null || chave === undefined) continue;
    contagem.set(chave, (contagem.get(chave) ?? 0) + 1);
  }
  return contagem;
}

/** Agrupa itens por chave. Ex.: TCCs por aluno → Map<idAluno, Tcc[]> */
export function agruparPor<T, K>(lista: T[], obterChave: (item: T) => K | null | undefined): Map<K, T[]> {
  const grupos = new Map<K, T[]>();
  for (const item of lista) {
    const chave = obterChave(item);
    if (chave === null || chave === undefined) continue;
    const grupo = grupos.get(chave);
    if (grupo) grupo.push(item);
    else grupos.set(chave, [item]);
  }
  return grupos;
}

export interface ResultadoPaginado<T> {
  itens: T[];
  paginaAtual: number;
  totalPaginas: number;
  total: number;
}

/** Divide a lista em páginas. Páginas fora do intervalo são corrigidas para a primeira/última. */
export function paginar<T>(lista: T[], pagina: number, porPagina = ITENS_POR_PAGINA): ResultadoPaginado<T> {
  const total = lista.length;
  const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
  const paginaAtual = Math.min(Math.max(1, Math.trunc(pagina) || 1), totalPaginas);
  const inicio = (paginaAtual - 1) * porPagina;

  return { itens: lista.slice(inicio, inicio + porPagina), paginaAtual, totalPaginas, total };
}

/** Ordena por nome em ordem alfabética (regras do português). Não altera a lista original. */
export function ordenarPorNome<T extends { nome: string }>(lista: T[]): T[] {
  return [...lista].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
}
