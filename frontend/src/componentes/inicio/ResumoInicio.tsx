import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Cartao } from '@/componentes/comuns/Cartao';
import { obterEstatisticas } from '@/servicos/tccs';
import { STATUS_TCC } from '@/utilitarios/constantes';
import { obterContagem, percentual } from '@/utilitarios/graficos';

/** Resumo numérico da página inicial (Server Component). */
export async function ResumoInicio() {
  const estatisticas = await obterEstatisticas();
  const aguardando = obterContagem(estatisticas.por_status, STATUS_TCC['1'].rotulo);
  const aprovados = obterContagem(estatisticas.por_status, STATUS_TCC['2'].rotulo);
  const reprovados = obterContagem(estatisticas.por_status, STATUS_TCC['3'].rotulo);

  const indicadores = [
    { rotulo: 'Total de TCCs', valor: String(estatisticas.total_geral) },
    { rotulo: 'Aguardando avaliação', valor: String(aguardando) },
    { rotulo: 'Aprovados', valor: String(aprovados) },
    { rotulo: 'Taxa de aprovação', valor: percentual(aprovados, aprovados + reprovados) },
  ];

  return (
    <Cartao
      titulo="Resumo"
      descricao="Situação geral dos trabalhos."
      acoes={
        <Link href="/painel" className="link inline-flex items-center gap-1 text-sm">
          Ver painel completo
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      }
    >
      <dl className="grid grid-cols-2 gap-4">
        {indicadores.map(({ rotulo, valor }) => (
          <div key={rotulo} className="rounded-md bg-marinho-claro px-4 py-3">
            <dt className="text-sm text-tinta-suave">{rotulo}</dt>
            <dd className="mt-1 font-serifada text-2xl font-semibold text-marinho">{valor}</dd>
          </div>
        ))}
      </dl>
    </Cartao>
  );
}
