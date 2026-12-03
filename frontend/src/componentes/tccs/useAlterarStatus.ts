'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAvisos } from '@/componentes/comuns/Avisos';
import { alterarStatusTcc } from '@/servicos/tccs';
import { STATUS_TCC } from '@/utilitarios/constantes';
import { mensagemDeErro } from '@/utilitarios/erros';
import type { CodigoStatus } from '@/tipos';

/**
 * Lógica compartilhada de alteração de status (página do TCC, listagem e fila de avaliação).
 * Envia o PATCH, avisa o resultado e recarrega os dados da tela.
 */
export function useAlterarStatus() {
  const router = useRouter();
  const { mostrarAviso } = useAvisos();
  const [alterando, setAlterando] = useState(false);

  /** Devolve true se o status foi alterado e false se a API recusou ou não respondeu. */
  async function alterar(tcc: { id: number }, novoStatus: CodigoStatus): Promise<boolean> {
    setAlterando(true);
    try {
      await alterarStatusTcc(tcc.id, novoStatus);
      mostrarAviso('sucesso', `Status alterado para ${STATUS_TCC[novoStatus].rotulo}.`);
      router.refresh();
      return true;
    } catch (erro) {
      mostrarAviso('erro', mensagemDeErro(erro));
      return false;
    } finally {
      setAlterando(false);
    }
  }

  return { alterar, alterando };
}
