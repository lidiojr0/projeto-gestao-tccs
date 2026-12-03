import { Suspense } from 'react';
import type { Metadata } from 'next';
import { FilePlus } from 'lucide-react';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { CampoBusca } from '@/componentes/comuns/CampoBusca';
import { EsqueletoTabela } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { ListaTccs } from '@/componentes/tccs/ListaTccs';

export const metadata: Metadata = { title: 'TCCs' };

export default function PaginaTccs({ searchParams }: PageProps<'/tccs'>) {
  return (
    <>
      <TituloPagina
        titulo="Trabalhos de Conclusão de Curso"
        descricao="Consulte, filtre e acesse os trabalhos cadastrados no sistema."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'TCCs' }]}
        acoes={
          <BotaoLink href="/tccs/novo" icone={FilePlus}>
            Cadastrar TCC
          </BotaoLink>
        }
      />
      <CampoBusca placeholder="Buscar por título ou resumo" />
      <Suspense fallback={<EsqueletoTabela />}>
        <ListaTccs searchParams={searchParams} />
      </Suspense>
    </>
  );
}
