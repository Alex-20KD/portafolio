import { Award, Briefcase, GraduationCap, type LucideIcon } from 'lucide-react';
import { timeline, type TimelineItem } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const typeMeta: Record<
  TimelineItem['type'],
  { label: string; icon: LucideIcon; color: string }
> = {
  work: { label: 'Experiencia', icon: Briefcase, color: '#67e8f9' },
  education: { label: 'Formación', icon: GraduationCap, color: '#c4b5fd' },
  award: { label: 'Certificación', icon: Award, color: '#fbbf24' },
};

export function Timeline() {
  return (
    <section id="trayectoria" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="04 // trayectoria"
          title={
            <>
              Experiencia, formación y{' '}
              <span className="gradient-text">constante aprendizaje.</span>
            </>
          }
          sub="Un recorrido por los proyectos, equipos y espacios donde he crecido como desarrollador."
        />

        <div className="timeline mt-12">
          {timeline.map((item, i) => {
            const meta = typeMeta[item.type];
            const Icon = meta.icon;
            return (
              <Reveal key={item.title} delay={i * 0.04}>
                <div className="timeline-item">
                  <div
                    className="timeline-node"
                    style={{ color: meta.color, borderColor: `${meta.color}55` }}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="timeline-card glass">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="font-mono text-[11px] tracking-wide text-cyan-300">
                        {item.period}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-slate-600" />
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.14em]"
                        style={{ color: meta.color }}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <h3 className="mt-2 text-[1.12rem] font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[0.88rem] font-medium text-violet-300/90">
                      {item.org}
                    </p>
                    <p className="mt-2.5 text-[0.88rem] leading-[1.75] text-mist">
                      {item.description}
                    </p>

                    {item.tags && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
