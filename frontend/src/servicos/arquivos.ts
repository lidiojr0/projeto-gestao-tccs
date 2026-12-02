import { ErroApi } from '@/servicos/api';

/**
 * Baixa um arquivo (ex.: o PDF de um TCC) como Blob.
 * Usado para exibir o PDF num <iframe>: o Django envia X-Frame-Options: DENY,
 * mas uma URL local de Blob (URL.createObjectURL) não sofre esse bloqueio.
 */
export async function baixarArquivo(url: string): Promise<Blob> {
  let resposta: Response;
  try {
    resposta = await fetch(url);
  } catch {
    throw new ErroApi(
      'Não foi possível conectar à API. Verifique se o backend está em execução em http://127.0.0.1:8000.',
      0,
    );
  }

  if (!resposta.ok) throw new ErroApi('Não foi possível carregar o arquivo.', resposta.status);
  return resposta.blob();
}
