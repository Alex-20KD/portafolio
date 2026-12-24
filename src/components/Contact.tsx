import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, FileText, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { contact, profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const initialForm = { name: '', email: '', subject: '', message: '' };

/** Añade puntos de corte suaves en correos y URLs para que no desborden en móvil. */
function Breakable({ text }: { text: string }) {
  return (
    <>
      {text.split(/([\/@])/).map((part, i) =>
        /^[\/@]$/.test(part) ? (
          <span key={i}>
            {part}
            <wbr />
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof initialForm, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = form.subject.trim() || `Contacto desde el portafolio — ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 3500);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const infoRows = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: `github.com/${profile.handle}`,
      href: profile.github,
    },
    {
      icon: FaLinkedinIn,
      label: 'LinkedIn',
      value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
      href: profile.linkedin,
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: profile.location,
    },
  ];

  return (
    <section id="contacto" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={
            <>
              ¿Construimos <span className="gradient-text">algo juntos?</span>
            </>
          }
          sub={contact.subtitle}
        />

        <Reveal>
          <div className="contact-panel glass mt-12">
            <div className="relative z-10 grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              {/* Formulario */}
              <div className="min-w-0">
                <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  <span className="text-emerald-400">$</span> enviar-mensaje --nuevo
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        Nombre
                      </span>
                      <input
                        required
                        type="text"
                        className="field"
                        placeholder="Tu nombre"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        autoComplete="name"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        Email
                      </span>
                      <input
                        required
                        type="email"
                        className="field"
                        placeholder="tu@email.com"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        autoComplete="email"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                      Asunto
                    </span>
                    <input
                      type="text"
                      className="field"
                      placeholder="Colaboración, oportunidad laboral, proyecto…"
                      value={form.subject}
                      onChange={(e) => update('subject', e.target.value)}
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                      Mensaje
                    </span>
                    <textarea
                      required
                      className="field"
                      placeholder="Cuéntame en qué estás pensando…"
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      rows={5}
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button type="submit" className="btn btn-primary">
                      <Send size={16} /> Enviar mensaje
                    </button>
                    <AnimatePresence mode="wait">
                      {sent ? (
                        <motion.span
                          key="sent"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-1.5 font-mono text-xs text-emerald-400"
                        >
                          <Check size={14} /> Abriendo tu cliente de correo…
                        </motion.span>
                      ) : (
                        <motion.span
                          key="hint"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-slate-500"
                        >
                          Se abrirá tu app de correo con todo listo.
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </form>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-white/5 pt-6">
                  {['Respuesta en menos de 24 h', 'Remoto · híbrido · presencial', 'Español · Inglés B1'].map(
                    (tag) => (
                      <span key={tag} className="pill">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        {tag}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* Terminal de contacto */}
              <div className="min-w-0">
                <div className="terminal">
                  <div className="terminal-bar">
                    <span className="term-dot" style={{ background: '#ff5f57' }} />
                    <span className="term-dot" style={{ background: '#febc2e' }} />
                    <span className="term-dot" style={{ background: '#28c840' }} />
                    <span className="ml-2 flex-1 truncate text-[11px] text-slate-400">
                      contacto — zsh
                    </span>
                  </div>

                  <div className="min-w-0 p-4 font-mono text-[0.78rem] leading-[1.9] sm:p-5 sm:text-[0.8rem]">
                    {contact.terminalLines.map((line, i) => (
                      <div
                        key={i}
                        className={
                          line.startsWith('$')
                            ? 'term-cmd'
                            : line.startsWith('✓')
                              ? 'term-ok'
                              : 'term-muted'
                        }
                      >
                        {line}
                      </div>
                    ))}

                    <div className="mt-4 space-y-2.5 font-sans">
                      {infoRows.map((row) => {
                        const Icon = row.icon;
                        const content = (
                          <>
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                              <Icon size={16} />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                                {row.label}
                              </span>
                              <span className="block break-words text-[0.8rem] leading-relaxed text-slate-200 sm:text-[0.85rem]">
                                <Breakable text={row.value} />
                              </span>
                            </span>
                          </>
                        );
                        return row.href ? (
                          <a
                            key={row.label}
                            href={row.href}
                            target={row.href.startsWith('http') ? '_blank' : undefined}
                            rel="noreferrer"
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] sm:px-3.5"
                          >
                            {content}
                          </a>
                        ) : (
                          <div
                            key={row.label}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 sm:px-3.5"
                          >
                            {content}
                          </div>
                        );
                      })}
                    </div>

                    <p className="mt-5 flex items-center gap-2 font-sans text-[0.82rem] text-emerald-300">
                      <span className="status-dot" /> {contact.responseNote}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2.5 font-sans">
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="btn btn-ghost btn-sm"
                      >
                        {copied ? <Check size={15} /> : <Copy size={15} />}
                        {copied ? '¡Copiado!' : 'Copiar email'}
                      </button>
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-ghost btn-sm"
                      >
                        <FileText size={15} /> Ver CV
                      </a>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center font-mono text-[10.5px] text-slate-500">
                  // también puedes escribirme por{' '}
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-300/90 underline decoration-cyan-300/30 underline-offset-4 transition-colors hover:text-cyan-200"
                  >
                    LinkedIn
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
