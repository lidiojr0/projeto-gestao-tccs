import type { Key, ReactNode } from 'react';
import { juntarClasses } from '@/utilitarios/classes';

export interface ColunaTabela<T> {
  /** Texto do cabeçalho (também usado como chave da coluna, então deve ser único) */
  titulo: string;
  /** Como exibir o valor desta coluna para um item */
  celula: (item: T) => ReactNode;
  /** Classes extras aplicadas ao cabeçalho e às células da coluna */
  className?: string;
}

interface PropsTabela<T> {
  colunas: ColunaTabela<T>[];
  dados: T[];
  chave: (item: T) => Key;
  /** Descrição da tabela para leitores de tela */
  legenda: string;
  /** Mensagem exibida quando não há dados */
  vazio?: string;
}

/**
 * Tabela padrão do sistema (com rolagem horizontal no celular).
 * Componente de servidor: NÃO adicionar 'use client' (recebe funções como props).
 */
export function Tabela<T>({ colunas, dados, chave, legenda, vazio = 'Nenhum registro encontrado.' }: PropsTabela<T>) {
  return (
    <div className="overflow-x-auto rounded-md border border-borda bg-white shadow-xs">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{legenda}</caption>
        <thead className="bg-marinho-claro">
          <tr>
            {colunas.map((coluna) => (
              <th
                key={coluna.titulo}
                scope="col"
                className={juntarClasses(
                  'px-4 py-3 text-xs font-semibold tracking-wide whitespace-nowrap text-marinho uppercase',
                  coluna.className,
                )}
              >
                {coluna.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-borda">
          {dados.length === 0 ? (
            <tr>
              <td colSpan={colunas.length} className="px-4 py-10 text-center text-tinta-suave">
                {vazio}
              </td>
            </tr>
          ) : (
            dados.map((item) => (
              <tr key={chave(item)} className="transition-colors hover:bg-papel">
                {colunas.map((coluna) => (
                  <td key={coluna.titulo} className={juntarClasses('px-4 py-3 align-top', coluna.className)}>
                    {coluna.celula(item)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
