'use client';

import { Suspense, useEffect, useRef, useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LoaderCircle, Search, X } from 'lucide-react';

/** Tempo de espera depois que a pessoa para de digitar, antes de buscar. */
const ESPERA_MS = 400;

interface PropsCampoBusca {
  placeholder: string;
  /** Rótulo para leitores de tela (padrão: o próprio placeholder) */
  rotulo?: string;
}

function CampoBuscaInterno({ placeholder, rotulo }: PropsCampoBusca) {
  const router = useRouter();
  const caminho = usePathname();
  const parametros = useSearchParams();
  const [texto, setTexto] = useState(parametros.get('busca') ?? '');
  const [buscando, iniciarTransicao] = useTransition();
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Cancela uma busca agendada se o componente sair da tela.
  useEffect(() => () => clearTimeout(temporizador.current), []);

  /** Grava a busca na URL (?busca=...) e volta para a página 1. O servidor refaz a lista. */
  function aplicarBusca(valor: string) {
    clearTimeout(temporizador.current);
    const novos = new URLSearchParams(parametros.toString());
    const limpo = valor.trim();
    if (limpo) novos.set('busca', limpo);
    else novos.delete('busca');
    novos.delete('pagina');

    const consulta = novos.toString();
    iniciarTransicao(() => {
      router.replace(consulta ? `${caminho}?${consulta}` : caminho, { scroll: false });
    });
  }

  function aoDigitar(valor: string) {
    setTexto(valor);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => aplicarBusca(valor), ESPERA_MS);
  }

  function limpar() {
    setTexto('');
    aplicarBusca('');
  }

  return (
    <form
      role="search"
      className="relative mb-6"
      onSubmit={(evento) => {
        evento.preventDefault();
        aplicarBusca(texto);
      }}
    >
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-tinta-suave" aria-hidden />
      <input
        type="search"
        value={texto}
        onChange={(evento) => aoDigitar(evento.target.value)}
        placeholder={placeholder}
        aria-label={rotulo ?? placeholder}
        className="campo h-11 pr-20 pl-10 [&::-webkit-search-cancel-button]:hidden"
      />
      <div className="absolute top-1/2 right-2 flex -translate-y-1/2 items-center gap-1">
        {buscando && <LoaderCircle className="size-4 animate-spin text-marinho" aria-label="Buscando" />}
        {texto && (
          <button
            type="button"
            onClick={limpar}
            aria-label="Limpar busca"
            className="rounded p-1.5 text-tinta-suave hover:bg-papel hover:text-tinta"
          >
            <X className="size-4" aria-hidden />
          </button>
        )}
      </div>
    </form>
  );
}

/** Mostrado durante a pré-renderização, enquanto os parâmetros da URL ainda não são conhecidos. */
function CampoBuscaReserva({ placeholder, rotulo }: PropsCampoBusca) {
  return (
    <div className="relative mb-6">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-tinta-suave" aria-hidden />
      <input type="search" disabled placeholder={placeholder} aria-label={rotulo ?? placeholder} className="campo h-11 pl-10" />
    </div>
  );
}

/**
 * Campo de busca das listagens. Atualiza o parâmetro ?busca= da URL (com espera de 400 ms ao digitar).
 * Já vem envolvido em <Suspense> (exigido para useSearchParams com Cache Components).
 */
export function CampoBusca(props: PropsCampoBusca) {
  return (
    <Suspense fallback={<CampoBuscaReserva {...props} />}>
      <CampoBuscaInterno {...props} />
    </Suspense>
  );
}
