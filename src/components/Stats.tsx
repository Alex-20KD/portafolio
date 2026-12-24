import { stats } from '../data/portfolio';
import { CountUp } from './CountUp';
import { Reveal } from './Reveal';

export function Stats() {
  return (
    <section aria-label="Estadísticas del portafolio" className="relative z-10">
      <div className="container-x">
        <Reveal>
          <div className="glass overflow-hidden rounded-2xl">
            <div className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="group relative bg-[#0a1222]/95 px-5 py-6 transition-colors duration-300 hover:bg-[#0d172b] sm:px-7 sm:py-7"
                >
                  <div className="font-mono text-[2rem] font-semibold leading-none tracking-tight sm:text-[2.5rem]">
                    <span className="gradient-text">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-mist sm:text-sm">{s.label}</p>
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
