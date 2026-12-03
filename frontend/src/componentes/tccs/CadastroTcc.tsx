import { FormularioTcc } from '@/componentes/tccs/FormularioTcc';
import { listarAlunos } from '@/servicos/alunos';
import { listarCursos } from '@/servicos/cursos';
import { listarDepartamentos } from '@/servicos/departamentos';
import { listarProfessores } from '@/servicos/professores';

/** Busca as listas usadas pelos campos do formulário e exibe o formulário de cadastro. */
export async function CadastroTcc() {
  const [alunos, professores, cursos, departamentos] = await Promise.all([
    listarAlunos(),
    listarProfessores(),
    listarCursos(),
    listarDepartamentos(),
  ]);

  return <FormularioTcc modo="criar" alunos={alunos} professores={professores} cursos={cursos} departamentos={departamentos} />;
}
