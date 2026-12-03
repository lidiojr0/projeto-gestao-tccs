'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Eye, ExternalLink } from 'lucide-react';
import { Alerta } from '@/componentes/comuns/Alerta';
import { Botao, classesBotao } from '@/componentes/comuns/Botao';
import { baixarArquivo } from '@/servicos/arquivos';
import { mensagemDeErro } from '@/utilitarios/erros';

interface PropsVisualizadorPdf {
  /** URL do PDF no backend (campo arquivo do TCC) */
  url: string;
  /** Título do TCC, usado no título acessível do iframe */
  titulo: string;
}

/** Exibe o PDF dentro da página, baixando-o como Blob (o Django bloqueia iframes diretos). */
export function VisualizadorPdf({ url, titulo }: PropsVisualizadorPdf) {
  const [urlBlob, setUrlBlob] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const urlCriada = useRef<string | null>(null);
  const montado = useRef(true);

  const nomeArquivo = decodeURIComponent(url.split('/').pop() ?? 'arquivo.pdf');

  // Libera a URL local do Blob quando o componente sai da tela.
  useEffect(() => {
    montado.current = true;
    return () => {
      montado.current = false;
      if (urlCriada.current) URL.revokeObjectURL(urlCriada.current);
    };
  }, []);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      const blob = await baixarArquivo(url);
      if (!montado.current) return;
      const arquivoPdf = new Blob([blob], { type: 'application/pdf' });
      if (urlCriada.current) URL.revokeObjectURL(urlCriada.current);
      urlCriada.current = URL.createObjectURL(arquivoPdf);
      setUrlBlob(urlCriada.current);
    } catch (falha) {
      if (montado.current) setErro(mensagemDeErro(falha));
    } finally {
      if (montado.current) setCarregando(false);
    }
  }

  const linkNovaAba = (
    <a href={url} target="_blank" rel="noopener noreferrer" className={classesBotao('secundario')}>
      <ExternalLink className="mr-2 size-4" aria-hidden />
      Abrir em nova aba
    </a>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {!urlBlob && (
          <Botao icone={Eye} carregando={carregando} onClick={carregar}>
            Visualizar aqui
          </Botao>
        )}
        {linkNovaAba}
        {urlBlob && (
          <a href={urlBlob} download={nomeArquivo} className={classesBotao('secundario')}>
            <Download className="mr-2 size-4" aria-hidden />
            Baixar PDF
          </a>
        )}
      </div>

      {erro && (
        <Alerta tipo="erro" titulo="Não foi possível exibir o PDF nesta página.">
          {erro} Use o botão “Abrir em nova aba” para ver o arquivo.
        </Alerta>
      )}

      {urlBlob && <iframe src={urlBlob} title={`PDF do TCC: ${titulo}`} className="h-[75vh] w-full rounded-md border border-borda" />}
    </div>
  );
}
