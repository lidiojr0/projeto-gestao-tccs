import { LoaderCircle } from 'lucide-react';

/** Indicador de carregamento genérico (fallback de <Suspense>). */
export function Carregando({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-tinta-suave">
      <LoaderCircle className="size-5 animate-spin text-marinho" aria-hidden />
      <span className="text-sm">{texto}</span>
    </div>
  );
}

/** Esqueleto de tabela (fallback de <Suspense> das listagens). */
export function EsqueletoTabela({ linhas = 8, colunas = 4 }: { linhas?: number; colunas?: number }) {
  return (
    <div role="status" className="overflow-hidden rounded-md border border-borda bg-white">
      <div className="h-11 bg-marinho-claro" />
      <div className="divide-y divide-borda">
        {Array.from({ length: linhas }, (_, linha) => (
          <div key={linha} className="flex gap-6 px-4 py-4">
            {Array.from({ length: colunas }, (_, coluna) => (
              <div key={coluna} className="h-4 flex-1 animate-pulse rounded bg-borda/70" />
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">Carregando dados...</span>
    </div>
  );
}
