'use client';

import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PALETA_GRAFICOS } from '@/utilitarios/constantes';
import type { DadoGrafico } from '@/utilitarios/graficos';

interface PropsGraficoBarras {
  dados: DadoGrafico[];
  /** 'vertical' (barras em pé) ou 'horizontal' (barras deitadas, melhor para nomes longos) */
  orientacao?: 'vertical' | 'horizontal';
}

const COR_BARRA = PALETA_GRAFICOS[0];
const ALTURA_MINIMA = 288;
const ALTURA_POR_BARRA = 34;

function abreviar(texto: string, limite = 28): string {
  return texto.length > limite ? `${texto.slice(0, limite - 1)}…` : texto;
}

/** Gráfico de barras na cor marinho, com o valor escrito em cada barra. */
export function GraficoBarras({ dados, orientacao = 'vertical' }: PropsGraficoBarras) {
  const deitado = orientacao === 'horizontal';
  const rotulosLongos = dados.some((dado) => dado.nome.length > 12);
  // Barras deitadas crescem em altura conforme a quantidade de itens, para os nomes não se sobreporem.
  const altura = deitado ? Math.max(ALTURA_MINIMA, dados.length * ALTURA_POR_BARRA + 40) : ALTURA_MINIMA;

  return (
    <div
      style={{ height: altura }}
      className="w-full"
      role="img"
      aria-label="Gráfico de barras. Os mesmos dados estão na tabela abaixo."
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={dados}
          layout={deitado ? 'vertical' : 'horizontal'}
          margin={{ top: 20, right: deitado ? 32 : 8, bottom: 8, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={deitado} horizontal={!deitado} />
          {deitado ? (
            <>
              <XAxis type="number" allowDecimals={false} />
              <YAxis type="category" dataKey="nome" width={180} tickFormatter={(nome: string) => abreviar(nome)} />
            </>
          ) : (
            <>
              <XAxis
                dataKey="nome"
                tickFormatter={(nome: string) => abreviar(nome, 22)}
                interval={0}
                // Nomes longos ficam inclinados para não se sobreporem
                {...(rotulosLongos ? { angle: -25, textAnchor: 'end' as const, height: 72 } : {})}
              />
              <YAxis allowDecimals={false} />
            </>
          )}
          <Tooltip formatter={(valor) => [`${valor} TCCs`, 'Total']} cursor={{ fill: 'rgba(31, 58, 95, 0.08)' }} />
          <Bar
            dataKey="total"
            fill={COR_BARRA}
            radius={deitado ? [0, 4, 4, 0] : [4, 4, 0, 0]}
            isAnimationActive={false}
          >
            <LabelList dataKey="total" position={deitado ? 'right' : 'top'} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
