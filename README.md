# Portafolio — Gonzalo Delgado

[**Demo en vivo**](https://portafolio-two-zeta-34.vercel.app) · [Repositorio](https://github.com/Alex-20KD/portafolio)

Portafolio personal con estética de terminal / informática, animaciones y contenido editable como plantilla.
Construido con **React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Motion (Framer Motion)**.

Incluye proyectos reales de [`github.com/Alex-20KD`](https://github.com/Alex-20KD) con capturas de las demos en vivo
y portadas SVG dibujadas por código para los proyectos sin captura.

---

## Ejecutar en local

Requisitos: **Node.js 20+** (probado con Node 26) y npm.

```bash
npm install
npm run dev        # servidor de desarrollo → http://localhost:5173
npm run build      # comprueba tipos y genera la carpeta dist/
npm run preview    # sirve dist/ → http://localhost:4173
npm run typecheck  # solo comprobación de TypeScript
```

---

## Editar el contenido (plantilla)

Todo el contenido de la web está en un único archivo: **`src/data/portfolio.ts`**.
Los comentarios en español dentro del archivo explican cada bloque.

| Bloque        | Qué controla                                                                 |
| ------------- | ---------------------------------------------------------------------------- |
| `profile`     | Nombre, roles del efecto máquina de escribir, tagline, ubicación, email, teléfono, GitHub, LinkedIn, CV, disponibilidad y foto opcional. |
| `navLinks`    | Enlaces del menú superior y del footer.                                      |
| `stats`       | Los 4 números con contador animado bajo el hero.                             |
| `marqueeTech` | Tecnologías de la marquesina infinita.                                       |
| `about`       | Párrafos de «Sobre mí», datos rápidos y filas de la tarjeta tipo `neofetch`. |
| `skillGroups` | Tarjetas de tecnologías (título, icono de grupo, descripción y chips).       |
| `categories`  | Categorías de los filtros de proyectos.                                      |
| `projects`    | Proyectos: descripción, año, estado, tecnologías, highlights, demo, repo, captura o ilustración. |
| `timeline`    | Experiencia, formación y certificaciones.                                    |
| `contact`     | Textos de la sección de contacto y líneas de su terminal.                    |

### Tareas frecuentes

- **Cambiar el CV:** reemplaza `public/cv/cv-gonzalo-delgado.pdf` (mismo nombre) o edita `profile.resumeUrl`.
- **Poner una foto:** guarda la imagen dentro de `public/` (por ejemplo `public/projects/foto.jpg`) y escribe
  `avatar: 'projects/foto.jpg'` en `profile`. Si se deja vacío se muestra el monograma `GD`.
- **Cambiar redes o contacto:** edita `profile.email`, `profile.phone`, `profile.github` y `profile.linkedin`.
  El botón «Copiar email» y el formulario usan automáticamente `profile.email`.
- **Añadir o quitar un proyecto:** añade o elimina un objeto en `projects`.
  - `category`: `'fullstack' | 'ai' | 'web' | 'systems'`.
  - `featured: true`: muestra el proyecto en la tarjeta grande con galería (deja solo uno).
  - `image`: ruta dentro de `public/`, por ejemplo `'projects/mi-demo.jpg'`.
  - `art`: si no hay captura, usa una ilustración SVG: `'pets' | 'seir' | 'drone' | 'sysmon' | 'crawler'`
    (se editan en `src/components/ProjectArt.tsx`).
  - `gallery`: lista de `{ src, caption }` para las miniaturas de la galería del proyecto destacado.
  - `demo`, `repo`, `extraLinks`: enlaces externos (se abren en otra pestaña).
- **Añadir iconos:** el diccionario está en `src/components/TechIcon.tsx`. Añade una clave nueva y úsala en
  `skillGroups`. Si un icono no existe, se muestra un icono genérico.
- **Iconos de la marquesina:** se mapean por nombre en `src/components/TechMarquee.tsx`.
- **Colores, sombras y estilos globales:** `src/index.css` (tokens en `@theme` y componentes dentro de
  `@layer components`).
- **Textos de secciones fijas** (títulos como «Cosas que he construido…», «¿Construimos algo juntos?»):
  están en cada componente dentro de `src/components/`.

### Recursos en `public/`

- `public/cv/cv-gonzalo-delgado.pdf` — CV descargable (botón «Ver CV»).
- `public/projects/` — capturas usadas por la web:
  - `agentboard-board.png`, `agentboard-task.png`, `agentboard-boards.png` (galería de AgentBoard).
  - `porto.jpg`, `mesaya.jpg`, `via.jpg` (capturas de demos en vivo).
  - Capturas extra listas para usar si quieres cambiar alguna: `agentboard.jpg`, `mesaya-menu.jpg`,
    `agentboard-demo.gif`.
- `public/favicon.svg` — icono de la pestaña.
- `public/og-image.png` — imagen 1200×630 para la vista previa del enlace (Open Graph / Twitter).
  Si cambias la URL del dominio, actualiza las metaetiquetas `og:url`, `og:image` y `twitter:image` en `index.html`.

---

## Estructura del proyecto

```
portafolio/
├─ index.html                 # Metadatos, título y Open Graph
├─ public/
│  ├─ cv/                     # CV descargable
│  ├─ projects/               # Capturas e imágenes de proyectos
│  ├─ og-image.png            # Vista previa del enlace (1200×630)
│  └─ favicon.svg
├─ src/
│  ├─ data/portfolio.ts       # ★ Todo el contenido editable
│  ├─ components/
│  │  ├─ Nav.tsx              # Barra fija, progreso de scroll, sección activa, menú móvil
│  │  ├─ Hero.tsx             # Portada: título, typewriter, botones, badges flotantes
│  │  ├─ NetworkBackground.tsx# Canvas con red de partículas conectadas
│  │  ├─ HeroTerminal.tsx     # Terminal interactiva (whoami, skills, projects, contact…)
│  │  ├─ Stats.tsx            # Franja de estadísticas con contador animado
│  │  ├─ TechMarquee.tsx      # Marquesina infinita de tecnologías
│  │  ├─ About.tsx            # «Sobre mí» + tarjeta tipo neofetch
│  │  ├─ Skills.tsx           # Tarjetas de stack
│  │  ├─ Projects.tsx         # Destacado con galería, filtros y tarjetas
│  │  ├─ ProjectArt.tsx       # Portadas SVG para proyectos sin captura
│  │  ├─ Timeline.tsx         # Trayectoria
│  │  ├─ Contact.tsx          # Formulario mailto, terminal de contacto y copiar email
│  │  ├─ Footer.tsx
│  │  └─ TechIcon.tsx, Reveal.tsx, SectionHeading.tsx, CountUp.tsx
│  ├─ hooks/useTypewriter.ts
│  ├─ App.tsx                 # Composición, fondos y halo que sigue al cursor
│  ├─ index.css               # Tailwind, tema y estilos de componentes
│  └─ main.tsx
└─ vite.config.ts             # React + Tailwind, base './' para hosting estático
```

---

## Detalles y animaciones

- Red de partículas en canvas en el hero (se pausa con `prefers-reduced-motion`).
- Terminal interactiva que se escribe sola al cargar y acepta comandos:
  `help`, `whoami`, `skills`, `projects`, `contact`, `ls`, `clear`, `sudo`, `exit`.
- Efecto máquina de escribir rotando los roles del perfil.
- Barra de progreso de scroll, enlace activo según la sección y menú móvil animado.
- Contadores animados en las estadísticas, marquesina infinita y apariciones suaves al hacer scroll.
- Galería con miniaturas en el proyecto destacado y filtros animados por categoría.
- Fondo con cuadrícula, halos de color en movimiento, ruido sutil y halo que sigue al cursor.
- Diseño responsive (probado a 1440, 820, 390 y 360 px) y foco visible para teclado.
- Todas las animaciones respetan `prefers-reduced-motion`.

---

## Formulario de contacto

El formulario no necesita backend: valida los campos y abre la app de correo del visitante con un `mailto:`
dirigido a `profile.email`, con asunto y cuerpo ya rellenados. Si más adelante quieres envío directo, puedes
conectarlo a Formspree, Resend, EmailJS o tu propia API editando `handleSubmit` en `src/components/Contact.tsx`.

---

## Despliegue

El proyecto genera un sitio estático en `dist/` y ya usa `base: './'`, por lo que funciona en cualquier
subcarpeta o dominio.

- **Vercel / Netlify:** conecta el repositorio o sube la carpeta; build `npm run build`, directorio de salida `dist`.
- **GitHub Pages:** publica el contenido de `dist/` (por ejemplo con la acción oficial de Pages o `gh-pages`).
- **Cualquier hosting estático:** sube el contenido de `dist/` (Nginx, Apache, S3, Cloudflare Pages…).

---

## Notas

- Los datos iniciales (ubicación, email, teléfono, LinkedIn, formación y proyectos) salen del CV y del GitHub de
  Gonzalo; revísalos antes de publicar y actualízalos en `src/data/portfolio.ts`.
- Las capturas de `public/projects/` se tomaron de las demos en vivo; si una demo cambia, reemplaza la imagen
  manteniendo el mismo nombre.
