import Link from 'next/link';
import { FileText } from 'lucide-react';
import type { ParametrosUrl, Tcc } from '@/tipos';
import { ContadorResultados } from '@/componentes/comuns/ContadorResultados';
import { Paginacao } from '@/componentes/comuns/Paginacao';
import { Selo } from '@/componentes/comuns/Selo';
import { Tabela } from '@/componentes/comuns/Tabela';
import { listarAlunos } from '@/servicos/alunos';
import { listarProfessores } from '@/servicos/professores';
import { listarTccs } from '@/servicos/tccs';
import { FiltrosTcc } from '@/componentes/tccs/FiltrosTcc';
import { SeletorStatusRapido } from '@/componentes/tccs/SeletorStatusRapido';
import { criarMapaPorId, ordenarPorNome, paginar } from '@/utilitarios/listas';
import { lerNumero, lerTexto } from '@/utilitarios/parametros';

/** Semestre mais recente primeiro; TCCs sem semestre vão para o fim. Em empate, ordena pelo título. */
function compararTccs(a: Tcc, b: Tcc): number {
  const semestreA = a.semestre_letivo_defesa;
  const semestreB = b.semestre_letivo_defesa;

  if (semestreA && !semestreB) return -1;
  if (!semestreA && semestreB) return 1;
  if (semestreA && semestreB && semestreA !== semestreB) return semestreB.localeCompare(semestreA);

  return a.titulo.localeCompare(b.titulo, 'pt-BR');
}

/** Lista de TCCs. A busca usa a própria API (?search=), que procura por título e resumo. */
export async function ListaTccs({ searchParams }: { searchParams: ParametrosUrl }) {
  const parametros = await searchParams;
  const busca = lerTexto(parametros.busca);
  const pagina = lerNumero(parametros.pagina, 1);
  const status = lerTexto(parametros.status);
  const tipo = lerTexto(parametros.tipo);
  const idioma = lerTexto(parametros.idioma);
  const semestre = lerTexto(parametros.semestre);
  const orientador = lerTexto(parametros.orientador);
  const filtrosAtivos = [status, tipo, idioma, semestre, orientador].filter(Boolean).length;

  // Requisições em paralelo: a API devolve só IDs, então cruzamos com alunos e professores.
  const [tccs, alunos, professores] = await Promise.all([listarTccs(busca), listarAlunos(), listarProfessores()]);

  const alunoPorId = criarMapaPorId(alunos);
  const professorPorId = criarMapaPorId(professores);

  // Os filtros são aplicados depois de receber os dados da API.
  const filtrados = tccs.filter(
    (tcc) =>
      (!status || tcc.status === status) &&
      (!tipo || tcc.tipo === tipo) &&
      (!idioma || tcc.idioma === idioma) &&
      (!semestre || tcc.semestre_letivo_defesa === semestre) &&
      (!orientador || String(tcc.orientador) === orientador),
  );
  const resultado = paginar(filtrados.sort(compararTccs), pagina);

  return (
    <>
      <FiltrosTcc professores={ordenarPorNome(professores)} />
      <ContadorResultados
        total={resultado.total}
        singular="TCC encontrado"
        plural="TCCs encontrados"
        complemento={
          filtrosAtivos > 0 ? ` · ${filtrosAtivos} ${filtrosAtivos === 1 ? 'filtro ativo' : 'filtros ativos'}` : undefined
        }
      />
      <Tabela
        legenda="Lista de trabalhos de conclusão de curso"
        dados={resultado.itens}
        chave={(tcc) => tcc.id}
        vazio="Nenhum TCC encontrado para a busca informada."
        colunas={[
          {
            titulo: 'Título',
            className: 'min-w-64',
            celula: (tcc) => (
              <Link href={`/tccs/${tcc.id}`} className="link font-medium">
                {tcc.titulo}
              </Link>
            ),
          },
          { titulo: 'Aluno', celula: (tcc) => alunoPorId.get(tcc.aluno)?.nome ?? '—' },
          { titulo: 'Orientador', celula: (tcc) => professorPorId.get(tcc.orientador)?.nome ?? '—' },
          { titulo: 'Tipo', celula: (tcc) => <Selo tom="marinho">{tcc.tipo_display}</Selo> },
          {
            titulo: 'Semestre',
            className: 'tabular-nums',
            celula: (tcc) => tcc.semestre_letivo_defesa ?? '—',
          },
          { titulo: 'Status', celula: (tcc) => <SeletorStatusRapido tcc={tcc} /> },
          {
            titulo: 'Arquivo',
            celula: (tcc) =>
              tcc.arquivo ? (
                <a
                  href={tcc.arquivo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir PDF de ${tcc.titulo}`}
                  className="link inline-flex items-center gap-1"
                >
                  <FileText className="size-4" aria-hidden />
                  PDF
                </a>
              ) : (
                <span className="text-tinta-suave" title="Sem arquivo">
                  —
                </span>
              ),
          },
        ]}
      />
      <Paginacao
        caminho="/tccs"
        parametros={{ busca, status, tipo, idioma, semestre, orientador }}
        paginaAtual={resultado.paginaAtual}
        totalPaginas={resultado.totalPaginas}
        total={resultado.total}
      />
    </>
  );
}
