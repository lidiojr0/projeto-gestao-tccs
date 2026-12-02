import { ErroApi } from '@/servicos/api';

/** Devolve uma mensagem amigável, em português, para qualquer erro. */
export function mensagemDeErro(erro: unknown): string {
  if (erro instanceof ErroApi) {
    const primeiraMensagem = Object.values(erro.erros).flat()[0];
    if (erro.status === 400 && primeiraMensagem) return primeiraMensagem;
    return erro.message;
  }
  return 'Ocorreu um erro inesperado. Tente novamente.';
}

/** Indica se o erro é um 404 da API (registro não encontrado). Use com notFound() do Next. */
export function ehErroNaoEncontrado(erro: unknown): boolean {
  return erro instanceof ErroApi && erro.status === 404;
}
