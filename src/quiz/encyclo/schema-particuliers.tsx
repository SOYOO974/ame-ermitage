// Schémas des poissons à la forme particulière : poisson-pierre, murènes (2 fiches), chirurgiens (3 fiches).
// Murènes et chirurgiens : un dessin commun par famille, une entrée par espèce dans MORAYS et SURGEONS.
// Textes à faire relire (Mme Pavion, Nicolas, puis RNMR) avant diffusion.
import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, Footprints, Moon, Sun, TriangleAlert, Utensils, Waves, Wind } from 'lucide-react';
import type { Schema, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const INK = '#06324a';

/* ---------- Poisson-pierre ---------- */

/** 13 épines sur le dos : couchées vers la queue (--a), dressées quand on le dérange (--b). */
const STONE_SPINES = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12.6;
  return { x: 220 + 220 * t - 10 * t * t, y: 246 - 50 * t + 100 * t * t, len: 82 - Math.abs(i - 4) * 3, a: 58 + i * 2.4, b: -16 + i * 4.5 };
});
const WARTS = [[178, 292, 13], [232, 276, 10], [286, 282, 14], [350, 292, 11], [402, 322, 13], [452, 352, 10], [330, 340, 12], [262, 330, 9], [390, 384, 11], [466, 398, 9], [196, 338, 8], [306, 396, 10]];

const stone: Schema['draw'] = (mode, P) => (
  <g className={`sc-stone is-${mode}`}>
    <path d="M-700 430q350-22 700 4 300 18 600-4 350-22 700 0v130H-700z" fill="#e9d6a8" />
    {P({
      id: 'peau',
      children: (
        <>
          <path d="M500 366q50-30 82-20 14 44-4 92-40 6-84-24z" fill="#8a7558" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M78 410Q64 340 110 290 158 250 220 240 330 215 430 290 500 340 520 400 480 458 300 460 120 460 78 410z" fill="#9c8464" stroke={INK} strokeWidth="4" />
          <path d="M150 440q-30-60 20-90 70 20 120-10 90-20 130 40 40 10 70 40-60 38-190 38-100 0-150-18z" fill="#b59a70" opacity="0.6" />
          {WARTS.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill="#b98d6f" stroke="#6d583f" strokeWidth="3" />
          ))}
          <path d="M250 304q-8-16 0-30M262 306q8-14 4-28M424 356q-8-16 0-30M436 358q10-12 6-28M350 440q-8-16 0-30M362 440q10-12 6-28" stroke="#4f8f5c" strokeWidth="6" strokeLinecap="round" fill="none" />
        </>
      ),
    })}
    {P({
      id: 'epines',
      children: STONE_SPINES.map((s) => (
        <g key={s.x} transform={`translate(${s.x} ${s.y})`}>
          <g className="sc-dart" style={css({ '--a': `${s.a}deg`, '--b': `${s.b}deg` })}>
            <path d={`M-10 6Q-9 ${-s.len * 0.5} 0 ${-s.len}Q9 ${-s.len * 0.5} 10 6z`} fill="#a98f6d" stroke={INK} strokeWidth="3" />
            <path d={`M-3 0L0 ${-s.len - 8}L3 0z`} fill="#fff" stroke={INK} strokeWidth="1.5" />
          </g>
        </g>
      )),
    })}
    {/* Une épine vue de près */}
    {P({
      id: 'venin',
      children: (
        <>
          <path d="M424 262Q440 200 462 168" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="4 11" strokeLinecap="round" />
          <circle cx="510" cy="100" r="78" fill="#06415c" stroke="#fff" strokeWidth="5" />
          <path d="M484 164Q482 90 510 34 538 90 536 164 510 174 484 164z" fill="#a98f6d" stroke={INK} strokeWidth="3" />
          <path d="M503 166L510 30L517 166z" fill="#fff" stroke={INK} strokeWidth="2" />
          <ellipse cx="495" cy="122" rx="9" ry="27" fill="#a6d94a" stroke={INK} strokeWidth="3" />
          <ellipse cx="525" cy="122" rx="9" ry="27" fill="#a6d94a" stroke={INK} strokeWidth="3" />
        </>
      ),
    })}
    {P({
      id: 'bouche',
      children: (
        <>
          <path className="sc-maw" d="M92 306Q124 268 164 292L166 350 112 384 84 366z" fill="#6d2430" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path className="sc-trap" d="M74 398Q58 336 92 300 118 300 134 326 150 352 164 352 150 402 104 416z" fill="#a68b67" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </>
      ),
    })}
    {P({
      id: 'oeil',
      children: (
        <>
          <circle cx="188" cy="250" r="22" fill="#9c8464" stroke={INK} strokeWidth="4" />
          <circle cx="184" cy="246" r="10" fill="#f0c65a" stroke={INK} strokeWidth="3" />
          <circle cx="183" cy="245" r="4.5" fill={INK} />
        </>
      ),
    })}
    {P({
      id: 'nageoires',
      children: <path className="sc-shovel" d="M196 372q70-34 132 6 14 46-26 78-34-14-56-12-34-14-50-72z" fill="#c2a277" stroke={INK} strokeWidth="4" strokeLinejoin="round" />,
    })}
    <path d="M222 384q40 20 66 58M250 374q30 24 44 62M282 374q20 24 22 56" fill="none" stroke="#7a6346" strokeWidth="4" strokeLinecap="round" pointerEvents="none" />
    <g className="sc-sandpile" pointerEvents="none">
      <path d="M-700 446q500-10 760-20 60-34 120-20 70 16 130-6 90-24 160 14 60 20 130 14 350-10 700 0v132H-700z" fill="#f3e3bb" />
      <path d="M120 440h10M210 456h12M300 434h10M390 452h12M470 446h10M60 470h12M540 472h10" stroke="#cdb684" strokeWidth="6" strokeLinecap="round" />
    </g>
    <g className="sc-stone-prey" pointerEvents="none">
      <path d="M0 0q20-18 44 0l16-12v24L44 0Q20 18 0 0z" fill="#ff9d3c" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="12" cy="-2" r="3" fill={INK} />
    </g>
    {/* La chaussure s'arrête à temps, puis recule : on ne montre pas de piqûre. */}
    <g className="sc-shoe" pointerEvents="none">
      <path d="M296-400h72V30h-72z" fill="#c98d63" />
      <path d="M284 6h92q6 36 2 62H188q-6-26 26-32 50-8 70-30z" fill="#e4572e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M184 68h198v16H190z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </g>
  </g>
);

