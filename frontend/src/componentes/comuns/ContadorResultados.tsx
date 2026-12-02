import type { ReactNode } from 'react';

interface PropsContadorResultados {
  total: number;
  /** Ex.: "aluno encontrado" */
  singular: string;
  /** Ex.: "alunos encontrados" */
  plural: string;
  /** Texto extra ao final. Ex.: " · 2 filtros ativos" */
  complemento?: ReactNode;
}

/** Linha acima das tabelas: "12 alunos encontrados". */
export function ContadorResultados({ total, singular, plural, complemento }: PropsContadorResultados) {
  return (
    <p className="mb-3 text-sm text-tinta-suave">
      <strong className="font-semibold text-tinta">{total.toLocaleString('pt-BR')}</strong>{' '}
      {total === 1 ? singular : plural}
      {complemento}
    </p>
  );
}
