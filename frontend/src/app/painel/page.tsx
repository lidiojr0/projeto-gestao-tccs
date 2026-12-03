import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Carregando } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ConteudoPainel } from '@/componentes/painel/ConteudoPainel';

export const metadata: Metadata = { title: 'Painel de Estatísticas' };

export default function PaginaPainel() {
  return (
    <>
      <TituloPagina
        titulo="Painel de Estatísticas"
        descricao="Indicadores e gráficos sobre os trabalhos de conclusão de curso."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Painel de Estatísticas' }]}
      />
      <Suspense fallback={<Carregando texto="Carregando estatísticas..." />}>
        <ConteudoPainel />
      </Suspense>
    </>
  );
}
