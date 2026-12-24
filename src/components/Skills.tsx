import {
  BrainCircuit,
  Braces,
  CloudCog,
  Database,
  LayoutTemplate,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { skillGroups, type SkillGroupIcon } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';

const groupIcons: Record<SkillGroupIcon, LucideIcon> = {
  code: Braces,
  layout: LayoutTemplate,
  server: Server,
  brain: BrainCircuit,
  database: Database,
  cloud: CloudCog,
};

export function Skills() {
  return (
    <section id="stack" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="02 // stack"
          title={
            <>
              Tecnologías con las que{' '}
              <span className="gradient-text">construyo.</span>
            </>
          }
          sub="Del frontend al despliegue: elijo la herramienta adecuada para cada capa del producto y la combino con pruebas y CI."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[group.icon] ?? Braces;
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.07}>
                <article className="skill-card glass h-full">
                  <div className="relative z-10 flex items-start gap-3.5">
                    <span className="skill-icon">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-[1.08rem] font-semibold tracking-tight text-white">
                          {group.title}
                        </h3>
                        <span className="font-mono text-[10px] text-slate-600">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-1 text-[0.84rem] leading-relaxed text-mist">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span key={skill.name} className="chip">
                        <TechIcon
                          name={skill.icon}
                          size={13}
                          className="text-cyan-300/90"
                        />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
