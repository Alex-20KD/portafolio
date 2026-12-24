/* =====================================================================
   PORTAFOLIO — ARCHIVO DE CONTENIDO EDITABLE
   =====================================================================
   Todo lo que ves en la web (textos, enlaces, proyectos, skills, fechas)
   sale de este archivo. Edita aquí y guarda: Vite recargará la página.

   Consejos rápidos:
   - profile: tus datos personales y redes.
   - stats: los números de la franja bajo el hero.
   - about: biografía, datos rápidos y tarjeta tipo "neofetch".
   - skillGroups: tarjetas de tecnologías. "icon" usa las claves de
     src/components/TechIcon.tsx (si no existe, se muestra un icono genérico).
   - projects: tus proyectos. Para añadir una captura, guárdala en
     public/projects/ y escribe "projects/mi-imagen.jpg" en "image".
     Si no tiene captura, usa "art" con: pets | seir | drone | sysmon | crawler.
   - timeline: experiencia, formación y logros.
   - contact: textos de la sección de contacto.
   ===================================================================== */

export type CategoryId = 'fullstack' | 'ai' | 'web' | 'systems';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: CategoryId;
  year: string;
  status: string;
  featured?: boolean;
  /** Ruta de una captura dentro de public/, p. ej. "projects/porto.jpg" */
  image?: string;
  /** Ilustración generada por código cuando no hay captura */
  art?: 'pets' | 'seir' | 'drone' | 'sysmon' | 'crawler';
  /** Galería opcional para el proyecto destacado */
  gallery?: { src: string; caption: string }[];
  tech: string[];
  highlights?: string[];
  demo?: string;
  repo?: string;
  extraLinks?: { label: string; url: string }[];
}

/* --------------------------------------------------------------------- */
/*  Perfil                                                               */
/* --------------------------------------------------------------------- */

export const profile = {
  name: 'Gonzalo',
  lastName: 'Delgado',
  fullName: 'Gonzalo Alexander Delgado Macías',
  handle: 'Alex-20KD',
  /** Roles que se escriben con efecto de máquina de escribir en el hero */
  roles: [
    'Ingeniero en Software',
    'Full Stack Developer',
    'AI Engineer',
    'Builder de productos',
  ],
  tagline:
    'Ingeniero en Software y desarrollador Full Stack. Diseño, construyo y despliego productos web completos: interfaces cuidadas, APIs robustas, tiempo real e IA aplicada.',
  location: 'Manta, Ecuador',
  email: 'gonzaloyzakura.2022@gmail.com',
  phone: '+593 98 223 7448',
  github: 'https://github.com/Alex-20KD',
  linkedin: 'https://www.linkedin.com/in/gonzalodelgado-dev/',
  /** Archivo dentro de public/ — reemplázalo por tu CV actualizado */
  resumeUrl: 'cv/cv-gonzalo-delgado.pdf',
  availability: 'Disponible para nuevos proyectos',
  /** Opcional: coloca una foto en public/ (ej. "projects/foto.jpg") */
  avatar: '',
};

/* --------------------------------------------------------------------- */
/*  Navegación                                                           */
/* --------------------------------------------------------------------- */

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'stack', label: 'Stack' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'contacto', label: 'Contacto' },
];

/* --------------------------------------------------------------------- */
/*  Estadísticas (franja bajo el hero)                                   */
/* --------------------------------------------------------------------- */

export const stats = [
  { value: 9, suffix: '+', label: 'Proyectos destacados' },
  { value: 60, suffix: '+', label: 'Repositorios en GitHub' },
  { value: 25, suffix: '+', label: 'Tecnologías y herramientas' },
  { value: 4, suffix: '', label: 'Hackathons y retos' },
];

/* --------------------------------------------------------------------- */
/*  Marquesina de tecnologías                                            */
/* --------------------------------------------------------------------- */

export const marqueeTech = [
  'TypeScript',
  'React 19',
  'Node.js',
  'Python',
  'Go',
  'PHP',
  'PostgreSQL',
  'Docker',
  'FastAPI',
  'Laravel',
  'Tailwind CSS',
  'Supabase',
  'Prisma',
  'Vercel',
  'OpenCV',
  'LangChain',
  'GitHub Actions',
  'MCP',
];

