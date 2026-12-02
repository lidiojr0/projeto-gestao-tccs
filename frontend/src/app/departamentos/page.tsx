import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaDepartamentos } from '@/componentes/consultas/ListaDepartamentos';

export const metadata: Metadata = { title: 'Departamentos' };

export default function PaginaDepartamentos({ searchParams }: PageProps<'/departamentos'>) {
  return (
    <>
      <TituloPagina
        titulo="Departamentos"
        descricao="Consulte os departamentos e as unidades acadêmicas às quais pertencem."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Departamentos' }]}
      />
      <CampoBusca placeholder="Buscar por nome, sigla ou unidade acadêmica" />
      <Suspense fallback={<EsqueletoTabela linhas={6} />}>
        <ListaDepartamentos searchParams={searchParams} />
      </Suspense>
    </>
  );
}