const STONEFISH: Schema = {
  title: 'Le caillou qui n’en est pas un',
  draw: stone,
  parts: [
    { id: 'epines', name: 'Les épines du dos', x: 330, y: 196, text: 'Il en a treize, dures et pointues. Elles servent seulement à se défendre, jamais à chasser.', danger: 'Piqûre très grave. On ne le touche jamais, même s’il ne bouge pas. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.' },
    { id: 'venin', name: 'Le venin', x: 566, y: 164, text: 'En vert, deux poches de venin de chaque côté de l’épine. Quand on appuie dessus, le venin monte vers la pointe.' },
    { id: 'peau', name: 'La peau', x: 470, y: 372, text: 'Elle n’a pas d’écailles, mais plein de bosses. Des algues peuvent même pousser dessus. On dirait un vrai caillou !' },
    { id: 'bouche', name: 'La bouche', x: 60, y: 300, text: 'Elle est grande et tournée vers le haut. Elle s’ouvre d’un coup et aspire la proie avec l’eau.' },
    { id: 'oeil', name: 'L’œil', x: 160, y: 200, text: 'Il est petit et placé en haut de la tête. Même enterré, il surveille ce qui passe.' },
    { id: 'nageoires', name: 'Les nageoires de côté', x: 256, y: 412, text: 'Larges et solides, elles lui servent de pelles pour s’enfoncer dans le sable.' },
  ],
  modes: [
    { id: 'cache', label: 'Il se cache', icon: EyeOff, water: DAY, text: 'Posé au fond, à moitié dans le sable, il ne bouge plus. Le voir est très difficile, même tout près.' },
    { id: 'chasse', label: 'Il chasse', icon: Utensils, water: DAY, text: 'Il attend, parfois très longtemps. Un petit poisson passe devant sa bouche… et hop, avalé en un éclair !' },
    { id: 'pied', label: 'Un pied !', icon: Footprints, water: DUSK, text: 'Il ne s’enfuit pas : il dresse ses épines. Je porte des chaussures d’eau et je regarde toujours où je pose les pieds.' },
  ],
};

