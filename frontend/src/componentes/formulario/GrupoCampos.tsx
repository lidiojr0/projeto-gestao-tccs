import type { ReactNode } from 'react';

/** Agrupa campos relacionados de um formulário, com um título de seção. */
export function GrupoCampos({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-md border border-borda bg-white px-5 pb-5">
      <legend className="float-left mb-4 w-full border-b border-dourado/60 pt-4 pb-2 font-serifada text-xl font-semibold text-tinta">
        {titulo}
      </legend>
      <div className="clear-both grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
