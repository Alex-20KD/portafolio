import { ArrowUp, Heart, Terminal } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#04070e]/70">
      <div className="container-x py-10">
        <div className="flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#inicio"
              className="inline-flex items-center gap-2.5 font-mono text-[15px] font-medium tracking-tight"
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_22px_-6px_rgba(34,211,238,0.65)]">
                <Terminal size={16} />
              </span>
              <span>
                <span className="text-cyan-300">~/</span>
                <span className="text-white">gonzalo</span>
              </span>
            </a>
            <p className="mt-3.5 text-sm leading-relaxed text-mist">
              Ingeniero en Software · Full Stack Developer. Construyo productos web
              completos con foco en calidad, tiempo real e IA aplicada.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-slate-500">
              <span className="status-dot" /> {profile.availability}
            </div>
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Navegación
            </span>
            <div className="mt-3 grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="text-mist transition-colors duration-200 hover:text-cyan-300"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} {profile.fullName} ·{' '}
            <span className="text-emerald-400">exit 0</span>
          </p>
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
            Hecho con <Heart size={12} className="text-rose-400" /> React, TypeScript &
            Tailwind
          </p>
          <a href="#inicio" className="icon-btn h-9 w-9" aria-label="Volver arriba">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
