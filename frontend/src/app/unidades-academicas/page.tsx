import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaUnidades } from '@/componentes/consultas/ListaUnidades';

export const metadata: Metadata = { title: 'Unidades Acadêmicas' };

export default function PaginaUnidadesAcademicas({ searchParams }: PageProps<'/unidades-academicas'>) {
  return (
    <>
      <TituloPagina
        titulo="Unidades Acadêmicas"
        descricao="Consulte as unidades acadêmicas da instituição e seus departamentos."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Unidades Acadêmicas' }]}
      />
      <CampoBusca placeholder="Buscar por nome ou sigla" />
      <Suspense fallback={<EsqueletoTabela linhas={6} />}>
        <ListaUnidades searchParams={searchParams} />
      </Suspense>
    </>
  );
}
