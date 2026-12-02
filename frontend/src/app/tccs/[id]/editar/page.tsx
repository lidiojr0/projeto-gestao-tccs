import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Carregando } from '@/componentes/comuns/Carregando';
import { EdicaoTcc } from '@/componentes/tccs/EdicaoTcc';

export const metadata: Metadata = { title: 'Editar TCC' };

export default function PaginaEditarTcc({ params }: PageProps<'/tccs/[id]/editar'>) {
  return (
    <Suspense fallback={<Carregando />}>
      <EdicaoTcc params={params} />
    </Suspense>
  );
}
