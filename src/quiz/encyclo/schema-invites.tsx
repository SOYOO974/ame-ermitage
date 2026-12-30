// Schémas des animaux qui ne sont pas des poissons : zourite, tortues marines (2 fiches), étoiles de mer (3 fiches).
// Tortues : un dessin commun, une entrée par espèce dans TURTLES. Étoiles à cinq bras : une entrée par espèce dans STARS.
// Couronne d'épines : son propre dessin, avec les animations des étoiles.
import type { CSSProperties } from 'react';
import { EyeOff, Footprints, Moon, Scissors, ShieldAlert, TriangleAlert, Users, Utensils, Wind } from 'lucide-react';
import type { Schema, SchemaMode, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const INK = '#06324a';
type Pt = [number, number];
const n1 = (v: number) => Math.round(v * 10) / 10;

const sand = <path d="M-700 510q350 20 700 4 150-14 300-2t300-4q350-16 700 0v52H-700z" fill="#f3e3bb" />;

/* ---------- Zourite ---------- */

/** Un bras effilé le long d'une courbe de Bézier, avec ses ventouses du côté `side`. */
const arm = (p: [Pt, Pt, Pt, Pt], side: 1 | -1) => {
  const at = (t: number) => {
    const u = 1 - t;
    const k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    const d = [-3 * u * u, 3 * u * u - 6 * u * t, 6 * u * t - 3 * t * t, 3 * t * t];
    const sum = (w: number[], i: 0 | 1) => w.reduce((s, v, j) => s + v * p[j][i], 0);
    const [dx, dy] = [sum(d, 0), sum(d, 1)];
    const l = Math.hypot(dx, dy) || 1;
    return { x: sum(k, 0), y: sum(k, 1), nx: -dy / l, ny: dx / l, w: 21 - 17 * t };
  };
  const pts = Array.from({ length: 17 }, (_, i) => at(i / 16));
  const edge = (s: number) => pts.map((q) => `${n1(q.x + q.nx * q.w * s)} ${n1(q.y + q.ny * q.w * s)}`);
  return {
    d: `M${edge(1).join('L')}L${edge(-1).reverse().join('L')}z`,
    cups: Array.from({ length: 11 }, (_, i) => at(0.2 + i * 0.072)).map((q) => ({ x: n1(q.x + q.nx * q.w * 0.5 * side), y: n1(q.y + q.ny * q.w * 0.5 * side), r: n1(q.w * 0.36) })),
  };
};
const ARMS = [
  arm([[345, 312], [450, 316], [510, 430], [584, 376]], 1),
  arm([[215, 296], [120, 236], [30, 320], [74, 408]], -1),
  arm([[330, 328], [420, 372], [440, 510], [540, 474]], 1),
  arm([[225, 318], [130, 330], [70, 470], [6, 446]], -1),
  arm([[310, 338], [350, 430], [380, 548], [452, 494]], 1),
  arm([[262, 342], [246, 450], [206, 540], [150, 490]], -1),
  arm([[286, 342], [296, 440], [280, 540], [346, 506]], 1),
  arm([[240, 332], [196, 420], [130, 520], [62, 492]], -1),
];
const OCTO = 'M192 306Q184 214 258 196 292 106 420 82 552 72 560 178 556 270 432 290 372 300 350 338 270 384 192 306z';
const MOTTLE: [number, number, number][] = [[226, 292, 13], [288, 178, 15], [330, 130, 12], [384, 100, 10], [470, 92, 13], [532, 128, 14], [546, 196, 11], [506, 254, 13], [214, 240, 10], [298, 224, 9], [326, 344, 11], [342, 262, 10], [438, 282, 9]];

const octopus: Schema['draw'] = (mode, P) => (
  <g className={`sc-zou is-${mode}`}>
    {sand}
    <g className="sc-zou-rock">
      <path d="M-900 560V330Q-500 240-200 250 0 130 170 120 330-10 520 20 640-30 800 60 1100 40 1500 160V560z" fill="#8c8a5c" />
      {[[150, 200, 24], [90, 280, 18], [30, 230, 28], [230, 110, 22], [320, 60, 18], [400, 40, 24], [600, 110, 26], [560, 50, 18], [420, 470, 22], [490, 400, 26], [560, 300, 30], [520, 500, 18], [590, 430, 24], [640, 220, 30], [720, 340, 34], [-60, 490, 24], [10, 520, 18]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={r % 4 ? '#6f7a48' : '#b3a878'} />
      ))}
    </g>
    <g className="sc-zou-hunter" fill="#0d4a63" pointerEvents="none">
      <path d="M-410 290q120-120 330-20 30 14 40 26l-70 14 62 22q-150 110-362-42z" />
      <circle cx="-130" cy="270" r="9" fill="#fff" />
    </g>
    <g className="sc-zou-body">
      {P({
        id: 'bras',
        children: ARMS.map((a, i) => (
          <g key={a.d} className={i === 7 ? 'sc-zou-grab' : 'sc-zou-arm'} style={css({ '--d': `${-i * 0.7}s` })}>
            <path d={a.d} className="sc-zou-skin" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            {a.cups.map((c) => (
              <circle key={c.x} cx={c.x} cy={c.y} r={c.r} fill="#ffe3cf" stroke={INK} strokeWidth="1.6" />
            ))}
          </g>
        )),
      })}
      {P({
        id: 'peau',
        children: (
          <>
            <path d={OCTO} className="sc-zou-skin" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <clipPath id="sc-zou-clip">
              <path d={OCTO} />
            </clipPath>
            <g clipPath="url(#sc-zou-clip)">
              {MOTTLE.map(([x, y, r]) => (
                <circle key={x} cx={x} cy={y} r={r} className="sc-zou-spot" />
              ))}
            </g>
            <path d={OCTO} fill="none" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <g className="sc-zou-bumps" fill="#6f7a48" stroke={INK} strokeWidth="3" strokeLinejoin="round">
              {[[234, 204, -34], [268, 178, -58], [298, 134, -44], [340, 106, -30], [384, 91, -16], [430, 83, -4], [476, 84, 8], [518, 100, 30], [548, 134, 56], [559, 180, 84]].map(([x, y, a]) => (
                <path key={x} transform={`translate(${x} ${y}) rotate(${a})`} d="M-13 5Q-11-13 0-13 11-13 13 5z" />
              ))}
            </g>
          </>
        ),
      })}
      <g className="sc-zou-inside">
        <path d="M352 226Q340 128 440 116 528 118 528 182 520 246 436 256 380 262 352 226z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
        {P({
          id: 'coeurs',
          children: (
            <>
              <path d="M396 158Q420 170 440 184 462 172 496 158" fill="none" stroke="#3a7fd0" strokeWidth="9" strokeLinecap="round" />
              {/* Branchies : une plume de chaque côté */}
              {[[388, 142, 1], [504, 142, -1]].map(([x, y, s]) => (
                <path key={x} d={`M${x} ${y - 8}v44M${x} ${y}l${s * 15}-7M${x} ${y + 10}l${s * 15}-7M${x} ${y + 20}l${s * 15}-7M${x} ${y}l${-s * 11}-7M${x} ${y + 10}l${-s * 11}-7M${x} ${y + 20}l${-s * 11}-7`} stroke="#8fb4e6" strokeWidth="5" strokeLinecap="round" fill="none" />
              ))}
              {[[446, 194, 1], [406, 172, 0.58], [486, 172, 0.58]].map(([x, y, s], i) => (
                <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
                  <path className="sc-zou-heart" style={css({ '--d': `${i ? 0.35 : 0}s` })} d="M0 26Q-34 0-24-18-10-30 0-12 10-30 24-18 34 0 0 26z" fill="#4f6fd6" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
                </g>
              ))}
            </>
          ),
        })}
        {P({ id: 'encre', children: <path d="M366 240Q354 202 386 196 418 206 414 240 394 256 366 240z" fill="#1c1730" stroke="#7a68a8" strokeWidth="3" /> })}
      </g>
      {P({
        id: 'siphon',
        children: (
          <>
            <path d="M362 262Q318 262 292 292L312 320Q338 306 372 300z" className="sc-zou-skin" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="302" cy="306" rx="9" ry="17" transform="rotate(-36 302 306)" fill="#4a1f1a" stroke={INK} strokeWidth="3" />
          </>
        ),
      })}
      <ellipse cx="246" cy="238" rx="27" ry="24" fill="#fff3c9" stroke={INK} strokeWidth="4" />
      <path d="M230 238q16-9 32 0-16 9-32 0z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {P({
        id: 'bec',
        children: (
          <>
            <circle cx="246" cy="326" r="27" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
            <path className="sc-zou-beak-l" d="M244 310Q226 312 230 330 236 342 246 344 240 328 244 310z" fill="#3b2a24" />
            <path className="sc-zou-beak-r" d="M248 310Q266 312 262 330 256 342 248 344 252 328 248 310z" fill="#3b2a24" />
          </>
        ),
      })}
    </g>
    <g className="sc-zou-crab" pointerEvents="none">
      <g transform="translate(62 478)" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-16 6l-14 12M-10 10l-8 14M16 6l14 12M10 10l8 14M-16-4l-14-14M16-4l14-14" fill="none" stroke="#c23b22" strokeWidth="6" />
        <ellipse rx="22" ry="15" fill="#e8553a" />
        <path d="M-38-16q-4-16 10-14l-4 8 8 2q-4 10-14 4zM38-16q4-16-10-14l4 8-8 2q4 10 14 4z" fill="#e8553a" />
        <circle cx="-7" cy="-13" r="4" fill="#fff" />
        <circle cx="7" cy="-13" r="4" fill="#fff" />
      </g>
    </g>
    <g className="sc-zou-ink" fill="#1c1730" pointerEvents="none">
      {[[270, 320, 40], [220, 290, 54], [170, 340, 60], [120, 280, 50], [230, 380, 48], [90, 340, 44]].map(([x, y, r], i) => (
        <circle key={x} cx={x} cy={y} r={r} style={css({ '--d': `${i * 0.05}s` })} />
      ))}
    </g>
  </g>
);

