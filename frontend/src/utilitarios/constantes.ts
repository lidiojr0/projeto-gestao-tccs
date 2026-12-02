import type { CodigoIdioma, CodigoStatus, CodigoTipo, Opcao } from '@/tipos';

interface DadosStatus {
  rotulo: string;
  descricao: string;
  /** Classes do Tailwind para o selo do status */
  classes: string;
  /** Cor usada nos gráficos */
  cor: string;
}

/** Status do TCC: mesmas cores em todo o sistema (selos, linha do tempo e gráficos). */
export const STATUS_TCC: Record<CodigoStatus, DadosStatus> = {
  '0': {
    rotulo: 'Em Elaboração',
    descricao: 'O aluno ainda está desenvolvendo o trabalho.',
    classes: 'bg-amber-50 text-amber-800 ring-amber-600/30',
    cor: '#b7791f',
  },
  '1': {
    rotulo: 'Enviado',
    descricao: 'Entregue e aguardando avaliação da banca.',
    classes: 'bg-sky-50 text-sky-800 ring-sky-600/30',
    cor: '#2b6cb0',
  },
  '2': {
    rotulo: 'Aprovado',
    descricao: 'Avaliado e aprovado pela banca examinadora.',
    classes: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30',
    cor: '#2f855a',
  },
  '3': {
    rotulo: 'Reprovado',
    descricao: 'Avaliado e reprovado pela banca examinadora.',
    classes: 'bg-rose-50 text-rose-800 ring-rose-600/30',
    cor: '#c53030',
  },
};

export const OPCOES_STATUS: Opcao<CodigoStatus>[] = (['0', '1', '2', '3'] as const).map((valor) => ({
  valor,
  rotulo: STATUS_TCC[valor].rotulo,
}));

export const TIPOS_TCC: Opcao<CodigoTipo>[] = [
  { valor: 'MONOGRAFIA', rotulo: 'Monografia' },
  { valor: 'RELATORIO_ESTAGIO', rotulo: 'Relatório de Estágio' },
  { valor: 'RELATORIO_TECNICO', rotulo: 'Relatório Técnico' },
  { valor: 'ARTIGO', rotulo: 'Artigo' },
];

export const IDIOMAS: Opcao<CodigoIdioma>[] = [
  { valor: 'PT', rotulo: 'Português' },
  { valor: 'EN', rotulo: 'Inglês' },
];

/** Semestres aceitos pelo backend (idênticos ao SEMESTRE_CHOICES do model). */
export const SEMESTRES: string[] = [
  '2020/1', '2020/2',
  '2021/1', '2021/2',
  '2022/1', '2022/2',
  '2023/1', '2023/2',
  '2024/1', '2024/2',
  '2025/1', '2025/2',
  '2026/1',
];

export const ITENS_POR_PAGINA = 15;

export const TAMANHO_MAXIMO_PDF_MB = 10;

/** Cores das categorias nos gráficos (marinho, dourado, bordô, petróleo, ardósia, terracota, musgo, ameixa). */
export const PALETA_GRAFICOS = [
  '#1f3a5f',
  '#b08d3c',
  '#7a1f2b',
  '#2f6f73',
  '#5b6b7f',
  '#b5653b',
  '#4d6b3c',
  '#6b4c7a',
];
