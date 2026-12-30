// Schémas des géants du large : dauphins (3 fiches, un dessin commun, une entrée par espèce dans DOLPHINS), baleine à bosse, cachalot.
// Chaque animal est dessiné à sa taille puis réduit par BODY, pour laisser de la place aux sons et aux proies devant lui.
import type { CSSProperties } from 'react';
import { ArrowDown, Baby, Moon, Music, Radar, RotateCw, Sprout, Wind } from 'lucide-react';
import type { Schema, SchemaMode, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#5cc4da', '#0f6f94'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const DEEP: [string, string] = ['#0a3a5c', '#020d1a'];
const INK = '#06324a';

const BODY = 'translate(88 54) scale(0.82)';
/** Place un numéro à partir des coordonnées de l'animal avant réduction. */
const at = (x: number, y: number) => ({ x: Math.round(88 + 0.82 * x), y: Math.round(54 + 0.82 * y) });

/** Ciel au-dessus de `y`, et voile d'eau devant l'animal au-dessous. */
const wave = (y: number) => `M-900 ${y}${'q50-14 100 0t100 0'.repeat(12)}`;
const sky = (y: number) => <path className="sc-geo-sky" d={`${wave(y)}V-900H-900z`} fill="#d5f1f8" pointerEvents="none" />;
const sea = (y: number) => (
  <g className="sc-geo-sea" pointerEvents="none">
    <path d={`${wave(y)}V1200H-900z`} fill="#1c93b0" fillOpacity="0.28" />
    <path d={wave(y)} fill="none" stroke="#fff" strokeWidth="7" strokeOpacity="0.85" />
  </g>
);
/** Le souffle : un nuage de gouttelettes au-dessus de l'évent. */
const blow = (x: number, y: number, lean = 0) => (
  <g className="sc-geo-blow" fill="#fff" pointerEvents="none" style={css({ '--ox': `${x}px`, '--oy': `${y}px` })}>
    {[[0, -14, 9], [-9, -38, 13], [11, -46, 14], [-17, -70, 17], [16, -80, 18], [0, -100, 20]].map(([dx, dy, r]) => (
      <circle key={dy} cx={x + dx + (lean * dy) / -100} cy={y + dy} r={r} />
    ))}
  </g>
);
/** Trois ondes qui partent de l'animal, puis trois qui reviennent. */
const echo = (from: [number, number], to: [number, number], ear: [number, number]) => (
  <g className="sc-geo-echo" fill="none" strokeWidth="6" strokeLinecap="round" pointerEvents="none">
    {[0, 1, 2].map((i) => (
      <path key={i} className="sc-geo-out" d="M8-30Q-14 0 8 30" stroke="#ffd23f" style={css({ '--d': `${i * 0.28}s`, '--a': `${from[0]}px`, '--b': `${from[1]}px`, '--c': `${to[0]}px`, '--e': `${to[1]}px` })} />
    ))}
    {[0, 1, 2].map((i) => (
      <path key={`r${i}`} className="sc-geo-back" d="M-8-20Q10 0-8 20" stroke="#fff" style={css({ '--d': `${i * 0.28}s`, '--a': `${to[0]}px`, '--b': `${to[1]}px`, '--c': `${ear[0]}px`, '--e': `${ear[1]}px` })} />
    ))}
  </g>
);
const flukes = (fill: string) => (
  <>
    <path d="M536 294Q572 276 624 260 614 290 584 304z" fill={fill} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M532 298L586 302Q612 322 610 356 562 348 534 322z" fill={fill} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
  </>
);

/* ---------- Dauphins ---------- */

interface DolphinLook {
  title: string;
  skin: string;
  side: string;
  belly: string;
  /** Bout du bec : plus il est petit, plus le bec est long. */
  tip: number;
  fin: string;
  spots?: boolean;
  brain?: boolean;
  part: SchemaPart;
  mode: SchemaMode;
}
const FLECKS = Array.from({ length: 34 }, (_, i) => ({ x: 218 + ((i * 0.7548777) % 1) * 268, y: 218 + ((i * 0.5698403) % 1) * 128, r: 4 + (i % 3) * 1.6, d: (i % 8) * 0.5 })).filter((s) => s.y > 206 + Math.abs(s.x - 330) * 0.24 && !(s.x > 250 && s.x < 392 && s.y > 236 && s.y < 326));

const dolphin =
  (look: DolphinLook): Schema['draw'] =>
  (mode, P) => (
    <g className={`sc-geo sc-geo-dolphin is-${mode}`}>
      {mode === 'respire' && sky(248)}
      {mode === 'tourne' && sky(400)}
      <g className="sc-geo-swim">
        <g transform={BODY}>
          <g className="sc-geo-spin">
            <g className="sc-geo-tail">{P({ id: 'queue', children: flukes(look.skin) })}</g>
            {(() => {
              const fin = <path d={look.fin} fill={look.skin} stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
              return look.part.id === 'aileron' ? P({ id: 'aileron', children: fin }) : fin;
            })()}
            <path d="M104 306Q112 250 180 224 300 178 420 234 500 270 552 294V320Q450 356 330 374 190 386 116 346z" fill={look.skin} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M120 344Q210 318 330 336 450 338 540 312V322Q450 354 330 371 190 382 120 344z" fill={look.belly} />
            <path d="M212 300Q330 272 520 304 440 338 330 336 250 324 212 300z" fill={look.side} />
            {look.spots &&
              P({
                id: 'taches',
                children: FLECKS.map((s) => <circle key={`${s.x}`} className="sc-geo-fleck" cx={s.x} cy={s.y} r={s.r} fill={s.y > 306 ? '#5c6b78' : '#e6edf0'} style={css({ '--d': `${s.d}s` })} />),
              })}
            {/* Le haut du bec, puis la mâchoire du bas, qui s'ouvre. */}
            <path d={`M118 300Q80 304 ${look.tip} 318 ${look.tip - 6} 328 ${look.tip + 6} 330L120 330z`} fill={look.skin} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            {P({
              id: 'machoire',
              children: (
                <g className="sc-geo-jaw">
                  <path d={`M${look.tip + 4} 331L126 330 176 316 190 330 132 352Q80 352 ${look.tip + 8} 344z`} fill={look.belly} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
                  <path d={`M${look.tip + 26} 340Q110 344 194 308`} className="sc-geo-listen" fill="none" stroke="#f2a93b" strokeWidth="9" strokeLinecap="round" />
                  <circle cx="198" cy="305" r="9" fill="#f2a93b" stroke={INK} strokeWidth="3" />
                </g>
              ),
            })}
            {P({ id: 'melon', children: <path className="sc-geo-melon" d="M116 296Q118 256 164 242 184 250 180 278 160 298 116 296z" fill="#ffe08a" stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}
            {look.brain &&
              P({
                id: 'cerveau',
                children: (
                  <>
                    <path d="M204 262Q204 240 228 238V286Q204 286 204 262z" className="sc-geo-doze" fill="#f59ab0" stroke={INK} strokeWidth="3.5" />
                    <path d="M252 262Q252 240 230 238V286Q252 286 252 262z" fill="#f59ab0" stroke={INK} strokeWidth="3.5" />
                    <path d="M212 254q8 4 6 12M244 254q-8 4-6 12" fill="none" stroke="#b9475f" strokeWidth="3.5" strokeLinecap="round" />
                  </>
                ),
              })}
            <g className="sc-geo-eye">
              <circle cx="172" cy="296" r="9" fill="#fff" stroke={INK} strokeWidth="3" />
              <circle cx="171" cy="296" r="4.5" fill={INK} />
            </g>
            <path className="sc-geo-lid" d="M161 296q11 10 22 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            {P({
              id: 'poumons',
              children: (
                <>
                  <path d="M196 226Q236 224 272 262" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
                  <path className="sc-geo-lung" d="M262 262Q300 236 372 252 396 268 376 300 330 322 280 306 254 290 262 262z" fill="#f6b3a2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
                  <path d="M284 270q40-8 76 4M300 270l10 20M330 268l8 22" fill="none" stroke="#c96f60" strokeWidth="4.5" strokeLinecap="round" />
                </>
              ),
            })}
            {P({ id: 'event', children: (<><circle cx="194" cy="222" r="24" fill="transparent" /><ellipse cx="194" cy="221" rx="14" ry="6" fill="#120f1c" stroke={INK} strokeWidth="3" transform="rotate(-16 194 221)" /></>) })}
            <path className="sc-geo-flip" d="M214 348Q226 420 288 446 296 404 268 362z" fill={look.skin} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {mode === 'respire' && sea(248)}
      {mode === 'tourne' && sea(400)}
      {mode === 'respire' && blow(247, 236)}
      {mode === 'echo' && echo([160, 292], [60, 306], [198, 316])}
      <g className="sc-geo-prey" pointerEvents="none">
        <path d="M-24 0Q-4-17 20-3L34-13V13L20 3Q-4 17-24 0z" fill="#ffd166" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="-12" cy="-2" r="3" fill={INK} />
      </g>
    </g>
  );

