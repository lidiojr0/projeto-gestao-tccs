import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

export interface ItemTrilha {
  rotulo: string;
  /** Sem href, o item aparece como texto (normalmente o último, a página atual) */
  href?: string;
}

interface PropsTituloPagina {
  titulo: string;
  descricao?: string;
  /** Trilha de navegação. Ex.: [{ rotulo: 'Início', href: '/' }, { rotulo: 'Alunos' }] */
  trilha?: ItemTrilha[];
  /** Botões exibidos à direita do título (abaixo dele, no celular) */
  acoes?: ReactNode;
}

/** Cabeçalho padrão de toda página: trilha, título (h1), descrição e filete dourado. */
export function TituloPagina({ titulo, descricao, trilha, acoes }: PropsTituloPagina) {
  return (
    <header className="mb-8">
      {trilha && trilha.length > 0 && (
        <nav aria-label="Trilha de navegação" className="mb-3">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-tinta-suave">
            {trilha.map((item, indice) => {
              const ultimo = indice === trilha.length - 1;
              return (
                <li key={`${item.rotulo}-${indice}`} className="flex items-center gap-1">
                  {indice > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
                  {item.href && !ultimo ? (
                    <Link href={item.href} className="hover:text-marinho hover:underline">
                      {item.rotulo}
                    </Link>
                  ) : (
                    <span aria-current={ultimo ? 'page' : undefined} className={ultimo ? 'text-tinta' : undefined}>
                      {item.rotulo}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-3xl font-semibold text-balance text-marinho">{titulo}</h1>
          {descricao && <p className="mt-2 max-w-3xl text-tinta-suave">{descricao}</p>}
        </div>
        {acoes && <div className="flex flex-wrap gap-2 sm:shrink-0">{acoes}</div>}
      </div>

      <div className="mt-4 h-0.5 w-16 bg-dourado" aria-hidden />
    </header>
  );
}
