import Link from 'next/link';
import type { ParametrosUrl } from '@/tipos';
import { ContadorResultados } from '@/componentes/comuns/ContadorResultados';
import { Paginacao } from '@/componentes/comuns/Paginacao';
import { Selo } from '@/componentes/comuns/Selo';
import { Tabela } from '@/componentes/comuns/Tabela';
import { listarDepartamentos } from '@/servicos/departamentos';
import { listarProfessores } from '@/servicos/professores';
import { listarTccs } from '@/servicos/tccs';
import { listarUnidades } from '@/servicos/unidades';
import { contarPor, criarMapaPorId, ordenarPorNome, paginar } from '@/utilitarios/listas';
import { lerNumero, lerTexto } from '@/utilitarios/parametros';

/** Lista de professores. A busca usa a própria API (?search=), que procura por nome. */
export async function ListaProfessores({ searchParams }: { searchParams: ParametrosUrl }) {
  const parametros = await searchParams;
  const busca = lerTexto(parametros.busca);
  const pagina = lerNumero(parametros.pagina, 1);

  const [professores, departamentos, unidades, tccs] = await Promise.all([
    listarProfessores(busca),
    listarDepartamentos(),
    listarUnidades(),
    listarTccs(),
  ]);

  const departamentoPorId = criarMapaPorId(departamentos);
  const unidadePorId = criarMapaPorId(unidades);
  const orientacoesPorProfessor = contarPor(tccs, (tcc) => tcc.orientador);
  // Cada TCC conta uma vez por professor, mesmo que ele ocupe mais de um lugar na mesma banca.
  const bancasPorProfessor = contarPor(
    tccs.flatMap((tcc) => [...new Set([tcc.presidente, tcc.primeiro_membro, tcc.segundo_membro])]),
    (idProfessor) => idProfessor,
  );

  const resultado = paginar(ordenarPorNome(professores), pagina);

  return (
    <>
      <ContadorResultados total={resultado.total} singular="professor encontrado" plural="professores encontrados" />
      <Tabela
        legenda="Lista de professores"
        dados={resultado.itens}
        chave={(professor) => professor.id}
        vazio="Nenhum professor encontrado para a busca informada."
        colunas={[
          { titulo: 'Nome', celula: (professor) => <span className="font-medium">{professor.nome}</span> },
          {
            titulo: 'Departamento',
            celula: (professor) => {
              const departamento = departamentoPorId.get(professor.departamento);
              if (!departamento) return '—';
              return (
                <span className="flex flex-wrap items-center gap-2">
                  <Selo tom="marinho">{departamento.sigla}</Selo>
                  <span className="text-tinta-suave">{departamento.nome}</span>
                </span>
              );
            },
          },
          {
            titulo: 'Unidade',
            className: 'w-28',
            celula: (professor) => {
              const departamento = departamentoPorId.get(professor.departamento);
              const unidade = departamento && unidadePorId.get(departamento.unidade_academica);
              return unidade ? <Selo title={unidade.nome}>{unidade.sigla}</Selo> : '—';
            },
          },
          {
            titulo: 'Orientações',
            className: 'w-32 text-right tabular-nums',
            celula: (professor) => {
              const quantidade = orientacoesPorProfessor.get(professor.id) ?? 0;
              if (quantidade === 0) return <span className="text-tinta-suave">0</span>;
              return (
                <Link
                  href={`/tccs?orientador=${professor.id}`}
                  className="link"
                  aria-label={`Ver os ${quantidade} TCCs orientados por ${professor.nome}`}
                >
                  {quantidade}
                </Link>
              );
            },
          },
          {
            titulo: 'Bancas',
            className: 'w-28 text-right tabular-nums',
            celula: (professor) => bancasPorProfessor.get(professor.id) ?? 0,
          },
        ]}
      />
      <Paginacao
        caminho="/professores"
        parametros={{ busca }}
        paginaAtual={resultado.paginaAtual}
        totalPaginas={resultado.totalPaginas}
        total={resultado.total}
      />
    </>
  );
}
