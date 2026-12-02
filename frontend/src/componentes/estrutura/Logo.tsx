import Link from 'next/link';

/** Marca do sistema (capelo + nome), exibida sobre o fundo marinho da barra lateral. */
export function Logo({ aoClicar }: { aoClicar?: () => void }) {
  return (
    <Link href="/" onClick={aoClicar} className="flex items-center gap-3 rounded-md text-white">
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="6" className="fill-marinho-escuro" />
        <path d="M16 7 3 13l13 6 13-6-13-6Z" className="fill-white" />
        <path
          d="M9 16.3v5.2c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-5.2l-7 3.2-7-3.2Z"
          className="fill-white"
          fillOpacity={0.85}
        />
        <path d="M27 13.6v6.2" className="stroke-dourado" strokeWidth={1.6} strokeLinecap="round" />
        <circle cx="27" cy="21" r="1.7" className="fill-dourado" />
      </svg>
      <span className="leading-tight">
        <span className="block font-serifada text-lg font-semibold tracking-wide">SGTCC</span>
        <span className="block text-xs text-white/70">Gestão de TCCs</span>
      </span>
    </Link>
  );
}
