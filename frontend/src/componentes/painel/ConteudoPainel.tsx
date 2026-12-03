import { BookOpen, CircleCheck, CircleX, Percent, PencilLine, SendHorizontal } from 'lucide-react';
import { obterEstatisticas } from '@/servicos/tccs';
import { STATUS_TCC } from '@/utilitarios/constantes';
import { obterContagem, paraDadosGrafico, percentual } from '@/utilitarios/graficos';
import { CartaoGrafico } from '@/componentes/painel/CartaoGrafico';
import { CartaoIndicador } from '@/componentes/painel/CartaoIndicador';
import { GraficoBarras } from '@/componentes/painel/GraficoBarras';
import { GraficoLinha } from '@/componentes/painel/GraficoLinha';
import { GraficoRosca } from '@/componentes/painel/GraficoRosca';

/** Conteúdo do Painel (Server Component): busca as estatísticas e monta indicadores e gráficos. */
export async function ConteudoPainel() {
  const estatisticas = await obterEstatisticas();
  const total = estatisticas.total_geral;

  const emElaboracao = obterContagem(estatisticas.por_status, STATUS_TCC['0'].rotulo);
  const enviados = obterContagem(estatisticas.por_status, STATUS_TCC['1'].rotulo);
  const aprovados = obterContagem(estatisticas.por_status, STATUS_TCC['2'].rotulo);
  const reprovados = obterContagem(estatisticas.por_status, STATUS_TCC['3'].rotulo);
  const dadosStatus = paraDadosGrafico(estatisticas.por_status);
  const coresStatus = Object.fromEntries(Object.values(STATUS_TCC).map((status) => [status.rotulo, status.cor]));
  const dadosTipo = paraDadosGrafico(estatisticas.por_tipo, { ordenarPor: 'rotulo' });
  const dadosIdioma = paraDadosGrafico(estatisticas.por_idioma, { ordenarPor: 'rotulo' });
  const dadosSemestre = paraDadosGrafico(estatisticas.por_semestre, { ordenarPor: 'rotulo' });
  const dadosOrientador = paraDadosGrafico(estatisticas.por_orientador, { ordenarPor: 'valor', limite: 10 });
  const dadosCoorientador = paraDadosGrafico(estatisticas.por_coorientador, { ordenarPor: 'valor', limite: 10 });
  const dadosCurso = paraDadosGrafico(estatisticas.por_curso, { ordenarPor: 'valor' });
  const dadosDepartamento = paraDadosGrafico(estatisticas.por_departamento, { ordenarPor: 'valor' });
  const dadosUnidade = paraDadosGrafico(estatisticas.por_unidade_academica, { ordenarPor: 'valor' });
  const detalhe = (quantidade: number) => `${percentual(quantidade, total)} do total`;

  return (
    <div className="space-y-8">
      <section aria-label="Indicadores gerais">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          <li>
            <CartaoIndicador rotulo="Total de TCCs" valor={total} detalhe="Trabalhos cadastrados" icone={BookOpen} />
          </li>
          <li>
            <CartaoIndicador
              rotulo="Em elaboração"
              valor={emElaboracao}
              detalhe={detalhe(emElaboracao)}
              icone={PencilLine}
              tom="ambar"
            />
          </li>
          <li>
            <CartaoIndicador
              rotulo="Aguardando avaliação"
              valor={enviados}
              detalhe={detalhe(enviados)}
              icone={SendHorizontal}
              tom="azul"
            />
          </li>
          <li>
            <CartaoIndicador
              rotulo="Aprovados"
              valor={aprovados}
              detalhe={detalhe(aprovados)}
              icone={CircleCheck}
              tom="verde"
            />
          </li>
          <li>
            <CartaoIndicador
              rotulo="Reprovados"
              valor={reprovados}
              detalhe={detalhe(reprovados)}
              icone={CircleX}
              tom="vermelho"
            />
          </li>
          <li>
            <CartaoIndicador
              rotulo="Taxa de aprovação"
              valor={percentual(aprovados, aprovados + reprovados)}
              detalhe="Aprovados entre os avaliados"
              icone={Percent}
              tom="dourado"
            />
          </li>
        </ul>
      </section>

      <section aria-label="Gráficos" className="grid gap-6 lg:grid-cols-2">
        <CartaoGrafico
          titulo="Distribuição por status"
          descricao="Situação atual de todos os trabalhos."
          dados={dadosStatus}
        >
          <GraficoRosca dados={dadosStatus} cores={coresStatus} />
        </CartaoGrafico>
        <CartaoGrafico titulo="TCCs por tipo de trabalho" dados={dadosTipo}>
          <GraficoBarras dados={dadosTipo} />
        </CartaoGrafico>
        <CartaoGrafico titulo="TCCs por idioma" dados={dadosIdioma}>
          <GraficoRosca dados={dadosIdioma} />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="TCCs por semestre de defesa"
          descricao="Em ordem cronológica."
          dados={dadosSemestre}
          className="lg:col-span-2"
        >
          <GraficoLinha dados={dadosSemestre} />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="Orientadores com mais TCCs"
          descricao="Os 10 professores com mais orientações."
          dados={dadosOrientador}
        >
          <GraficoBarras dados={dadosOrientador} orientacao="horizontal" />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="Coorientadores com mais TCCs"
          descricao="Os 10 professores com mais coorientações."
          dados={dadosCoorientador}
        >
          <GraficoBarras dados={dadosCoorientador} orientacao="horizontal" />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="TCCs por curso"
          descricao="Curso do aluno autor do trabalho."
          dados={dadosCurso}
          className="lg:col-span-2"
        >
          <GraficoBarras dados={dadosCurso} />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="TCCs por departamento do orientador"
          descricao="Departamento ao qual o orientador pertence."
          dados={dadosDepartamento}
        >
          <GraficoBarras dados={dadosDepartamento} orientacao="horizontal" />
        </CartaoGrafico>
        <CartaoGrafico
          titulo="TCCs por unidade acadêmica"
          descricao="Unidade do departamento do orientador."
          dados={dadosUnidade}
        >
          <GraficoBarras dados={dadosUnidade} orientacao="horizontal" />
        </CartaoGrafico>
      </section>
    </div>
  );
}
