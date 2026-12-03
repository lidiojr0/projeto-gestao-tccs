import type { LucideIcon } from 'lucide-react';
import { juntarClasses } from '@/utilitarios/classes';

type TomIndicador = 'marinho' | 'dourado' | 'ambar' | 'azul' | 'verde' | 'vermelho';

const CLASSES_BORDA: Record<TomIndicador, string> = {
  marinho: 'border-t-marinho',
  dourado: 'border-t-dourado',
  ambar: 'border-t-amber-600',
  azul: 'border-t-sky-600',
  verde: 'border-t-emerald-600',
  vermelho: 'border-t-rose-600',
};

interface PropsCartaoIndicador {
  rotulo: string;
  valor: string | number;
  /** Informação complementar abaixo do valor. Ex.: "24,0% do total" */
  detalhe?: string;
  icone: LucideIcon;
  tom?: TomIndicador;
}

/** Indicador do painel: número grande, rótulo e uma borda superior colorida conforme o tom. */
export function CartaoIndicador({ rotulo, valor, detalhe, icone: Icone, tom = 'marinho' }: PropsCartaoIndicador) {
  return (
    <div
      className={juntarClasses(
        'rounded-md border border-t-4 border-borda bg-white px-4 py-4 shadow-xs print:break-inside-avoid',
        CLASSES_BORDA[tom],
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-tinta-suave">{rotulo}</p>
        <Icone className="size-5 shrink-0 text-tinta-suave" aria-hidden />
      </div>
      <p className="mt-2 font-serifada text-3xl font-semibold text-tinta">{valor}</p>
      {detalhe && <p className="mt-1 text-xs text-tinta-suave">{detalhe}</p>}
    </div>
  );
}