const OCTOPUS: Schema = {
  title: 'Trois cœurs et huit bras',
  draw: octopus,
  parts: [
    { id: 'bras', name: 'Les bras à ventouses', x: 466, y: 412, text: 'Huit bras, sans aucun os. Leurs ventouses collent, touchent et sentent même le goût ! Un bras coupé repousse.' },
    { id: 'peau', name: 'La peau magique', x: 306, y: 154, text: 'Elle est pleine de minuscules poches de couleur. En s’ouvrant ou en se fermant, elles changent sa couleur en un instant.' },
    { id: 'coeurs', name: 'Les trois cœurs', x: 474, y: 226, text: 'Deux petits envoient le sang vers les branchies, pour prendre l’oxygène. Le grand l’envoie dans tout le corps. Son sang est bleu !' },
    { id: 'encre', name: 'La poche à encre', x: 336, y: 206, text: 'C’est sa réserve d’encre noire. Il la garde pour les urgences.' },
    { id: 'siphon', name: 'Le tuyau à eau', x: 396, y: 318, text: 'On l’appelle le siphon. Le zourite souffle de l’eau par ce tuyau, et hop ! il part comme une fusée.' },
    { id: 'bec', name: 'Le bec', x: 190, y: 352, text: 'Il est caché au milieu des bras. Dur comme un bec de perroquet, il casse la carapace des crabes.', danger: 'Il peut mordre quand on l’attrape. Je le regarde sans le toucher.' },
  ],
  modes: [
    { id: 'chasse', label: 'Il chasse', icon: Utensils, water: DAY, text: 'Beaucoup de poulpes sortent la nuit. Lui, il chasse le jour ! Il attrape un crabe avec un bras et l’amène à son bec.' },
    { id: 'cache', label: 'Il se cache', icon: EyeOff, water: DAY, text: 'Sa peau prend les couleurs du récif. Elle se couvre même de petites bosses, comme la roche. Où est-il passé ?' },
    { id: 'encre', label: 'Il a peur !', icon: ShieldAlert, water: DUSK, text: 'Pschitt ! Il lâche un nuage d’encre. Le chasseur ne voit plus rien, et le zourite file en arrière, les bras derrière lui.' },
  ],
};

/* ---------- Tortues marines ---------- */

