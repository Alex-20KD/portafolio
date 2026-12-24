import { GraduationCap, Languages, MapPin, Target } from 'lucide-react';
import { about, profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const factIcons = [MapPin, GraduationCap, Target, Languages];
const palette = ['#22d3ee', '#3b82f6', '#8b5cf6', '#f472b6', '#fbbf24', '#34d399', '#e8eefb', '#64748b'];

function NeofetchCard() {
  return (
    <div className="neofetch glass">
      <div className="neofetch-head">
        <span className="term-dot" style={{ background: '#ff5f57' }} />
        <span className="term-dot" style={{ background: '#febc2e' }} />
        <span className="term-dot" style={{ background: '#28c840' }} />
        <span className="ml-2 truncate">gonzalo@fedora: ~/perfil</span>
      </div>

      <div className="neofetch-body">
        <div className="avatar-ring">
          <div className="avatar-core">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={`Foto de ${profile.fullName}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="gradient-text font-mono text-3xl font-semibold tracking-tighter">
                GD
              </span>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-x-1.5 font-mono text-[0.8rem]">
            <span className="text-cyan-300">gonzalo</span>
            <span className="text-slate-500">@</span>
            <span className="text-violet-300">dev</span>
            <span className="hidden text-slate-600 sm:inline">────────────</span>
          </div>

          <div className="space-y-1.5">
            {about.neofetch.map((row) => (
              <div
                key={row.k}
                className="grid grid-cols-[78px_1fr] gap-2 text-[0.76rem] leading-relaxed"
              >
                <span className="nf-key">{row.k}</span>
                <span className="nf-val">{row.v}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-1.5" aria-hidden="true">
            {palette.map((c) => (
              <span
                key={c}
                className="h-3 w-3 rounded-[3px]"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="01 // sobre mí"
          title={
            <>
              Código con propósito,{' '}
              <span className="gradient-text">productos que se usan.</span>
            </>
          }
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="mb-4 text-[0.98rem] leading-[1.85] text-[#a7b6d2]">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.18}>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {about.facts.map((fact, i) => {
                  const Icon = factIcons[i % factIcons.length];
                  return (
                    <div
                      key={fact.label}
                      className="glass flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors duration-300 hover:border-cyan-400/30"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                        <Icon size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                          {fact.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[0.86rem] font-medium text-slate-200">
                          {fact.value}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <NeofetchCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
