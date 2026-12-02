/*
 * Tipos dos dados da API (Django REST Framework).
 * Os nomes dos campos são idênticos aos do backend (snake_case). Não renomeie.
 */

export type CodigoStatus = '0' | '1' | '2' | '3';
export type CodigoTipo = 'MONOGRAFIA' | 'RELATORIO_ESTAGIO' | 'RELATORIO_TECNICO' | 'ARTIGO';
export type CodigoIdioma = 'PT' | 'EN';

export interface UnidadeAcademica {
  id: number;
  nome: string;
  sigla: string;
}

export interface Departamento {
  id: number;
  nome: string;
  sigla: string;
  /** ID da unidade acadêmica */
  unidade_academica: number;
}

export interface Curso {
  id: number;
  nome: string;
  sigla: string;
  codigo: string;
}

export interface Aluno {
  id: number;
  nome: string;
  matricula: string;
  /** ID do curso */
  curso: number;
}

export interface Professor {
  id: number;
  nome: string;
  /** ID do departamento */
  departamento: number;
}

export interface Tcc {
  id: number;
  titulo: string;
  resumo: string;
  /** Palavras separadas por vírgula */
  palavras_chave: string;
  tipo: CodigoTipo;
  idioma: CodigoIdioma;
  /** IDs (aluno e professores) */
  aluno: number;
  orientador: number;
  coorientador: number | null;
  presidente: number;
  primeiro_membro: number;
  segundo_membro: number;
  /** Ex.: "2024/1". Pode vir null ou vazio. */
  semestre_letivo_defesa: string | null;
  status: CodigoStatus;
  /** URL absoluta do PDF ou null */
  arquivo: string | null;
  /** Rótulos prontos enviados pela API */
  status_display: string;
  tipo_display: string;
  idioma_display: string;
}

/** Objeto { rótulo: quantidade } usado pelas estatísticas. */
export type ContagemPorRotulo = Record<string, number>;

export interface Estatisticas {
  total_geral: number;
  por_status: ContagemPorRotulo;
  por_tipo: ContagemPorRotulo;
  por_idioma: ContagemPorRotulo;
  por_semestre: ContagemPorRotulo;
  por_orientador: ContagemPorRotulo;
  por_coorientador: ContagemPorRotulo;
  por_curso: ContagemPorRotulo;
  por_departamento: ContagemPorRotulo;
  por_unidade_academica: ContagemPorRotulo;
}

/** Erros de validação do DRF: { campo: ["mensagem", ...] } */
export type ErrosValidacao = Record<string, string[]>;

/** Tipo do `searchParams` recebido pelas páginas (é uma Promise). */
export type ParametrosUrl = Promise<Record<string, string | string[] | undefined>>;

/** Opção de um campo de seleção. */
export interface Opcao<T extends string = string> {
  valor: T;
  rotulo: string;
}