interface TurtleLook {
  shell: string;
  plate: string;
  skin: string;
  patch: string;
  /** Bec crochu et plaques en tuiles. */
  hawk?: boolean;
  title: string;
  beakText: string;
  shellText: string;
  eatText: string;
}

const TURTLES: Record<string, TurtleLook> = {
  'tortue-verte': {
    shell: '#7d7a45',
    plate: '#5b5a30',
    skin: '#a9b58a',
    patch: '#6e7d58',
    title: 'Une plongeuse qui respire de l’air',
    beakText: 'Elle n’a pas de dents. Le bord de son bec est dentelé, comme une petite scie : parfait pour couper les algues et l’herbe marine.',
    shellText: 'Elle est soudée à ses côtes et à son dos. Une tortue de mer ne peut pas rentrer la tête dedans.',
    eatText: 'Elle coupe des algues ou de l’herbe marine avec son bec et les avale sans mâcher. Suis la bouchée jusqu’à l’estomac.',
  },
  'tortue-imbriquee': {
    shell: '#b9722e',
    plate: '#6b3a1a',
    skin: '#d9b27c',
    patch: '#6b4326',
    hawk: true,
    title: 'Un bec pour fouiller le récif',
    beakText: 'Pointu et crochu comme celui d’un oiseau. Elle le glisse dans les trous du récif pour arracher les éponges.',
    shellText: 'Ses plaques se chevauchent comme des tuiles. Dessous, la carapace est soudée à ses côtes : elle ne peut pas rentrer la tête.',
    eatText: 'Elle arrache un morceau d’éponge avec son bec et l’avale sans mâcher. Suis la bouchée jusqu’à l’estomac.',
  },
};

