import Link from 'next/link';
import type { ComponentProps } from 'react';
import type { LucideIcon } from 'lucide-react';
import { classesBotao, type TamanhoBotao, type VarianteBotao } from '@/componentes/comuns/Botao';

interface PropsBotaoLink extends ComponentProps<typeof Link> {
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  /** Componente de ícone do lucide-react. Ex.: icone={FilePlus} */
  icone?: LucideIcon;
}

/** Link (next/link) com a aparência de botão. */
export function BotaoLink({
  variante = 'primario',
  tamanho = 'normal',
  icone: Icone,
  className,
  children,
  ...resto
}: PropsBotaoLink) {
  return (
    <Link className={classesBotao(variante, tamanho, className)} {...resto}>
      {Icone && <Icone className={tamanho === 'pequeno' ? 'size-3.5' : 'size-4'} aria-hidden />}
      {children}
    </Link>
  );
}
