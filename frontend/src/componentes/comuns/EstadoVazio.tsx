import type { ReactNode } from 'react';
import { Inbox, type LucideIcon } from 'lucide-react';

interface PropsEstadoVazio {
  titulo: string;
  descricao?: string;
  /** Botão ou link sugerindo o próximo passo */
  acao?: ReactNode;
  icone?: LucideIcon;
}

/** Exibido quando não há nada para mostrar (lista vazia, seção em desenvolvimento). */
export function EstadoVazio({ titulo, descricao, acao, icone: Icone = Inbox }: PropsEstadoVazio) {
  return (
    <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-borda bg-white px-6 py-12 text-center">
      <Icone className="size-10 text-dourado" aria-hidden />
      <p className="mt-3 font-serifada text-lg font-semibold text-tinta">{titulo}</p>
      {descricao && <p className="mt-1 max-w-md text-sm text-tinta-suave">{descricao}</p>}
      {acao && <div className="mt-5">{acao}</div>}
    </div>
  );
}
