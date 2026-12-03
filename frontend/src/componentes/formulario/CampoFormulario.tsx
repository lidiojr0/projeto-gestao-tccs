import type { ReactNode } from 'react';

/** Atributos de acessibilidade que o campo (input, select, textarea) deve receber. */
export interface PropriedadesCampo {
  id: string;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
}

interface PropsCampoFormulario {
  /** Identificador do campo (liga o rótulo, a dica e o erro ao campo) */
  id: string;
  rotulo: string;
  obrigatorio?: boolean;
  dica?: string;
  erro?: string;
  /** Recebe os atributos de acessibilidade e devolve o campo. Ex.: {(campo) => <input {...campo} />} */
  children: (propriedades: PropriedadesCampo) => ReactNode;
}

/** Rótulo, campo, dica e mensagem de erro de um item de formulário. */
export function CampoFormulario({ id, rotulo, obrigatorio = false, dica, erro, children }: PropsCampoFormulario) {
  const idDica = `${id}-dica`;
  const idErro = `${id}-erro`;
  const descricao = [dica ? idDica : null, erro ? idErro : null].filter(Boolean).join(' ');

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="rotulo">
        {rotulo}
        {obrigatorio && (
          <span className="ml-0.5 text-rose-700" aria-hidden>
            *
          </span>
        )}
        {obrigatorio && <span className="sr-only"> (obrigatório)</span>}
      </label>
      {children({ id, 'aria-invalid': erro ? true : undefined, 'aria-describedby': descricao || undefined })}
      {dica && (
        <p id={idDica} className="text-xs text-tinta-suave">
          {dica}
        </p>
      )}
      {erro && (
        <p id={idErro} className="text-sm text-rose-700">
          {erro}
        </p>
      )}
    </div>
  );
}