const BREATHE: SchemaMode = { id: 'respire', label: 'Il respire', icon: Wind, water: DAY, text: 'Ce n’est pas un poisson : il respire de l’air, comme nous. Il remonte, souffle d’un coup, inspire, et l’évent se referme.' };
const ECHO: SchemaMode = { id: 'echo', label: 'Il écoute', icon: Radar, water: NIGHT, text: 'Suis les ondes : les clics jaunes partent du melon, touchent le poisson, et l’écho blanc revient dans la mâchoire. Il « voit » avec ses oreilles, même dans le noir.' };
const FIN_CURVED = 'M322 202Q350 158 400 152 380 186 398 228z';

const DOLPHINS: Record<string, DolphinLook> = {
  'grand-dauphin': {
    title: 'Il voit avec ses oreilles',
    skin: '#8097ab',
    side: '#9db0c0',
    belly: '#e4ebef',
    tip: 46,
    fin: FIN_CURVED,
    brain: true,
    part: { id: 'cerveau', name: 'Le cerveau', ...at(250, 206), text: 'Il est gros et très malin. Ses deux moitiés peuvent dormir chacune leur tour !' },
    mode: { id: 'dort', label: 'Il dort', icon: Moon, water: NIGHT, text: 'La moitié bleue de son cerveau dort, l’autre veille : il doit penser à remonter respirer. Il ferme un seul œil. Trop de bateaux et de nageurs l’empêchent de se reposer.' },
  },
  'dauphin-long-bec': {
    title: 'L’acrobate au long bec',
    skin: '#4d5d6e',
    side: '#8b9cab',
    belly: '#eef2f4',
    tip: 6,
    fin: 'M322 200L362 142 396 226z',
    part: { id: 'aileron', name: 'L’aileron', ...at(412, 160), text: 'Il est droit, comme un triangle. Il l’aide à rester bien stable quand il nage vite.' },
    mode: { id: 'tourne', label: 'Il tourne', icon: RotateCw, water: DAY, text: 'Il bondit et tourne sur lui-même comme une toupie ! Peut-être pour communiquer, ou pour décrocher un poisson collé à sa peau. Personne n’en est sûr.' },
  },
  'dauphin-tachete': {
    title: 'Le dauphin qui gagne des taches',
    skin: '#566777',
    side: '#8495a3',
    belly: '#cdd7dd',
    tip: 22,
    fin: FIN_CURVED,
    spots: true,
    part: { id: 'taches', name: 'Les taches', ...at(448, 254), text: 'Claires sur le dos, sombres sur le ventre. Elles aident à deviner son âge : un bébé n’en a pas du tout.' },
    mode: { id: 'grandit', label: 'Il grandit', icon: Sprout, water: DAY, text: 'Bébé, il est tout gris. Les années passent et les taches arrivent, une à une. Les plus vieux en sont couverts.' },
  },
};

