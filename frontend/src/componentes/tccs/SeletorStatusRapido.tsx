'use client';

import { useState } from 'react';
import { DialogoConfirmacao } from '@/componentes/comuns/DialogoConfirmacao';
import { useAlterarStatus } from '@/componentes/tccs/useAlterarStatus';
import { OPCOES_STATUS, STATUS_TCC } from '@/utilitarios/constantes';
import { juntarClasses } from '@/utilitarios/classes';
import type { CodigoStatus } from '@/tipos';

interface PropsSeletorStatusRapido {
  tcc: { id: number; status: CodigoStatus; titulo: string };
}

/** Select compacto com a cor do status atual. Toda mudança passa por uma confirmação. */
export function SeletorStatusRapido({ tcc }: PropsSeletorStatusRapido) {
  const { alterar, alterando } = useAlterarStatus();
  const [destinoPendente, setDestinoPendente] = useState<CodigoStatus | null>(null);

  async function confirmar() {
    if (!destinoPendente) return;
    await alterar(tcc, destinoPendente);
    setDestinoPendente(null);
  }

  return (
    <>
      {/* Controlado: enquanto a mudança não é confirmada, o select continua mostrando o status atual. */}
      <select
        value={tcc.status}
        disabled={alterando}
        aria-label={`Alterar status do TCC ${tcc.titulo}`}
        onChange={(evento) => setDestinoPendente(evento.target.value as CodigoStatus)}
        className={juntarClasses(
          'cursor-pointer rounded-full py-0.5 pr-7 pl-2.5 text-xs font-medium ring-1 ring-inset',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marinho',
          'disabled:cursor-not-allowed disabled:opacity-60',
          STATUS_TCC[tcc.status].classes,
        )}
      >
        {OPCOES_STATUS.map(({ valor, rotulo }) => (
          <option key={valor} value={valor} className="bg-white text-tinta">
            {rotulo}
          </option>
        ))}
      </select>

      <DialogoConfirmacao
        aberto={destinoPendente !== null}
        titulo="Alterar status"
        mensagem={
          destinoPendente && (
            <>
              Alterar o status de &lsquo;{STATUS_TCC[tcc.status].rotulo}&rsquo; para &lsquo;
              {STATUS_TCC[destinoPendente].rotulo}&rsquo;?
              <span className="mt-2 block text-tinta-suave">{tcc.titulo}</span>
            </>
          )
        }
        textoConfirmar="Alterar status"
        carregando={alterando}
        aoConfirmar={confirmar}
        aoCancelar={() => setDestinoPendente(null)}
      />
    </>
  );
}