/* --------------------------------------------------------------------- */
/*  Sobre mí                                                             */
/* --------------------------------------------------------------------- */

export const about = {
  paragraphs: [
    'Soy Gonzalo, estudiante de Ingeniería en Software en la ULEAM y desarrollador Full Stack con enfoque en productos completos: interfaces cuidadas, APIs robustas, tiempo real e IA aplicada.',
    'Disfruto convertir problemas reales en software mantenible. He construido desde un Kanban en tiempo real con servidores MCP para agentes de IA, hasta asistentes con RAG, apps móviles y herramientas CLI en Go.',
    'Trabajo con agentes de programación (OpenCode, Antigravity) como copilotos: reviso cada cambio y lo valido con tipado, pruebas y CI antes de llevarlo a producción.',
  ],
  facts: [
    { label: 'Ubicación', value: 'Manta, Ecuador' },
    { label: 'Formación', value: 'Ing. en Software · ULEAM' },
    { label: 'Enfoque', value: 'Full Stack + IA aplicada' },
    { label: 'Idiomas', value: 'Español · Inglés B1' },
  ],
  neofetch: [
    { k: 'os', v: 'Fedora Linux x86_64' },
    { k: 'shell', v: 'zsh · bash' },
    { k: 'editor', v: 'VS Code · OpenCode' },
    { k: 'languages', v: 'TypeScript · Python · Go · PHP' },
    { k: 'focus', v: 'Full Stack · Realtime · AI' },
    { k: 'learning', v: 'AI agents · Arquitectura' },
    { k: 'status', v: 'Open to work' },
  ],
};

/* --------------------------------------------------------------------- */
/*  Stack tecnológico                                                    */
/* --------------------------------------------------------------------- */

export type SkillGroupIcon = 'code' | 'layout' | 'server' | 'brain' | 'database' | 'cloud';

