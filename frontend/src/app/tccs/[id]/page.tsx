import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Carregando } from '@/componentes/comuns/Carregando';
import { DetalhesTcc } from '@/componentes/tccs/DetalhesTcc';

export const metadata: Metadata = { title: 'Detalhes do TCC' };

export default function PaginaDetalhesTcc({ params }: PageProps<'/tccs/[id]'>) {
  return (
    <Suspense fallback={<Carregando />}>
      <DetalhesTcc params={params} />
    </Suspense>
  );
}
