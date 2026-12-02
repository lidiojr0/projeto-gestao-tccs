export function Rodape() {
  return (
    <footer className="border-t border-borda print:hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-6 text-sm text-tinta-suave sm:px-8 md:flex-row md:justify-between">
        <p>
          <span className="font-serifada font-semibold text-marinho">SGTCC</span> · Sistema de Gestão de
          Trabalhos de Conclusão de Curso
        </p>
        <p>GAC116 – Programação Web · Lídio Júnior, Pyetro Augusto e João Vitor</p>
      </div>
    </footer>
  );
}