/* ---------- Murènes ---------- */

interface MorayLook {
  body: string;
  jaw: string;
  fin: string;
  nose: string;
  pattern: ReactNode;
  teeth: ReactNode;
  lowerTeeth: ReactNode;
  prey: ReactNode;
  teethText: string;
  skinText: string;
  huntText: string;
}

const MORAY_BODY = 'M1300 150Q700 130 520 164 400 142 300 162 230 172 180 208 110 228 60 262 56 276 70 282 140 290 216 304L206 352Q300 402 520 404 700 420 1300 420z';
const blotch = (x: number, y: number, s: number) => <path key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} d="M0-20l7 10 13-6-5 13 11 9-14 3-2 14-10-9-12 7 2-14-13-7 13-5z" fill="#3a2620" />;

const MORAYS: Record<string, MorayLook> = {
  'murene-etoilee': {
    body: '#f3ecd9',
    jaw: '#fbf6e8',
    fin: '#e3d8bf',
    nose: '#f2b61e',
    pattern: [[232, 200, 0.9], [300, 188, 1.2], [372, 186, 1.1], [446, 192, 1.3], [520, 200, 1.2], [600, 196, 1.3], [270, 362, 0.9], [340, 376, 1.1], [420, 380, 1.2], [500, 376, 1.2], [590, 380, 1.3], [476, 250, 0.9], [560, 290, 1.4], [660, 260, 1.4], [680, 360, 1.3]].map(([x, y, s]) => blotch(x, y, s)),
    teeth: <path d="M84 283a7 7 0 0 0 14 1M102 286a7 7 0 0 0 14 1M120 288a7 7 0 0 0 14 1M138 291a7 7 0 0 0 14 1M156 294a7 7 0 0 0 14 1" fill="#fff" stroke={INK} strokeWidth="2.5" />,
    lowerTeeth: <path d="M92 296a7 7 0 0 1 14 1M112 299a7 7 0 0 1 14 1M132 301a7 7 0 0 1 14 1M152 304a7 7 0 0 1 14 1" fill="#fff" stroke={INK} strokeWidth="2.5" />,
    prey: (
      <>
        <path d="M-16 8l-12 10M-6 12l-6 12M8 12l6 12M16 8l12 10M-16-6l-12-10M16-6l12-10" stroke="#c7432b" strokeWidth="5" strokeLinecap="round" />
        <ellipse rx="21" ry="14" fill="#e8633f" stroke={INK} strokeWidth="3" />
        <circle cx="-7" cy="-5" r="3" fill={INK} />
        <circle cx="7" cy="-5" r="3" fill={INK} />
      </>
    ),
    teethText: 'Beaucoup sont arrondies. Elles servent à écraser la carapace des crabes et des crevettes.',
    skinText: 'Pas d’écailles, mais une couche de bave qui la protège quand elle se glisse entre les roches. Ses taches ressemblent à des étoiles.',
    huntText: 'La première mâchoire attrape le crabe. La deuxième avance, le saisit et le tire vers l’estomac.',
  },
  'murene-javanaise': {
    body: '#8d6b4e',
    jaw: '#a07d5d',
    fin: '#6f523a',
    nose: '#b98f68',
    pattern: Array.from({ length: 84 }, (_, i) => <ellipse key={i} cx={190 + ((i * 0.7549) % 1) * 620} cy={176 + ((i * 0.5698) % 1) * 224} rx={5 + (i % 4) * 2} ry={4 + (i % 3) * 2} fill="#3f2c1e" opacity="0.75" />),
    teeth: <path d="M80 282l7 17 6-15zM100 285l7 17 6-15zM120 288l7 17 6-15zM140 291l7 16 6-14zM160 294l6 15 6-13z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />,
    lowerTeeth: <path d="M90 297l6-15 7 16zM112 299l6-15 7 16zM134 302l6-14 7 15zM156 304l6-13 7 14z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />,
    prey: (
      <>
        <path d="M-30 0Q-8-22 18 0l16-12v24L18 0Q-8 22-30 0z" fill="#ff9d3c" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="-17" cy="-3" r="3.5" fill={INK} />
      </>
    ),
    teethText: 'Longues et pointues. Elles retiennent un poisson glissant.',
    skinText: 'Pas d’écailles, mais une couche de bave qui la protège quand elle se glisse entre les roches. Ses taches l’aident à se fondre dans le décor.',
    huntText: 'La première mâchoire attrape le poisson. La deuxième avance, le saisit et le tire vers l’estomac.',
  },
};

