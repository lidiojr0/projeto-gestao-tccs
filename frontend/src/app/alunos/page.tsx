import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaAlunos } from '@/componentes/consultas/ListaAlunos';

export const metadata: Metadata = { title: 'Alunos' };

export default function PaginaAlunos({ searchParams }: PageProps<'/alunos'>) {
  return (
    <>
      <TituloPagina
        titulo="Alunos"
        descricao="Consulte os alunos cadastrados e seus trabalhos de conclusão de curso."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Alunos' }]}
      />
      <CampoBusca placeholder="Buscar por nome ou matrícula" />
      <Suspense fallback={<EsqueletoTabela />}>
        <ListaAlunos searchParams={searchParams} />
      </Suspense>
    </>
  );
}