const SHELL = 'M190 336Q206 178 372 164 526 168 578 342L546 362Q380 396 216 362z';
const turtle = (k: TurtleLook): Schema['draw'] => (mode, P) => (
  <g className={`sc-tur is-${mode}`}>
    <g className="sc-tur-floor">
      {sand}
      {k.hawk ? (
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
          <path d="M-700 470Q-200 420 60 456 170 470 200 560H-700z" fill="#b9a68c" stroke="none" />
          <path d="M-14 480Q-24 410 0 390H28Q44 420 36 480zM40 484Q34 420 56 404H84Q100 430 88 484zM96 490Q94 446 110 436H132Q142 456 134 490z" fill="#f08a3c" />
          <path d="M0 390q14 10 28 0-14-9-28 0zM56 404q14 10 28 0-14-9-28 0zM110 436q11 8 22 0-11-7-22 0z" fill="#7a3413" />
        </g>
      ) : (
        <g strokeWidth="9" strokeLinecap="round" fill="none">
          {Array.from({ length: 24 }, (_, i) => i * 21 - 330).map((x, i) => (
            <path key={x} stroke={i % 3 ? '#3f9a5c' : '#b8434f'} d={`M${x} 516q${i % 2 ? 12 : -10} -56 ${i % 3 ? 2 : 10} -${100 + ((i * 29) % 34)}`} />
          ))}
        </g>
      )}
    </g>
    {/* À la surface, c'est l'eau qui descend : la tortue et ses numéros ne bougent pas. */}
    <g className="sc-tur-sky" pointerEvents="none">
      <path d="M-900-1400H1500V316q-50-14-100 0t-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0z" fill="#d8f1fb" />
      <path d="M1500 316q-50-14-100 0t-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0-100 0" fill="none" stroke="#fff" strokeWidth="7" />
    </g>
    <g className="sc-tur-cave" pointerEvents="none">
      <path d="M-900-1400H1500V560H640Q610 480 612 330 590 170 470 122 300 84 120 130 20 150-60 90-300 20-900 60z" fill="#4d4a4a" />
      <path d="M640 560Q610 480 612 330 590 170 470 122 300 84 120 130 20 150-60 90" fill="none" stroke="#7a736c" strokeWidth="12" strokeLinecap="round" />
    </g>
    <path className="sc-tur-far" d="M250 372Q214 420 150 470 138 484 160 484 250 460 300 384z" fill={k.patch} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <g className="sc-tur-head">
      <path d="M250 284Q190 262 156 262 100 240 66 274 50 292 52 312 60 342 104 346 160 350 190 366L250 380z" fill={k.skin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <g fill={k.patch}>
        <path d="M96 258l22-6 10 14-20 8zM162 274l22 2-2 16-20-2zM196 278l24 6-6 16-20-6zM150 338l18 2 4 10-20-4z" />
        <circle cx="86" cy="318" r="6" />
        <circle cx="106" cy="326" r="7" />
      </g>
      {P({
        id: 'gorge',
        children: (
          <>
            <path d="M84 312Q150 304 190 316T270 344" fill="none" stroke={INK} strokeWidth="38" />
            <path d="M84 312Q150 304 190 316T270 344" fill="none" stroke="#f3a899" strokeWidth="31" />
            <path d="M112 297l15 9-15 3zM136 295l15 9-15 3zM160 296l15 10-16 2zM184 300l14 11-16 0zM206 307l13 12-16-1zM118 325l15-8-13-3zM142 323l15-7-14-4zM166 325l15-5-13-6zM188 331l15-3-12-8zM210 340l15-2-11-9z" fill="#fff" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'bec',
        children: k.hawk ? (
          <>
            <path d="M94 268Q56 268 38 306 30 324 40 338 52 322 90 314z" fill="#f0cf86" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-tur-jaw" d="M50 326Q70 316 92 316V338Q62 342 50 326z" fill="#e0b566" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <path d="M88 268Q54 276 50 312L56 318 62 312 68 318 74 312 80 318 88 312z" fill="#e9e2b0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-tur-jaw" d="M54 322L62 318 70 323 78 318 90 320V340Q62 344 54 322z" fill="#d8cf94" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'larmes',
        children: (
          <>
            <circle cx="130" cy="276" r="26" fill="transparent" />
            <path d="M128 264Q150 260 152 276 146 290 130 286 120 276 128 264z" fill="#8fdcf5" stroke={INK} strokeWidth="3" />
            <path className="sc-tur-tear" d="M112 296q-9 12 0 17 9-5 0-17z" fill="#d8f7ff" stroke={INK} strokeWidth="2.5" />
          </>
        ),
      })}
      <circle cx="108" cy="280" r="15" fill="#fff" stroke={INK} strokeWidth="4" />
      <circle cx="105" cy="280" r="8" fill={INK} />
      <g className="sc-tur-lid">
        <circle cx="108" cy="280" r="15" fill={k.skin} stroke={INK} strokeWidth="4" />
        <path d="M95 282q13 9 26 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
    <path className="sc-tur-rear" d="M500 372Q556 392 604 440 610 456 586 452 520 440 462 392z" fill={k.skin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M212 356Q380 392 550 356 528 426 384 430 246 424 212 356z" fill="#f4e7b4" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    {/* Carapace dessinée haute, puis aplatie : une tortue de mer est profilée. */}
    <g transform="translate(0 77) scale(1 0.78)">
      {P({
        id: 'carapace',
        children: (
          <>
            <path d={SHELL} fill={k.shell} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <clipPath id="sc-tur-clip">
              <path d={SHELL} />
            </clipPath>
            <g clipPath="url(#sc-tur-clip)">
              {k.hawk ? (
                <g fill={k.shell} stroke={k.plate} strokeWidth="5" strokeLinejoin="round">
                  <path d="M484 222L566 306 582 344 552 348 536 336 520 352 500 340 482 352z" />
                  <path d="M440 182L520 222 542 262 528 292 512 280 498 296 482 282 460 290z" />
                  <path d="M494 246l22 26M512 312l22 16M500 318l6 18" stroke="#f0c070" />
                </g>
              ) : (
                <g fill="none" stroke={k.plate} strokeWidth="5" strokeLinecap="round">
                  <path d="M484 238L532 244 548 300 484 316zM478 184L484 238M532 244L516 206M548 300L568 330M484 316V362M524 308L530 356" />
                  <path d="M498 252l22 34M504 296l28-28" strokeWidth="3" />
                </g>
              )}
              <path d="M204 340Q380 376 564 342" fill="none" stroke={k.plate} strokeWidth="5" />
            </g>
            <path d={SHELL} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </>
        ),
      })}
      {/* Fenêtre ouverte sur l'intérieur */}
      <path d="M226 350Q230 214 372 196 456 196 466 250L468 372Q350 386 226 350z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
      <path d="M228 336Q270 344 300 346" fill="none" stroke={INK} strokeWidth="38" />
      <path d="M225 334Q270 343 304 347" fill="none" stroke="#f3a899" strokeWidth="31" />
      <path d="M292 330Q340 306 384 330 420 326 440 346 436 370 400 368 330 376 294 362z" fill="#e88e7c" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {P({
        id: 'poumons',
        children: (
          <g className="sc-tur-lung">
            <path d="M248 306Q262 222 372 210 444 210 452 252V296Q350 276 248 306z" fill="#f7b9c4" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M268 288Q320 250 440 254M320 262Q330 240 352 226M372 254Q384 236 404 226M316 264Q306 274 300 284M390 254Q396 268 412 276" fill="none" stroke="#d0708a" strokeWidth="6" strokeLinecap="round" />
          </g>
        ),
      })}
    </g>
    {P({
      id: 'nageoires',
      children: (
        <g className="sc-tur-flip">
          <path d="M236 366Q256 430 352 510 380 526 380 498 352 420 306 372z" fill={k.skin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M264 392l20-4 8 18-14 8zM292 424l20-6 10 18-14 8zM324 458l16-6 10 18-12 6z" fill={k.patch} />
        </g>
      ),
    })}
    <g className="sc-tur-bite" pointerEvents="none">
      {k.hawk ? <path d="M-14-8L6-12 14 4-2 12z" fill="#f08a3c" stroke={INK} strokeWidth="3" strokeLinejoin="round" /> : <path d="M-14 6L10-8M-10 10L14-2" stroke="#3f9a5c" strokeWidth="7" strokeLinecap="round" />}
    </g>
    <g className="sc-tur-puff" fill="#fff" pointerEvents="none">
      {[[46, 256, 9], [62, 228, 13], [38, 194, 17]].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} />
      ))}
    </g>
  </g>
);

const seaTurtle = (k: TurtleLook): Schema => ({
  title: k.title,
  draw: turtle(k),
  parts: [
    { id: 'poumons', name: 'Les poumons', x: 352, y: 270, text: 'Elle n’a pas de branchies : elle respire de l’air, comme nous. Ses poumons sont collés sous la carapace, tout en haut du dos.' },
    { id: 'carapace', name: 'La carapace', x: 520, y: 262, text: k.shellText },
    { id: 'bec', name: 'Le bec', x: 22, y: 302, text: k.beakText },
    { id: 'gorge', name: 'La gorge à pointes', x: 186, y: 384, text: 'Des pointes molles retiennent la nourriture pendant qu’elle recrache l’eau. Le problème : un sac plastique avalé ne peut plus ressortir.' },
    { id: 'larmes', name: 'Les larmes de sel', x: 140, y: 230, text: 'Elle avale beaucoup d’eau salée. Une glande près de l’œil fabrique de grosses larmes pour rejeter le sel. Elle n’est pas triste !' },
    { id: 'nageoires', name: 'Les nageoires', x: 332, y: 450, text: 'Celles de devant battent comme des ailes : elle vole dans l’eau. Celles de derrière servent de gouvernail, et de pelle pour creuser le nid.' },
  ],
  modes: [
    { id: 'mange', label: 'Elle mange', icon: Utensils, water: DAY, text: k.eatText },
    { id: 'respire', label: 'Elle respire', icon: Wind, water: DAY, text: 'Elle remonte, sort la tête, souffle et remplit ses poumons. Puis elle replonge. Si on la gêne à la surface, elle ne peut pas reprendre son air.' },
    { id: 'dort', label: 'Elle dort', icon: Moon, water: NIGHT, text: 'Elle se cale sous un rocher et ne bouge presque plus. Comme ça, elle use très peu d’air et peut rester plusieurs heures sous l’eau.' },
  ],
});

/* ---------- Étoiles de mer, vues de dessus ---------- */

const CX = 300;
const CY = 296;
/** Point à l'angle `a` (degrés depuis le haut) et à la distance `r` du centre. */
const polar = (a: number, r: number): Pt => [n1(CX + Math.sin((a * Math.PI) / 180) * r), n1(CY - Math.cos((a * Math.PI) / 180) * r)];

interface StarLook {
  color: string;
  dots: string;
  ground: string;
  pebble: string;
  /** Bras fins (sinon : un gros coussin à cinq coins). */
  slim: boolean;
  title: string;
  skeleton: string;
  eatText: string;
  food: string;
  eaten: string;
  third: SchemaMode;
}

const STARS: Record<string, StarLook> = {
  'etoile-linckia': {
    color: '#c98a78',
    dots: '#8f3f38',
    ground: '#e9d8ae',
    pebble: '#d3bd8c',
    slim: true,
    title: 'Un bras perdu ? Il repousse !',
    skeleton: 'Des centaines de petites plaques dures sont rangées sous la peau, comme une cotte de mailles. Voilà pourquoi elle est si rigide.',
    eatText: 'Sa bouche est dessous. Elle fait sortir son estomac par la bouche et le pose sur la fine pellicule d’algues ! Puis elle le range.',
    food: '#7fae5a',
    eaten: '#efe3c2',
    third: { id: 'bras', label: 'Un bras en moins', icon: Scissors, water: DAY, text: 'Elle peut lâcher un bras. Il repousse en plusieurs mois. Et le bras tombé fabrique quatre petits bras : on dirait une comète !' },
  },
  'etoile-coussin': {
    color: '#d9a05c',
    dots: '#8a4a2a',
    ground: '#cdbf9c',
    pebble: '#b3a37c',
    slim: false,
    title: 'Le coussin à cinq coins',
    skeleton: 'De petites plaques dures sont cachées sous la peau épaisse. Et le corps est gonflé d’eau : c’est pour ça qu’elle est si dodue.',
    eatText: 'Sa bouche est dessous. Elle fait sortir son estomac par la bouche et le pose sur le corail ! Il digère les polypes et laisse une trace blanche.',
    food: '#c9708c',
    eaten: '#fffaf0',
    third: { id: 'invitee', label: 'Une invitée', icon: Users, water: DAY, text: 'Une minuscule crevette vit souvent sur elle, cachée dessous. Elle prend presque la même couleur, et l’étoile la protège.' },
  },
};

const FIVE = [0, 72, 144, 216, 288];
const SLIM_ARM = `M${CX - 34} ${CY}L${CX - 23} ${CY - 206}Q${CX} ${CY - 254} ${CX + 23} ${CY - 206}L${CX + 34} ${CY}z`;
/** Le bras qui tombe s'arrête au bord du disque. */
const CUT_ARM = `M${CX - 32} ${CY - 50}L${CX - 23} ${CY - 206}Q${CX} ${CY - 254} ${CX + 23} ${CY - 206}L${CX + 32} ${CY - 50}z`;
const CUSHION = `M${Array.from({ length: 90 }, (_, i) => polar(i * 4, 186 + 30 * Math.cos((i * 20 * Math.PI) / 180)).join(' ')).join('L')}z`;
/** Pieds : ils dépassent un peu sur les bords. Bras fins : le long des bras ; coussin : tout autour. */
const footAt = (slim: boolean) =>
  slim
    ? FIVE.flatMap((a) => [-1, 1].flatMap((s) => [76, 108, 140, 172, 204].map((r) => ({ a, s, x: CX + s * (34 - r * 0.052), y: CY - r }))))
    : Array.from({ length: 45 }, (_, i) => i * 8).map((a) => ({ a, s: 0, x: CX, y: CY - 178 - 30 * Math.cos((a * 5 * Math.PI) / 180) }));
/** Taches de la peau, réparties en tournesol. */
const skinDots = (slim: boolean) =>
  slim
    ? FIVE.flatMap((a) => Array.from({ length: 13 }, (_, i) => ({ a, x: CX + (((i * 17) % 34) - 17) * 0.95, y: CY - 52 - i * 13.5, r: 3 + (i % 3) })))
    : Array.from({ length: 70 }, (_, i) => ({ a: (i * 137.5) % 360, x: CX, y: CY - 22 * Math.sqrt(i + 4), r: 4 + (i % 3) * 1.6 })).filter((s) => CY - s.y < 172 + 30 * Math.cos((s.a * 5 * Math.PI) / 180));
/** Plaques du squelette, dans la fenêtre du bras du bas à gauche. */
const PLATES = Array.from({ length: 10 }, (_, r) => [-1, 0, 1].map((c) => ({ x: CX + c * 13 + (r % 2 ? 4 : -4), y: CY - 92 - r * 11.5 }))).flat();

const star = (k: StarLook): Schema['draw'] => (mode, P) => {
  const feet = footAt(k.slim);
  const dots = skinDots(k.slim);
  const turn = (a: number) => `rotate(${a} ${CX} ${CY})`;
  const cut = (a: number) => (k.slim && a === 144 ? 'sc-star-lost' : undefined);
  const ids = `sc-star-${k.slim ? 'slim' : 'fat'}`;
  return (
    <g className={`sc-star is-${mode}`}>
      <pattern id={`${ids}-sand`} width="240" height="240" patternUnits="userSpaceOnUse">
        <rect width="240" height="240" fill={k.ground} />
        {[[30, 40, 9], [110, 24, 5], [190, 70, 12], [70, 120, 6], [150, 150, 8], [220, 190, 5], [40, 200, 11], [120, 214, 6]].map(([x, y, r]) => (
          <ellipse key={x} cx={x} cy={y} rx={r * 1.4} ry={r} fill={k.pebble} />
        ))}
      </pattern>
      <rect className="sc-star-floor" x="-960" y="-1440" width="2640" height="2040" fill={`url(#${ids}-sand)`} />
      <g className="sc-star-food" pointerEvents="none">
        {Array.from({ length: 34 }, (_, i) => polar((i * 137.5) % 360, 23 * Math.sqrt(i + 0.5))).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={k.slim ? 22 : 17} fill={k.food} />
        ))}
        <g className="sc-star-eaten">
          {Array.from({ length: 21 }, (_, i) => polar((i * 137.5) % 360, 23 * Math.sqrt(i + 0.5))).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={k.slim ? 23 : 18} fill={k.eaten} stroke={k.pebble} strokeWidth="2" />
          ))}
        </g>
      </g>
      <path className="sc-star-out" pointerEvents="none" d={`M${Array.from({ length: 60 }, (_, i) => polar(i * 6, 98 + 10 * Math.cos((i * 54 * Math.PI) / 180)).join(' ')).join('L')}z`} fill="#f59a8c" stroke="#b9473d" strokeWidth="4" />
      {P({
        id: 'pieds',
        children: feet.map((f, i) => (
          <g key={i} transform={turn(f.a)}>
            <g className={cut(f.a)}>
              <g className="sc-star-foot" style={css({ '--d': `${-(i % 7) * 0.22}s` })}>
                <path d={f.s ? `M${f.x} ${f.y}h${f.s * 15}` : `M${f.x} ${f.y}v-22`} stroke={INK} strokeWidth="9" strokeLinecap="round" />
                <path d={f.s ? `M${f.x} ${f.y}h${f.s * 15}` : `M${f.x} ${f.y}v-22`} stroke="#ffd9b0" strokeWidth="5" strokeLinecap="round" />
                <circle cx={f.s ? f.x + f.s * 17 : f.x} cy={f.s ? f.y : f.y - 24} r="6" fill="#fff" stroke={INK} strokeWidth="2.5" />
              </g>
            </g>
          </g>
        )),
      })}
      <g className="sc-star-body">
        {/* La peau, sans numéro : la toucher montre le squelette qu'elle recouvre. */}
        {P({
          id: 'plaques',
          children: (
            <>
              {k.slim ? (
                <>
                  <g fill={INK} stroke={INK} strokeWidth="9" strokeLinejoin="round">
                    {FIVE.map((a) => (
                      <g key={a} transform={turn(a)}>
                        <path d={cut(a) ? CUT_ARM : SLIM_ARM} className={cut(a)} />
                      </g>
                    ))}
                    <circle cx={CX} cy={CY} r="58" />
                  </g>
                  {FIVE.map((a) => (
                    <g key={a} transform={turn(a)}>
                      <path d={cut(a) ? CUT_ARM : SLIM_ARM} fill={k.color} className={cut(a)} />
                    </g>
                  ))}
                  <circle cx={CX} cy={CY} r="58" fill={k.color} />
                </>
              ) : (
                <path d={CUSHION} fill={k.color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              )}
              {dots.map((s, i) => (
                <g key={i} transform={turn(s.a)}>
                  <circle cx={s.x} cy={s.y} r={s.r} fill={k.dots} className={cut(s.a)} />
                </g>
              ))}
              <g transform={turn(216)}>
                <path d={`M${CX - 22} ${CY - 84}h44l-3-118q-19-16-38 0z`} fill="#8d5b4c" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
                {PLATES.map((p) => (
                  <rect key={`${p.x}-${p.y}`} x={p.x - 6} y={p.y - 5} width="11" height="9" rx="3" fill="#fbf3df" />
                ))}
              </g>
            </>
          ),
        })}
        {P({
          id: 'glandes',
          children: (
            <g transform={turn(72)}>
              <path d={`M${CX - 23} ${CY - 74}h46l-4-122q-19-20-38 0z`} fill="#ffe9dc" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              {[-9, 9].map((x) => (
                <path key={x} d={`M${CX + x} ${CY - 80}v-116`} stroke="#6fa03c" strokeWidth="13" strokeDasharray="7 4" />
              ))}
              {[-9, 9].map((x) => (
                <path key={x} d={`M${CX + x} ${CY - 74}v-120`} stroke="#48701f" strokeWidth="3.5" strokeLinecap="round" />
              ))}
            </g>
          ),
        })}
        {P({
          id: 'estomac',
          children: (
            <>
              <circle cx={CX} cy={CY} r="42" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
              <path d={`M${Array.from({ length: 50 }, (_, i) => polar(i * 7.2, 27 + 6 * Math.cos((i * 36 * Math.PI) / 180)).join(' ')).join('L')}z`} fill="#f59a8c" stroke="#b9473d" strokeWidth="4" className="sc-star-in" />
            </>
          ),
        })}
        {P({
          id: 'filtre',
          children: (
            <g transform={turn(324)}>
              <circle cx={CX} cy={CY - (k.slim ? 56 : 84)} r="24" fill="transparent" />
              <circle cx={CX} cy={CY - (k.slim ? 56 : 84)} r="12" fill="#fff" stroke={INK} strokeWidth="3.5" />
              <path d={`M${CX - 7} ${CY - (k.slim ? 56 : 84)}q3.5-5 7 0t7 0M${CX - 5} ${CY - (k.slim ? 51 : 79)}q2.5-3 5 0t5 0`} fill="none" stroke={INK} strokeWidth="2" />
            </g>
          ),
        })}
        {P({
          id: 'yeux',
          children: FIVE.map((a) => (
            <g key={a} transform={turn(a)}>
              <g className={cut(a)}>
                <circle cx={CX} cy={CY - (k.slim ? 222 : 204)} r="20" fill="transparent" />
                <circle cx={CX} cy={CY - (k.slim ? 222 : 204)} r="7" fill="#e0261c" stroke="#fff" strokeWidth="3" />
              </g>
            </g>
          )),
        })}
      </g>
      {k.slim && (
        <g className="sc-star-new" pointerEvents="none" transform={turn(144)}>
          {/* Le petit bras qui repousse, puis les quatre bras de la comète. */}
          <path className="sc-star-bud" d={`M${CX - 20} ${CY - 60}Q${CX - 12} ${CY - 128} ${CX} ${CY - 132} ${CX + 12} ${CY - 128} ${CX + 20} ${CY - 60}z`} fill="#e7b3a4" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <g className="sc-star-comet">
            {[118, 156, 204, 242].map((a) => (
              <g key={a} transform={`rotate(${a} ${CX} ${CY - 60})`}>
                <path className="sc-star-bud" d={`M${CX - 12} ${CY - 66}q3-40 12-44 9 4 12 44z`} fill="#e7b3a4" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              </g>
            ))}
          </g>
        </g>
      )}
      {!k.slim && (
        <g className="sc-star-shrimp" pointerEvents="none">
          <path d="M-22 4Q-18-14 4-14 26-12 30 2 14 10-6 8L-20 16-34 14z" fill="#e8b878" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M-8 8l-6 12M2 9l-2 12M12 8l4 12M26-8q16-14 30-8M28-4q18-6 28 2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <path d="M-14-6q12-8 28-4" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="21" cy="-5" r="3.5" fill={INK} />
        </g>
      )}
    </g>
  );
};

