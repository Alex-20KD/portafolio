import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useReducedMotion } from 'motion/react';
import { GitBranch } from 'lucide-react';
import { profile, projects } from '../data/portfolio';

type LineKind = 'cmd' | 'out' | 'json' | 'ok' | 'muted' | 'err';

interface Line {
  kind: LineKind;
  text: string;
}

const BOOT: Line[] = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'Gonzalo Delgado · Ingeniero en Software' },
  { kind: 'cmd', text: 'cat stack.json' },
  {
    kind: 'json',
    text: '{\n  "frontend": ["React", "TypeScript", "Tailwind"],\n  "backend":  ["Node.js", "FastAPI", "Laravel"],\n  "data":     ["PostgreSQL", "Prisma", "Supabase"],\n  "cloud":    ["Docker", "Vercel", "GitHub Actions"]\n}',
  },
  { kind: 'cmd', text: './estado.sh --now' },
  { kind: 'ok', text: '● disponible para nuevos retos' },
  { kind: 'muted', text: '→ escribe "help" y pulsa Enter para explorar' },
];

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function getCommandOutput(raw: string): { lines: Line[]; clear?: boolean } {
  const cmd = raw.trim().toLowerCase().split(/\s+/)[0];

  switch (cmd) {
    case 'help':
      return {
        lines: [
          { kind: 'out', text: 'Comandos disponibles:' },
          { kind: 'muted', text: '  whoami     → quién soy' },
          { kind: 'muted', text: '  skills     → stack principal' },
          { kind: 'muted', text: '  projects   → proyectos destacados' },
          { kind: 'muted', text: '  contact    → canales de contacto' },
          { kind: 'muted', text: '  ls         → archivos del portafolio' },
          { kind: 'muted', text: '  clear      → limpiar la terminal' },
          { kind: 'muted', text: '  sudo       → ¿?' },
        ],
      };
    case 'whoami':
      return {
        lines: [
          { kind: 'out', text: profile.fullName },
          { kind: 'muted', text: 'Ingeniero en Software · Full Stack Developer' },
          { kind: 'muted', text: `${profile.location} · open to work` },
        ],
      };
    case 'skills':
      return {
        lines: [
          { kind: 'out', text: 'frontend   React 19 · TypeScript · Tailwind CSS · Vite' },
          { kind: 'out', text: 'backend    Node.js · Express 5 · FastAPI · Laravel · NestJS' },
          { kind: 'out', text: 'data       PostgreSQL · Prisma · Supabase · MySQL' },
          { kind: 'out', text: 'cloud      Docker · Vercel · Neon · GitHub Actions' },
          { kind: 'out', text: 'ai         LangChain · RAG/FAISS · OpenAI · Gemini · OpenCV' },
        ],
      };
    case 'projects':
      return {
        lines: [
          { kind: 'out', text: 'Proyectos destacados:' },
          ...projects
            .filter((p) => p.featured || p.demo)
            .slice(0, 4)
            .map((p, i) => ({
              kind: 'muted' as LineKind,
              text: `  ${String(i + 1).padStart(2, '0')}  ${p.title.padEnd(14)} → ${(p.demo ?? p.repo ?? '').replace(/^https?:\/\//, '')}`,
            })),
          { kind: 'out', text: '→ hay más en la sección #proyectos' },
        ],
      };
    case 'contact':
      return {
        lines: [
          { kind: 'out', text: `email     ${profile.email}` },
          { kind: 'out', text: `github    ${profile.github.replace(/^https?:\/\//, '')}` },
          { kind: 'out', text: `linkedin  ${profile.linkedin.replace(/^https?:\/\//, '')}` },
        ],
      };
    case 'ls':
      return {
        lines: [
          { kind: 'out', text: 'about/  projects/  stack/  timeline/  contact/  cv.pdf' },
        ],
      };
    case 'clear':
      return { lines: [], clear: true };
    case 'sudo':
      return {
        lines: [{ kind: 'err', text: 'nice try: permisos insuficientes para clonarme :)' }],
      };
    case 'exit':
      return {
        lines: [{ kind: 'muted', text: 'La sesión no se puede cerrar… pero puedes escribirme :)' }],
      };
    default:
      return {
        lines: [
          {
            kind: 'err',
            text: `command not found: ${cmd} — escribe "help" para ver los comandos.`,
          },
        ],
      };
  }
}

