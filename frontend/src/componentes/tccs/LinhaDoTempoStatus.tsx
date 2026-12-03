import { Check } from 'lucide-react';
import type { CodigoStatus } from '@/tipos';
import { STATUS_TCC } from '@/utilitarios/constantes';
import { juntarClasses } from '@/utilitarios/classes';

type SituacaoEtapa = 'concluida' | 'atual' | 'futura';

interface Etapa {
  titulo: string;
  descricao: string;
  situacao: SituacaoEtapa;
  /** Cor do marcador quando a etapa é a atual */
  corAtual: string;
}

const COR_MARCADOR_ATUAL: Record<CodigoStatus, string> = {
  '0': 'bg-amber-600 ring-amber-600/30',
  '1': 'bg-sky-600 ring-sky-600/30',
  '2': 'bg-emerald-600 ring-emerald-600/30',
  '3': 'bg-rose-600 ring-rose-600/30',
};

function montarEtapas(status: CodigoStatus): Etapa[] {
  const avaliado = status === '2' || status === '3';
  const posicaoAtual = avaliado ? 2 : Number(status);
  const situacao = (posicao: number): SituacaoEtapa =>
    posicao < posicaoAtual ? 'concluida' : posicao === posicaoAtual ? 'atual' : 'futura';

  return [
    {
      titulo: 'Em elaboração',
      descricao: 'O aluno desenvolve o trabalho.',
      situacao: situacao(0),
      corAtual: COR_MARCADOR_ATUAL['0'],
    },
    {
      titulo: 'Enviado para avaliação',
      descricao: 'Aguarda o parecer da banca examinadora.',
      situacao: situacao(1),
      corAtual: COR_MARCADOR_ATUAL['1'],
    },
    {
      titulo: avaliado ? STATUS_TCC[status].rotulo : 'Avaliado',
      descricao: avaliado ? STATUS_TCC[status].descricao : 'Resultado final: aprovado ou reprovado.',
      situacao: situacao(2),
      corAtual: COR_MARCADOR_ATUAL[status === '3' ? '3' : '2'],
    },
  ];
}

/** Linha do tempo vertical com as três etapas de um TCC: elaboração, envio e avaliação. */
export function LinhaDoTempoStatus({ status }: { status: CodigoStatus }) {
  const etapas = montarEtapas(status);

  return (
    <ol className="space-y-0" aria-label="Etapas do trabalho">
      {etapas.map((etapa, indice) => {
        const ultima = indice === etapas.length - 1;
        return (
          <li
            key={etapa.titulo}
            aria-current={etapa.situacao === 'atual' ? 'step' : undefined}
            className="relative flex gap-3 pb-6 last:pb-0"
          >
            {!ultima && (
              <span
                className={juntarClasses(
                  'absolute top-6 left-[11px] h-[calc(100%-1.5rem)] w-0.5',
                  etapa.situacao === 'concluida' ? 'bg-marinho' : 'bg-borda',
                )}
                aria-hidden
              />
            )}
            <span
              className={juntarClasses(
                'relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full',
                etapa.situacao === 'concluida' && 'bg-marinho text-white',
                etapa.situacao === 'atual' && juntarClasses('text-white ring-4', etapa.corAtual),
                etapa.situacao === 'futura' && 'border-2 border-borda bg-white',
              )}
              aria-hidden
            >
              {etapa.situacao !== 'futura' && <Check className="size-3.5" />}
            </span>
            <div className="min-w-0">
              <p
                className={juntarClasses(
                  'text-sm font-semibold',
                  etapa.situacao === 'futura' ? 'text-tinta-suave' : 'text-tinta',
                )}
              >
                {etapa.titulo}
                <span className="sr-only">
                  {etapa.situacao === 'concluida' && ' (etapa concluída)'}
                  {etapa.situacao === 'atual' && ' (etapa atual)'}
                  {etapa.situacao === 'futura' && ' (etapa futura)'}
                </span>
              </p>
              <p className="text-xs text-tinta-suave">{etapa.descricao}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
