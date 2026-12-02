import {
  BookOpen,
  Building,
  ChartColumn,
  FilePlus,
  GraduationCap,
  House,
  Library,
  University,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface ItemNavegacao {
  rotulo: string;
  href: string;
  icone: LucideIcon;
}

export interface GrupoNavegacao {
  titulo: string;
  itens: ItemNavegacao[];
}

/** Itens do menu lateral, agrupados por seção. */
export const GRUPOS_NAVEGACAO: GrupoNavegacao[] = [
  {
    titulo: 'Geral',
    itens: [
      { rotulo: 'Início', href: '/', icone: House },
      { rotulo: 'Painel de Estatísticas', href: '/painel', icone: ChartColumn },
    ],
  },
  {
    titulo: 'Trabalhos',
    itens: [
      { rotulo: 'TCCs', href: '/tccs', icone: BookOpen },
      { rotulo: 'Cadastrar TCC', href: '/tccs/novo', icone: FilePlus },
    ],
  },
  {
    titulo: 'Consultas',
    itens: [
      { rotulo: 'Alunos', href: '/alunos', icone: GraduationCap },
      { rotulo: 'Professores', href: '/professores', icone: Users },
      { rotulo: 'Cursos', href: '/cursos', icone: Library },
      { rotulo: 'Departamentos', href: '/departamentos', icone: Building },
      { rotulo: 'Unidades Acadêmicas', href: '/unidades-academicas', icone: University },
    ],
  },
];