const seaStar = (k: StarLook): Schema => {
  const spot = (a: number, r: number) => ({ x: Math.round(polar(a, r)[0]), y: Math.round(polar(a, r)[1]) });
  const parts: SchemaPart[] = [
    { id: 'estomac', name: 'L’estomac', ...spot(0, 0), text: 'Il est au centre. La bouche est juste en dessous, contre le sol. L’estomac peut sortir du corps pour manger dehors !' },
    { id: 'glandes', name: 'Les glandes vertes', ...spot(72, 134), text: 'Il y en a deux dans chaque bras. Elles aident à digérer et gardent des réserves de nourriture.' },
    { id: 'pieds', name: 'Les pieds-ventouses', ...(k.slim ? spot(162, 128) : spot(180, 184)), text: 'Des centaines de petits tubes remplis d’eau, cachés dessous. Ils collent, tirent, poussent : elle avance sans bouger les bras.' },
    { id: 'yeux', name: 'Les yeux', ...(k.slim ? spot(10, 222) : spot(9, 212)), text: 'Un point rouge au bout de chaque bras. Cinq yeux tout simples : ils voient surtout la lumière et les grandes formes.' },
    { id: 'filtre', name: 'La porte d’eau', ...(k.slim ? spot(324, 96) : spot(324, 124)), text: 'L’eau de mer entre par cette petite plaque percée. Elle remplit les tuyaux qui font bouger les pieds.' },
    { id: 'plaques', name: 'Le squelette', ...spot(216, 146), text: k.skeleton },
  ];
  return {
    title: k.title,
    draw: star(k),
    parts,
    modes: [
      { id: 'marche', label: 'Elle avance', icon: Footprints, water: DAY, text: 'Elle glisse tout doucement sur ses petits pieds. Elle n’a ni avant ni arrière : elle part dans le sens qu’elle veut.' },
      { id: 'estomac', label: 'Elle mange', icon: Utensils, water: DAY, text: k.eatText },
      k.third,
    ],
  };
};