const moray = (k: MorayLook): Schema['draw'] => (mode, P) => (
  <g className={`sc-moray is-${mode}`}>
    <path d="M-700 500q350-16 700 4 300 14 600-4 350-16 700 0v60H-700z" fill="#e9d6a8" />
    <path d="M430 560Q420 470 470 440L520 90Q600 30 760 40 1000 10 1300 30V560z" fill="#5a4a3e" />
    <path d="M490 130Q560 60 700 90V450H490z" fill="#231b1a" />
    <g className="sc-moray-fish">
      {P({
        id: 'nageoire',
        children: <path d="M300 168Q380 96 520 112 700 92 1300 100V170H300z" fill={k.fin} stroke={INK} strokeWidth="4" />,
      })}
      {P({
        id: 'dents',
        children: <path d="M68 278L216 302 212 350 88 314z" fill="#7a2f36" stroke={INK} strokeWidth="3" />,
      })}
      {P({
        id: 'peau',
        children: (
          <>
            <clipPath id="sc-moray-clip">
              <path d={MORAY_BODY} />
            </clipPath>
            <path d={MORAY_BODY} fill={k.body} />
            <g clipPath="url(#sc-moray-clip)">{k.pattern}</g>
            <path d={MORAY_BODY} fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {/* Fenêtre ouverte sur la gorge */}
      <path d="M214 304Q240 244 330 240 410 238 424 296 414 352 330 358 250 358 214 304z" fill="#ffd9cc" stroke={INK} strokeWidth="4" />
      <g className="sc-jaw-low">
        {P({
          id: 'dents',
          children: (
            <>
              {k.lowerTeeth}
              <path d="M76 292Q140 300 218 306 240 330 214 350 130 350 84 316 72 304 76 292z" fill={k.jaw} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            </>
          ),
        })}
      </g>
      {/* Un groupe par zone répétée : une clé React par parent. */}
      <g>{P({ id: 'dents', children: k.teeth })}</g>
      {P({
        id: 'machoire',
        children: (
          <g className="sc-jaw-deep">
            <path d="M400 296Q360 262 286 280 276 284 280 294 340 290 376 304z" fill="#fff4e6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M400 304Q360 340 286 322 276 318 280 308 340 312 376 298z" fill="#fff4e6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M284 290l10 11 3-11zM304 288l10 11 3-10zM324 289l9 10 4-9zM284 312l10-11 3 11zM304 314l10-11 3 10zM324 313l9-10 4 9z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        ),
      })}
      {P({
        id: 'ouie',
        children: (
          <>
            <circle cx="462" cy="300" r="34" fill="transparent" />
            <ellipse className="sc-gill-hole" cx="462" cy="300" rx="13" ry="19" fill="#2a1216" stroke={INK} strokeWidth="4" />
          </>
        ),
      })}
      {P({
        id: 'narines',
        children: (
          <>
            <circle cx="84" cy="240" r="34" fill="transparent" />
            <path d="M76 254l-14-26M92 244l-6-28" stroke={INK} strokeWidth="15" strokeLinecap="round" />
            <path d="M76 254l-14-26M92 244l-6-28" stroke={k.nose} strokeWidth="8" strokeLinecap="round" />
          </>
        ),
      })}
      <circle cx="160" cy="242" r="16" fill="#f7e7b0" stroke={INK} strokeWidth="4" />
      <circle cx="157" cy="242" r="7" fill={INK} />
    </g>
    <path d="M520 560Q500 470 540 420 520 330 560 250 530 150 580 90 640 20 760 40 1000 10 1300 30V560z" fill="#7a6656" stroke="#4a3b31" strokeWidth="4" />
    <path d="M572 200q-14-26-4-54M586 204q12-22 8-48M566 460q-14-26-4-54M580 464q12-22 8-48" stroke="#c96f8a" strokeWidth="9" strokeLinecap="round" fill="none" />
    <g className="sc-moray-prey" pointerEvents="none">{k.prey}</g>
    <g className="sc-moray-flow" pointerEvents="none">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} r="8" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${-i * 0.7}s`, '--y': `${((i * 7) % 5) * 5 - 10}px` })} />
      ))}
    </g>
  </g>
);

const morayFish = (k: MorayLook): Schema => ({
  title: 'La murène a deux mâchoires',
  draw: moray(k),
  parts: [
    { id: 'narines', name: 'Les narines', x: 42, y: 196, text: 'Des petits tubes sur le nez. Elle voit mal, mais elle sent très bien : elle trouve ses proies à l’odeur, même la nuit.' },
    { id: 'dents', name: 'Les dents', x: 62, y: 340, text: k.teethText, danger: 'Elle peut mordre si on la dérange. On ne met jamais la main dans un trou.' },
    { id: 'machoire', name: 'La deuxième mâchoire', x: 330, y: 384, text: 'Elle est cachée au fond de la gorge ! Elle avance dans la bouche, saisit la proie et la tire en arrière.' },
    { id: 'ouie', name: 'Le trou pour respirer', x: 476, y: 250, text: 'Les branchies sont à l’intérieur. L’eau entre par la bouche et ressort par ce petit trou rond.' },
    { id: 'peau', name: 'La peau', x: 268, y: 206, text: k.skinText },
    { id: 'nageoire', name: 'La nageoire', x: 420, y: 128, text: 'Un long ruban sur le dos, jusqu’au bout de la queue. Elle n’a pas de nageoires de côté : elle nage en ondulant.' },
  ],
  modes: [
    { id: 'repos', label: 'Le jour', icon: Sun, water: DAY, text: 'Elle se repose dans son trou. Seule la tête dépasse. Si on la laisse tranquille, elle ne bouge pas.' },
    { id: 'souffle', label: 'Elle respire', icon: Wind, water: DAY, text: 'Bouche ouverte, elle a l’air fâchée. Mais non ! Suis les gouttes : elle fait passer de l’eau pour respirer.' },
    { id: 'attrape', label: 'Elle chasse', icon: Moon, water: NIGHT, text: k.huntText },
  ],
});

/* ---------- Chirurgiens ---------- */

interface SurgeonLook {
  body: string;
  fin: string;
  /** Nageoire du dos, si elle a sa couleur. */
  back?: string;
  tail: string;
  blade: string;
  pattern?: ReactNode;
  horn?: boolean;
  /** Grandes nageoires qui s'ouvrent. */
  sail?: boolean;
  /** Deux lames fixes au lieu d'une lame qui se range. */
  fixed?: boolean;
  title: string;
  sign: SchemaPart;
  bladeText: string;
  mouthText: string;
  defendText: string;
}

const SURGEON_BODY = 'M72 296Q92 196 220 152 350 122 440 222L506 262V292L440 332Q350 430 220 408 104 384 76 318 64 308 72 296z';
const stripe = (x: number, w: number, color: string) => <path key={x} d={`M${x} 100q28 170 0 340`} fill="none" stroke={color} strokeWidth={w} />;

const SURGEONS: Record<string, SurgeonLook> = {
  'chirurgien-bagnard': {
    body: '#eef0e2',
    fin: '#dfe5df',
    back: '#f2c230',
    tail: '#dfe5df',
    blade: '#fff',
    pattern: [128, 206, 276, 346, 416].map((x) => stripe(x, 13, '#1d1d22')),
    title: 'Le jardinier au couteau de poche',
    sign: { id: 'signe', name: 'Les rayures', x: 290, y: 200, text: 'Des rayures noires, comme l’habit des bagnards, les prisonniers d’autrefois. C’est de là que vient son nom.' },
    bladeText: 'Une lame de chaque côté de la queue, comme le scalpel d’un chirurgien. Elle se range dans une fente et sort quand il a peur.',
    mouthText: 'Petite, avec une rangée de dents fines. Elle broute les algues courtes sur la roche, comme une tondeuse.',
    defendText: 'Un poisson le serre de trop près. La lame sort, un coup de queue, et l’autre recule !',
  },
  'chirurgien-voile': {
    body: '#5b4638',
    fin: '#4a382d',
    tail: '#34343f',
    blade: '#fff',
    sail: true,
    pattern: (
      <>
        {[206, 244, 282, 320, 358, 396, 432].map((x) => stripe(x, 9, '#e6cf9a'))}
        {stripe(128, 26, '#2a201b')}
        {[92, 104, 98, 112, 100].map((x, i) => (
          <circle key={i} cx={x} cy={276 + i * 15} r="3.5" fill="#f3e6c4" />
        ))}
      </>
    ),
    title: 'Le jardinier déguisé en voilier',
    sign: { id: 'signe', name: 'Les grandes nageoires', x: 330, y: 110, text: 'Celle du dos et celle du ventre s’ouvrent comme des voiles. D’un coup, il paraît beaucoup plus gros.' },
    bladeText: 'Une lame de chaque côté de la queue, comme le scalpel d’un chirurgien. Elle se range dans une fente et sort quand il a peur.',
    mouthText: 'Son museau pointu atteint les petits creux. Il y broute les algues que les autres n’attrapent pas.',
    defendText: 'Il ouvre ses voiles pour paraître plus gros. Si l’autre insiste, la lame sort et la queue frappe !',
  },
  'nason-licorne': {
    body: '#8e9a80',
    fin: '#a9ad84',
    tail: '#8fa7ad',
    blade: '#2f7fe0',
    horn: true,
    fixed: true,
    pattern: <path d="M200 140q90 20 80 120-40 30-90 0-40-60 10-120z" fill="#c4cfc0" opacity="0.6" />,
    title: 'La licorne du lagon',
    sign: { id: 'signe', name: 'La corne', x: 62, y: 176, text: 'Les petits n’en ont pas : elle pousse quand ils grandissent. On ne sait pas encore vraiment à quoi elle sert.' },
    bladeText: 'Deux lames bleues de chaque côté de la queue. Elles sont toujours sorties : il ne peut pas les ranger.',
    mouthText: 'Ses dents coupent les grandes algues brunes, que peu de poissons mangent.',
    defendText: 'Un poisson le serre de trop près. Ses lames sont toujours prêtes : un coup de queue, et l’autre recule !',
  },
};

const WEEDS = [-52, -30, -8, 12, 32, 50, 68];

const surgeon = (k: SurgeonLook): Schema['draw'] => (mode, P) => {
  // Le bas des nageoires passe derrière le corps : elles peuvent s’ouvrir sans se décoller.
  const fins = (
    <>
      <path className="sc-sail-top" d="M176 172Q220 84 330 78 430 84 470 236L440 330H200z" fill={k.back ?? k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path className="sc-sail-low" d="M236 408Q330 500 420 440 456 400 470 318L440 250H220z" fill={k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </>
  );
  return (
    <g className={`sc-surgeon is-${mode}${k.sail ? ' has-sail' : ''}`}>
      <path d="M-700 510q350 20 700 4 150-14 300-2t300-4q350-16 700 0v52H-700z" fill="#f3e3bb" />
      <path d="M-700 350q400-40 700-22 70-8 100 34 40 44 52 104l34 94H-700z" fill="#b9a68c" stroke="#8a7a66" strokeWidth="4" />
      <g className="sc-weeds" stroke={k.horn ? '#9a6a2c' : '#3f9a5c'} strokeLinecap="round" fill="none">
        {WEEDS.map((x, i) => (
          <path key={x} strokeWidth={k.horn ? 12 : 8} style={css({ '--d': `${(WEEDS.length - i) * 0.3}s` })} d={k.horn ? `M${x} ${334 + Math.max(0, x) * 0.2}q-14-26 0-48t2-34` : `M${x} ${334 + Math.max(0, x) * 0.2}q-8-14 0-34`} />
        ))}
      </g>
      <g className="sc-bully" fill="#0d4a63" pointerEvents="none">
        <path d="M1010 290q-120-120-330-20-30 14-40 26l70 14-62 22q150 110 362-42z" />
        <circle cx="730" cy="270" r="9" fill="#fff" />
      </g>
      <g className="sc-surgeon-fish">
        {k.sail ? P({ id: 'signe', children: fins }) : fins}
        <g className="sc-swipe">
          <path className="sc-tail" d="M500 262L592 176Q552 277 592 378L500 292z" fill={k.tail} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
        {k.horn && P({ id: 'signe', children: <path d="M146 204Q92 196 54 206 88 226 118 238z" fill={k.body} stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}
        <clipPath id="sc-surgeon-clip">
          <path d={SURGEON_BODY} />
        </clipPath>
        <path d={SURGEON_BODY} fill={k.body} />
        {k.horn || k.sail ? <g clipPath="url(#sc-surgeon-clip)">{k.pattern}</g> : P({ id: 'signe', children: <g clipPath="url(#sc-surgeon-clip)">{k.pattern}</g> })}
        <path d={SURGEON_BODY} fill="none" stroke={INK} strokeWidth="4" />
        {/* Fenêtre ouverte sur le ventre */}
        {P({
          id: 'intestin',
          children: (
            <>
              <path d="M222 340q50-26 116-14 50 8 44 26-40 42-104 40-52-8-56-52z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
              <path d="M238 346q60-20 116-4 14 10-4 14-50-10-94 2-8 12 8 14 42-8 74 2" fill="none" stroke="#e98b7b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ),
        })}
        <path d="M196 226q30 50 2 112" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {P({
          id: 'nageoires',
          children: <path className="sc-fin" d="M222 262q64-24 98 12-34 34-90 14z" fill={k.back ?? k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />,
        })}
        {P({
          id: 'bouche',
          children: (
            <>
              <circle cx="76" cy="306" r="32" fill="transparent" />
              <path d="M84 290q-26-2-32 12 10 6 30 4z" fill={k.body} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <path className="sc-nip" d="M82 306q-20 2-28 0 4 18 34 16z" fill={k.body} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <path d="M56 300v7M63 301v7M70 301v7" stroke="#fff" strokeWidth="4" />
            </>
          ),
        })}
        <circle cx="150" cy="238" r="20" fill="#fff" stroke={INK} strokeWidth="4" />
        <circle cx="147" cy="238" r="10" fill={INK} />
        <circle cx="143" cy="234" r="3.5" fill="#fff" />
        {P({
          id: 'lame',
          children: (
            <>
              <circle cx="474" cy="277" r="34" fill="transparent" />
              {k.fixed ? (
                <path d="M438 270q10-20 26-4zM474 272q10-20 26-4zM438 282q10 20 26 4zM474 284q10 20 26 4z" fill={k.blade} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              ) : (
                <>
                  <path d="M436 277h58" stroke={INK} strokeWidth="14" strokeLinecap="round" />
                  <path className="sc-blade" d="M496 282L440 280Q456 266 496 271z" fill={k.blade} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                </>
              )}
            </>
          ),
        })}
      </g>
    </g>
  );
};

const surgeonFish = (k: SurgeonLook): Schema => ({
  title: k.title,
  draw: surgeon(k),
  parts: [
    { id: 'lame', name: k.fixed ? 'Les lames' : 'La lame', x: 470, y: 336, text: k.bladeText, danger: 'Ça coupe comme un couteau. On ne le touche pas et on ne l’attrape pas.' },
    { id: 'bouche', name: 'La bouche', x: 104, y: 372, text: k.mouthText },
    { id: 'intestin', name: 'L’intestin', x: 332, y: 404, text: 'Il est très long, replié dans le ventre. Les algues sont difficiles à digérer : il leur faut du temps.' },
    { id: 'nageoires', name: 'Les nageoires de côté', x: 350, y: 272, text: 'Il les bat comme des ailes pour avancer tranquillement. La queue sert à accélérer et à se défendre.' },
    k.sign,
  ],
  modes: [
    { id: 'promene', label: 'Il nage', icon: Waves, water: DAY, text: 'Le jour, il se déplace sur le récif à la recherche d’algues. Touche les numéros pour découvrir son corps.' },
    { id: 'broute', label: 'Il broute', icon: Utensils, water: DAY, text: 'Coup de dents après coup de dents, il nettoie la roche. Les jeunes coraux ont besoin de cette place pour s’installer.' },
    { id: 'defend', label: 'On l’embête !', icon: TriangleAlert, water: DUSK, text: k.defendText },
  ],
});

const each = <T,>(looks: Record<string, T>, make: (look: T) => Schema) => Object.fromEntries(Object.entries(looks).map(([id, look]) => [id, make(look)]));

export const SPECIAL_FISH: Record<string, Schema> = { 'poisson-pierre': STONEFISH, ...each(MORAYS, morayFish), ...each(SURGEONS, surgeonFish) };
