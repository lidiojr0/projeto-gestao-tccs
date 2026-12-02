import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaCursos } from '@/componentes/consultas/ListaCursos';

export const metadata: Metadata = { title: 'Cursos' };

export default function PaginaCursos({ searchParams }: PageProps<'/cursos'>) {
  return (
    <>
      <TituloPagina
        titulo="Cursos"
        descricao="Consulte os cursos de graduação, a quantidade de alunos e de trabalhos de cada um."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Cursos' }]}
      />
      <CampoBusca placeholder="Buscar por nome, sigla ou código" />
      <Suspense fallback={<EsqueletoTabela linhas={4} colunas={5} />}>
        <ListaCursos searchParams={searchParams} />
      </Suspense>
    </>
  );
}