const kindClass: Record<LineKind, string> = {
  cmd: 'term-cmd',
  out: '',
  json: '',
  ok: 'term-ok',
  muted: 'term-muted',
  err: 'term-err',
};

function JsonLines({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => {
        const colon = line.indexOf(':');
        if (colon === -1) {
          return (
            <div key={i} className="term-line">
              {line}
            </div>
          );
        }
        return (
          <div key={i} className="term-line">
            <span className="term-key">{line.slice(0, colon + 1)}</span>
            <span className="term-str">{line.slice(colon + 1)}</span>
          </div>
        );
      })}
    </>
  );
}

function Prompt() {
  return (
    <>
      <span className="term-prompt">gonzalo@dev</span>
      <span className="term-muted">:</span>
      <span className="term-violet">~</span>
      <span className="term-muted">$ </span>
    </>
  );
}

/** Terminal interactiva del hero: se escribe sola y acepta comandos. */
export function HeroTerminal() {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [booted, setBooted] = useState(false);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setLines([]);
      setBooted(false);

      for (const step of BOOT) {
        if (cancelled) return;

        if (step.kind === 'cmd') {
          if (reduce) {
            setLines((prev) => [...prev, step]);
            await sleep(0);
            continue;
          }
          setLines((prev) => [...prev, { kind: 'cmd', text: '' }]);
          for (let i = 1; i <= step.text.length; i++) {
            if (cancelled) return;
            const slice = step.text.slice(0, i);
            setLines((prev) => {
              const next = [...prev];
              next[next.length - 1] = { kind: 'cmd', text: slice };
              return next;
            });
            await sleep(34 + Math.random() * 28);
          }
          await sleep(220);
        } else {
          setLines((prev) => [...prev, step]);
          if (!reduce) await sleep(step.kind === 'json' ? 460 : 300);
        }
      }
      if (!cancelled) setBooted(true);
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [reduce]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, booted]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw || !booted) return;

    const output = getCommandOutput(raw);
    setInput('');

    if (output.clear) {
      setLines([]);
      return;
    }

    setLines((prev) => [...prev, { kind: 'cmd', text: raw }, ...output.lines]);
  };

  return (
    <div
      className="terminal"
      onClick={() => {
        if (!window.getSelection()?.toString()) inputRef.current?.focus();
      }}
    >
      <div className="terminal-bar">
        <span className="term-dot" style={{ background: '#ff5f57' }} />
        <span className="term-dot" style={{ background: '#febc2e' }} />
        <span className="term-dot" style={{ background: '#28c840' }} />
        <span className="ml-2 flex-1 truncate text-[11px] text-slate-400">
          gonzalo@dev — zsh
        </span>
        <span className="hidden items-center gap-1.5 text-[10px] text-emerald-400/80 sm:flex">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          online
        </span>
      </div>

      <div ref={bodyRef} className="terminal-body">
        {lines.map((line, i) =>
          line.kind === 'json' ? (
            <JsonLines key={i} text={line.text} />
          ) : line.kind === 'cmd' ? (
            <div key={i} className="term-line term-cmd">
              <Prompt />
              {line.text}
            </div>
          ) : (
            <div key={i} className={`term-line ${kindClass[line.kind]}`}>
              {line.text}
            </div>
          ),
        )}

        <form onSubmit={handleSubmit} className="term-input-row" aria-label="Terminal interactiva">
          <span className="term-line shrink-0">
            <Prompt />
          </span>
          <input
            ref={inputRef}
            className="term-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!booted}
            placeholder={booted ? 'escribe "help" y pulsa Enter' : 'inicializando…'}
            aria-label="Escribe un comando para la terminal"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={60}
          />
        </form>
      </div>

      <div className="flex items-center justify-between border-t border-white/5 bg-[#0a1222]/80 px-4 py-1.5 font-mono text-[10px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <GitBranch size={11} /> main
        </span>
        <span>UTF-8 · zsh · 80×24</span>
      </div>
    </div>
  );
}
