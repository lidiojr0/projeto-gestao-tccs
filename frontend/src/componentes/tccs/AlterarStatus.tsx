'use client';

import { useId, useState } from 'react';
import { CircleCheck, CircleX, RotateCcw, SendHorizontal, type LucideIcon } from 'lucide-react';
import { Botao, type VarianteBotao } from '@/componentes/comuns/Botao';
import { DialogoConfirmacao } from '@/componentes/comuns/DialogoConfirmacao';
import { useAlterarStatus } from '@/componentes/tccs/useAlterarStatus';
import { OPCOES_STATUS, STATUS_TCC } from '@/utilitarios/constantes';
import { juntarClasses } from '@/utilitarios/classes';
import type { CodigoStatus } from '@/tipos';

interface AcaoSugerida {
  rotulo: string;
  destino: CodigoStatus;
  variante: VarianteBotao;
  icone: LucideIcon;
}

/** Próximos passos mais comuns a partir de cada status. */
const ACOES_SUGERIDAS: Record<CodigoStatus, AcaoSugerida[]> = {
  '0': [{ rotulo: 'Marcar como enviado', destino: '1', variante: 'primario', icone: SendHorizontal }],
  '1': [
    { rotulo: 'Aprovar', destino: '2', variante: 'primario', icone: CircleCheck },
    { rotulo: 'Reprovar', destino: '3', variante: 'perigo', icone: CircleX },
    { rotulo: 'Devolver para elaboração', destino: '0', variante: 'secundario', icone: RotateCcw },
  ],
  '2': [{ rotulo: 'Reabrir avaliação', destino: '1', variante: 'secundario', icone: RotateCcw }],
  '3': [{ rotulo: 'Reabrir avaliação', destino: '1', variante: 'secundario', icone: RotateCcw }],
};

interface PropsAlterarStatus {
  tcc: { id: number; status: CodigoStatus; titulo: string };
}

/** Alteração de status na página do TCC: ações sugeridas, escolha livre e confirmação. */
export function AlterarStatus({ tcc }: PropsAlterarStatus) {
  const { alterar, alterando } = useAlterarStatus();
  const idGrupo = useId();
  const [destinoPendente, setDestinoPendente] = useState<CodigoStatus | null>(null);
  const [escolhendoOutro, setEscolhendoOutro] = useState(false);
  // null significa "nenhuma opção marcada ainda": vale o status atual, que muda após o refresh.
  const [escolhido, setEscolhido] = useState<CodigoStatus | null>(null);

  const opcaoMarcada = escolhido ?? tcc.status;

  async function confirmar() {
    if (!destinoPendente) return;
    const alterado = await alterar(tcc, destinoPendente);
    if (alterado) {
      setEscolhido(null);
      setEscolhendoOutro(false);
    }
    setDestinoPendente(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        {ACOES_SUGERIDAS[tcc.status].map((acao) => (
          <Botao
            key={acao.destino + acao.rotulo}
            variante={acao.variante}
            icone={acao.icone}
            disabled={alterando}
            onClick={() => setDestinoPendente(acao.destino)}
          >
            {acao.rotulo}
          </Botao>
        ))}
      </div>

      {escolhendoOutro ? (
        <div className="space-y-3 border-t border-borda pt-4">
          <p id={idGrupo} className="text-sm font-medium text-tinta">
            Escolher outro status
          </p>
          <div role="radiogroup" aria-labelledby={idGrupo} className="space-y-2">
            {OPCOES_STATUS.map(({ valor, rotulo }) => (
              <label
                key={valor}
                className={juntarClasses(
                  'flex cursor-pointer items-start gap-3 rounded-md border px-3 py-2 text-sm transition-colors',
                  'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-marinho',
                  opcaoMarcada === valor ? 'border-marinho bg-marinho-claro' : 'border-borda bg-white hover:bg-papel',
                )}
              >
                <input
                  type="radio"
                  name={`status-${idGrupo}`}
                  value={valor}
                  checked={opcaoMarcada === valor}
                  onChange={() => setEscolhido(valor)}
                  className="mt-1 accent-marinho"
                />
                <span>
                  <span
                    className={juntarClasses(
                      'inline-block rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
                      STATUS_TCC[valor].classes,
                    )}
                  >
                    {rotulo}
                  </span>
                  <span className="mt-1 block text-xs text-tinta-suave">{STATUS_TCC[valor].descricao}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Botao
              disabled={alterando || opcaoMarcada === tcc.status}
              onClick={() => setDestinoPendente(opcaoMarcada)}
            >
              Salvar status
            </Botao>
            <Botao
              variante="fantasma"
              disabled={alterando}
              onClick={() => {
                setEscolhendoOutro(false);
                setEscolhido(null);
              }}
            >
              Cancelar
            </Botao>
          </div>
        </div>
      ) : (
        <Botao variante="fantasma" tamanho="pequeno" onClick={() => setEscolhendoOutro(true)}>
          Escolher outro status
        </Botao>
      )}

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
    </div>
  );
}
