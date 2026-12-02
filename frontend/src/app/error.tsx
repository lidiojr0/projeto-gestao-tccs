'use client'; // Limites de erro (error.tsx) precisam ser Client Components

import { useEffect } from 'react';
import { House, RotateCcw } from 'lucide-react';
import { Alerta } from '@/componentes/comuns/Alerta';
import { Botao } from '@/componentes/comuns/Botao';
import { BotaoLink } from '@/componentes/comuns/BotaoLink';

/** Exibido quando uma página falha ao carregar (ex.: API fora do ar). Nesta versão do Next a prop é `retry`. */
export default function ErroPagina({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl py-12">
      <h1 className="mb-6 text-3xl font-semibold text-marinho">Algo deu errado</h1>
      <Alerta tipo="erro" titulo="Não foi possível carregar esta página.">
        <p>
          Verifique se o backend (API Django) está em execução em <code>http://127.0.0.1:8000</code> e tente
          novamente.
        </p>
      </Alerta>
      <div className="mt-6 flex flex-wrap gap-3">
        <Botao icone={RotateCcw} onClick={() => retry()}>
          Tentar novamente
        </Botao>
        <BotaoLink href="/" variante="secundario" icone={House}>
          Ir para o início
        </BotaoLink>
      </div>
    </div>
  );
}
