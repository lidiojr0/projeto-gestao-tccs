import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Carregando } from '@/componentes/comuns/Carregando';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';
import { CadastroTcc } from '@/componentes/tccs/CadastroTcc';

export const metadata: Metadata = { title: 'Cadastrar TCC' };

export default function PaginaNovoTcc() {
  return (
    <>
      <TituloPagina
        titulo="Cadastrar TCC"
        descricao="Registre um novo trabalho de conclusão de curso."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'TCCs', href: '/tccs' }, { rotulo: 'Cadastrar' }]}
      />
      <Suspense fallback={<Carregando />}>
        <CadastroTcc />
      </Suspense>
    </>
  );
}
