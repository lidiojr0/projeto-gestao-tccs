import type { ContagemPorRotulo } from '@/tipos';

export interface DadoGrafico {
  nome: string;
  total: number;
}

interface OpcoesDadosGrafico {
  /** 'valor' (maior primeiro) ou 'rotulo' (ordem alfabética/cronológica). Sem opção, mantém a ordem da API. */
  ordenarPor?: 'valor' | 'rotulo';
  /** Mantém apenas os primeiros itens depois de ordenar. */
  limite?: number;
}

/** Converte { rótulo: quantidade } da API na lista { nome, total } usada pelos gráficos. */
export function paraDadosGrafico(registro: ContagemPorRotulo, opcoes: OpcoesDadosGrafico = {}): DadoGrafico[] {
  const { ordenarPor, limite } = opcoes;
  const dados = Object.entries(registro).map(([nome, total]) => ({ nome, total }));

  if (ordenarPor === 'valor') {
    dados.sort((a, b) => b.total - a.total || a.nome.localeCompare(b.nome, 'pt-BR'));
  } else if (ordenarPor === 'rotulo') {
    dados.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { numeric: true }));
  }

  return limite === undefined ? dados : dados.slice(0, limite);
}

/** Formata a participação de uma parte no total. Ex.: percentual(6, 25) → "24,0%". */
export function percentual(parte: number, total: number): string {
  const valor = total > 0 ? (parte / total) * 100 : 0;
  return `${valor.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

/** Quantidade de um rótulo. Um rótulo sem nenhum TCC não aparece na API, então vale 0. */
export function obterContagem(registro: ContagemPorRotulo, rotulo: string): number {
  return registro[rotulo] ?? 0;
}
