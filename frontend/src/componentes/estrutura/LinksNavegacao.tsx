'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';
import { GRUPOS_NAVEGACAO } from '@/componentes/estrutura/itensNavegacao';
import { juntarClasses } from '@/utilitarios/classes';

const TODOS_OS_HREFS = GRUPOS_NAVEGACAO.flatMap((grupo) => grupo.itens.map((item) => item.href));

/** Descobre o item ativo: o de href mais longo que casa com a URL (assim /tccs/novo não ativa "TCCs"). */
function encontrarHrefAtivo(caminho: string): string | undefined {
  return TODOS_OS_HREFS.filter((href) =>
    href === '/' ? caminho === '/' : caminho === href || caminho.startsWith(`${href}/`),
  ).sort((a, b) => b.length - a.length)[0];
}

interface PropsListaLinks {
  hrefAtivo?: string;
  aoNavegar?: () => void;
}

function ListaLinks({ hrefAtivo, aoNavegar }: PropsListaLinks) {
  return (
    <div className="space-y-6">
      {GRUPOS_NAVEGACAO.map((grupo) => (
        <div key={grupo.titulo}>
          <p className="px-3 text-xs font-semibold tracking-wider text-white/60 uppercase">{grupo.titulo}</p>
          <ul className="mt-2 space-y-0.5">
            {grupo.itens.map(({ rotulo, href, icone: Icone }) => {
              const ativo = href === hrefAtivo;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={aoNavegar}
                    aria-current={ativo ? 'page' : undefined}
                    className={juntarClasses(
                      'flex items-center gap-3 rounded-r-md border-l-2 px-3 py-2 text-sm transition-colors',
                      ativo
                        ? 'border-dourado bg-marinho-escuro font-medium text-white'
                        : 'border-transparent text-white/80 hover:bg-white/10 hover:text-white',
                    )}
                  >
                    <Icone className={juntarClasses('size-4 shrink-0', ativo && 'text-dourado')} aria-hidden />
                    {rotulo}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ListaLinksComDestaque({ aoNavegar }: { aoNavegar?: () => void }) {
  const caminho = usePathname();
  return <ListaLinks hrefAtivo={encontrarHrefAtivo(caminho)} aoNavegar={aoNavegar} />;
}

/**
 * Links do menu lateral com o item da página atual destacado.
 * O usePathname fica dentro de <Suspense> (obrigatório com Cache Components nas rotas dinâmicas,
 * como /tccs/[id]); enquanto isso, os mesmos links aparecem sem destaque.
 */
export function LinksNavegacao({ aoNavegar }: { aoNavegar?: () => void }) {
  return (
    <Suspense fallback={<ListaLinks aoNavegar={aoNavegar} />}>
      <ListaLinksComDestaque aoNavegar={aoNavegar} />
    </Suspense>
  );
}
