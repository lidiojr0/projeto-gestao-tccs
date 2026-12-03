'use client';

import { Area, AreaChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PALETA_GRAFICOS } from '@/utilitarios/constantes';
import type { DadoGrafico } from '@/utilitarios/graficos';

interface PropsGraficoLinha {
  /** Já na ordem em que devem aparecer (ex.: cronológica) */
  dados: DadoGrafico[];
}

const COR_LINHA = PALETA_GRAFICOS[0];

/** Gráfico de área com linha, para evolução ao longo do tempo (ex.: semestres). */
export function GraficoLinha({ dados }: PropsGraficoLinha) {
  return (
    <div
      className="h-72 w-full"
      role="img"
      aria-label="Gráfico de linha. Os mesmos dados estão na tabela abaixo."
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dados} margin={{ top: 20, right: 24, bottom: 8, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="nome" />
          <YAxis allowDecimals={false} />
          <Tooltip formatter={(valor) => [`${valor} TCCs`, 'Total']} />
          <Area
            type="monotone"
            dataKey="total"
            stroke={COR_LINHA}
            strokeWidth={2}
            fill={COR_LINHA}
            fillOpacity={0.12}
            dot={{ r: 4, fill: COR_LINHA }}
            isAnimationActive={false}
          >
            <LabelList dataKey="total" position="top" />
          </Area>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
