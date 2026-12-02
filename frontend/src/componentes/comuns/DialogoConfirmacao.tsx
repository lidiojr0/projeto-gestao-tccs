'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { TriangleExclamationPoint } from 'lucide-react';
import { Botao } from '@/componentes/comuns/Botao';

interface PropsDialogoConfirmacao {
  aberto: boolean;
  titulo: string;
  mensagem: ReactNode;
  textoConfirmar?: string;
  textoCancelar?: string;
  /** 'perigo' para ações destrutivas (botão bordô e ícone de alerta) */
  variante?: 'primario' | 'perigo';
  /** Desabilita os botões e mostra o indicador de carregamento enquanto a ação acontece */
  carregando?: boolean;
  aoConfirmar: () => void;
  aoCancelar: () => void;
}

/**
 * Diálogo de confirmação usando o <dialog> nativo do navegador (acessível, fecha com Esc).
 * Controlado pela prop `aberto`.
 */
export function DialogoConfirmacao({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  variante = 'primario',
  carregando = false,
  aoConfirmar,
  aoCancelar,
}: PropsDialogoConfirmacao) {
  const referencia = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();
  const idMensagem = useId();

  // Sincroniza a prop `aberto` com o estado do <dialog>.
  useEffect(() => {
    const dialogo = referencia.current;
    if (!dialogo) return;
    if (aberto && !dialogo.open) dialogo.showModal();
    if (!aberto && dialogo.open) dialogo.close();
  }, [aberto]);

  return (
    <dialog
      ref={referencia}
      aria-labelledby={idTitulo}
      aria-describedby={idMensagem}
      onCancel={(evento) => {
        // Esc: quem decide fechar é o componente pai (via aoCancelar).
        evento.preventDefault();
        if (!carregando) aoCancelar();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-md border border-borda bg-white p-0 text-tinta shadow-xl backdrop:bg-black/40"
    >
      <div className="flex gap-4 p-6">
        {variante === 'perigo' && (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-rose-50">
            <TriangleExclamationPoint className="size-5 text-bordo" aria-hidden />
          </div>
        )}
        <div className="min-w-0">
          <h2 id={idTitulo} className="text-lg font-semibold">
            {titulo}
          </h2>
          <div id={idMensagem} className="mt-2 text-sm leading-relaxed text-tinta-suave">
            {mensagem}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-end gap-2 border-t border-borda bg-papel px-6 py-4">
        <Botao variante="secundario" onClick={aoCancelar} disabled={carregando}>
          {textoCancelar}
        </Botao>
        <Botao variante={variante} onClick={aoConfirmar} carregando={carregando}>
          {textoConfirmar}
        </Botao>
      </div>
    </dialog>
  );
}