const dolphinSchema = (look: DolphinLook): Schema => ({
  title: look.title,
  draw: dolphin(look),
  parts: [
    { id: 'event', name: 'L’évent', ...at(178, 180), text: 'C’est sa narine, sur le dessus de la tête ! Elle se ferme sous l’eau, comme un bouchon.' },
    { id: 'melon', name: 'Le melon', ...at(104, 240), text: 'Cette boule de graisse dans son front rassemble ses clics et les envoie droit devant, comme une lampe de poche.' },
    { id: 'machoire', name: 'La mâchoire', ...at(100, 390), text: 'L’écho entre par la mâchoire du bas. Elle le conduit jusqu’à l’oreille, cachée à l’intérieur.' },
    { id: 'poumons', name: 'Les poumons', ...at(330, 284), text: 'Comme toi, il a des poumons. À chaque souffle, il change presque tout l’air qu’ils contiennent.' },
    { id: 'queue', name: 'La queue', ...at(560, 404), text: 'Elle est à plat et bat de haut en bas. Celle d’un poisson est debout et bat de gauche à droite.' },
    look.part,
  ],
  modes: [ECHO, BREATHE, look.mode],
});

/* ---------- Baleine à bosse ---------- */

const WHALE = 'M24 300Q44 240 160 212 320 184 440 246 520 282 554 296V320Q480 354 380 392 250 424 140 404 50 380 24 300z';

