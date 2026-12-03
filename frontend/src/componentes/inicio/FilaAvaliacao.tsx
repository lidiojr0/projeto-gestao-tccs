import Link from 'next/link';
import { ArrowRight, ClipboardCheck } from 'lucide-react';
import { Cartao } from '@/componentes/comuns/Cartao';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { AcoesAvaliacao } from '@/componentes/inicio/AcoesAvaliacao';
import { listarAlunos } from '@/servicos/alunos';
import { listarProfessores } from '@/servicos/professores';
import { listarTccs } from '@/servicos/tccs';
import { criarMapaPorId } from '@/utilitarios/listas';
import type { Tcc } from '@/tipos';

const LIMITE_FILA = 5;

/** Semestre mais recente primeiro; TCCs sem semestre vão para o fim. */
function compararPorSemestreRecente(a: Tcc, b: Tcc): number {
  return (b.semestre_letivo_defesa ?? '').localeCompare(a.semestre_letivo_defesa ?? '') || a.id - b.id;
}

/** Fila de avaliação: os TCCs enviados (status 1) que aguardam o resultado da banca. */
export async function FilaAvaliacao() {
  const [tccs, alunos, professores] = await Promise.all([listarTccs(), listarAlunos(), listarProfessores()]);
  const alunoPorId = criarMapaPorId(alunos);
  const professorPorId = criarMapaPorId(professores);

  const fila = tccs
    .filter((tcc) => tcc.status === '1')
    .sort(compararPorSemestreRecente)
    .slice(0, LIMITE_FILA);

  return (
    <Cartao
      titulo="Fila de avaliação"
      descricao="Trabalhos enviados que aguardam o resultado da banca."
      acoes={
        <Link href="/tccs?status=1" className="link inline-flex items-center gap-1 text-sm">
          Ver todos
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      }
      semEspacamento
    >
      {fila.length === 0 ? (
        <div className="p-5">
          <EstadoVazio icone={ClipboardCheck} titulo="Nenhum trabalho aguardando avaliação." />
        </div>
      ) : (
        <ul className="divide-y divide-borda">
          {fila.map((tcc) => (
            <li key={tcc.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <Link href={`/tccs/${tcc.id}`} className="link font-medium">
                  {tcc.titulo}
                </Link>
                <p className="mt-1 text-sm text-tinta-suave">
                  {alunoPorId.get(tcc.aluno)?.nome ?? '—'} · Orientador: {professorPorId.get(tcc.orientador)?.nome ?? '—'}
                </p>
              </div>
              <AcoesAvaliacao tcc={{ id: tcc.id, titulo: tcc.titulo }} />
            </li>
          ))}
        </ul>
      )}
    </Cartao>
  );
}
