import { ArrowLeft, FileSearch } from 'lucide-react';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';

export default function TccNaoEncontrado() {
  return (
    <>
      <TituloPagina titulo="TCC não encontrado" trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'TCCs', href: '/tccs' }]} />
      <EstadoVazio
        icone={FileSearch}
        titulo="Não existe um TCC com o endereço informado"
        descricao="O trabalho pode ter sido excluído ou o endereço pode estar incorreto."
        acao={
          <BotaoLink href="/tccs" icone={ArrowLeft}>
            Voltar para a lista de TCCs
          </BotaoLink>
        }
      />
    </>
  );
}
