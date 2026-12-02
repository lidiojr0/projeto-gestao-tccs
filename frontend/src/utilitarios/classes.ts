/**
 * Junta classes CSS, ignorando valores falsos.
 * Ex.: juntarClasses('px-2', ativo && 'bg-marinho') → 'px-2 bg-marinho'
 */
export function juntarClasses(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
