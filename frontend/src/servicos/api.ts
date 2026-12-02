import type { ErrosValidacao } from '@/tipos';

/**
 * Cliente HTTP da API Django REST Framework.
 * É o ÚNICO lugar do projeto que chama `fetch`: todos os serviços usam `requisitar`.
 */

/** Endereço base da API, sem barra no final. Ex.: http://127.0.0.1:8000/api */
export const URL_API = (process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api').replace(/\/+$/, '');

const MENSAGEM_SEM_CONEXAO =
  'Não foi possível conectar à API. Verifique se o backend está em execução em http://127.0.0.1:8000.';

/** Erro lançado quando a API não responde (status 0) ou responde com erro (4xx/5xx). */
export class ErroApi extends Error {
  readonly status: number;
  readonly erros: ErrosValidacao;

  constructor(mensagem: string, status: number, erros: ErrosValidacao = {}) {
    super(mensagem);
    this.name = 'ErroApi';
    this.status = status;
    this.erros = erros;
  }
}

function mensagemPorStatus(status: number): string {
  if (status === 400) return 'Os dados enviados são inválidos. Verifique os campos destacados.';
  if (status === 404) return 'O registro solicitado não foi encontrado.';
  if (status >= 500) return 'O servidor da API encontrou um erro. Tente novamente em instantes.';
  return `A API respondeu com um erro inesperado (código ${status}).`;
}

/** Converte o corpo de erro do DRF em { campo: [mensagens] }. Ex.: { "titulo": ["Este campo é obrigatório."] } */
function extrairErros(corpo: unknown): ErrosValidacao {
  if (!corpo || typeof corpo !== 'object' || Array.isArray(corpo)) return {};

  const erros: ErrosValidacao = {};
  for (const [campo, valor] of Object.entries(corpo)) {
    if (Array.isArray(valor)) erros[campo] = valor.map(String);
    else if (typeof valor === 'string') erros[campo] = [valor];
  }
  return erros;
}

/**
 * Faz uma requisição à API e devolve o JSON já tipado.
 * O `caminho` começa e termina com "/" (exigência do DRF). Ex.: '/tccs/12/'
 */
export async function requisitar<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const cabecalhos = new Headers(opcoes.headers);
  if (!cabecalhos.has('Accept')) cabecalhos.set('Accept', 'application/json');

  let resposta: Response;
  try {
    resposta = await fetch(`${URL_API}${caminho}`, { ...opcoes, headers: cabecalhos });
  } catch {
    throw new ErroApi(MENSAGEM_SEM_CONEXAO, 0);
  }

  if (!resposta.ok) {
    const corpo: unknown = await resposta.json().catch(() => null);
    throw new ErroApi(mensagemPorStatus(resposta.status), resposta.status, extrairErros(corpo));
  }

  if (resposta.status === 204) return undefined as T;
  return (await resposta.json()) as T;
}

/** Monta a query string, ignorando valores vazios. Ex.: { search: 'ana' } → '?search=ana' */
export function montarConsulta(parametros: Record<string, string | undefined>): string {
  const consulta = new URLSearchParams();
  for (const [chave, valor] of Object.entries(parametros)) {
    if (valor) consulta.set(chave, valor);
  }
  const texto = consulta.toString();
  return texto ? `?${texto}` : '';
}
