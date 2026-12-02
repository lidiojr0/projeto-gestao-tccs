'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LinksNavegacao } from '@/componentes/estrutura/LinksNavegacao';
import { Logo } from '@/componentes/estrutura/Logo';
import { juntarClasses } from '@/utilitarios/classes';

/**
 * Menu principal.
 * Desktop (lg): barra lateral fixa à esquerda.
 * Celular: barra superior com botão que abre o menu como gaveta.
 */
export function BarraLateral() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  // Com a gaveta aberta: Esc fecha e a página de fundo não rola.
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAberto(false);
    };
    document.addEventListener('keydown', aoTeclar);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.body.style.overflow = '';
    };
  }, [aberto]);

  return (
    <>
      {/* Barra superior (somente celular/tablet) */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-marinho px-4 lg:hidden print:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setAberto(true)}
          aria-label="Abrir menu"
          aria-expanded={aberto}
          aria-controls="menu-lateral"
          className="rounded-md p-2 text-white hover:bg-white/10"
        >
          <Menu className="size-6" aria-hidden />
        </button>
      </header>

      {/* Fundo escurecido atrás da gaveta (somente celular/tablet) */}
      {aberto && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={fechar} aria-hidden />}

      <aside
        id="menu-lateral"
        className={juntarClasses(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-marinho transition-transform duration-200',
          'lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:shrink-0 lg:translate-x-0 lg:visible print:hidden',
          aberto ? 'visible translate-x-0' : 'invisible -translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Logo aoClicar={fechar} />
          <button
            type="button"
            onClick={fechar}
            aria-label="Fechar menu"
            className="rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <nav aria-label="Menu principal" className="flex-1 overflow-y-auto py-6 pr-3">
          <LinksNavegacao aoNavegar={fechar} />
        </nav>

        <p className="border-t border-white/10 px-5 py-4 text-xs text-white/60">GAC116 · Programação Web</p>
      </aside>
    </>
  );
}
