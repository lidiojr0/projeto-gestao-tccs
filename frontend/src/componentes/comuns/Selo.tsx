import type { ReactNode } from 'react';
import { juntarClasses } from '@/utilitarios/classes';

type TomSelo = 'neutro' | 'marinho' | 'dourado';

const CLASSES_TOM: Record<TomSelo, string> = {
  neutro: 'bg-papel text-tinta-suave ring-borda',
  marinho: 'bg-marinho-claro text-marinho ring-marinho/20',
  dourado: 'bg-dourado-claro text-tinta ring-dourado/40',
};

interface PropsSelo {
  children: ReactNode;
  tom?: TomSelo;
  /** Texto completo exibido ao passar o mouse (ex.: nome por extenso de uma sigla) */
  title?: string;
  className?: string;
}

/** Etiqueta pequena: siglas, tipo do trabalho, palavras-chave. */
export function Selo({ children, tom = 'neutro', title, className }: PropsSelo) {
  return (
    <span
      title={title}
      className={juntarClasses(
        'inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        CLASSES_TOM[tom],
        className,
      )}
    >
      {children}
    </span>
  );
}
