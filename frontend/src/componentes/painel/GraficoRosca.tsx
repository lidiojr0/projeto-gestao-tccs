'use client';

import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { PALETA_GRAFICOS } from '@/utilitarios/constantes';
import type { DadoGrafico } from '@/utilitarios/graficos';

interface PropsGraficoRosca {
  dados: DadoGrafico[];
  /** Fixa a cor de cada rótulo (ex.: cores dos status). Sem ela, usa a paleta dos gráficos. */
  cores?: Record<string, string>;
}

/** Gráfico de rosca (pizza com furo) com legenda e dica em português. */
export function GraficoRosca({ dados, cores }: PropsGraficoRosca) {
  const fatias = dados.map((dado, indice) => ({
    ...dado,
    fill: cores?.[dado.nome] ?? PALETA_GRAFICOS[indice % PALETA_GRAFICOS.length],
  }));

  return (
    <div className="h-72 w-full" role="img" aria-label="Gráfico de rosca. Os mesmos dados estão na tabela abaixo.">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={fatias}
            dataKey="total"
            nameKey="nome"
            innerRadius="55%"
            outerRadius="80%"
            paddingAngle={2}
            label
            isAnimationActive={false}
          />
          <Tooltip formatter={(valor) => [`${valor} TCCs`, 'Total']} />
          <Legend verticalAlign="bottom" iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
