import { Compass, House } from 'lucide-react';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { EstadoVazio } from '@/componentes/comuns/EstadoVazio';
import { TituloPagina } from '@/componentes/comuns/TituloPagina';

export default function PaginaNaoEncontrada() {
  return (
    <>
      <TituloPagina titulo="Página não encontrada" />
      <EstadoVazio
        icone={Compass}
        titulo="O endereço acessado não existe"
        descricao="Verifique o endereço digitado ou utilize o menu para navegar pelo sistema."
        acao={
          <BotaoLink href="/" icone={House}>
            Voltar para o início
          </BotaoLink>
        }
      />
    </>
  );
}
