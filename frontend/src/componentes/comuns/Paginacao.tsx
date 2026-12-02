import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { juntarClasses } from '@/utilitarios/classes';
import { ITENS_POR_PAGINA } from '@/utilitarios/constantes';
import { montarHref } from '@/utilitarios/parametros';

interface PropsPaginacao {
  /** Rota da página. Ex.: '/alunos' */
  caminho: string;
  /** Demais parâmetros da URL que devem ser mantidos (busca, filtros) */
  parametros: Record<string, string | number | undefined>;
  paginaAtual: number;
  totalPaginas: number;
  total: number;
  porPagina?: number;
}

type ItemPaginacao = number | 'reticencias';

/** Quais números exibir. Ex.: página 5 de 10 → 1 … 4 5 6 … 10 */
function calcularItens(atual: number, total: number): ItemPaginacao[] {
  const paginas = [...new Set([1, atual - 1, atual, atual + 1, total])]
    .filter((pagina) => pagina >= 1 && pagina <= total)
    .sort((a, b) => a - b);

  const itens: ItemPaginacao[] = [];
  paginas.forEach((pagina, indice) => {
    const anterior = paginas[indice - 1];
    if (anterior !== undefined && pagina - anterior === 2) itens.push(anterior + 1);
    else if (anterior !== undefined && pagina - anterior > 2) itens.push('reticencias');
    itens.push(pagina);
  });
  return itens;
}

const CLASSE_ITEM = 'inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm transition-colors';

/** "Exibindo 1–15 de 100" + links de página. Não aparece quando há uma página só. */
export function Paginacao({
  caminho,
  parametros,
  paginaAtual,
  totalPaginas,
  total,
  porPagina = ITENS_POR_PAGINA,
}: PropsPaginacao) {
  if (totalPaginas <= 1) return null;

  const inicio = (paginaAtual - 1) * porPagina + 1;
  const fim = Math.min(paginaAtual * porPagina, total);
  const hrefDaPagina = (pagina: number) =>
    montarHref(caminho, { ...parametros, pagina: pagina > 1 ? pagina : undefined });

  return (
    <nav aria-label="Paginação" className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-sm text-tinta-suave">
        Exibindo{' '}
        <strong className="font-semibold text-tinta">
          {inicio}–{fim}
        </strong>{' '}
        de <strong className="font-semibold text-tinta">{total}</strong>
      </p>

      <ul className="flex flex-wrap items-center gap-1">
        <li>
          {paginaAtual > 1 ? (
            <Link
              href={hrefDaPagina(paginaAtual - 1)}
              aria-label="Página anterior"
              className={juntarClasses(CLASSE_ITEM, 'border-borda bg-white text-tinta hover:bg-marinho-claro')}
            >
              <ChevronLeft className="size-4" aria-hidden />
            </Link>
          ) : (
            <span aria-hidden className={juntarClasses(CLASSE_ITEM, 'border-borda bg-white text-tinta opacity-40')}>
              <ChevronLeft className="size-4" />
            </span>
          )}
        </li>

        {calcularItens(paginaAtual, totalPaginas).map((item, indice) =>
          item === 'reticencias' ? (
            <li key={`reticencias-${indice}`} aria-hidden className="px-1 text-tinta-suave">
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefDaPagina(item)}
                aria-label={`Página ${item}`}
                aria-current={item === paginaAtual ? 'page' : undefined}
                className={juntarClasses(
                  CLASSE_ITEM,
                  item === paginaAtual
                    ? 'border-marinho bg-marinho font-semibold text-white'
                    : 'border-borda bg-white text-tinta hover:bg-marinho-claro',
                )}
              >
                {item}
              </Link>
            </li>
          ),
        )}

        <li>
          {paginaAtual < totalPaginas ? (
            <Link
              href={hrefDaPagina(paginaAtual + 1)}
              aria-label="Próxima página"
              className={juntarClasses(CLASSE_ITEM, 'border-borda bg-white text-tinta hover:bg-marinho-claro')}
            >
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          ) : (
            <span aria-hidden className={juntarClasses(CLASSE_ITEM, 'border-borda bg-white text-tinta opacity-40')}>
              <ChevronRight className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
