'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash } from 'lucide-react';
import { useAvisos } from '@/componentes/comuns/Avisos';
import { Botao } from '@/componentes/comuns/Botao';
import { DialogoConfirmacao } from '@/componentes/comuns/DialogoConfirmacao';
import { excluirTcc } from '@/servicos/tccs';
import { mensagemDeErro } from '@/utilitarios/erros';

/** Botão de exclusão de um TCC, com confirmação. Ao excluir, volta para a listagem. */
export function BotaoExcluirTcc({ id, titulo }: { id: number; titulo: string }) {
  const router = useRouter();
  const { mostrarAviso } = useAvisos();
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  async function confirmarExclusao() {
    setExcluindo(true);
    try {
      await excluirTcc(id);
      mostrarAviso('sucesso', 'TCC excluído com sucesso.');
      router.push('/tccs');
    } catch (erro) {
      mostrarAviso('erro', mensagemDeErro(erro));
      setExcluindo(false);
      setConfirmando(false);
    }
  }

  return (
    <>
      <Botao variante="perigo" icone={Trash} onClick={() => setConfirmando(true)}>
        Excluir TCC
      </Botao>
      <DialogoConfirmacao
        aberto={confirmando}
        titulo="Excluir TCC"
        mensagem={
          <>
            Deseja excluir o TCC “{titulo}”? Esta ação não pode ser desfeita.
          </>
        }
        textoConfirmar="Excluir"
        variante="perigo"
        carregando={excluindo}
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setConfirmando(false)}
      />
    </>
  );
}
