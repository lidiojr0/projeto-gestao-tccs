'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FilePlus, Save } from 'lucide-react';
import type { Aluno, Curso, Departamento, Professor, Tcc } from '@/tipos';
import { Alerta } from '@/componentes/comuns/Alerta';
import { useAvisos } from '@/componentes/comuns/Avisos';
import { Botao } from '@/componentes/comuns/Botao';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';
import { Selo } from '@/componentes/comuns/Selo';
import { CampoFormulario } from '@/componentes/formulario/CampoFormulario';
import { GrupoCampos } from '@/componentes/formulario/GrupoCampos';
import { CampoArquivoPdf } from '@/componentes/tccs/CampoArquivoPdf';
import { ErroApi } from '@/servicos/api';
import { atualizarTcc, criarTcc } from '@/servicos/tccs';
import { IDIOMAS, SEMESTRES, TIPOS_TCC } from '@/utilitarios/constantes';
import { mensagemDeErro } from '@/utilitarios/erros';
import { agruparPor, ordenarPorNome } from '@/utilitarios/listas';
import { separarPalavrasChave } from '@/utilitarios/texto';

/** Campos do formulário, na ordem em que aparecem (usada para focar o primeiro erro). */
const CAMPOS = [
  'titulo',
  'tipo',
  'idioma',
  'semestre_letivo_defesa',
  'resumo',
  'palavras_chave',
  'aluno',
  'orientador',
  'coorientador',
  'presidente',
  'primeiro_membro',
  'segundo_membro',
] as const;

/** Campos que podem exibir erro: os acima mais o PDF, que não é um valor de texto. */
const CAMPOS_COM_ERRO = [...CAMPOS, 'arquivo'] as const;

type NomeCampo = (typeof CAMPOS)[number];
type Valores = Record<NomeCampo, string>;
type Erros = Partial<Record<(typeof CAMPOS_COM_ERRO)[number], string>>;

const OBRIGATORIOS: NomeCampo[] = [
  'titulo',
  'tipo',
  'idioma',
  'resumo',
  'palavras_chave',
  'aluno',
  'orientador',
  'presidente',
  'primeiro_membro',
  'segundo_membro',
];

const TAMANHO_MAXIMO_TEXTO = 255;

interface PropsFormularioTcc {
  modo: 'criar' | 'editar';
  tcc?: Tcc;
  alunos: Aluno[];
  professores: Professor[];
  cursos: Curso[];
  departamentos: Departamento[];
}

function valoresIniciais(tcc?: Tcc): Valores {
  return {
    titulo: tcc?.titulo ?? '',
    tipo: tcc?.tipo ?? '',
    idioma: tcc?.idioma ?? '',
    semestre_letivo_defesa: tcc?.semestre_letivo_defesa ?? '',
    resumo: tcc?.resumo ?? '',
    palavras_chave: tcc?.palavras_chave ?? '',
    aluno: tcc ? String(tcc.aluno) : '',
    orientador: tcc ? String(tcc.orientador) : '',
    coorientador: tcc?.coorientador ? String(tcc.coorientador) : '',
    presidente: tcc ? String(tcc.presidente) : '',
    primeiro_membro: tcc ? String(tcc.primeiro_membro) : '',
    segundo_membro: tcc ? String(tcc.segundo_membro) : '',
  };
}

const MENSAGENS_OBRIGATORIO: Record<NomeCampo, string> = {
  titulo: 'Informe o título do trabalho.',
  tipo: 'Selecione o tipo do trabalho.',
  idioma: 'Selecione o idioma.',
  semestre_letivo_defesa: '',
  resumo: 'Informe o resumo do trabalho.',
  palavras_chave: 'Informe as palavras-chave.',
  aluno: 'Selecione o aluno.',
  orientador: 'Selecione o orientador.',
  coorientador: '',
  presidente: 'Selecione o presidente da banca.',
  primeiro_membro: 'Selecione o 1º membro da banca.',
  segundo_membro: 'Selecione o 2º membro da banca.',
};

