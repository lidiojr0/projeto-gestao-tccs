import type { Metadata } from 'next';
import { Construction } from 'lucide-react';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';

export const metadata: Metadata = { title: 'TCCs' };

// Página provisória: será substituída pela listagem de TCCs (Parte 2).
export default function PaginaTccs() {
  return (
    <>
      <TituloPagina
        titulo="Trabalhos de Conclusão de Curso"
        descricao="Consulte, filtre e acesse os trabalhos cadastrados no sistema."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'TCCs' }]}
      />
      <EstadoVazio icone={Construction} titulo="Esta seção está em desenvolvimento." />
    </>
  );
}
