import { notFound } from 'next/navigation';
import { FileText, FileUp, Pencil } from 'lucide-react';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { Cartao } from '@/componentes/comuns/Cartao';
import { Selo } from '@/componentes/comuns/Selo';
import { SeloStatus } from '@/componentes/comuns/SeloStatus';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { listarAlunos } from '@/servicos/alunos';
import { listarCursos } from '@/servicos/cursos';
import { listarDepartamentos } from '@/servicos/departamentos';
import { listarProfessores } from '@/servicos/professores';
import { obterTcc } from '@/servicos/tccs';
import { ehErroNaoEncontrado } from '@/utilitarios/erros';
import { criarMapaPorId } from '@/utilitarios/listas';
import { separarPalavrasChave } from '@/utilitarios/texto';
import type { Tcc } from '@/tipos';

async function carregarTcc(id: string): Promise<Tcc> {
  try {
    return await obterTcc(id);
  } catch (erro) {
    if (ehErroNaoEncontrado(erro)) notFound();
    throw erro;
  }
}

/** Página de detalhes de um TCC. Os relacionamentos chegam como ID e são cruzados com as demais listas. */
export async function DetalhesTcc({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tcc = await carregarTcc(id);

  const [alunos, professores, cursos, departamentos] = await Promise.all([
    listarAlunos(),
    listarProfessores(),
    listarCursos(),
    listarDepartamentos(),
  ]);

  const alunoPorId = criarMapaPorId(alunos);
  const professorPorId = criarMapaPorId(professores);
  const cursoPorId = criarMapaPorId(cursos);
  const departamentoPorId = criarMapaPorId(departamentos);

  const aluno = alunoPorId.get(tcc.aluno);
  const curso = aluno ? cursoPorId.get(aluno.curso) : undefined;
  const orientador = professorPorId.get(tcc.orientador);
  const departamentoOrientador = orientador ? departamentoPorId.get(orientador.departamento) : undefined;
  const coorientador = tcc.coorientador ? professorPorId.get(tcc.coorientador) : undefined;
  const palavrasChave = separarPalavrasChave(tcc.palavras_chave);
  const nomeArquivo = tcc.arquivo ? decodeURIComponent(tcc.arquivo.split('/').pop() ?? 'arquivo.pdf') : null;

  const banca = [
    { papel: 'Presidente', professor: professorPorId.get(tcc.presidente) },
    { papel: '1º membro', professor: professorPorId.get(tcc.primeiro_membro) },
    { papel: '2º membro', professor: professorPorId.get(tcc.segundo_membro) },
  ];

  return (
    <>
      <TituloPagina
        titulo={tcc.titulo}
        trilha={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'TCCs', href: '/tccs' },
          { rotulo: 'Detalhes' },
        ]}
        acoes={
          <BotaoLink href={`/tccs/${tcc.id}/editar`} variante="secundario" icone={Pencil}>
            Editar
          </BotaoLink>
        }
      />

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <SeloStatus status={tcc.status} />
        <Selo tom="marinho">{tcc.tipo_display}</Selo>
        <Selo>{tcc.idioma_display}</Selo>
        <Selo>{tcc.semestre_letivo_defesa ? `Defesa em ${tcc.semestre_letivo_defesa}` : 'Semestre de defesa não informado'}</Selo>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Cartao titulo="Resumo">
            <p className="leading-relaxed whitespace-pre-line">{tcc.resumo}</p>
          </Cartao>

          <Cartao titulo="Palavras-chave">
            {palavrasChave.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {palavrasChave.map((palavra) => (
                  <li key={palavra}>
                    <Selo tom="dourado">{palavra}</Selo>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-tinta-suave">Nenhuma palavra-chave informada.</p>
            )}
          </Cartao>

          <Cartao titulo="Documento">
            {tcc.arquivo ? (
              <a
                href={tcc.arquivo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir PDF de ${tcc.titulo}`}
                className="link inline-flex items-center gap-2"
              >
                <FileText className="size-4" aria-hidden />
                {nomeArquivo}
              </a>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-tinta-suave">Nenhum arquivo enviado</p>
                <BotaoLink href={`/tccs/${tcc.id}/editar`} variante="secundario" tamanho="pequeno" icone={FileUp}>
                  Anexar PDF
                </BotaoLink>
              </div>
            )}
          </Cartao>
        </div>

        <div className="space-y-6">
          <Cartao titulo="Situação">
            <SeloStatus status={tcc.status} />
            {/* Parte 3: LinhaDoTempoStatus e AlterarStatus entram aqui */}
          </Cartao>

          <Cartao titulo="Autoria e orientação">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-tinta-suave">Aluno</dt>
                <dd className="font-medium">{aluno?.nome ?? '—'}</dd>
                {aluno && (
                  <dd className="text-tinta-suave">
                    Matrícula {aluno.matricula}
                    {curso && ` · ${curso.nome}`}
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-tinta-suave">Orientador</dt>
                <dd className="font-medium">{orientador?.nome ?? '—'}</dd>
                {departamentoOrientador && <dd className="text-tinta-suave">{departamentoOrientador.nome}</dd>}
              </div>
              <div>
                <dt className="text-tinta-suave">Coorientador</dt>
                <dd className="font-medium">{coorientador?.nome ?? 'Não possui'}</dd>
              </div>
            </dl>
          </Cartao>

          <Cartao titulo="Banca examinadora">
            <dl className="space-y-4 text-sm">
              {banca.map(({ papel, professor }) => (
                <div key={papel}>
                  <dt className="text-tinta-suave">{papel}</dt>
                  <dd className="font-medium">{professor?.nome ?? '—'}</dd>
                </div>
              ))}
            </dl>
          </Cartao>
        </div>
      </div>
    </>
  );
}