function validar(valores: Valores): Erros {
  const erros: Erros = {};

  for (const campo of OBRIGATORIOS) {
    if (!valores[campo].trim()) erros[campo] = MENSAGENS_OBRIGATORIO[campo];
  }

  if (!erros.titulo && valores.titulo.trim().length > TAMANHO_MAXIMO_TEXTO) {
    erros.titulo = `O título deve ter no máximo ${TAMANHO_MAXIMO_TEXTO} caracteres.`;
  }
  if (!erros.palavras_chave && valores.palavras_chave.trim().length > TAMANHO_MAXIMO_TEXTO) {
    erros.palavras_chave = `As palavras-chave devem ter no máximo ${TAMANHO_MAXIMO_TEXTO} caracteres.`;
  }

  if (valores.coorientador && valores.coorientador === valores.orientador) {
    erros.coorientador = 'O coorientador deve ser diferente do orientador.';
  }

  // Os três membros da banca devem ser pessoas diferentes.
  if (valores.primeiro_membro && valores.primeiro_membro === valores.presidente) {
    erros.primeiro_membro = 'Os membros da banca devem ser diferentes entre si.';
  }
  if (
    valores.segundo_membro &&
    (valores.segundo_membro === valores.presidente || valores.segundo_membro === valores.primeiro_membro)
  ) {
    erros.segundo_membro = 'Os membros da banca devem ser diferentes entre si.';
  }

  return erros;
}

function focarPrimeiroErro(erros: Erros) {
  const primeiro = CAMPOS_COM_ERRO.find((campo) => erros[campo]);
  if (primeiro) document.getElementById(`campo-${primeiro}`)?.focus();
}