const humpback: Schema['draw'] = (mode, P) => (
  <g className={`sc-geo sc-geo-whale is-${mode}`}>
    {mode === 'respire' && sky(240)}
    <g className="sc-geo-swim">
      <g transform={BODY}>
        <g className="sc-geo-tail">{P({ id: 'queue', children: flukes('#3d4f63') })}</g>
        <path d="M388 224Q402 196 432 196 430 220 448 252z" fill="#3d4f63" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d={WHALE} fill="#3d4f63" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {P({
          id: 'gorge',
          children: (
            <>
              <path className="sc-geo-throat" d="M34 326Q110 344 190 326 270 366 372 390 250 420 140 401 60 382 34 326z" fill="#eef2f4" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <path d="M52 346Q150 364 210 354M70 362Q170 382 270 374M96 378Q190 398 300 390M130 392Q200 406 262 404" fill="none" stroke="#8fa2b2" strokeWidth="5" strokeLinecap="round" />
            </>
          ),
        })}
        {P({
          id: 'fanons',
          children: (
            <>
              <path d="M30 302Q100 282 186 306L178 326Q110 344 38 324z" fill="#7a2f2a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              {Array.from({ length: 14 }, (_, i) => (
                <path key={i} d={`M${44 + i * 10} ${299 - Math.sin((i / 13) * Math.PI) * 5}v${22 + Math.sin((i / 13) * Math.PI) * 10}`} stroke="#f3e2b0" strokeWidth="6" strokeLinecap="round" />
              ))}
            </>
          ),
        })}
        {P({
          id: 'bosses',
          children: [[56, 270], [80, 256], [106, 246], [134, 238], [74, 280], [102, 268], [132, 260]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="#5e7388" stroke={INK} strokeWidth="3" />
          )),
        })}
        <circle cx="206" cy="300" r="10" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="205" cy="300" r="5" fill={INK} />
        {P({ id: 'events', children: (<><circle cx="190" cy="210" r="26" fill="transparent" /><path d="M176 209l12-3M194 206l12-2" stroke="#120f1c" strokeWidth="9" strokeLinecap="round" /></>) })}
        {P({
          id: 'nageoires',
          children: <path className="sc-geo-flip" d="M222 350Q214 420 252 474 262 482 272 496 288 500 300 520 322 534 334 516 330 498 314 478 304 432 282 366z" fill="#f4f7f8" stroke={INK} strokeWidth="5" strokeLinejoin="round" />,
        })}
      </g>
    </g>
    {/* Le petit, contre sa mère. */}
    <g className="sc-geo-calf" pointerEvents="none">
      <g transform="translate(376 384) scale(0.3)">
        {flukes('#6d8296')}
        <path d={WHALE} fill="#6d8296" stroke={INK} strokeWidth="11" strokeLinejoin="round" />
        <path d="M34 326Q110 344 190 326 270 366 372 390 250 420 140 401 60 382 34 326z" fill="#eef2f4" />
        <path d="M30 306Q110 330 186 308" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <circle cx="206" cy="290" r="13" fill={INK} />
        <path d="M222 350Q226 420 300 470 314 420 282 366z" fill="#f4f7f8" stroke={INK} strokeWidth="11" strokeLinejoin="round" />
      </g>
    </g>
    {mode === 'respire' && sea(240)}
    {mode === 'respire' && blow(242, 230)}
    {mode === 'chante' && (
      <g className="sc-geo-song" fill="none" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" pointerEvents="none">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} vectorEffect="non-scaling-stroke" style={css({ '--d': `${-i * 1.1}s` })} d="M-34-70Q-82 0-34 70M34-70Q82 0 34 70" />
        ))}
      </g>
    )}
  </g>
);

