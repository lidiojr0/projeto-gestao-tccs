import type { Metadata } from 'next';
import { Construction } from 'lucide-react';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';

export const metadata: Metadata = { title: 'Cadastrar TCC' };

// Página provisória: será substituída pelo formulário de cadastro (Parte 2).
export default function PaginaNovoTcc() {
  return (
    <>
      <TituloPagina
        titulo="Cadastrar TCC"
        descricao="Registre um novo trabalho de conclusão de curso e anexe o arquivo em PDF."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'TCCs', href: '/tccs' }, { rotulo: 'Cadastrar' }]}
      />
      <EstadoVazio icone={Construction} titulo="Esta seção está em desenvolvimento." />
    </>
  );
}
