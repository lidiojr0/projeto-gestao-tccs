import type { ParametrosUrl } from '@/tipos';
import { ContadorResultados } from '@/componentes/comuns/ContadorResultados';
import { Selo } from '@/componentes/comuns/Selo';
import { Tabela } from '@/componentes/comuns/Tabela';
import { listarAlunos } from '@/servicos/alunos';
import { listarCursos } from '@/servicos/cursos';
import { listarTccs } from '@/servicos/tccs';
import { contarPor, criarMapaPorId, ordenarPorNome } from '@/utilitarios/listas';
import { lerTexto } from '@/utilitarios/parametros';
import { contemTexto } from '@/utilitarios/texto';

/** Lista de cursos. A API não tem busca neste recurso: o filtro é feito aqui, ignorando acentos. */
export async function ListaCursos({ searchParams }: { searchParams: ParametrosUrl }) {
  const busca = lerTexto((await searchParams).busca);

  const [cursos, alunos, tccs] = await Promise.all([listarCursos(), listarAlunos(), listarTccs()]);

  const alunoPorId = criarMapaPorId(alunos);
  const alunosPorCurso = contarPor(alunos, (aluno) => aluno.curso);
  const tccsPorCurso = contarPor(tccs, (tcc) => alunoPorId.get(tcc.aluno)?.curso);

  const filtrados = ordenarPorNome(cursos).filter((curso) => contemTexto([curso.nome, curso.sigla, curso.codigo], busca));

  return (
    <>
      <ContadorResultados total={filtrados.length} singular="curso encontrado" plural="cursos encontrados" />
      <Tabela
        legenda="Lista de cursos"
        dados={filtrados}
        chave={(curso) => curso.id}
        vazio="Nenhum curso encontrado para a busca informada."
        colunas={[
          { titulo: 'Código', className: 'w-28 tabular-nums', celula: (curso) => curso.codigo },
          { titulo: 'Sigla', className: 'w-28', celula: (curso) => <Selo tom="marinho">{curso.sigla}</Selo> },
          { titulo: 'Nome', celula: (curso) => <span className="font-medium">{curso.nome}</span> },
          {
            titulo: 'Alunos',
            className: 'w-28 text-right tabular-nums',
            celula: (curso) => alunosPorCurso.get(curso.id) ?? 0,
          },
          {
            titulo: 'TCCs',
            className: 'w-28 text-right tabular-nums',
            celula: (curso) => tccsPorCurso.get(curso.id) ?? 0,
          },
        ]}
      />
    </>
  );
}
