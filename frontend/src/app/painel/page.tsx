import type { Metadata } from 'next';
import { Construction } from 'lucide-react';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';

export const metadata: Metadata = { title: 'Painel de Estatísticas' };

// Página provisória: será substituída pelo painel com gráficos (Parte 3).
export default function PaginaPainel() {
  return (
    <>
      <TituloPagina
        titulo="Painel de Estatísticas"
        descricao="Indicadores e gráficos sobre os trabalhos de conclusão de curso."
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Painel de Estatísticas' }]}
      />
      <EstadoVazio icone={Construction} titulo="Esta seção está em desenvolvimento." />
    </>
  );
}
