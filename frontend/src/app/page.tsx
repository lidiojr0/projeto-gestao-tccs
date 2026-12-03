import { Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Building,
  ChartColumn,
  FilePlus,
  GraduationCap,
  Library,
  University,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { CodigoStatus } from '@/tipos';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { Carregando } from '@/componentes/comuns/Carregando';
import { FilaAvaliacao } from '@/componentes/inicio/FilaAvaliacao';
import { ResumoInicio } from '@/componentes/inicio/ResumoInicio';
import { SeloStatus } from '@/componentes/comuns/SeloStatus';

interface Atalho {
  rotulo: string;
  descricao: string;
  href: string;
  icone: LucideIcon;
}

const ATALHOS: Atalho[] = [
  { rotulo: 'TCCs', descricao: 'Consulte, filtre e acesse os trabalhos cadastrados.', href: '/tccs', icone: BookOpen },
  { rotulo: 'Cadastrar TCC', descricao: 'Registre um novo trabalho e anexe o PDF.', href: '/tccs/novo', icone: FilePlus },
  { rotulo: 'Painel de Estatísticas', descricao: 'Indicadores e gráficos sobre os trabalhos.', href: '/painel', icone: ChartColumn },
  { rotulo: 'Alunos', descricao: 'Alunos, matrículas, cursos e seus TCCs.', href: '/alunos', icone: GraduationCap },
  { rotulo: 'Professores', descricao: 'Orientações e participação em bancas.', href: '/professores', icone: Users },
  { rotulo: 'Cursos', descricao: 'Cursos de graduação e seus números.', href: '/cursos', icone: Library },
  { rotulo: 'Departamentos', descricao: 'Departamentos e unidades a que pertencem.', href: '/departamentos', icone: Building },
  { rotulo: 'Unidades Acadêmicas', descricao: 'Unidades da instituição e seus departamentos.', href: '/unidades-academicas', icone: University },
];

const ETAPAS: { titulo: string; descricao: string; status: CodigoStatus[] }[] = [
  {
    titulo: 'Cadastro',
    descricao: 'O trabalho é registrado com autoria, orientação, banca examinadora e o arquivo em PDF.',
    status: ['0'],
  },
  {
    titulo: 'Envio',
    descricao: 'Concluída a escrita, o trabalho é enviado e passa a aguardar a avaliação da banca.',
    status: ['1'],
  },
  {
    titulo: 'Avaliação',
    descricao: 'A banca examinadora registra o resultado final da defesa.',
    status: ['2', '3'],
  },
];

export default function PaginaInicial() {
  return (
    <div className="space-y-10">
      {/* Apresentação */}
      <section className="rounded-md border border-borda bg-white px-6 py-10 shadow-xs sm:px-10">
        <p className="text-sm font-medium tracking-wide text-tinta-suave uppercase">GAC116 · Programação Web</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold text-balance text-marinho sm:text-4xl">
          Sistema de Gestão de Trabalhos de Conclusão de Curso
        </h1>
        <div className="mt-4 h-0.5 w-16 bg-dourado" aria-hidden />
        <p className="mt-4 max-w-2xl leading-relaxed text-tinta-suave">
          Acompanhe os trabalhos de conclusão de curso da instituição: cadastre TCCs com o arquivo em PDF,
          consulte alunos, professores e bancas examinadoras, registre o resultado das avaliações e acompanhe os
          indicadores no painel de estatísticas.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <BotaoLink href="/tccs" icone={BookOpen}>
            Ver TCCs
          </BotaoLink>
          <BotaoLink href="/tccs/novo" variante="secundario" icone={FilePlus}>
            Cadastrar TCC
          </BotaoLink>
        </div>
      </section>

      {/* Resumo e fila de avaliação */}
      <div className="grid items-start gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Suspense fallback={<Carregando texto="Carregando resumo..." />}>
            <ResumoInicio />
          </Suspense>
        </div>
        <div className="lg:col-span-3">
          <Suspense fallback={<Carregando texto="Carregando fila de avaliação..." />}>
            <FilaAvaliacao />
          </Suspense>
        </div>
      </div>

      {/* Etapas de um TCC */}
      <section aria-labelledby="titulo-etapas">
        <h2 id="titulo-etapas" className="text-xl font-semibold text-tinta">
          Etapas de um TCC no sistema
        </h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {ETAPAS.map((etapa, indice) => (
            <li key={etapa.titulo} className="rounded-md border border-borda bg-white p-5 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-full bg-marinho font-serifada text-sm font-semibold text-white">
                  {indice + 1}
                </span>
                <h3 className="text-lg font-semibold text-tinta">{etapa.titulo}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-tinta-suave">{etapa.descricao}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {etapa.status.map((status) => (
                  <SeloStatus key={status} status={status} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Atalhos */}
      <section aria-labelledby="titulo-atalhos">
        <h2 id="titulo-atalhos" className="text-xl font-semibold text-tinta">
          Acesso rápido
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ATALHOS.map(({ rotulo, descricao, href, icone: Icone }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-md border border-borda bg-white p-5 shadow-xs transition hover:border-marinho/40 hover:shadow-md"
              >
                <span className="flex size-10 items-center justify-center rounded-md bg-marinho-claro text-marinho">
                  <Icone className="size-5" aria-hidden />
                </span>
                <span className="mt-4 font-serifada text-lg font-semibold text-tinta">{rotulo}</span>
                <span className="mt-1 flex-1 text-sm text-tinta-suave">{descricao}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-marinho">
                  Acessar
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
