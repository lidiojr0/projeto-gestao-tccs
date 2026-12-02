import Link from 'next/link';
import type { ParametrosUrl } from '@/tipos';
import { ContadorResultados } from '@/componentes/comuns/ContadorResultados';
import { Paginacao } from '@/componentes/comuns/Paginacao';
import { Selo } from '@/componentes/comuns/Selo';
import { Tabela } from '@/componentes/comuns/Tabela';
import { listarAlunos } from '@/servicos/alunos';
import { listarCursos } from '@/servicos/cursos';
import { listarTccs } from '@/servicos/tccs';
import { agruparPor, criarMapaPorId, ordenarPorNome, paginar } from '@/utilitarios/listas';
import { lerNumero, lerTexto } from '@/utilitarios/parametros';

/** Lista de alunos. A busca usa a própria API (?search=), que procura por nome e matrícula. */
export async function ListaAlunos({ searchParams }: { searchParams: ParametrosUrl }) {
  const parametros = await searchParams;
  const busca = lerTexto(parametros.busca);
  const pagina = lerNumero(parametros.pagina, 1);

  // Requisições em paralelo: a API devolve só IDs, então cruzamos com cursos e TCCs.
  const [alunos, cursos, tccs] = await Promise.all([listarAlunos(busca), listarCursos(), listarTccs()]);

  const cursoPorId = criarMapaPorId(cursos);
  const tccsPorAluno = agruparPor(tccs, (tcc) => tcc.aluno);
  const resultado = paginar(ordenarPorNome(alunos), pagina);

  return (
    <>
      <ContadorResultados total={resultado.total} singular="aluno encontrado" plural="alunos encontrados" />
      <Tabela
        legenda="Lista de alunos"
        dados={resultado.itens}
        chave={(aluno) => aluno.id}
        vazio="Nenhum aluno encontrado para a busca informada."
        colunas={[
          { titulo: 'Nome', celula: (aluno) => <span className="font-medium">{aluno.nome}</span> },
          { titulo: 'Matrícula', className: 'w-32 tabular-nums', celula: (aluno) => aluno.matricula },
          {
            titulo: 'Curso',
            celula: (aluno) => {
              const curso = cursoPorId.get(aluno.curso);
              if (!curso) return '—';
              return (
                <span className="flex flex-wrap items-center gap-2">
                  <Selo tom="marinho">{curso.sigla}</Selo>
                  <span className="text-tinta-suave">{curso.nome}</span>
                </span>
              );
            },
          },
          {
            titulo: 'TCC',
            className: 'min-w-56',
            celula: (aluno) => {
              const tccsDoAluno = tccsPorAluno.get(aluno.id);
              if (!tccsDoAluno) return <span className="text-tinta-suave">—</span>;
              return (
                <ul className="space-y-1">
                  {tccsDoAluno.map((tcc) => (
                    <li key={tcc.id}>
                      <Link href={`/tccs/${tcc.id}`} className="link font-normal">
                        {tcc.titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              );
            },
          },
        ]}
      />
      <Paginacao
        caminho="/alunos"
        parametros={{ busca }}
        paginaAtual={resultado.paginaAtual}
        totalPaginas={resultado.totalPaginas}
        total={resultado.total}
      />
    </>
  );
}
