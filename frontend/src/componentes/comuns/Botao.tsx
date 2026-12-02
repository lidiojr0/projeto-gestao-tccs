import type { ButtonHTMLAttributes } from 'react';
import { LoaderCircle, type LucideIcon } from 'lucide-react';
import { juntarClasses } from '@/utilitarios/classes';

export type VarianteBotao = 'primario' | 'secundario' | 'perigo' | 'fantasma';
export type TamanhoBotao = 'normal' | 'pequeno';

const CLASSES_VARIANTE: Record<VarianteBotao, string> = {
  primario: 'border-marinho bg-marinho text-white hover:border-marinho-escuro hover:bg-marinho-escuro',
  secundario: 'border-marinho bg-white text-marinho hover:bg-marinho-claro',
  perigo: 'border-bordo bg-bordo text-white hover:bg-bordo/90',
  fantasma: 'border-transparent bg-transparent text-marinho hover:bg-marinho-claro',
};

const CLASSES_TAMANHO: Record<TamanhoBotao, string> = {
  normal: 'h-10 gap-2 px-4 text-sm',
  pequeno: 'h-8 gap-1.5 px-3 text-xs',
};

/** Classes visuais do botão. Também usadas pelo BotaoLink, para os dois ficarem idênticos. */
export function classesBotao(
  variante: VarianteBotao = 'primario',
  tamanho: TamanhoBotao = 'normal',
  extra?: string,
): string {
  return juntarClasses(
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md border font-medium transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-60',
    CLASSES_VARIANTE[variante],
    CLASSES_TAMANHO[tamanho],
    extra,
  );
}

interface PropsBotao extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBotao;
  tamanho?: TamanhoBotao;
  /** Componente de ícone do lucide-react. Ex.: icone={Pencil} */
  icone?: LucideIcon;
  /** Mostra um indicador de carregamento e desabilita o botão. */
  carregando?: boolean;
}

export function Botao({
  variante = 'primario',
  tamanho = 'normal',
  icone: Icone,
  carregando = false,
  type = 'button',
  disabled,
  className,
  children,
  ...resto
}: PropsBotao) {
  const classeIcone = tamanho === 'pequeno' ? 'size-3.5' : 'size-4';

  return (
    <button
      type={type}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      className={classesBotao(variante, tamanho, className)}
      {...resto}
    >
      {carregando ? (
        <LoaderCircle className={juntarClasses(classeIcone, 'animate-spin')} aria-hidden />
      ) : (
        Icone && <Icone className={classeIcone} aria-hidden />
      )}
      {children}
    </button>
  );
}
