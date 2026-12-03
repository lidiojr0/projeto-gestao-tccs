'use client';

import { useState } from 'react';
import { CircleCheck, CircleX } from 'lucide-react';
import { Botao } from '@/componentes/comuns/Botao';
import { DialogoConfirmacao } from '@/componentes/comuns/DialogoConfirmacao';
import { useAlterarStatus } from '@/componentes/tccs/useAlterarStatus';
import { STATUS_TCC } from '@/utilitarios/constantes';
import type { CodigoStatus } from '@/tipos';

type ResultadoAvaliacao = Extract<CodigoStatus, '2' | '3'>;

interface PropsAcoesAvaliacao {
  tcc: { id: number; titulo: string };
}

/** Botões "Aprovar" e "Reprovar" de um TCC enviado, com confirmação antes de gravar. */
export function AcoesAvaliacao({ tcc }: PropsAcoesAvaliacao) {
  const { alterar, alterando } = useAlterarStatus();
  const [resultado, setResultado] = useState<ResultadoAvaliacao | null>(null);

  async function confirmar() {
    if (!resultado) return;
    await alterar(tcc, resultado);
    setResultado(null);
  }

  return (
    <>
      <div className="flex gap-2">
        <Botao
          tamanho="pequeno"
          icone={CircleCheck}
          disabled={alterando}
          aria-label={`Aprovar o TCC ${tcc.titulo}`}
          onClick={() => setResultado('2')}
        >
          Aprovar
        </Botao>
        <Botao
          tamanho="pequeno"
          variante="perigo"
          icone={CircleX}
          disabled={alterando}
          aria-label={`Reprovar o TCC ${tcc.titulo}`}
          onClick={() => setResultado('3')}
        >
          Reprovar
        </Botao>
      </div>

      <DialogoConfirmacao
        aberto={resultado !== null}
        titulo={resultado === '3' ? 'Reprovar TCC' : 'Aprovar TCC'}
        mensagem={
          resultado && (
            <>
              Alterar o status de &lsquo;{STATUS_TCC['1'].rotulo}&rsquo; para &lsquo;{STATUS_TCC[resultado].rotulo}
              &rsquo;?
              <span className="mt-2 block text-tinta-suave">{tcc.titulo}</span>
            </>
          )
        }
        textoConfirmar={resultado === '3' ? 'Reprovar' : 'Aprovar'}
        variante={resultado === '3' ? 'perigo' : 'primario'}
        carregando={alterando}
        aoConfirmar={confirmar}
        aoCancelar={() => setResultado(null)}
      />
    </>
  );
}
