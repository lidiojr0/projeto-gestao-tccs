import type { Metadata } from 'next';
import { Source_Sans_3, Source_Serif_4 } from 'next/font/google';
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
      <body className="min-h-full">{children}</body>
    </html>
  );
}