export function FormularioTcc({ modo, tcc, alunos, professores, cursos, departamentos }: PropsFormularioTcc) {
  const router = useRouter();
  const { mostrarAviso } = useAvisos();
  const [valores, setValores] = useState<Valores>(() => valoresIniciais(tcc));
  const [erros, setErros] = useState<Erros>({});
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const professoresOrdenados = ordenarPorNome(professores);
  const alunosPorCurso = agruparPor(alunos, (aluno) => aluno.curso);
  const professoresPorDepartamento = agruparPor(professores, (professor) => professor.departamento);
  const temErros = Object.keys(erros).length > 0;
  const editando = modo === 'editar';

  function alterar(campo: NomeCampo, valor: string) {
    setValores((atuais) => {
      const novos = { ...atuais, [campo]: valor };
      // O presidente da banca é, em geral, o orientador: sugerimos isso enquanto o campo está vazio.
      if (campo === 'orientador' && !atuais.presidente) novos.presidente = valor;
      return novos;
    });
    setErros((atuais) => {
      if (!atuais[campo]) return atuais;
      const restantes = { ...atuais };
      delete restantes[campo];
      return restantes;
    });
  }

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;

    const encontrados = validar(valores);
    setErroGeral(null);
    setErros(encontrados);
    if (Object.keys(encontrados).length > 0) {
      focarPrimeiroErro(encontrados);
      return;
    }

    const dados = new FormData();
    for (const campo of OBRIGATORIOS) dados.append(campo, valores[campo].trim());
    // Campos opcionais: no cadastro, só são enviados se preenchidos; na edição, vazio limpa o valor.
    if (valores.coorientador || editando) dados.append('coorientador', valores.coorientador);
    if (valores.semestre_letivo_defesa || editando) {
      dados.append('semestre_letivo_defesa', valores.semestre_letivo_defesa);
    }
    if (arquivo) dados.append('arquivo', arquivo);

    setEnviando(true);
    try {
      if (editando && tcc) {
        await atualizarTcc(tcc.id, dados);
        mostrarAviso('sucesso', 'Alterações salvas com sucesso.');
        router.push(`/tccs/${tcc.id}`);
        router.refresh();
      } else {
        const novo = await criarTcc(dados);
        mostrarAviso('sucesso', 'TCC cadastrado com sucesso.');
        router.push(`/tccs/${novo.id}`);
      }
    } catch (falha) {
      setEnviando(false);

      if (falha instanceof ErroApi && Object.keys(falha.erros).length > 0) {
        const errosApi: Erros = {};
        const outros: string[] = [];
        for (const [nome, mensagens] of Object.entries(falha.erros)) {
          const campo = CAMPOS_COM_ERRO.find((item) => item === nome);
          if (campo) errosApi[campo] = mensagens[0];
          else outros.push(mensagens[0]);
        }
        setErros(errosApi);
        setErroGeral(outros.length > 0 ? outros.join(' ') : null);
        focarPrimeiroErro(errosApi);
      } else {
        mostrarAviso('erro', mensagemDeErro(falha));
      }
    }
  }

  function alterarArquivo(novo: File | null) {
    setArquivo(novo);
    setErros((atuais) => {
      if (!atuais.arquivo) return atuais;
      const restantes = { ...atuais };
      delete restantes.arquivo;
      return restantes;
    });
  }

  const palavrasChave = separarPalavrasChave(valores.palavras_chave);

  return (
    <form onSubmit={enviar} noValidate className="space-y-6">
      {(temErros || erroGeral) && (
        <Alerta tipo="erro">{temErros ? 'Corrija os campos destacados.' : erroGeral}</Alerta>
      )}
      {temErros && erroGeral && <Alerta tipo="erro">{erroGeral}</Alerta>}

      <GrupoCampos titulo="1. Identificação do trabalho">
        <div className="sm:col-span-2">
          <CampoFormulario id="campo-titulo" rotulo="Título" obrigatorio erro={erros.titulo}>
            {(campo) => (
              <input
                {...campo}
                type="text"
                maxLength={TAMANHO_MAXIMO_TEXTO}
                value={valores.titulo}
                onChange={(evento) => alterar('titulo', evento.target.value)}
                className="campo"
              />
            )}
          </CampoFormulario>
        </div>
        <CampoFormulario id="campo-tipo" rotulo="Tipo de trabalho" obrigatorio erro={erros.tipo}>
          {(campo) => (
            <select {...campo} value={valores.tipo} onChange={(evento) => alterar('tipo', evento.target.value)} className="campo">
              <option value="">Selecione</option>
              {TIPOS_TCC.map((opcao) => (
                <option key={opcao.valor} value={opcao.valor}>
                  {opcao.rotulo}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario id="campo-idioma" rotulo="Idioma" obrigatorio erro={erros.idioma}>
          {(campo) => (
            <select {...campo} value={valores.idioma} onChange={(evento) => alterar('idioma', evento.target.value)} className="campo">
              <option value="">Selecione</option>
              {IDIOMAS.map((opcao) => (
                <option key={opcao.valor} value={opcao.valor}>
                  {opcao.rotulo}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario id="campo-semestre_letivo_defesa" rotulo="Semestre de defesa" erro={erros.semestre_letivo_defesa}>
          {(campo) => (
            <select
              {...campo}
              value={valores.semestre_letivo_defesa}
              onChange={(evento) => alterar('semestre_letivo_defesa', evento.target.value)}
              className="campo"
            >
              <option value="">Não informado</option>
              {SEMESTRES.map((semestre) => (
                <option key={semestre} value={semestre}>
                  {semestre}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
      </GrupoCampos>

      <GrupoCampos titulo="2. Conteúdo">
        <div className="sm:col-span-2">
          <CampoFormulario
            id="campo-resumo"
            rotulo="Resumo"
            obrigatorio
            dica={`${valores.resumo.length.toLocaleString('pt-BR')} caracteres`}
            erro={erros.resumo}
          >
            {(campo) => (
              <textarea
                {...campo}
                rows={6}
                value={valores.resumo}
                onChange={(evento) => alterar('resumo', evento.target.value)}
                className="campo"
              />
            )}
          </CampoFormulario>
        </div>
        <div className="sm:col-span-2">
          <CampoFormulario
            id="campo-palavras_chave"
            rotulo="Palavras-chave"
            obrigatorio
            dica="Separe as palavras-chave por vírgulas."
            erro={erros.palavras_chave}
          >
            {(campo) => (
              <>
                <input
                  {...campo}
                  type="text"
                  maxLength={TAMANHO_MAXIMO_TEXTO}
                  value={valores.palavras_chave}
                  onChange={(evento) => alterar('palavras_chave', evento.target.value)}
                  className="campo"
                />
                {palavrasChave.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pt-1" aria-label="Prévia das palavras-chave">
                    {palavrasChave.map((palavra) => (
                      <li key={palavra}>
                        <Selo tom="dourado">{palavra}</Selo>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </CampoFormulario>
        </div>
      </GrupoCampos>

      <GrupoCampos titulo="3. Autoria e orientação">
        <div className="sm:col-span-2">
          <CampoFormulario id="campo-aluno" rotulo="Aluno" obrigatorio erro={erros.aluno}>
            {(campo) => (
              <select {...campo} value={valores.aluno} onChange={(evento) => alterar('aluno', evento.target.value)} className="campo">
                <option value="">Selecione o aluno</option>
                {ordenarPorNome(cursos).map((curso) => {
                  const alunosDoCurso = alunosPorCurso.get(curso.id);
                  if (!alunosDoCurso) return null;
                  return (
                    <optgroup key={curso.id} label={curso.nome}>
                      {ordenarPorNome(alunosDoCurso).map((aluno) => (
                        <option key={aluno.id} value={aluno.id}>
                          {aluno.nome} ({aluno.matricula})
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            )}
          </CampoFormulario>
        </div>
        <CampoFormulario id="campo-orientador" rotulo="Orientador" obrigatorio erro={erros.orientador}>
          {(campo) => (
            <select
              {...campo}
              value={valores.orientador}
              onChange={(evento) => alterar('orientador', evento.target.value)}
              className="campo"
            >
              <option value="">Selecione o orientador</option>
              {ordenarPorNome(departamentos).map((departamento) => {
                const professoresDoDepartamento = professoresPorDepartamento.get(departamento.id);
                if (!professoresDoDepartamento) return null;
                return (
                  <optgroup key={departamento.id} label={departamento.nome}>
                    {ordenarPorNome(professoresDoDepartamento).map((professor) => (
                      <option key={professor.id} value={professor.id}>
                        {professor.nome}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario id="campo-coorientador" rotulo="Coorientador" erro={erros.coorientador}>
          {(campo) => (
            <select
              {...campo}
              value={valores.coorientador}
              onChange={(evento) => alterar('coorientador', evento.target.value)}
              className="campo"
            >
              <option value="">Sem coorientador</option>
              {professoresOrdenados.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
      </GrupoCampos>

      <GrupoCampos titulo="4. Banca examinadora">
        <CampoFormulario id="campo-presidente" rotulo="Presidente" obrigatorio erro={erros.presidente}>
          {(campo) => (
            <select
              {...campo}
              value={valores.presidente}
              onChange={(evento) => alterar('presidente', evento.target.value)}
              className="campo"
            >
              <option value="">Selecione</option>
              {professoresOrdenados.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario id="campo-primeiro_membro" rotulo="1º membro" obrigatorio erro={erros.primeiro_membro}>
          {(campo) => (
            <select
              {...campo}
              value={valores.primeiro_membro}
              onChange={(evento) => alterar('primeiro_membro', evento.target.value)}
              className="campo"
            >
              <option value="">Selecione</option>
              {professoresOrdenados.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
        <CampoFormulario id="campo-segundo_membro" rotulo="2º membro" obrigatorio erro={erros.segundo_membro}>
          {(campo) => (
            <select
              {...campo}
              value={valores.segundo_membro}
              onChange={(evento) => alterar('segundo_membro', evento.target.value)}
              className="campo"
            >
              <option value="">Selecione</option>
              {professoresOrdenados.map((professor) => (
                <option key={professor.id} value={professor.id}>
                  {professor.nome}
                </option>
              ))}
            </select>
          )}
        </CampoFormulario>
      </GrupoCampos>

      <GrupoCampos titulo="5. Documento">
        <div className="sm:col-span-2">
          <CampoArquivoPdf arquivo={arquivo} aoAlterar={alterarArquivo} arquivoAtual={tcc?.arquivo} erro={erros.arquivo} />
        </div>
      </GrupoCampos>

      <div className="flex flex-wrap justify-end gap-3">
        <BotaoLink href="/tccs" variante="secundario">
          Cancelar
        </BotaoLink>
        <Botao type="submit" icone={editando ? Save : FilePlus} carregando={enviando}>
          {editando ? 'Salvar alterações' : 'Cadastrar TCC'}
        </Botao>
      </div>
    </form>
  );
}
