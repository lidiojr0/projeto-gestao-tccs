import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaProfessores } from '@/componentes/consultas/ListaProfessores';

export const metadata: Metadata = { title: 'Professores' };

export default function PaginaProfessores({ searchParams }: PageProps<'/professores'>) {
  return (
    <>
      <TituloPagina
        titulo="Professores"
        descricao="Consulte os professores, seus departamentos e a participação em orientações e bancas."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Professores' }]}
      />
      <CampoBusca placeholder="Buscar por nome" />
      <Suspense fallback={<EsqueletoTabela colunas={5} />}>
        <ListaProfessores searchParams={searchParams} />
      </Suspense>
    </>
  );
}
