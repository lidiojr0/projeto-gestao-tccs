'use client';

import { useState, type ChangeEvent, type DragEvent } from 'react';
import { FileText, Upload } from 'lucide-react';
import { Botao } from '@/componentes/comuns/Botao';
import { juntarClasses } from '@/utilitarios/classes';
import { TAMANHO_MAXIMO_PDF_MB } from '@/utilitarios/constantes';
import { formatarTamanhoArquivo } from '@/utilitarios/texto';

interface PropsCampoArquivoPdf {
  /** Arquivo escolhido (controlado pelo formulário) */
  arquivo: File | null;
  aoAlterar: (arquivo: File | null) => void;
  /** URL do PDF já enviado (modo edição) */
  arquivoAtual?: string | null;
  /** Erro vindo do formulário (ex.: resposta da API) */
  erro?: string;
}

const ID_CAMPO = 'campo-arquivo';

function validarPdf(arquivo: File): string | null {
  const ehPdf = arquivo.type === 'application/pdf' || arquivo.name.toLowerCase().endsWith('.pdf');
  if (!ehPdf) return 'Selecione um arquivo PDF.';
  if (arquivo.size > TAMANHO_MAXIMO_PDF_MB * 1024 * 1024) {
    return `O arquivo deve ter no máximo ${TAMANHO_MAXIMO_PDF_MB} MB.`;
  }
  return null;
}

/** Campo de upload do PDF, com área de arrastar e soltar. */
export function CampoArquivoPdf({ arquivo, aoAlterar, arquivoAtual, erro }: PropsCampoArquivoPdf) {
  const [arrastando, setArrastando] = useState(false);
  const [erroLocal, setErroLocal] = useState<string | null>(null);
  const mensagemErro = erroLocal ?? erro;
  const idErro = `${ID_CAMPO}-erro`;
  const nomeArquivoAtual = arquivoAtual ? decodeURIComponent(arquivoAtual.split('/').pop() ?? 'arquivo.pdf') : null;

  function receber(novo: File | undefined) {
    if (!novo) return;
    const problema = validarPdf(novo);
    setErroLocal(problema);
    if (!problema) aoAlterar(novo);
  }

  function aoEscolher(evento: ChangeEvent<HTMLInputElement>) {
    receber(evento.target.files?.[0]);
    // Permite escolher o mesmo arquivo de novo depois de removê-lo.
    evento.target.value = '';
  }

  function aoSoltar(evento: DragEvent<HTMLLabelElement>) {
    evento.preventDefault();
    setArrastando(false);
    receber(evento.dataTransfer.files[0]);
  }

  function remover() {
    setErroLocal(null);
    aoAlterar(null);
  }

  return (
    <div className="space-y-3">
      {nomeArquivoAtual && arquivoAtual && (
        <p className="text-sm">
          Arquivo atual: <span className="font-medium">{nomeArquivoAtual}</span>{' '}
          <a href={arquivoAtual} target="_blank" rel="noopener noreferrer" className="link">
            (abrir)
          </a>
        </p>
      )}

      {arquivo ? (
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-borda bg-papel px-4 py-3">
          <FileText className="size-8 shrink-0 text-marinho" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{arquivo.name}</p>
            <p className="text-xs text-tinta-suave">{formatarTamanhoArquivo(arquivo.size)}</p>
          </div>
          <Botao variante="secundario" tamanho="pequeno" onClick={remover}>
            Remover
          </Botao>
        </div>
      ) : (
        <label
          htmlFor={ID_CAMPO}
          onDragOver={(evento) => evento.preventDefault()}
          onDragEnter={() => setArrastando(true)}
          onDragLeave={() => setArrastando(false)}
          onDrop={aoSoltar}
          className={juntarClasses(
            'flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed px-6 py-8 text-center transition-colors',
            'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-marinho/25',
            arrastando ? 'border-marinho bg-marinho-claro' : 'border-borda bg-white hover:border-marinho',
            mensagemErro && 'border-rose-600',
          )}
        >
          <Upload className="size-8 text-dourado" aria-hidden />
          <span className="text-sm font-medium text-tinta">Arraste o PDF para cá ou clique para selecionar</span>
          <span className="text-xs text-tinta-suave">Somente arquivos PDF, com até {TAMANHO_MAXIMO_PDF_MB} MB.</span>
          <input
            id={ID_CAMPO}
            type="file"
            accept="application/pdf,.pdf"
            onChange={aoEscolher}
            aria-invalid={mensagemErro ? true : undefined}
            aria-describedby={mensagemErro ? idErro : undefined}
            className="sr-only"
          />
        </label>
      )}

      {arquivoAtual && <p className="text-xs text-tinta-suave">Selecione um novo arquivo para substituir o atual.</p>}

      {mensagemErro && (
        <p id={idErro} className="text-sm text-rose-700">
          {mensagemErro}
        </p>
      )}
    </div>
  );
}
