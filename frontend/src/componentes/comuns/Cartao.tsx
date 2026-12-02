import type { ReactNode } from 'react';
import { juntarClasses } from '@/utilitarios/classes';

interface PropsCartao {
  titulo?: string;
  descricao?: string;
  /** Botões ou links exibidos à direita do título */
  acoes?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Remove o espaçamento interno (útil para tabelas ocupando o cartão inteiro) */
  semEspacamento?: boolean;
}

/** Caixa branca com borda fina: base visual de seções, formulários e tabelas. */
export function Cartao({ titulo, descricao, acoes, children, className, semEspacamento = false }: PropsCartao) {
  return (
    <section className={juntarClasses('rounded-md border border-borda bg-white shadow-xs', className)}>
      {(titulo || acoes) && (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-borda px-5 py-4">
          <div className="min-w-0">
            {titulo && <h2 className="text-lg font-semibold text-tinta">{titulo}</h2>}
            {descricao && <p className="mt-0.5 text-sm text-tinta-suave">{descricao}</p>}
          </div>
          {acoes && <div className="flex flex-wrap gap-2">{acoes}</div>}
        </header>
      )}
      <div className={semEspacamento ? undefined : 'px-5 py-4'}>{children}</div>
    </section>
  );
}
