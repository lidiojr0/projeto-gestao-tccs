import Link from 'next/link';
import type { ParametrosUrl } from '@/tipos';
import { ContadorResultados } from '@/componentes/comuns/ContadorResultados';
import { Selo } from '@/componentes/comuns/Selo';
import { Tabela } from '@/componentes/comuns/Tabela';
import { listarDepartamentos } from '@/servicos/departamentos';
import { listarProfessores } from '@/servicos/professores';
import { listarUnidades } from '@/servicos/unidades';
import { contarPor, criarMapaPorId, ordenarPorNome } from '@/utilitarios/listas';
import { lerTexto } from '@/utilitarios/parametros';
import { contemTexto } from '@/utilitarios/texto';

/** Lista de unidades acadêmicas. A API não tem busca neste recurso: o filtro é feito aqui, ignorando acentos. */
export async function ListaUnidades({ searchParams }: { searchParams: ParametrosUrl }) {
  const busca = lerTexto((await searchParams).busca);

  const [unidades, departamentos, professores] = await Promise.all([
    listarUnidades(),
    listarDepartamentos(),
    listarProfessores(),
  ]);

  const departamentoPorId = criarMapaPorId(departamentos);
  const departamentosPorUnidade = contarPor(departamentos, (departamento) => departamento.unidade_academica);
  const professoresPorUnidade = contarPor(
    professores,
    (professor) => departamentoPorId.get(professor.departamento)?.unidade_academica,
  );

  const filtradas = ordenarPorNome(unidades).filter((unidade) => contemTexto([unidade.nome, unidade.sigla], busca));

  return (
    <>
      <ContadorResultados
        total={filtradas.length}
        singular="unidade acadêmica encontrada"
        plural="unidades acadêmicas encontradas"
      />
      <Tabela
        legenda="Lista de unidades acadêmicas"
        dados={filtradas}
        chave={(unidade) => unidade.id}
        vazio="Nenhuma unidade acadêmica encontrada para a busca informada."
        colunas={[
          { titulo: 'Sigla', className: 'w-28', celula: (unidade) => <Selo tom="marinho">{unidade.sigla}</Selo> },
          { titulo: 'Nome', celula: (unidade) => <span className="font-medium">{unidade.nome}</span> },
          {
            titulo: 'Departamentos',
            className: 'w-36 text-right tabular-nums',
            celula: (unidade) => {
              const quantidade = departamentosPorUnidade.get(unidade.id) ?? 0;
              if (quantidade === 0) return <span className="text-tinta-suave">0</span>;
              return (
                <Link
                  href={`/departamentos?busca=${encodeURIComponent(unidade.sigla)}`}
                  className="font-medium text-marinho hover:underline"
                  aria-label={`Ver os ${quantidade} departamentos da ${unidade.sigla}`}
                >
                  {quantidade}
                </Link>
              );
            },
          },
          {
            titulo: 'Professores',
            className: 'w-32 text-right tabular-nums',
            celula: (unidade) => professoresPorUnidade.get(unidade.id) ?? 0,
          },
        ]}
      />
    </>
  );
}
