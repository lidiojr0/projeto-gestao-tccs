import type { ReactNode } from 'react';
import { CircleCheck, CircleExclamationPoint, Info, TriangleExclamationPoint, type LucideIcon } from 'lucide-react';
import { juntarClasses } from '@/utilitarios/classes';

export type TipoAlerta = 'info' | 'sucesso' | 'aviso' | 'erro';

const ESTILOS: Record<TipoAlerta, { classes: string; icone: LucideIcon }> = {
  info: { classes: 'border-sky-200 bg-sky-50 text-sky-900', icone: Info },
  sucesso: { classes: 'border-emerald-200 bg-emerald-50 text-emerald-900', icone: CircleCheck },
  aviso: { classes: 'border-amber-200 bg-amber-50 text-amber-900', icone: TriangleExclamationPoint },
  erro: { classes: 'border-rose-200 bg-rose-50 text-rose-900', icone: CircleExclamationPoint },
};

interface PropsAlerta {
  tipo?: TipoAlerta;
  titulo?: string;
  children?: ReactNode;
  className?: string;
}

/** Mensagem fixa na tela (erro de carregamento, instrução, confirmação). */
export function Alerta({ tipo = 'info', titulo, children, className }: PropsAlerta) {
  const { classes, icone: Icone } = ESTILOS[tipo];

  return (
    <div
      role={tipo === 'erro' ? 'alert' : 'status'}
      className={juntarClasses('flex gap-3 rounded-md border px-4 py-3 text-sm', classes, className)}
    >
      <Icone className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="min-w-0 space-y-1">
        {titulo && <p className="font-semibold">{titulo}</p>}
        {children && <div className="leading-relaxed">{children}</div>}
      </div>
    </div>
  );
}
