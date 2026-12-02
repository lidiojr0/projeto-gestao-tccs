type ValorParametro = string | string[] | undefined;

/** Lê um parâmetro de URL como texto. Retorna undefined se estiver vazio. */
export function lerTexto(valor: ValorParametro): string | undefined {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  const limpo = texto?.trim();
  return limpo ? limpo : undefined;
}

/** Lê um parâmetro de URL como número inteiro positivo (página, id). Se for inválido, retorna o padrão. */
export function lerNumero(valor: ValorParametro, padrao: number): number {
  const numero = Number(lerTexto(valor));
  return Number.isInteger(numero) && numero > 0 ? numero : padrao;
}

/**
 * Monta um link com parâmetros de URL, ignorando valores vazios.
 * Ex.: montarHref('/tccs', { busca: 'ia', status: undefined, pagina: 2 }) → '/tccs?busca=ia&pagina=2'
 */
export function montarHref(
  caminho: string,
  parametros: Record<string, string | number | null | undefined>,
): string {
  const consulta = new URLSearchParams();
  for (const [chave, valor] of Object.entries(parametros)) {
    if (valor !== undefined && valor !== null && valor !== '') consulta.set(chave, String(valor));
  }
  const texto = consulta.toString();
  return texto ? `${caminho}?${texto}` : caminho;
}
