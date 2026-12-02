'use client';

import { useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FunnelX } from 'lucide-react';
import type { Opcao, Professor } from '@/tipos';
import { Botao } from '@/componentes/comuns/Botao';
import { IDIOMAS, OPCOES_STATUS, SEMESTRES, TIPOS_TCC } from '@/utilitarios/constantes';

const PARAMETROS_FILTRO = ['status', 'tipo', 'idioma', 'semestre', 'orientador'] as const;

interface PropsSeletorFiltro {
  nome: (typeof PARAMETROS_FILTRO)[number];
  rotulo: string;
  opcoes: Opcao[];
  valor: string;
  desabilitado: boolean;
  aoAlterar: (nome: string, valor: string) => void;
}

function SeletorFiltro({ nome, rotulo, opcoes, valor, desabilitado, aoAlterar }: PropsSeletorFiltro) {
  const id = `filtro-${nome}`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="rotulo">
        {rotulo}
      </label>
      <select
        id={id}
        value={valor}
        disabled={desabilitado}
        onChange={(evento) => aoAlterar(nome, evento.target.value)}
        className="campo"
      >
        <option value="">Todos</option>
        {opcoes.map((opcao) => (
          <option key={opcao.valor} value={opcao.valor}>
            {opcao.rotulo}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Filtros da listagem de TCCs. O estado fica na URL; ao mudar um filtro, a página volta para a 1. */
export function FiltrosTcc({ professores }: { professores: Professor[] }) {
  const router = useRouter();
  const caminho = usePathname();
  const parametros = useSearchParams();
  const [atualizando, iniciarTransicao] = useTransition();

  const filtrosAtivos = PARAMETROS_FILTRO.filter((nome) => parametros.get(nome)).length;

  function navegar(novos: URLSearchParams) {
    novos.delete('pagina');
    const consulta = novos.toString();
    iniciarTransicao(() => {
      router.replace(consulta ? `${caminho}?${consulta}` : caminho, { scroll: false });
    });
  }

  function alterarFiltro(nome: string, valor: string) {
    const novos = new URLSearchParams(parametros.toString());
    if (valor) novos.set(nome, valor);
    else novos.delete(nome);
    navegar(novos);
  }

  function limparFiltros() {
    const novos = new URLSearchParams(parametros.toString());
    for (const nome of PARAMETROS_FILTRO) novos.delete(nome);
    navegar(novos);
  }

  const opcoesOrientador: Opcao[] = professores.map((professor) => ({
    valor: String(professor.id),
    rotulo: professor.nome,
  }));
  const opcoesSemestre: Opcao[] = SEMESTRES.map((semestre) => ({ valor: semestre, rotulo: semestre }));

  const comuns = { desabilitado: atualizando, aoAlterar: alterarFiltro };

  return (
    <section aria-label="Filtros" className="mb-4 rounded-md border border-borda bg-white p-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <SeletorFiltro nome="status" rotulo="Status" opcoes={OPCOES_STATUS} valor={parametros.get('status') ?? ''} {...comuns} />
        <SeletorFiltro nome="tipo" rotulo="Tipo" opcoes={TIPOS_TCC} valor={parametros.get('tipo') ?? ''} {...comuns} />
        <SeletorFiltro nome="idioma" rotulo="Idioma" opcoes={IDIOMAS} valor={parametros.get('idioma') ?? ''} {...comuns} />
        <SeletorFiltro nome="semestre" rotulo="Semestre" opcoes={opcoesSemestre} valor={parametros.get('semestre') ?? ''} {...comuns} />
        <SeletorFiltro nome="orientador" rotulo="Orientador" opcoes={opcoesOrientador} valor={parametros.get('orientador') ?? ''} {...comuns} />
      </div>
      {filtrosAtivos > 0 && (
        <div className="mt-4">
          <Botao variante="fantasma" tamanho="pequeno" icone={FunnelX} onClick={limparFiltros}>
            Limpar filtros
          </Botao>
        </div>
      )}
    </section>
  );
}
