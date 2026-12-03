'use client';

import { Printer } from 'lucide-react';
import { Botao } from '@/componentes/comuns/Botao';

/** Abre a janela de impressão do navegador (também permite salvar o painel em PDF). */
export function BotaoImprimir() {
  return (
    <Botao variante="secundario" icone={Printer} onClick={() => window.print()} className="print:hidden">
      Imprimir painel
    </Botao>
  );
}
