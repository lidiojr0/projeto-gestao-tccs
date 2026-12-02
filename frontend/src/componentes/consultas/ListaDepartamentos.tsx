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

/** Lista de departamentos. A API não tem busca neste recurso: o filtro é feito aqui, ignorando acentos. */
export async function ListaDepartamentos({ searchParams }: { searchParams: ParametrosUrl }) {
  const busca = lerTexto((await searchParams).busca);

  const [departamentos, unidades, professores] = await Promise.all([
    listarDepartamentos(),
    listarUnidades(),
    listarProfessores(),
  ]);

  const unidadePorId = criarMapaPorId(unidades);
  const professoresPorDepartamento = contarPor(professores, (professor) => professor.departamento);

  const filtrados = ordenarPorNome(departamentos).filter((departamento) => {
    const unidade = unidadePorId.get(departamento.unidade_academica);
    return contemTexto([departamento.nome, departamento.sigla, unidade?.nome, unidade?.sigla], busca);
  });

  return (
    <>
      <ContadorResultados total={filtrados.length} singular="departamento encontrado" plural="departamentos encontrados" />
      <Tabela
        legenda="Lista de departamentos"
        dados={filtrados}
        chave={(departamento) => departamento.id}
        vazio="Nenhum departamento encontrado para a busca informada."
        colunas={[
          {
            titulo: 'Sigla',
            className: 'w-28',
            celula: (departamento) => <Selo tom="marinho">{departamento.sigla}</Selo>,
          },
          { titulo: 'Nome', celula: (departamento) => <span className="font-medium">{departamento.nome}</span> },
          {
            titulo: 'Unidade acadêmica',
            celula: (departamento) => {
              const unidade = unidadePorId.get(departamento.unidade_academica);
              if (!unidade) return '—';
              return (
                <span className="flex flex-wrap items-center gap-2">
                  <Selo>{unidade.sigla}</Selo>
                  <span className="text-tinta-suave">{unidade.nome}</span>
                </span>
              );
            },
          },
          {
            titulo: 'Professores',
            className: 'w-32 text-right tabular-nums',
            celula: (departamento) => professoresPorDepartamento.get(departamento.id) ?? 0,
          },
        ]}
      />
    </>
  );
}
