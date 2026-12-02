/** Converte para minúsculas e remove acentos. Ex.: "Física" → "fisica" */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Indica se a busca aparece nos campos informados, ignorando maiúsculas e acentos.
 * Com várias palavras, todas precisam aparecer (em qualquer um dos campos).
 * Busca vazia sempre retorna true.
 */
export function contemTexto(campos: (string | null | undefined)[], busca?: string): boolean {
  const termos = normalizarTexto(busca ?? '').split(/\s+/).filter(Boolean);
  if (termos.length === 0) return true;

  const conteudo = normalizarTexto(campos.filter(Boolean).join(' '));
  return termos.every((termo) => conteudo.includes(termo));
}

/** "ia, dados ,python" → ["ia", "dados", "python"] */
export function separarPalavrasChave(texto: string): string[] {
  return texto
    .split(/[,;]/)
    .map((palavra) => palavra.trim())
    .filter(Boolean);
}

/** 2516582 → "2,4 MB" */
export function formatarTamanhoArquivo(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const formatar = (valor: number) => valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 });
  const kb = bytes / 1024;
  if (kb < 1024) return `${formatar(kb)} KB`;
  return `${formatar(kb / 1024)} MB`;
}
