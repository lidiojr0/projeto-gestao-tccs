import type { ReactNode } from 'react';
import { Cartao } from '@/componentes/comuns/Cartao';
import { juntarClasses } from '@/utilitarios/classes';
import type { DadoGrafico } from '@/utilitarios/graficos';

interface PropsCartaoGrafico {
  titulo: string;
  descricao?: string;
  /** Os mesmos dados do gráfico, exibidos também em tabela (leitores de tela não leem gráficos) */
  dados: DadoGrafico[];
  /** O gráfico */
  children: ReactNode;
  className?: string;
}

/** Cartão que envolve um gráfico e oferece a alternativa acessível "Ver dados em tabela". */
export function CartaoGrafico({ titulo, descricao, dados, children, className }: PropsCartaoGrafico) {
  return (
    <Cartao titulo={titulo} descricao={descricao} className={juntarClasses('print:break-inside-avoid', className)}>
      {children}
      <details className="mt-4 text-sm print:hidden">
        <summary className="cursor-pointer font-medium text-marinho">Ver dados em tabela</summary>
        <div className="mt-3 max-h-72 overflow-auto rounded-md border border-borda">
          <table className="w-full text-left">
            <caption className="sr-only">{titulo}</caption>
            <thead className="sticky top-0 bg-marinho-claro text-xs tracking-wide text-marinho uppercase">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Categoria
                </th>
                <th scope="col" className="px-3 py-2 text-right font-semibold">
                  Total de TCCs
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borda">
              {dados.map((dado) => (
                <tr key={dado.nome}>
                  <th scope="row" className="px-3 py-2 font-normal text-tinta">
                    {dado.nome}
                  </th>
                  <td className="px-3 py-2 text-right text-tinta">{dado.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Cartao>
  );
}