const HUMPBACK: Schema = {
  title: 'La géante aux longs bras',
  draw: humpback,
  parts: [
    { id: 'events', name: 'Les deux évents', ...at(188, 164), text: 'Ses deux narines sont sur le dessus de la tête. Son souffle monte haut : c’est souvent ce qu’on voit en premier depuis la côte.' },
    { id: 'bosses', name: 'Les bosses', ...at(56, 222), text: 'De petites bosses couvrent sa tête, avec un poil dans chacune. Elles lui servent sans doute à sentir ce qui l’entoure.' },
    { id: 'fanons', name: 'Les fanons', ...at(-6, 312), text: 'Elle n’a pas de dents, mais des centaines de lames, comme les poils d’une brosse. L’eau ressort, le krill reste coincé.' },
    { id: 'gorge', name: 'Les plis', ...at(74, 420), text: 'Sa gorge se déplie comme un accordéon. Elle peut avaler d’un coup une énorme quantité d’eau et de krill.' },
    { id: 'nageoires', name: 'Les longues nageoires', ...at(204, 474), text: 'Les plus longues de toutes les baleines : jusqu’à un tiers de son corps ! Elles l’aident à tourner.' },
    { id: 'queue', name: 'La queue', ...at(560, 410), text: 'Le dessous est noir et blanc, et différent pour chaque baleine. À La Réunion, on les reconnaît grâce à des photos de leur queue.' },
  ],
  modes: [
    { id: 'petit', label: 'Son petit', icon: Baby, water: DAY, text: 'Il boit un lait très gras et grandit à toute vitesse. Ici, sa mère ne mange presque rien : elle vit sur ses réserves. En bateau, on reste loin d’eux.' },
    { id: 'chante', label: 'Il chante', icon: Music, water: ['#2f86a8', '#0a3a5c'], text: 'Seuls les mâles chantent. Leur chant s’entend à des kilomètres sous l’eau, et tous ceux d’une même région chantent presque le même air.' },
    { id: 'respire', label: 'Elle respire', icon: Wind, water: DAY, text: 'Elle remonte, souffle un grand nuage de gouttelettes, puis remplit ses poumons avant de replonger.' },
  ],
};

/* ---------- Cachalot ---------- */

const spermWhale: Schema['draw'] = (mode, P) => (
  <g className={`sc-geo sc-geo-sperm is-${mode}`}>
    {/* Des compagnons dorment debout, au loin. */}
    <g className="sc-geo-friends" fill="#0d4a63" pointerEvents="none">
      {[[66, 150, 0.32], [520, 110, 0.36], [560, 330, 0.26]].map(([x, y, s]) => (
        <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-70-250Q0-280 70-250V-10Q60 150 14 250L74 300Q20 306 0 290-20 306-74 300L-14 250Q-60 150-70-10z" />
      ))}
    </g>
    <g className="sc-geo-swim">
      <g transform={BODY}>
        <g className="sc-geo-tail">{P({ id: 'queue', children: flukes('#56616e') })}</g>
        {P({
          id: 'dents',
          children: (
            <g className="sc-geo-jaw">
              <path d="M216 356Q150 380 76 362 64 352 78 344L216 328z" fill="#aeb9c4" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d={`M${86 + i * 14} ${346 - i * 1.4}l6-15 6 14z`} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
              ))}
            </g>
          ),
        })}
        <path d="M22 240Q18 188 74 182H250Q360 184 404 214 420 204 434 226 500 262 554 296V320Q470 360 370 384 270 396 212 366L190 330H46Q26 314 22 240z" fill="#56616e" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M400 250q20 8 34 24M430 306q30-2 56 4M250 352q40 12 84 6M396 340q30-4 56-14" fill="none" stroke="#3b4550" strokeWidth="6" strokeLinecap="round" />
        {P({ id: 'huile', children: <path className="sc-geo-melon" d="M42 238Q40 206 78 202H186Q212 226 194 258 180 282 130 284H62Q44 278 42 238z" fill="#fff1c4" stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}
        {P({
          id: 'cerveau',
          children: (
            <>
              <path d="M216 252Q218 226 246 226 274 230 272 256 262 280 238 278 216 274 216 252z" fill="#f59ab0" stroke={INK} strokeWidth="4" />
              <path d="M228 246q12-8 18 4M250 242q12 4 8 16M232 264q10-6 18 2" fill="none" stroke="#b9475f" strokeWidth="4" strokeLinecap="round" />
            </>
          ),
        })}
        <g className="sc-geo-eye">
          <circle cx="220" cy="312" r="9" fill="#fff" stroke={INK} strokeWidth="3" />
          <circle cx="219" cy="312" r="4.5" fill={INK} />
        </g>
        <path className="sc-geo-lid" d="M209 312q11 10 22 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        {P({
          id: 'poumons',
          children: (
            <>
              <path d="M68 190Q200 190 250 206T316 262" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
              <path className="sc-geo-lung" d="M296 270Q320 238 382 252 408 272 390 306 350 334 306 316 286 298 296 270z" fill="#f6b3a2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            </>
          ),
        })}
        {P({ id: 'event', children: (<><circle cx="56" cy="188" r="26" fill="transparent" /><ellipse cx="58" cy="187" rx="14" ry="6" fill="#120f1c" stroke={INK} strokeWidth="3" transform="rotate(-22 58 187)" /></>) })}
        <path className="sc-geo-flip" d="M250 372Q246 420 292 440 316 410 298 382z" fill="#56616e" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
    </g>
    {mode === 'plonge' && (
      <g className="sc-geo-bubbles" fill="#d8f7ff" stroke={INK} strokeWidth="2" pointerEvents="none">
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={(i * 173) % 600} cy="600" r={4 + (i % 4) * 2.5} style={css({ '--d': `${-i * 0.45}s` })} />
        ))}
      </g>
    )}
    {mode === 'chasse' && echo([112, 260], [44, 330], [184, 320])}
    <g className="sc-geo-squid" pointerEvents="none">
      <path d="M8-10L-28-6M8-4L-34 2M8 3L-30 10M8 9L-24 18" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M8-10L-28-6M8-4L-34 2M8 3L-30 10M8 9L-24 18" fill="none" stroke="#e8788a" strokeWidth="4" strokeLinecap="round" />
      <path d="M0-13Q34-22 62-2 34 20 0 13zM40-14L66-24 62-2 66 20 40 12z" fill="#e8788a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="10" cy="0" r="5.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
    </g>
  </g>
);

