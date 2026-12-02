import type { CodigoStatus } from '@/tipos';
import { STATUS_TCC } from '@/utilitarios/constantes';
import { juntarClasses } from '@/utilitarios/classes';

/** Selo colorido com o status do TCC (cores definidas em STATUS_TCC). */
export function SeloStatus({ status, className }: { status: CodigoStatus; className?: string }) {
  const dados = STATUS_TCC[status] ?? STATUS_TCC['0'];

  return (
    <span
      className={juntarClasses(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        dados.classes,
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {dados.rotulo}
    </span>
  );
}
