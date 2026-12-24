/* Ilustraciones SVG para proyectos sin captura de pantalla.
   Se dibujan con código para mantener el portafolio ligero y coherente. */

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const SANS = "'Space Grotesk Variable', ui-sans-serif, system-ui, sans-serif";

export type ArtKind = 'pets' | 'seir' | 'drone' | 'sysmon' | 'crawler';

export function ProjectArt({ kind }: { kind: ArtKind }) {
  return (
    <div className="art-scene" aria-hidden="true">
      {kind === 'pets' && <PetsArt />}
      {kind === 'seir' && <SeirArt />}
      {kind === 'drone' && <DroneArt />}
      {kind === 'sysmon' && <SysmonArt />}
      {kind === 'crawler' && <CrawlerArt />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PetsWorld — app móvil + mapa                                       */
/* ------------------------------------------------------------------ */

function paw(x: number, y: number, s: number, fill: string) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <ellipse cx="0" cy="5" rx="11" ry="8.5" />
      <circle cx="-12" cy="-5" r="4.6" />
      <circle cx="-4" cy="-11" r="4.9" />
      <circle cx="5" cy="-11" r="4.9" />
      <circle cx="13" cy="-5" r="4.6" />
    </g>
  );
}

function PetsArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="pets-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#07130f" />
          <stop offset="0.55" stopColor="#0a1a15" />
          <stop offset="1" stopColor="#121b0b" />
        </linearGradient>
        <radialGradient id="pets-glow" cx="0.72" cy="0.18" r="0.65">
          <stop offset="0" stopColor="#84cc16" stopOpacity="0.32" />
          <stop offset="1" stopColor="#84cc16" stopOpacity="0" />
        </radialGradient>
        <pattern id="pets-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#84cc16" strokeOpacity="0.07" />
        </pattern>
        <linearGradient id="pets-phone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12261d" />
          <stop offset="1" stopColor="#091410" />
        </linearGradient>
      </defs>

      <rect width="640" height="400" fill="url(#pets-bg)" />
      <rect width="640" height="400" fill="url(#pets-grid)" />
      <rect width="640" height="400" fill="url(#pets-glow)" />

      {/* Calles del mapa */}
      <path d="M-20 318 C120 280 200 352 350 312" fill="none" stroke="#153024" strokeWidth="12" />
      <path d="M-20 318 C120 280 200 352 350 312" fill="none" stroke="#4d7c0f" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="6 7" />
      <path d="M40 50 C130 105 160 210 112 410" fill="none" stroke="#122a20" strokeWidth="9" />
      <path d="M40 50 C130 105 160 210 112 410" fill="none" stroke="#4d7c0f" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="5 7" />
      <path d="M242 90 C222 170 262 230 232 330" fill="none" stroke="#10261d" strokeWidth="7" />

      {/* Etiqueta superior */}
      <rect x="34" y="30" width="222" height="30" rx="15" fill="#0c1b14" stroke="#84cc16" strokeOpacity="0.3" />
      <circle cx="52" cy="45" r="4" fill="#a3e635" />
      <text x="64" y="48.5" fontFamily={MONO} fontSize="10" fill="#b9dca0">
        PetsWorld · Web · Móvil · API
      </text>

      {/* Ruta entre pines y teléfono */}
      <path d="M118 214 C160 268 220 286 340 258" fill="none" stroke="#a3e635" strokeOpacity="0.75" strokeWidth="1.6" strokeDasharray="4 6" className="animate-dash" />
      <path d="M230 306 C270 320 300 306 340 290" fill="none" stroke="#fbbf24" strokeOpacity="0.6" strokeWidth="1.4" strokeDasharray="3 6" />

      {/* Pin 1 */}
      <path d="M118 116 c-19 0 -34 15 -34 34 c0 26 34 56 34 56 s34 -30 34 -56 c0 -19 -15 -34 -34 -34 z" fill="#84cc16" />
      <circle cx="118" cy="150" r="15" fill="#08130f" />
      {paw(118, 150, 0.7, '#a3e635')}
      <rect x="74" y="218" width="88" height="24" rx="12" fill="#0c1b14" stroke="#365314" />
      <text x="118" y="233.5" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#d9f99d">
        Max · 2 km
      </text>

      {/* Pin 2 */}
      <path d="M232 244 c-15 0 -27 12 -27 27 c0 21 27 45 27 45 s27 -24 27 -45 c0 -15 -12 -27 -27 -27 z" fill="#fbbf24" />
      <circle cx="232" cy="271" r="12" fill="#171203" />
      {paw(232, 271, 0.55, '#fde68a')}

      {/* Teléfono */}
      <rect x="345" y="46" width="192" height="420" rx="30" fill="url(#pets-phone)" stroke="#84cc16" strokeOpacity="0.4" strokeWidth="1.5" />
      <rect x="410" y="57" width="62" height="9" rx="4.5" fill="#050c09" />

      <text x="363" y="96" fontFamily={SANS} fontSize="18" fontWeight="700" fill="#ecfccb">
        PetsWorld
      </text>
      <circle cx="515" cy="90" r="12" fill="#14301f" stroke="#365314" />
      <circle cx="515" cy="87" r="2.6" fill="#a3e635" />
      <circle cx="510" cy="92" r="4" fill="#a3e635" />
      <circle cx="520" cy="92" r="4" fill="#a3e635" />

      {/* Tarjeta principal */}
      <rect x="361" y="108" width="160" height="180" rx="16" fill="#10231a" stroke="#365314" />
      <rect x="371" y="118" width="140" height="88" rx="11" fill="#1a3b28" />
      <circle cx="441" cy="160" r="30" fill="#234d34" />
      {paw(441, 163, 1.5, '#d9f99d')}

      <text x="373" y="226" fontFamily={SANS} fontSize="15" fontWeight="700" fill="#f7fee7">
        Max
      </text>
      <rect x="459" y="213" width="58" height="19" rx="9.5" fill="#fbbf24" />
      <text x="488" y="226" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill="#201400">
        ★ $50
      </text>
      <text x="373" y="242" fontFamily={SANS} fontSize="9.5" fill="#9fb89f">
        Perdido · Centro, Manta
      </text>
      <rect x="371" y="252" width="140" height="26" rx="9" fill="#84cc16" />
      <text x="441" y="269" textAnchor="middle" fontFamily={SANS} fontSize="10.5" fontWeight="700" fill="#07130c">
        Quiero ayudar
      </text>

      {/* Segunda tarjeta */}
      <rect x="361" y="298" width="160" height="72" rx="16" fill="#0d1e16" stroke="#365314" strokeOpacity="0.8" />
      <circle cx="393" cy="334" r="21" fill="#1a3b28" />
      {paw(393, 335, 1.05, '#fbbf24')}
      <text x="422" y="328" fontFamily={SANS} fontSize="13" fontWeight="700" fill="#ecfccb">
        Rocky
      </text>
      <text x="422" y="343" fontFamily={SANS} fontSize="9" fill="#9fb89f">
        A 1.2 km · hace 5 h
      </text>
      <rect x="422" y="350" width="52" height="14" rx="7" fill="#14301f" />
      <text x="448" y="360" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill="#a3e635">
        ACTIVO
      </text>

      {/* Mini stats laterales */}
      <rect x="554" y="92" width="66" height="58" rx="12" fill="#0c1b14" stroke="#365314" />
      <text x="564" y="119" fontFamily={SANS} fontSize="19" fontWeight="700" fill="#a3e635">
        142
      </text>
      <text x="564" y="134" fontFamily={MONO} fontSize="8.5" fill="#8aa88a">
        reportes
      </text>
      <rect x="554" y="160" width="66" height="58" rx="12" fill="#0c1b14" stroke="#1f4a52" />
      <text x="564" y="187" fontFamily={SANS} fontSize="19" fontWeight="700" fill="#67e8f9">
        89
      </text>
      <text x="564" y="202" fontFamily={MONO} fontSize="8.5" fill="#8aa88a">
        rescates
      </text>
      <rect x="554" y="228" width="66" height="58" rx="12" fill="#0c1b14" stroke="#5a4310" />
      <text x="564" y="255" fontFamily={SANS} fontSize="17" fontWeight="700" fill="#fbbf24">
        24/7
      </text>
      <text x="564" y="270" fontFamily={MONO} fontSize="8.5" fill="#8aa88a">
        comunidad
      </text>

      <text x="554" y="322" fontFamily={MONO} fontSize="9" fill="#5f7f6a">
        haversine()
      </text>
      <text x="554" y="337" fontFamily={MONO} fontSize="9" fill="#5f7f6a">
        gps_privacy: on
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Plaga Zombie — simulación SEIR                                     */
/* ------------------------------------------------------------------ */

function SeirArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="seir-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#06110f" />
          <stop offset="1" stopColor="#0a0d18" />
        </linearGradient>
        <linearGradient id="seir-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fb7185" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fb7185" stopOpacity="0" />
        </linearGradient>
        <pattern id="seir-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#34d399" strokeOpacity="0.055" />
        </pattern>
        <radialGradient id="seir-glow" cx="0.15" cy="0.1" r="0.7">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.16" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill="url(#seir-bg)" />
      <rect width="640" height="400" fill="url(#seir-grid)" />
      <rect width="640" height="400" fill="url(#seir-glow)" />

      <text x="44" y="44" fontFamily={MONO} fontSize="9.5" letterSpacing="1.6" fill="#34d399">
        SIMULACIÓN SEIR · GRAFOS
      </text>
      <text x="44" y="74" fontFamily={SANS} fontSize="25" fontWeight="700" fill="#f0fdf4">
        Plaga Zombie
      </text>
      <text x="44" y="94" fontFamily={SANS} fontSize="10.5" fill="#88a89a">
        3.000 contactos · 60 días · 5 estrategias comparadas
      </text>

      {/* Leyenda */}
      {[
        { c: '#34d399', t: 'Susceptibles', x: 44 },
        { c: '#fbbf24', t: 'Expuestos', x: 132 },
        { c: '#fb7185', t: 'Infectados', x: 214 },
        { c: '#22d3ee', t: 'Recuperados', x: 300 },
      ].map((l) => (
        <g key={l.t}>
          <circle cx={l.x} cy="119" r="4" fill={l.c} />
          <text x={l.x + 10} y="122.5" fontFamily={MONO} fontSize="8.5" fill="#9bb8ab">
            {l.t}
          </text>
        </g>
      ))}

      {/* Panel del gráfico */}
      <rect x="36" y="136" width="442" height="228" rx="16" fill="#07130f" stroke="#1f3d33" />
      {[176, 206, 236, 266, 296].map((y) => (
        <line key={y} x1="62" y1={y} x2="454" y2={y} stroke="#34d399" strokeOpacity="0.08" />
      ))}
      <line x1="62" y1="326" x2="454" y2="326" stroke="#2a4a3e" />

      {/* Área bajo infectados */}
      <path
        d="M64 322 C140 322 190 260 245 196 C275 164 300 170 330 206 C365 250 400 312 452 324 L452 326 L64 326 Z"
        fill="url(#seir-fill)"
      />
      {/* Curvas */}
      <path d="M64 174 C150 176 210 210 275 268 C330 312 390 322 452 324" fill="none" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M64 318 C120 312 150 240 195 214 C235 192 270 250 330 300 C370 326 410 328 452 328" fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M64 322 C140 322 190 260 245 196 C275 164 300 170 330 206 C365 250 400 312 452 324" fill="none" stroke="#fb7185" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M64 326 C220 326 290 310 350 276 C390 254 420 232 452 208" fill="none" stroke="#22d3ee" strokeWidth="2.2" strokeLinecap="round" />

      {/* Marcador de día */}
      <line x1="272" y1="150" x2="272" y2="330" stroke="#e2e8f0" strokeOpacity="0.35" strokeDasharray="4 5" className="animate-dash" />
      <circle cx="272" cy="264" r="4" fill="#34d399" stroke="#07130f" strokeWidth="2" />
      <circle cx="272" cy="212" r="4" fill="#fbbf24" stroke="#07130f" strokeWidth="2" />
      <circle cx="272" cy="177" r="5" fill="#fb7185" stroke="#07130f" strokeWidth="2" />
      <circle cx="272" cy="316" r="4" fill="#22d3ee" stroke="#07130f" strokeWidth="2" />

      <text x="64" y="346" fontFamily={MONO} fontSize="8.5" fill="#5b7a6d">
        día 0
      </text>
      <text x="272" y="346" textAnchor="middle" fontFamily={MONO} fontSize="8.5" fill="#9bb8ab">
        día 42
      </text>
      <text x="452" y="346" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="#5b7a6d">
        día 60
      </text>

      {/* Panel lateral */}
      <rect x="492" y="136" width="112" height="228" rx="16" fill="#0b1a16" stroke="#1f3d33" />
      <text x="506" y="162" fontFamily={MONO} fontSize="8.5" fill="#6b8a7d">
        DÍA
      </text>
      <text x="506" y="194" fontFamily={SANS} fontSize="32" fontWeight="700" fill="#f0fdf4">
        42
      </text>
      <line x1="506" y1="206" x2="590" y2="206" stroke="#1f3d33" />
      <text x="506" y="224" fontFamily={MONO} fontSize="8" fill="#6b8a7d">
        INFECTADOS
      </text>
      <text x="506" y="244" fontFamily={SANS} fontSize="21" fontWeight="700" fill="#fb7185">
        1.284
      </text>
      <line x1="506" y1="256" x2="590" y2="256" stroke="#1f3d33" />
      <text x="506" y="274" fontFamily={MONO} fontSize="7.5" fill="#6b8a7d">
        MEJOR ESTRATEGIA
      </text>
      <text x="506" y="292" fontFamily={SANS} fontSize="16" fontWeight="700" fill="#a3e635">
        Anillo
      </text>
      <rect x="506" y="300" width="84" height="6" rx="3" fill="#163328" />
      <rect x="506" y="300" width="62" height="6" rx="3" fill="#84cc16" />
      <text x="506" y="324" fontFamily={MONO} fontSize="8.5" fill="#86a895">
        −38% vs nada
      </text>
      <text x="506" y="346" fontFamily={MONO} fontSize="7.5" fill="#4f6d61">
        semilla 42 · p10–p90
      </text>

      <text x="604" y="386" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="#5f8172">
        Python · FastAPI · NumPy · Streamlit
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Hand Drone Control — landmarks de mano + dron                      */
/* ------------------------------------------------------------------ */

const HAND_POINTS: [number, number][] = [
  [190, 334],
  [142, 312],
  [112, 280],
  [92, 250],
  [84, 220],
  [158, 256],
  [150, 208],
  [146, 170],
  [146, 136],
  [188, 248],
  [188, 192],
  [190, 150],
  [192, 114],
  [216, 254],
  [226, 202],
  [234, 162],
  [242, 130],
  [242, 270],
  [264, 226],
  [280, 194],
  [294, 168],
];

const HAND_BONES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [0, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [0, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [0, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [5, 9],
  [9, 13],
  [13, 17],
];

function DroneArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="drone-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04121a" />
          <stop offset="1" stopColor="#070b18" />
        </linearGradient>
        <radialGradient id="drone-glow" cx="0.35" cy="0.6" r="0.55">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.2" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <pattern id="drone-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#22d3ee" fillOpacity="0.13" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#drone-bg)" />
      <rect width="640" height="400" fill="url(#drone-dots)" />
      <rect width="640" height="400" fill="url(#drone-glow)" />

      {/* Esquinas HUD */}
      {[
        'M30 58 V30 H58',
        'M582 30 H610 V58',
        'M30 342 V370 H58',
        'M582 370 H610 V342',
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="2" />
      ))}

      <text x="48" y="56" fontFamily={MONO} fontSize="9.5" letterSpacing="1.5" fill="#22d3ee">
        VISIÓN POR COMPUTADORA
      </text>
      <text x="48" y="82" fontFamily={SANS} fontSize="21" fontWeight="700" fill="#ecfeff">
        Hand Drone Control
      </text>
      <text x="48" y="100" fontFamily={SANS} fontSize="9.5" fill="#6f96a6">
        OpenCV · MediaPipe Hands · DJI Tello
      </text>
      <text x="604" y="50" textAnchor="end" fontFamily={MONO} fontSize="9" fill="#3f7082">
        hand_tracker.py
      </text>

      {/* Mano */}
      <g>
        {HAND_BONES.map(([a, b], i) => (
          <line
            key={i}
            x1={HAND_POINTS[a][0]}
            y1={HAND_POINTS[a][1]}
            x2={HAND_POINTS[b][0]}
            y2={HAND_POINTS[b][1]}
            stroke="#22d3ee"
            strokeOpacity="0.9"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
        {HAND_POINTS.map(([x, y], i) => {
          const tip = [4, 8, 12, 16, 20].includes(i);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={tip ? 4.6 : 3.6}
              fill={tip ? '#fbbf24' : '#07131f'}
              stroke={tip ? '#fde68a' : '#22d3ee'}
              strokeWidth="1.6"
            />
          );
        })}
        {/* Pinch */}
        <circle cx="115" cy="178" r="40" fill="none" stroke="#fbbf24" strokeOpacity="0.9" strokeWidth="1.6" strokeDasharray="5 6" className="animate-dash" />
        <text x="115" y="177" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#fde68a">
          pinch
        </text>
      </g>

      {/* Enlace gesto → dron */}
      <path d="M320 232 C372 238 392 190 428 156" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeDasharray="3 7" strokeLinecap="round" className="animate-dash" />
      <path d="M428 156 l-11 1 l7 8 z" fill="#fbbf24" />

      {/* Dron */}
      <g>
        {[
          [424, 84],
          [556, 84],
          [424, 176],
          [556, 176],
        ].map(([x, y], i) => (
          <g key={i}>
            <line x1="490" y1="130" x2={x} y2={y} stroke="#22d3ee" strokeOpacity="0.7" strokeWidth="2.4" />
            <circle cx={x} cy={y} r="26" fill="none" stroke="#67e8f9" strokeOpacity="0.7" strokeWidth="1.8" strokeDasharray="7 5" className="animate-dash" />
            <circle cx={x} cy={y} r="15" fill="#22d3ee" fillOpacity="0.07" />
            <circle cx={x} cy={y} r="5.5" fill="#0f2532" stroke="#67e8f9" strokeWidth="1.5" />
          </g>
        ))}
        <rect x="464" y="112" width="52" height="36" rx="11" fill="#0f2532" stroke="#22d3ee" strokeWidth="1.6" />
        <circle cx="490" cy="148" r="8.5" fill="#07202b" stroke="#67e8f9" strokeWidth="1.5" />
        <circle cx="490" cy="148" r="3.5" fill="#22d3ee" />
        <circle cx="473" cy="122" r="2.4" fill="#34d399" />
        <circle cx="507" cy="122" r="2.4" fill="#fb7185" />
      </g>

      {/* Telemetría */}
      <rect x="428" y="234" width="164" height="110" rx="14" fill="#071521" stroke="#1b3a4a" />
      <text x="442" y="254" fontFamily={MONO} fontSize="8.5" fill="#4f7e90">
        TELEMETRÍA
      </text>
      <text x="442" y="274" fontFamily={MONO} fontSize="9.5" fill="#67e8f9">
        FPS 30.0 · 21 landmarks
      </text>
      <text x="442" y="292" fontFamily={MONO} fontSize="9.5" fill="#a5f3fc">
        gesto: pinch / puño
      </text>
      <text x="442" y="310" fontFamily={MONO} fontSize="9.5" fill="#fbbf24">
        batería: 87% · sim ON
      </text>
      <text x="442" y="328" fontFamily={MONO} fontSize="9.5" fill="#34d399">
        tests: 12 / 12 ✓
      </text>

      <text x="48" y="372" fontFamily={MONO} fontSize="10" fill="#fbbf24">
        ● pinch detectado → comando: takeoff
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Sysmon — monitor del sistema en terminal                           */
/* ------------------------------------------------------------------ */

const SYSMON_ROWS = [
  { label: 'CPU', pct: 72, color: '#fbbf24', color2: '#f97316', value: '72.4%', vcolor: '#fbbf24' },
  { label: 'MEM', pct: 61, color: '#22d3ee', color2: '#3b82f6', value: '61.0%', vcolor: '#67e8f9' },
  { label: 'DISK', pct: 48, color: '#34d399', color2: '#10b981', value: '48.0%', vcolor: '#6ee7b7' },
  { label: 'SWAP', pct: 12, color: '#a78bfa', color2: '#8b5cf6', value: '12.0%', vcolor: '#c4b5fd' },
];

function SysmonArt() {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sys-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#04100c" />
          <stop offset="1" stopColor="#07101a" />
        </linearGradient>
        <radialGradient id="sys-glow" cx="0.2" cy="0.15" r="0.65">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.2" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sys-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.32" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="640" height="400" fill="url(#sys-bg)" />
      <rect width="640" height="400" fill="url(#sys-glow)" />

      <rect x="34" y="28" width="572" height="344" rx="16" fill="#06100d" stroke="#34d399" strokeOpacity="0.28" />
      <path d="M50 28 H590 A16 16 0 0 1 606 44 V62 H34 V44 A16 16 0 0 1 50 28 Z" fill="#0b1a15" />
      <line x1="34" y1="62" x2="606" y2="62" stroke="#1d3b31" />
      <circle cx="54" cy="45" r="4.5" fill="#ff5f57" />
      <circle cx="72" cy="45" r="4.5" fill="#febc2e" />
      <circle cx="90" cy="45" r="4.5" fill="#28c840" />
      <text x="320" y="49" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#86a896">
        sysmon — gonzalo@fedora — 80×24
      </text>

      <text x="56" y="90" fontFamily={MONO} fontSize="11" fill="#67e8f9">
        gonzalo@fedora
      </text>
      <text x="166" y="90" fontFamily={MONO} fontSize="11" fill="#4f7567">
        ~ uptime 04:12:37
      </text>
      <text x="584" y="90" textAnchor="end" fontFamily={MONO} fontSize="10" fill="#34d399">
        ● online
      </text>

      {SYSMON_ROWS.map((row, i) => {
        const y = 116 + i * 30;
        const fill = Math.round(row.pct * 3);
        return (
          <g key={row.label}>
            <text x="56" y={y + 10} fontFamily={MONO} fontSize="10.5" fill="#9fc4b3">
              {row.label.padEnd(4, ' ')}
            </text>
            <rect x="104" y={y} width="330" height="13" rx="6.5" fill="#0f241d" />
            <rect x="104" y={y} width={fill} height="13" rx="6.5" fill={row.color} fillOpacity="0.92" />
            <rect x="104" y={y} width={fill} height="13" rx="6.5" fill={`url(#sys-area)`} />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
              <line key={k} x1={104 + 33 * (k + 1)} y1={y} x2={104 + 33 * (k + 1)} y2={y + 13} stroke="#06100d" strokeOpacity="0.65" />
            ))}
            <text x="584" y={y + 10.5} textAnchor="end" fontFamily={MONO} fontSize="10.5" fill={row.vcolor}>
              {row.value}
            </text>
          </g>
        );
      })}

      {/* Sparkline */}
      <rect x="56" y="240" width="272" height="88" rx="12" fill="#081712" stroke="#16352c" />
      <text x="68" y="258" fontFamily={MONO} fontSize="8.5" fill="#5d8070">
        cpu history · última hora
      </text>
      <path
        d="M68 306 L92 290 L116 298 L140 272 L164 280 L188 262 L212 276 L236 268 L260 286 L284 270 L308 278 L308 318 L68 318 Z"
        fill="url(#sys-area)"
      />
      <polyline
        points="68,306 92,290 116,298 140,272 164,280 188,262 212,276 236,268 260,286 284,270 308,278"
        fill="none"
        stroke="#34d399"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="308" cy="278" r="3.5" fill="#34d399" />

      {/* Procesos */}
      <rect x="340" y="240" width="248" height="88" rx="12" fill="#081712" stroke="#16352c" />
      <text x="352" y="258" fontFamily={MONO} fontSize="8.5" fill="#5d8070">
        PID   PROCESO           CPU%
      </text>
      {[
        ['1', 'systemd', '0.4%', '#7da493'],
        ['482', 'node', '23.8%', '#fbbf24'],
        ['917', 'postgres', '14.2%', '#67e8f9'],
        ['1204', 'opencode', '8.6%', '#6ee7b7'],
      ].map(([pid, name, cpu, color], i) => (
        <text key={pid} x="352" y={276 + i * 14} fontFamily={MONO} fontSize="9.5" fill="#9fc4b3">
          {pid.padEnd(5, ' ')}
          {name.padEnd(16, ' ')}
          <tspan fill={color}>{cpu}</tspan>
        </text>
      ))}

      <line x1="34" y1="342" x2="606" y2="342" stroke="#16352c" />
      <text x="56" y="357" fontFamily={MONO} fontSize="8.5" fill="#5d8070">
        ● fedora 42 · kernel 6.16 · goroutines 14
      </text>
      <text x="584" y="357" textAnchor="end" fontFamily={MONO} fontSize="8.5" fill="#5d8070">
        q:quit   r:refresh
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Crawler concurrente — grafo de enlaces                             */
/* ------------------------------------------------------------------ */

function CrawlerArt() {
  const edges: { d: string; color: string; animated?: boolean; opacity?: number }[] = [
    { d: 'M158 220 C 220 220 240 152 278 152', color: '#22d3ee', opacity: 0.55 },
    { d: 'M158 224 L 278 224', color: '#22d3ee', opacity: 0.55 },
    { d: 'M158 228 C 220 228 240 296 278 296', color: '#22d3ee', opacity: 0.55 },
    { d: 'M322 150 C 380 150 420 134 475 134', color: '#34d399', animated: true },
    { d: 'M322 156 C 390 164 420 192 475 192', color: '#fbbf24', animated: true },
    { d: 'M322 226 C 390 226 420 250 475 250', color: '#34d399', animated: true },
    { d: 'M322 296 C 390 296 420 306 475 306', color: '#fb7185', animated: true },
  ];

  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="crawl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c0a08" />
          <stop offset="0.5" stopColor="#0a101b" />
          <stop offset="1" stopColor="#0a1220" />
        </linearGradient>
        <radialGradient id="crawl-glow-a" cx="0.15" cy="0.1" r="0.55">
          <stop offset="0" stopColor="#fbbf24" stopOpacity="0.16" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="crawl-glow-b" cx="0.9" cy="0.85" r="0.5">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.14" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <pattern id="crawl-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#93c5fd" fillOpacity="0.1" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#crawl-bg)" />
      <rect width="640" height="400" fill="url(#crawl-dots)" />
      <rect width="640" height="400" fill="url(#crawl-glow-a)" />
      <rect width="640" height="400" fill="url(#crawl-glow-b)" />

      <text x="40" y="46" fontFamily={MONO} fontSize="9.5" letterSpacing="1.5" fill="#fbbf24">
        CRAWLER CONCURRENTE
      </text>
      <text x="40" y="74" fontFamily={SANS} fontSize="22" fontWeight="700" fill="#fff7ed">
        Inspector de Enlaces
      </text>
      <text x="40" y="92" fontFamily={SANS} fontSize="9.5" fill="#928575">
        Go · goroutines · channels · context
      </text>

      <rect x="40" y="108" width="106" height="28" rx="14" fill="#0c1420" stroke="#24364f" />
      <text x="93" y="126" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#93c5fd">
        workers: 10
      </text>
      <rect x="156" y="108" width="106" height="28" rx="14" fill="#0c1420" stroke="#24364f" />
      <text x="209" y="126" textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill="#7d8fa8">
        timeout: 30s
      </text>

      {/* Aristas */}
      {edges.map((e, i) => (
        <g key={i}>
          <path d={e.d} fill="none" stroke={e.color} strokeOpacity={e.opacity ?? 0.28} strokeWidth={e.animated ? 4 : 1.6} />
          {e.animated && (
            <path
              d={e.d}
              fill="none"
              stroke={e.color}
              strokeOpacity="0.9"
              strokeWidth="1.8"
              strokeDasharray="4 8"
              strokeLinecap="round"
              className="animate-dash"
            />
          )}
        </g>
      ))}

      {/* Nodo raíz */}
      <circle cx="130" cy="224" r="38" fill="none" stroke="#22d3ee" strokeOpacity="0.22" className="animate-pulse-soft" />
      <circle cx="130" cy="224" r="27" fill="#10202f" stroke="#22d3ee" strokeWidth="2" />
      <text x="130" y="228" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill="#e0f2fe">
        site
      </text>

      {/* Nivel 2 */}
      {[
        { x: 300, y: 152, t: '/docs' },
        { x: 300, y: 224, t: '/api' },
        { x: 300, y: 296, t: '/blog' },
      ].map((n) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r={22} fill="#0f1a2a" stroke="#22d3ee" strokeOpacity="0.8" strokeWidth="1.8" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontFamily={MONO} fontSize="10" fill="#e0f2fe">
            {n.t}
          </text>
        </g>
      ))}

      {/* Nivel 3 */}
      {[
        { y: 134, label: '/docs/start', status: '200', color: '#34d399' },
        { y: 192, label: 'github.com', status: 'ext', color: '#fbbf24' },
        { y: 250, label: '/api/users', status: '200', color: '#34d399' },
        { y: 306, label: '/404', status: '404', color: '#fb7185' },
      ].map((n) => (
        <g key={n.label}>
          <text x="492" y={n.y - 19} textAnchor="middle" fontFamily={MONO} fontSize="9" fill={n.color}>
            {n.label}
          </text>
          <circle cx="492" cy={n.y} r={17} fill="#0b121d" stroke={n.color} strokeWidth="1.8" />
          <text x="492" y={n.y + 3.5} textAnchor="middle" fontFamily={MONO} fontSize="8.5" fontWeight="700" fill={n.color}>
            {n.status}
          </text>
        </g>
      ))}

      {/* Terminal inferior */}
      <rect x="34" y="330" width="572" height="48" rx="12" fill="#07101a" stroke="#1b2c44" />
      <text x="50" y="350" fontFamily={MONO} fontSize="9.5" fill="#cbd5e1">
        <tspan fill="#34d399">$</tspan> link-inspector -url https://mi-sitio.dev -workers 10
      </text>
      <text x="50" y="367" fontFamily={MONO} fontSize="9.5">
        <tspan fill="#34d399">✓ 142 OK</tspan>
        <tspan fill="#fb7185" dx="12">✗ 1 roto</tspan>
        <tspan fill="#fbbf24" dx="12">→ 18 externos</tspan>
        <tspan fill="#64748b" dx="12">2.31s · semáforo HTTP</tspan>
      </text>
    </svg>
  );
}
