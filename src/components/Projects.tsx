import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import {
  categories,
  profile,
  projects,
  type CategoryId,
  type Project,
} from '../data/portfolio';
import { ProjectArt } from './ProjectArt';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const categoryLabel: Record<CategoryId, string> = {
  fullstack: 'Full Stack',
  ai: 'IA & Datos',
  web: 'Web & Móvil',
  systems: 'Sistemas',
};

function hostOf(url?: string) {
  if (!url) return 'open source';
  return url.replace(/^https?:\/\//, '').split('/')[0];
}

function BrowserDots() {
  return (
    <>
      <span className="term-dot" style={{ background: '#ff5f57' }} />
      <span className="term-dot" style={{ background: '#febc2e' }} />
      <span className="term-dot" style={{ background: '#28c840' }} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Proyecto destacado                                                 */
/* ------------------------------------------------------------------ */

function FeaturedProject({ project }: { project: Project }) {
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, caption: project.title }]
        : [];
  const [active, setActive] = useState(0);
  const current = gallery[Math.min(active, gallery.length - 1)];

  return (
    <Reveal>
      <article className="glass relative overflow-hidden rounded-[24px] p-5 sm:p-7 lg:p-9">
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.22), transparent 65%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2), transparent 65%)' }}
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          {/* Galería */}
          <div>
            <div className="browser-frame">
              <div className="browser-bar">
                <BrowserDots />
                <span className="browser-url">{hostOf(project.demo)}</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  live
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-[#070c18]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.src}
                    src={current.src}
                    alt={`${project.title}: ${current.caption}`}
                    className="h-full w-full object-cover object-top"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#050a14] via-[#050a14]/75 to-transparent px-3.5 pb-3 pt-12">
                  <p className="flex items-start gap-2 text-[0.76rem] leading-snug text-slate-300">
                    <ImageIcon size={13} className="mt-0.5 shrink-0 text-cyan-300" />
                    {current.caption}
                  </p>
                </div>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="mt-3.5 flex gap-2.5">
                {gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`thumb-btn h-14 w-24 overflow-hidden ${i === active ? 'active' : ''}`}
                    aria-label={`Ver captura: ${g.caption}`}
                    aria-pressed={i === active}
                  >
                    <img
                      src={g.src}
                      alt=""
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill pill-accent">
                <Sparkles size={12} /> Proyecto destacado
              </span>
              <span className="pill">
                <span className="status-dot" /> {project.status}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-mono text-sm text-cyan-300/80">01</span>
              <h3 className="text-[2rem] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[2.3rem]">
                {project.title}
              </h3>
            </div>

            <p className="mt-3 text-[1.02rem] font-medium text-[#d7e3f8]">{project.tagline}</p>
            <p className="mt-3 text-[0.92rem] leading-[1.75] text-mist">{project.description}</p>

            {project.highlights && (
              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 text-[0.86rem] leading-relaxed text-[#aebdd8]"
                  >
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Ver demo <ExternalLink size={15} />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <FaGithub size={15} /> Ver código
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  Tarjeta de proyecto                                                */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
      className="project-card h-full"
    >
      <div className="project-shot">
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`Captura de ${project.title}`}
              loading="lazy"
            />
            <span className="absolute left-3 top-3 z-10 inline-flex max-w-[calc(100%-116px)] items-center gap-1.5 rounded-md border border-white/10 bg-[#050a14]/80 px-2 py-1 font-mono text-[10px] text-slate-300 backdrop-blur">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">{hostOf(project.demo ?? project.repo)}</span>
            </span>
          </>
        ) : project.art ? (
          <ProjectArt kind={project.art} />
        ) : null}

        <span className="chip absolute right-3 top-3 z-10">
          {categoryLabel[project.category]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/90">
            {project.status}
          </span>
          <span className="font-mono text-[10px] text-slate-500">{project.year}</span>
        </div>

        <h3 className="mt-2.5 text-[1.32rem] font-semibold tracking-tight text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[0.9rem] font-medium text-[#c7d5ee]">{project.tagline}</p>
        <p className="mt-2.5 text-[0.86rem] leading-[1.72] text-mist">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 6).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {project.tech.length > 6 && <span className="chip">+{project.tech.length - 6}</span>}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/5 pt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="link-arrow text-cyan-300"
              >
                Ver demo <ExternalLink size={14} />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                <FaGithub size={14} /> Código
              </a>
            )}
            {project.extraLinks?.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noreferrer"
                className="link-arrow"
              >
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Sección                                                             */
/* ------------------------------------------------------------------ */

export function Projects() {
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const featured = projects.find((p) => p.featured);
  const restAll = projects.filter((p) => !p.featured);

  const rest = useMemo(
    () => restAll.filter((p) => filter === 'all' || p.category === filter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filter],
  );

  const countFor = (id: 'all' | CategoryId) =>
    id === 'all' ? restAll.length : restAll.filter((p) => p.category === id).length;

  return (
    <section id="proyectos" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="03 // proyectos"
          title={
            <>
              Cosas que he construido,{' '}
              <span className="gradient-text">de la idea a producción.</span>
            </>
          }
          sub="Una selección de proyectos reales publicados en mi GitHub: productos full stack, IA aplicada, apps móviles y herramientas de sistemas."
        />

        {featured && (
          <div className="mt-12">
            <FeaturedProject project={featured} />
          </div>
        )}

        <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                className={`filter-pill ${filter === c.id ? 'active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {c.label}
                <span className="filter-count">{countFor(c.id)}</span>
              </button>
            ))}
          </div>
          <p className="font-mono text-[11px] text-slate-500">
            {rest.length} proyecto{rest.length === 1 ? '' : 's'} · fuente: github.com/
            {profile.handle}
          </p>
        </div>

        <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {rest.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <div className="mt-11 flex justify-center">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <FaGithub size={17} /> Ver todos mis repositorios{' '}
              <ArrowUpRight size={16} className="icon-shift" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
