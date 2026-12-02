'use client';

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { CircleCheck, CircleExclamationPoint, Info, TriangleExclamationPoint, X, type LucideIcon } from 'lucide-react';
import type { TipoAlerta } from '@/componentes/comuns/Alerta';
import { juntarClasses } from '@/utilitarios/classes';

type TipoAviso = TipoAlerta;

interface Aviso {
  id: number;
  tipo: TipoAviso;
  mensagem: string;
}

interface ContextoAvisos {
  /** Mostra um aviso temporário no canto da tela. Ex.: mostrarAviso('sucesso', 'TCC cadastrado com sucesso.') */
  mostrarAviso: (tipo: TipoAviso, mensagem: string) => void;
}

const Contexto = createContext<ContextoAvisos | null>(null);

/** Tempo que cada aviso fica na tela. */
const DURACAO_MS = 5000;

const ESTILOS: Record<TipoAviso, { borda: string; icone: LucideIcon; corIcone: string }> = {
  info: { borda: 'border-l-sky-600', icone: Info, corIcone: 'text-sky-700' },
  sucesso: { borda: 'border-l-emerald-600', icone: CircleCheck, corIcone: 'text-emerald-700' },
  aviso: { borda: 'border-l-amber-500', icone: TriangleExclamationPoint, corIcone: 'text-amber-700' },
  erro: { borda: 'border-l-rose-600', icone: CircleExclamationPoint, corIcone: 'text-rose-700' },
};

/** Fica no layout raiz: disponibiliza useAvisos() para toda a aplicação. */
export function ProvedorAvisos({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const proximoId = useRef(0);

  const fecharAviso = useCallback((id: number) => {
    setAvisos((atuais) => atuais.filter((aviso) => aviso.id !== id));
  }, []);

  const mostrarAviso = useCallback(
    (tipo: TipoAviso, mensagem: string) => {
      proximoId.current += 1;
      const id = proximoId.current;
      setAvisos((atuais) => [...atuais.slice(-3), { id, tipo, mensagem }]);
      setTimeout(() => fecharAviso(id), DURACAO_MS);
    },
    [fecharAviso],
  );

  const valor = useMemo(() => ({ mostrarAviso }), [mostrarAviso]);

  return (
    <Contexto value={valor}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 print:hidden"
      >
        {avisos.map((aviso) => {
          const { borda, icone: Icone, corIcone } = ESTILOS[aviso.tipo];
          return (
            <div
              key={aviso.id}
              role={aviso.tipo === 'erro' ? 'alert' : 'status'}
              className={juntarClasses(
                'pointer-events-auto flex items-start gap-3 rounded-md border border-l-4 border-borda bg-white px-4 py-3 text-sm text-tinta shadow-lg',
                borda,
              )}
            >
              <Icone className={juntarClasses('mt-0.5 size-5 shrink-0', corIcone)} aria-hidden />
              <p className="flex-1 leading-relaxed">{aviso.mensagem}</p>
              <button
                type="button"
                onClick={() => fecharAviso(aviso.id)}
                aria-label="Fechar aviso"
                className="rounded p-0.5 text-tinta-suave hover:bg-papel hover:text-tinta"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          );
        })}
      </div>
    </Contexto>
  );
}

/** Acesso aos avisos em Client Components: const { mostrarAviso } = useAvisos(); */
export function useAvisos(): ContextoAvisos {
  const contexto = useContext(Contexto);
  if (!contexto) throw new Error('useAvisos precisa estar dentro de <ProvedorAvisos>.');
  return contexto;
}
