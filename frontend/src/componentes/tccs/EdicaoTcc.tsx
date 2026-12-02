import { notFound } from 'next/navigation';
import { Cartao } from '@/componentes/comuns/Cartao';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { BotaoExcluirTcc } from '@/componentes/tccs/BotaoExcluirTcc';
import { FormularioTcc } from '@/componentes/tccs/FormularioTcc';
import { listarAlunos } from '@/servicos/alunos';
import { listarCursos } from '@/servicos/cursos';
import { listarDepartamentos } from '@/servicos/departamentos';
import { listarProfessores } from '@/servicos/professores';
import { obterTcc } from '@/servicos/tccs';
import { ehErroNaoEncontrado } from '@/utilitarios/erros';
import type { Tcc } from '@/tipos';

async function carregarTcc(id: string): Promise<Tcc> {
  try {
    return await obterTcc(id);
  } catch (erro) {
    if (ehErroNaoEncontrado(erro)) notFound();
    throw erro;
  }
}

/** Busca o TCC e as listas dos campos e exibe o formulário de edição. */
export async function EdicaoTcc({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tcc = await carregarTcc(id);

  const [alunos, professores, cursos, departamentos] = await Promise.all([
    listarAlunos(),
    listarProfessores(),
    listarCursos(),
    listarDepartamentos(),
  ]);

  return (
    <>
      <TituloPagina
        titulo="Editar TCC"
        descricao={tcc.titulo}
        trilha={[
          { rotulo: 'Início', href: '/' },
          { rotulo: 'TCCs', href: '/tccs' },
          { rotulo: 'Detalhes', href: `/tccs/${tcc.id}` },
          { rotulo: 'Editar' },
        ]}
      />
      <FormularioTcc modo="editar" tcc={tcc} alunos={alunos} professores={professores} cursos={cursos} departamentos={departamentos} />
      <Cartao titulo="Zona de perigo" className="mt-8 border-bordo!">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-tinta-suave">Excluir este TCC remove definitivamente o registro do sistema.</p>
          <BotaoExcluirTcc id={tcc.id} titulo={tcc.titulo} />
        </div>
      </Cartao>
    </>
  );
}