const SPERM: Schema = {
  title: 'Le champion de plongée',
  draw: spermWhale,
  parts: [
    { id: 'event', name: 'L’évent', ...at(18, 162), text: 'Sa narine est tout devant, du côté gauche. Son souffle part donc de travers : c’est ainsi qu’on le reconnaît de loin.' },
    { id: 'huile', name: 'La réserve d’huile', ...at(116, 242), text: 'Une grande partie de sa tête est remplie d’une cire presque liquide. Elle l’aide à lancer des clics très puissants.' },
    { id: 'cerveau', name: 'Le cerveau', ...at(262, 172), text: 'Le plus gros du monde animal : environ cinq fois plus lourd que le nôtre !' },
    { id: 'dents', name: 'Les dents', ...at(136, 404), text: 'Les grandes dents sont en bas seulement. Elles rentrent dans des trous de la mâchoire du haut.' },
    { id: 'poumons', name: 'Les poumons', ...at(346, 286), text: 'Tout au fond, l’eau appuie si fort que ses poumons s’aplatissent. L’oxygène, lui, est gardé dans son sang et ses muscles.' },
    { id: 'queue', name: 'La queue', ...at(560, 410), text: 'Large et puissante. Il la dresse souvent hors de l’eau juste avant de plonger.' },
  ],
  modes: [
    { id: 'chasse', label: 'Il chasse', icon: Radar, water: DEEP, text: 'Au fond, il fait tout noir. Il lance ses clics, l’écho lui dit où est le calmar… Un sac plastique peut le tromper : aucun déchet sur la plage !' },
    { id: 'plonge', label: 'Il plonge', icon: ArrowDown, water: ['#2f86a8', '#020d1a'], text: 'Il descend la tête la première, à plus de 1 000 mètres. Il peut rester sous l’eau près d’une heure avec une seule respiration !' },
    { id: 'dort', label: 'Il dort debout', icon: Moon, water: ['#2f86a8', '#0a3a5c'], text: 'Il dort à la verticale, en groupe, comme des troncs dans l’eau. Des siestes très courtes, quelques minutes seulement.' },
  ],
};

export const GIANTS: Record<string, Schema> = {
  'baleine-a-bosse': HUMPBACK,
  cachalot: SPERM,
  ...Object.fromEntries(Object.entries(DOLPHINS).map(([id, look]) => [id, dolphinSchema(look)])),
};