/* ---------- Couronne d'épines ---------- */

const RAYS = Array.from({ length: 16 }, (_, i) => i * 22.5);
/** Bord du corps à l'angle `a` : seize bras courts autour d'un grand disque. */
const crownEdge = (a: number) => 134 + 74 * Math.pow((1 + Math.cos((a * 16 * Math.PI) / 180)) / 2, 0.75);
const crownPath = `M${Array.from({ length: 192 }, (_, i) => polar(i * 1.875, crownEdge(i * 1.875)).join(' ')).join('L')}z`;
const CROWN_SPINES = [
  ...RAYS.flatMap((a) => [186, 158, 130].map((r) => ({ a, r, len: 34 }))),
  ...RAYS.flatMap((a) => [-6, 6].map((d) => ({ a: a + d, r: 168, len: 28 }))),
  ...RAYS.map((a) => ({ a: a + 11.25, r: 104, len: 26 })),
  ...RAYS.filter((_, i) => i % 2 === 0).map((a) => ({ a, r: 74, len: 24 })),
];
const crownSpine = (s: { a: number; r: number; len: number }) => (
  <path key={`${s.a}-${s.r}`} transform={`rotate(${s.a} ${CX} ${CY})`} d={`M${CX - 5} ${CY - s.r}L${CX} ${CY - s.r - s.len}L${CX + 5} ${CY - s.r}z`} fill="#f0703a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
);
/** Colonies de corail tout autour, mangées une à une quand les étoiles sont trop nombreuses. */
const COLONIES: Pt[] = [[40, 60], [120, 24], [220, 40], [390, 30], [480, 70], [566, 40], [30, 170], [572, 170], [24, 300], [580, 310], [40, 420], [566, 440], [110, 520], [220, 540], [380, 536], [490, 524], [-60, 110], [-70, 260], [-60, 480], [660, 110], [670, 260], [660, 470], [300, -30], [120, -70], [470, -60]];
const SWARM: [number, number, number][] = [[70, 90, 0], [532, 84, 0.7], [66, 484, 1.4], [540, 486, 2.1], [-90, 330, 2.8], [690, 330, 3.2], [300, -60, 3.6]];

