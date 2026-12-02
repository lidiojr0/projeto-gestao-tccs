import type { Metadata } from 'next';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
import { ProvedorAvisos } from '@/componentes/comuns/Avisos';
import { BarraLateral } from '@/componentes/estrutura/BarraLateral';
import { Rodape } from '@/componentes/estrutura/Rodape';
import './globals.css';

// Títulos: fonte serifada (aspecto acadêmico). Texto e interface: fonte sem serifa.
const fonteSerifada = Source_Serif_4({
  variable: '--font-source-serif',
  subsets: ['latin'],
  display: 'swap',
});

const fonteSemSerifa = Source_Sans_3({
  variable: '--font-source-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'SGTCC — Sistema de Gestão de TCCs', template: '%s · SGTCC' },
  description: 'Sistema de Gestão de Trabalhos de Conclusão de Curso',
};

export default function LayoutRaiz({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${fonteSerifada.variable} ${fonteSemSerifa.variable} h-full`}>
      <body className="min-h-full">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-medium focus:text-marinho focus:shadow-md"
        >
          Pular para o conteúdo
        </a>

        <ProvedorAvisos>
          <div className="lg:flex">
            <BarraLateral />
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
              <main id="conteudo" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 focus:outline-none sm:px-8">
                {children}
              </main>
              <Rodape />
            </div>
          </div>
        </ProvedorAvisos>
      </body>
    </html>
  );
}