export const skillGroups: {
  title: string;
  icon: SkillGroupIcon;
  description: string;
  skills: { name: string; icon: string }[];
}[] = [
  {
    title: 'Lenguajes',
    icon: 'code',
    description: 'Lo que escribo a diario para resolver problemas.',
    skills: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'Go', icon: 'go' },
      { name: 'PHP', icon: 'php' },
      { name: 'SQL', icon: 'sql' },
      { name: 'Bash', icon: 'bash' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    description: 'Interfaces rápidas, accesibles y con movimiento.',
    skills: [
      { name: 'React 19', icon: 'react' },
      { name: 'React Router', icon: 'reactrouter' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'TanStack Query', icon: 'tanstack' },
      { name: 'Framer Motion', icon: 'framer' },
      { name: 'Angular 21', icon: 'angular' },
      { name: 'React Native', icon: 'expo' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    description: 'APIs, autenticación, tiempo real y agentes.',
    skills: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express 5', icon: 'express' },
      { name: 'NestJS 11', icon: 'nestjs' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Laravel 11/13', icon: 'laravel' },
      { name: 'WebSockets', icon: 'websocket' },
      { name: 'MCP', icon: 'mcp' },
      { name: 'OAuth 2.0', icon: 'oauth' },
      { name: 'JWT', icon: 'jwt' },
    ],
  },
  {
    title: 'IA & Datos',
    icon: 'brain',
    description: 'RAG, visión por computadora y análisis de datos.',
    skills: [
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'RAG + FAISS', icon: 'rag' },
      { name: 'Google Gemini', icon: 'gemini' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'MediaPipe', icon: 'mediapipe' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Streamlit', icon: 'streamlit' },
      { name: 'Plotly', icon: 'plotly' },
    ],
  },
  {
    title: 'Bases de datos',
    icon: 'database',
    description: 'Modelado relacional, ORMs y servicios gestionados.',
    skills: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Prisma', icon: 'prisma' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'TypeORM', icon: 'typeorm' },
      { name: 'SQLAlchemy', icon: 'sqlalchemy' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    description: 'Despliegue, contenedores, CI/CD y calidad.',
    skills: [
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Neon', icon: 'neon' },
      { name: 'Render', icon: 'render' },
      { name: 'Docker', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Fedora', icon: 'fedora' },
      { name: 'Git', icon: 'git' },
      { name: 'AWS (básico)', icon: 'aws' },
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Playwright', icon: 'playwright' },
    ],
  },
];

/* --------------------------------------------------------------------- */
/*  Proyectos                                                            */
/* --------------------------------------------------------------------- */

export const categories: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'IA & Datos' },
  { id: 'web', label: 'Web & Móvil' },
  { id: 'systems', label: 'Sistemas' },
];

export const projects: Project[] = [
  {
    id: 'agentboard',
    title: 'AgentBoard',
    tagline: 'Kanban en tiempo real para humanos y agentes de IA',
    description:
      'Plataforma open source donde personas y agentes de IA comparten tableros, reclaman tareas con leases atómicos y coordinan trabajo sin pisarse. Incluye un servidor MCP hospedado y por stdio para conectar Claude Code, OpenCode, Cursor y más.',
    category: 'fullstack',
    year: '2026',
    status: 'Open Source · En vivo',
    featured: true,
    image: 'projects/agentboard-board.png',
    gallery: [
      {
        src: 'projects/agentboard-board.png',
        caption: 'Tablero en vivo con presencia y una tarea reclamada por un agente',
      },
      {
        src: 'projects/agentboard-task.png',
        caption: 'Detalle de tarea con comentarios en vivo y lease activo',
      },
      {
        src: 'projects/agentboard-boards.png',
        caption: 'Dashboard de tableros',
      },
    ],
    highlights: [
      'Tiempo real con WebSockets, presencia respaldada por PostgreSQL y fan-out con LISTEN/NOTIFY.',
      'Leases atómicos con expiración y conflictos 409 para que dos agentes no editen la misma tarea.',
      'Servidor MCP por Streamable HTTP y stdio: list_active_work, track_task, claim_task y send_message.',
      'OAuth 2.0 con Google y GitHub, sesiones JWT httpOnly de 7 días y rate limiting en PostgreSQL.',
      'Tests de integración con Vitest + Supertest contra PostgreSQL real, E2E con Playwright y CI en GitHub Actions.',
    ],
    tech: [
      'React 19',
      'TypeScript',
      'Vite',
      'dnd-kit',
      'Node.js',
      'Express 5',
      'Prisma 7',
      'PostgreSQL 16',
      'WebSockets',
      'MCP SDK',
      'Vercel',
      'Neon',
    ],
    demo: 'https://agentboard-drab.vercel.app',
    repo: 'https://github.com/Alex-20KD/agentboard',
  },
  {
    id: 'portoasiste',
    title: 'PortoAsiste IA',
    tagline: 'Asistente ciudadano con RAG para trámites municipales',
    description:
      'Chat con recuperación aumentada que orienta sobre trámites del GAD Municipal de Portoviejo usando LangChain, embeddings de OpenAI y FAISS, con historial en PostgreSQL y un frontend React 19 desplegado en producción.',
    category: 'ai',
    year: '2026',
    status: 'Demo en vivo',
    image: 'projects/porto.jpg',
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'FAISS', 'PostgreSQL', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    demo: 'https://buildathon2-frontend.vercel.app',
    repo: 'https://github.com/Alex-20KD/Buildathon2-Frontend',
    extraLinks: [
      { label: 'Backend', url: 'https://github.com/Alex-20KD/Buildathon2-Backend' },
      { label: 'Swagger API', url: 'https://buildathon2-backend.onrender.com/docs' },
    ],
  },
  {
    id: 'petsworld',
    title: 'PetsWorld',
    tagline: 'Red comunitaria para reportes de mascotas perdidas',
    description:
      'Ecosistema completo: API REST con Laravel 11 y Supabase, app móvil en React Native + Expo y panel administrativo en Angular. Incluye recompensas, roles y privacidad de ubicación con Haversine y ofuscación GPS.',
    category: 'web',
    year: '2025 – 2026',
    status: 'Web · Móvil · API',
    art: 'pets',
    repo: 'https://github.com/Alex-20KD/PetsWorld-api',
    extraLinks: [
      { label: 'App móvil', url: 'https://github.com/Alex-20KD/PetsWorld-app' },
      { label: 'Backend NestJS', url: 'https://github.com/Alex-20KD/patsworld-backend' },
      { label: 'Panel Angular', url: 'https://github.com/Alex-20KD/patsworld-frontend' },
    ],
    tech: ['Laravel 11', 'Sanctum', 'PostgreSQL', 'Supabase', 'React Native', 'Expo', 'Angular 21', 'NestJS', 'Prisma'],
  },
  {
    id: 'mesaya',
    title: 'MesaYa',
    tagline: 'El menú que toma tu pedido: pedidos por QR en tiempo real',
    description:
      'El cliente escanea un QR en su mesa, pide desde el móvil y la cocina recibe la comanda al instante. Frontend sin build step sobre Supabase con RLS, Realtime y RPC seguros para calcular precios en el servidor.',
    category: 'fullstack',
    year: '2026',
    status: 'Demo en vivo',
    image: 'projects/mesaya.jpg',
    tech: ['JavaScript', 'HTML', 'CSS', 'Supabase', 'PostgreSQL', 'RLS', 'Realtime', 'Vercel'],
    demo: 'https://mesaya-brown.vercel.app',
    repo: 'https://github.com/Alex-20KD/MesaYaBuildDay',
  },
  {
    id: 'viacopago',
    title: 'VIACOPAGO',
    tagline: 'Estimador de copagos médicos con IA',
    description:
      'Convierte síntomas descritos en lenguaje natural en una orientación de especialidad y una comparación de copagos entre tres planes de seguro, usando Google Gemini y Supabase como base de datos.',
    category: 'ai',
    year: '2026',
    status: 'Demo en vivo',
    image: 'projects/via.jpg',
    tech: ['Next.js 14', 'React 18', 'Tailwind CSS', 'Node.js', 'Express', 'Google Gemini', 'Supabase'],
    demo: 'https://estimador-de-copago-cobertura.vercel.app',
    repo: 'https://github.com/Alex-20KD/Estimador_de_Copago_Cobertura',
  },
  {
    id: 'plaga-zombie',
    title: 'Plaga Zombie · SEIR',
    tagline: 'Simulador epidémico sobre grafos con estrategias de contención',
    description:
      'Simula brotes día a día sobre una red de 3.000 contactos, compara estrategias de vacunación y cuarentena con media y bandas p10–p90, y recomienda la mejor. Incluye dashboard web y videojuego.',
    category: 'ai',
    year: '2026',
    status: 'Hackathon · Open Source',
    art: 'seir',
    tech: ['Python', 'FastAPI', 'NumPy', 'Streamlit', 'Grafos', 'Simulación'],
    repo: 'https://github.com/Alex-20KD/Spookithon',
  },
  {
    id: 'hand-drone',
    title: 'Hand Drone Control',
    tagline: 'Control de dron DJI Tello con gestos de la mano',
    description:
      'Pipeline de visión por computadora en tiempo real: cámara → OpenCV → MediaPipe Hands → reconocedor de gestos → comandos de vuelo, con arquitectura modular, modo simulación y pruebas unitarias.',
    category: 'ai',
    year: '2026',
    status: 'Open Source',
    art: 'drone',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'djitellopy', 'Visión por computadora'],
    repo: 'https://github.com/Alex-20KD/Hand-Drone-Control',
  },
  {
    id: 'sysmon',
    title: 'Sysmon',
    tagline: 'Monitor de métricas del sistema escrito en Go',
    description:
      'Herramienta CLI que muestra CPU, memoria, disco, red y procesos en tiempo real con barras de progreso y colores ANSI. Construida con goroutines y canales para recolectar métricas sin bloquear la interfaz.',
    category: 'systems',
    year: '2026',
    status: 'Open Source',
    art: 'sysmon',
    tech: ['Go', 'Goroutines', 'CLI', 'Linux'],
    repo: 'https://github.com/Alex-20KD/Sysmon',
  },
  {
    id: 'crawler',
    title: 'Inspector de Enlaces',
    tagline: 'Crawler concurrente de enlaces escrito en Go',
    description:
      'Recorre un sitio en paralelo con workers, canales y un semáforo que limita las peticiones HTTP simultáneas. Usa context con timeout, evita ciclos y reporta enlaces internos, externos y roto en la terminal.',
    category: 'systems',
    year: '2026',
    status: 'Open Source',
    art: 'crawler',
    tech: ['Go', 'goroutines', 'golang.org/x/net/html', 'CLI'],
    repo: 'https://github.com/Alex-20KD/Inspector-de-Enlaces-Web-Crawler-Concurrent-',
  },
];

/* --------------------------------------------------------------------- */
/*  Trayectoria                                                          */
/* --------------------------------------------------------------------- */

export interface TimelineItem {
  type: 'work' | 'education' | 'award';
  period: string;
  title: string;
  org: string;
  description: string;
  tags?: string[];
}

export const timeline: TimelineItem[] = [
  {
    type: 'work',
    period: '2026 — Presente',
    title: 'Fundador · Desarrollador Full Stack',
    org: 'AgentBoard · Open Source',
    description:
      'Diseñé y construí un Kanban en tiempo real donde humanos y agentes de IA coordinan trabajo mediante leases atómicos, WebSockets y un servidor MCP propio. Desplegado en producción con CI, tests E2E y documentación en inglés.',
    tags: ['React 19', 'Node.js', 'PostgreSQL', 'MCP', 'Vercel'],
  },
  {
    type: 'work',
    period: '2026',
    title: 'Desarrollador Full Stack & IA',
    org: 'Hackathons y proyectos aplicados',
    description:
      'Construí PortoAsiste IA (RAG para trámites municipales), VIACOPAGO (estimador de copagos con Gemini) y MesaYa (pedidos por QR en tiempo real), llevando cada idea de la demo a producción en equipos bajo presión de tiempo.',
    tags: ['FastAPI', 'LangChain', 'Gemini', 'Supabase'],
  },
  {
    type: 'work',
    period: '2025 — 2026',
    title: 'Desarrollador Web & Móvil',
    org: 'PetsWorld',
    description:
      'API REST con Laravel 11 y PostgreSQL en Supabase, app móvil con React Native + Expo y panel administrativo en Angular. Privacidad de ubicación mediante fórmula de Haversine y ofuscación de coordenadas GPS.',
    tags: ['Laravel', 'React Native', 'Angular', 'Supabase'],
  },
  {
    type: 'education',
    period: '2024 — Presente',
    title: 'Ingeniería en Software',
    org: 'Universidad Laica Eloy Alfaro de Manabí (ULEAM)',
    description:
      'Formación en arquitectura de software, bases de datos, redes, calidad y gestión de proyectos. Proyectos académicos como MedTriaje (triaje y citas médicas) y pipelines de CI con Laravel y Docker.',
    tags: ['Arquitectura', 'Bases de datos', 'CI/CD'],
  },
  {
    type: 'award',
    period: '2026',
    title: 'Fundamentos de Hacking Ético (EHE)',
    org: 'CyberMinds EPN · QCrypt Academy · GDG Quito',
    description:
      'Curso de 40 horas enfocado en seguridad informática, reconocimiento y buenas prácticas para construir software más seguro desde el diseño.',
    tags: ['Seguridad', '40 horas'],
  },
];

/* --------------------------------------------------------------------- */
/*  Contacto                                                             */
/* --------------------------------------------------------------------- */

export const contact = {
  eyebrow: '05 // contacto',
  title: '¿Construimos algo juntos?',
  subtitle:
    'Estoy abierto a prácticas, proyectos freelance y oportunidades remotas como Full Stack o AI Engineer. Mi bandeja de entrada siempre está abierta.',
  responseNote: 'Normalmente respondo en menos de 24 horas.',
  terminalLines: [
    '$ ./contact.sh --init',
    '→ cargando canales de contacto...',
    '✓ email verificado',
    '✓ disponibilidad: open_to_work',
    '→ listo para nuevos retos',
  ],
};