const crown: Schema['draw'] = (mode, P) => (
  <g className={`sc-star sc-crown is-${mode}`}>
    <pattern id="sc-crown-sand" width="240" height="240" patternUnits="userSpaceOnUse">
      <rect width="240" height="240" fill="#8fb3a6" />
      {[[30, 40, 12], [110, 24, 7], [190, 70, 15], [70, 120, 8], [150, 150, 11], [220, 190, 7], [40, 200, 14], [120, 214, 8]].map(([x, y, r]) => (
        <ellipse key={x} cx={x} cy={y} rx={r * 1.4} ry={r} fill="#7a9f92" />
      ))}
    </pattern>
    <rect x="-960" y="-1440" width="2640" height="2040" fill="url(#sc-crown-sand)" />
    <g className="sc-crown-reef" pointerEvents="none">
      {COLONIES.map(([x, y], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          {[[0, 0, 18], [-20, 9, 14], [19, 11, 15], [3, 22, 14]].map(([dx, dy, r]) => (
            <circle key={dx} className="sc-crown-coral" cx={dx} cy={dy} r={r} stroke={INK} strokeWidth="2.5" style={css({ '--d': `${(i * 5) % 9 * 0.25}s` })} />
          ))}
        </g>
      ))}
    </g>
    <g className="sc-star-food" pointerEvents="none">
      {Array.from({ length: 62 }, (_, i) => polar((i * 137.5) % 360, 24 * Math.sqrt(i + 0.5))).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="17" fill="#c9708c" />
      ))}
      <g className="sc-star-eaten">
        {Array.from({ length: 34 }, (_, i) => polar((i * 137.5) % 360, 24 * Math.sqrt(i + 0.5))).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="18" fill="#fffaf0" stroke="#b9ae94" strokeWidth="2" />
        ))}
      </g>
    </g>
    <path className="sc-star-out" pointerEvents="none" d={`M${Array.from({ length: 60 }, (_, i) => polar(i * 6, 98 + 10 * Math.cos((i * 54 * Math.PI) / 180)).join(' ')).join('L')}z`} fill="#f59a8c" stroke="#b9473d" strokeWidth="4" />
    <g className="sc-crown-star">
      {P({
        id: 'pieds',
        children: RAYS.flatMap((a) => [-3.6, 3.6].map((d) => ({ a: a + d, i: a + d }))).map((f, i) => (
          <g key={f.i} transform={`rotate(${f.a} ${CX} ${CY})`}>
            <g className="sc-star-foot" style={css({ '--d': `${-(i % 7) * 0.22}s` })}>
              <path d={`M${CX} ${CY - 184}v-26`} stroke={INK} strokeWidth="8" strokeLinecap="round" />
              <path d={`M${CX} ${CY - 184}v-26`} stroke="#ffd9b0" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx={CX} cy={CY - 212} r="5" fill="#fff" stroke={INK} strokeWidth="2.5" />
            </g>
          </g>
        )),
      })}
      <g className="sc-star-body">
        {P({
          id: 'bras',
          children: (
            <>
              <path d={crownPath} fill="#7c6a94" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              {RAYS.map((a) => (
                <path key={a} transform={`rotate(${a} ${CX} ${CY})`} d={`M${CX} ${CY - 62}V${CY - 190}`} stroke="#a08cba" strokeWidth="7" strokeLinecap="round" />
              ))}
            </>
          ),
        })}
        {P({ id: 'epines', children: CROWN_SPINES.map(crownSpine) })}
        {P({
          id: 'estomac',
          children: (
            <>
              <circle cx={CX} cy={CY} r="50" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
              <path d={`M${Array.from({ length: 60 }, (_, i) => polar(i * 6, 34 + 6 * Math.cos((i * 48 * Math.PI) / 180)).join(' ')).join('L')}z`} fill="#f59a8c" stroke="#b9473d" strokeWidth="4" />
            </>
          ),
        })}
        {P({
          id: 'yeux',
          children: RAYS.map((a) => (
            <circle key={a} transform={`rotate(${a} ${CX} ${CY})`} cx={CX} cy={CY - 199} r="5.5" fill="#e0261c" stroke="#fff" strokeWidth="2.5" />
          )),
        })}
      </g>
    </g>
    <g className="sc-crown-swarm" pointerEvents="none">
      {SWARM.map(([x, y, d]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(0.36) translate(${-CX} ${-CY})`}>
          <g className="sc-crown-mini" style={css({ '--d': `${d}s` })}>
            <path d={crownPath} fill="#7c6a94" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
            {CROWN_SPINES.filter((s) => s.len === 34).map(crownSpine)}
          </g>
        </g>
      ))}
    </g>
    {/* Le triton, vu de dessus : le pied devant, la coquille en pointe derrière. */}
    <g className="sc-crown-triton" pointerEvents="none">
      <path d="M60-46Q132-50 142 0 132 50 60 46z" fill="#e6b36a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M134-20q26-12 44-34M134 20q26 12 44 34" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M134-20q26-12 44-34M134 20q26 12 44 34" fill="none" stroke="#f3d08e" strokeWidth="6" strokeLinecap="round" />
      <path d="M-190 0Q-120-34-60-52 10-86 74-58 104 0 74 58 10 86-60 52-120 34-190 0z" fill="#f3e2c2" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M22-70Q46 0 22 70M-34-60Q-14 0-34 60M-84-42Q-68 0-84 42M-128-26Q-118 0-128 26" fill="none" stroke="#9a5a2c" strokeWidth="9" strokeLinecap="round" />
      <path d="M50-34l12 14M50 0h14M50 34l12-14M-6-30l10 12M-6 26l10-10M-58-20l8 10M-58 18l8-8" stroke="#c98a4a" strokeWidth="8" strokeLinecap="round" />
    </g>
  </g>
);

const CROWN: Schema = {
  title: 'La mangeuse de corail',
  draw: crown,
  parts: [
    { id: 'epines', name: 'Les piquants', x: 432, y: 150, text: 'Ils mesurent plusieurs centimètres. Ils percent même des gants !', danger: 'Ils sont venimeux et peuvent se casser dans la peau. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.' },
    { id: 'estomac', name: 'L’estomac', x: 300, y: 296, text: 'Il sort par la bouche, sous le corps, et s’étale sur le corail. Il digère les polypes sur place.' },
    { id: 'bras', name: 'Les bras', x: 196, y: 214, text: 'Elle en a souvent entre 10 et 20 ! La plupart des étoiles de mer n’en ont que cinq.' },
    { id: 'pieds', name: 'Les pieds-ventouses', x: 300, y: 530, text: 'Des centaines de petits tubes collants, sous les bras. Ils lui permettent de grimper sur les branches de corail.' },
    { id: 'yeux', name: 'Les yeux', x: 62, y: 296, text: 'Un petit œil rouge au bout de chaque bras. Il ne voit pas les détails, mais il l’aide à trouver le récif.' },
  ],
  modes: [
    { id: 'estomac', label: 'Elle mange', icon: Utensils, water: DAY, text: 'Elle se pose sur le corail et sort son estomac. Quand elle repart, il ne reste qu’un squelette tout blanc.' },
    { id: 'triton', label: 'Le triton arrive', icon: ShieldAlert, water: DAY, text: 'Ce grand coquillage est l’un des rares animaux qui la mangent. Dès qu’elle sent son odeur, elle s’enfuit !' },
    { id: 'foule', label: 'Trop nombreuses', icon: TriangleAlert, water: DAY, text: 'Une seule femelle pond des millions d’œufs. Si elles sont trop nombreuses, le corail est mangé plus vite qu’il ne repousse. J’en vois plusieurs ? Je préviens la Réserve marine.' },
  ],
};

export const OTHER_ANIMALS: Record<string, Schema> = {
  zourite: OCTOPUS,
  'acanthaster-couronne-epines': CROWN,
  ...Object.fromEntries(Object.entries(TURTLES).map(([id, look]) => [id, seaTurtle(look)])),
  ...Object.fromEntries(Object.entries(STARS).map(([id, look]) => [id, seaStar(look)])),
};
