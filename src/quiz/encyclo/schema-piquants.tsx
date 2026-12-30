// Schémas des animaux qui piquent sans être des poissons à épines : cône, physalie, anémone, raies (2 fiches).
// Raies : une vue de dessus commune, avec un médaillon pour le dessous ; une entrée par espèce dans RAYS.
import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, Fish, Footprints, Hand, House, Moon, Search, Sparkles, Thermometer, TriangleAlert, Utensils, Waves, Wind } from 'lucide-react';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const INK = '#06324a';

/* ---------- Cône ---------- */

/** Une dent-harpon, pointe à gauche, posée sur l'origine. */
const harpoon = (
  <path d="M-26 0L-8-6 -10-2H22L28-6V6L22 2H-10L-8 6z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
);

const cone: Schema['draw'] = (mode, P) => (
  <g className={`sc-con is-${mode}`}>
    <path d="M-700 500q350 20 700 4 150-14 300-2t300-4q350-16 700 0v62H-700z" fill="#f3e3bb" />
    <g className="sc-con-worm" pointerEvents="none">
      <path className="sc-con-wriggle" d="M-34 0q9-15 18 0t18 0 18 0 18 0" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" />
      <path className="sc-con-wriggle" d="M-34 0q9-15 18 0t18 0 18 0 18 0" fill="none" stroke="#e58a6a" strokeWidth="12" strokeLinecap="round" />
    </g>
    <g transform="translate(72 62) scale(0.88)">
    {P({
      id: 'pied',
      children: (
        <>
          <path d="M150 418Q120 470 84 494 78 508 100 510H500Q556 506 540 482 520 452 480 440z" fill="#f4d9b4" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M136 488h36M210 496h44M300 490h40M384 496h46M470 488h34" stroke="#c99a68" strokeWidth="7" strokeLinecap="round" />
        </>
      ),
    })}
    {P({
      id: 'siphon',
      children: (
        <g className="sc-con-siphon">
          <path d="M150 396Q104 376 76 316" fill="none" stroke={INK} strokeWidth="35" strokeLinecap="round" />
          <path d="M150 396Q104 376 76 316" fill="none" stroke="#fff3df" strokeWidth="26" strokeLinecap="round" />
          <path d="M128 384l14-22M102 360l22-14M86 334l24-10" stroke={INK} strokeWidth="8" />
          <ellipse cx="74" cy="310" rx="11" ry="7" fill={INK} transform="rotate(-24 74 310)" />
        </g>
      ),
    })}
    {P({
      id: 'trompe',
      children: (
        <g className="sc-con-trunk">
          <path d="M152 416Q104 420 52 442" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
          <path d="M152 416Q104 420 52 442" fill="none" stroke="#f08f7c" strokeWidth="17" strokeLinecap="round" />
        </g>
      ),
    })}
    {P({ id: 'harpon', children: <g className="sc-con-dart"><g transform="translate(26 452) rotate(-22) scale(0.85)">{harpoon}</g></g> })}
    {P({
      id: 'coquille',
      children: (
        <>
          <path d="M120 398Q250 258 418 206 454 198 480 220L570 312 516 442Q496 470 452 468 270 472 126 430 108 414 120 398z" fill="#fff3df" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M480 220Q526 330 508 450M520 260Q548 330 534 398" fill="none" stroke={INK} strokeWidth="5" />
          {[[214, 326, 22], [262, 292, 24], [314, 262, 26], [370, 238, 26], [428, 222, 26], [168, 366, 18], [180, 424, 16], [240, 440, 18], [306, 448, 18], [372, 450, 18], [434, 452, 17], [500, 292, 17], [514, 352, 17], [506, 412, 15]].map(([x, y, s]) => (
            <rect key={`${x}-${y}`} x={x - s / 2} y={y - s / 2} width={s} height={s * 0.82} rx="5" fill="#2b2436" transform={`rotate(-24 ${x} ${y})`} />
          ))}
        </>
      ),
    })}
    <path d="M206 392Q288 304 424 258 474 262 482 340 480 424 432 430 300 438 206 392z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
    {P({
      id: 'venin',
      children: (
        <>
          <path d="M430 344Q392 288 366 316T334 340 304 340 282 358 252 374 218 392" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M430 344Q392 288 366 316T334 340 304 340 282 358 252 374 218 392" fill="none" stroke="#a9c93f" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" className="sc-con-duct" />
          <ellipse cx="438" cy="344" rx="31" ry="44" fill="#8fb02c" stroke={INK} strokeWidth="4" transform="rotate(14 438 344)" />
        </>
      ),
    })}
    {P({
      id: 'reserve',
      children: (
        <>
          <path d="M262 400Q290 372 344 376 404 380 398 404 386 424 330 420 284 418 262 400z" fill="#f6b3a2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <g transform="translate(326 390) scale(0.8)">{harpoon}</g>
          <g transform="translate(344 406) scale(0.8)">{harpoon}</g>
        </>
      ),
    })}
    {/* Le jour : le sable le recouvre, seul le siphon dépasse. */}
    <g className="sc-con-pile" pointerEvents="none">
      <path d="M-20 516Q60 380 150 352 300 190 460 176 590 220 640 516z" fill="#f3e3bb" />
      <path d="M150 440h40M240 380h44M350 300h40M420 400h50M300 470h44M500 340h36M520 460h40M90 480h36M420 240h34" stroke="#d6c08c" strokeWidth="8" strokeLinecap="round" />
    </g>
    </g>
    <g className="sc-con-hand" pointerEvents="none">
      <path d="M330-420L300-60Q262-30 244 34 240 56 258 58 274 58 284 30L296 14 286 92Q286 112 302 112 318 112 322 92L334 32 340 100Q344 118 360 116 374 112 372 94L370 30 390 84Q398 100 412 94 424 86 418 70L402-4 430 26Q444 36 454 26 460 14 450 2L414-70 440-420z" fill="#d9a273" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    </g>
  </g>
);

const CONE: Schema = {
  title: 'Le chasseur au harpon',
  draw: cone,
  parts: [
    { id: 'siphon', name: 'Le siphon', x: 94, y: 300, text: 'Un tube qui aspire l’eau, un peu comme un nez. Il sent l’odeur des proies, même dans le noir.' },
    { id: 'trompe', name: 'La trompe', x: 172, y: 480, text: 'Elle est souple et peut s’allonger beaucoup. Elle s’approche tout doucement de la proie.' },
    {
      id: 'harpon',
      name: 'Le harpon',
      x: 72,
      y: 400,
      text: 'C’est une dent creuse, comme une minuscule seringue. Le cône la plante d’un coup, et le venin passe dedans.',
      danger: 'Ce venin peut être très dangereux, même pour un adulte. En cas de piqûre : prévenir un adulte et appeler le 15 tout de suite.',
    },
    { id: 'venin', name: 'La fabrique de venin', x: 459, y: 365, text: 'Le venin se prépare dans ce long tuyau. La poche ronde, au bout, est un muscle : elle se serre et le pousse vers la trompe.' },
    { id: 'reserve', name: 'La réserve de harpons', x: 332, y: 456, text: 'Chaque harpon ne sert qu’une fois. Le cône en garde d’autres ici, prêts pour la prochaine chasse.' },
    { id: 'coquille', name: 'La coquille', x: 396, y: 244, text: 'Une pointe d’un côté, un cône bien large de l’autre. Ses beaux dessins donnent envie de la ramasser : c’est là le piège.' },
    { id: 'pied', name: 'Le pied', x: 530, y: 500, text: 'Comme tous les escargots, il glisse sur un gros pied musclé. Il avance lentement : voilà pourquoi il lui faut un harpon.' },
  ],
  modes: [
    { id: 'cache', label: 'Le jour', icon: EyeOff, water: DAY, text: 'Il se repose, souvent caché dans le sable ou sous une pierre. Parfois, seul son siphon dépasse.' },
    { id: 'chasse', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Il sort chasser. Ce cône-ci mange des vers : il en sent un, le pique, et le ver ne bouge plus. Il l’avale tout entier.' },
    { id: 'main', label: 'Une main !', icon: Hand, water: DUSK, text: 'Il se défend. Sa trompe se plie et peut atteindre les doigts, même si on tient la coquille par l’autre bout. Je regarde, je ne ramasse pas.' },
  ],
};

/* ---------- Physalie ---------- */

const LINES = [204, 236, 268, 332, 368, 404, 430].map((x, i) => {
  const s = i % 2 ? 1 : -1;
  return { x, d: `M${x} 240${Array.from({ length: 9 }, (_, k) => `q${(k % 2 ? -1 : 1) * s * 17} 26 0 52`).join('')}`, i };
});
const BOTTLES = [218, 252, 290, 350, 388, 420];

const manOfWar: Schema['draw'] = (mode, P) => (
  <g className={`sc-phy is-${mode}`}>
    {mode === 'plage' ? (
      <g pointerEvents="none">
        <path d="M-900-900H1500V-6Q1200 40 900 14T300 20 -300 10-900 24z" fill="#8fdbe6" />
        <path d="M-900 24Q-600 40-300 10T300 20 900 14 1500-6" fill="none" stroke="#fff" strokeWidth="14" />
        <path d="M40 120h36M520 90h40M90 300h40M500 330h44M140 520h40M480 520h50M30 200h26M550 200h30" stroke="#cdb67e" strokeWidth="8" strokeLinecap="round" />
      </g>
    ) : (
      <g pointerEvents="none">
        <path d="M-900-900H1500V226Q1350 240 1200 226T900 226 600 226 300 226 0 226-300 226-600 226-900 226z" fill="#d5f1f8" />
        <g className="sc-phy-wind" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round">
          <path d="M-20 70h120q26 0 26-22t-24-18" />
          <path d="M10 118h90M40 166h70" />
        </g>
      </g>
    )}
    <g className="sc-phy-body">
      {P({
        id: 'filaments',
        children: LINES.map((l) => (
          <g key={l.x} className={l.i === 5 ? 'sc-phy-catch' : 'sc-phy-line'} style={css({ '--d': `${-l.i * 0.5}s`, '--r': `${[14, 3, 22, -12, 6, -20, -9][l.i]}deg` })}>
            <path d={l.d} fill="none" stroke="transparent" strokeWidth="26" />
            <path d={l.d} fill="none" stroke="#2b4fb8" strokeWidth="7" strokeLinecap="round" />
            <path d={l.d} fill="none" stroke="#b9d0ff" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 17" />
          </g>
        )),
      })}
      {P({
        id: 'grappes',
        children: [234, 320, 404].map((x) => (
          <g key={x} fill="#c86bb0" stroke={INK} strokeWidth="2.5">
            {[[0, 0], [-13, 9], [13, 9], [-6, 22], [8, 24], [0, 38]].map(([dx, dy]) => (
              <circle key={`${dx}-${dy}`} cx={x + dx} cy={258 + dy} r="9.5" />
            ))}
          </g>
        )),
      })}
      {P({
        id: 'estomacs',
        children: BOTTLES.map((x, i) => (
          <g key={x} className="sc-phy-mouth" style={css({ '--d': `${-i * 0.4}s` })}>
            <path d={`M${x - 7} 240Q${x - 19} 280 ${x - 11} 306L${x - 15} 322H${x + 15}L${x + 11} 306Q${x + 19} 280 ${x + 7} 240z`} fill="#5f8fe8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d={`M${x - 9} 320h18`} stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        )),
      })}
      {P({
        id: 'flotteur',
        children: (
          <>
            <path d="M136 222Q180 158 290 136 420 122 466 206 474 244 420 250H220Q160 252 136 222z" fill="#7fb4f2" fillOpacity="0.92" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M190 214Q240 180 310 174" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="11" strokeLinecap="round" />
          </>
        ),
      })}
      {P({
        id: 'crete',
        children: (
          <>
            <path d="M206 168Q250 84 330 72 416 76 450 176 340 112 206 168z" fill="#f08fc6" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M252 148l12-38M296 136l6-50M340 134V82M382 142l-6-48M416 156l-10-36" stroke="#b84c94" strokeWidth="5" strokeLinecap="round" />
          </>
        ),
      })}
    </g>
    {mode !== 'plage' && <path className="sc-phy-sea" pointerEvents="none" d="M-900 232q75 16 150 0t150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0 150 0" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="7" />}
    <g className="sc-phy-prey" pointerEvents="none">
      <path d="M-26 0Q-4-20 22-3L38-14V14L22 3Q-4 20-26 0z" fill="#ffd166" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="-13" cy="-2" r="3" fill={INK} />
    </g>
    {/* À la loupe : une cellule à harpon, fermée puis détendue. */}
    <path d="M160 432Q182 420 196 404" fill="none" stroke={INK} strokeWidth="5" strokeDasharray="3 10" strokeLinecap="round" />
    {P({
      id: 'cellules',
      children: (
        <>
          <circle cx="88" cy="446" r="76" fill="#eaf2ff" stroke={INK} strokeWidth="5" />
          <path d="M42 494Q36 432 88 424 140 432 134 494 88 512 42 494z" fill="#7fa8f0" stroke={INK} strokeWidth="4" />
          <path className="sc-phy-coil" d="M88 494Q54 488 58 468T100 454 112 478 80 480 76 466 92 462" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <path className="sc-phy-shot" d="M88 482V386M88 386l-9 14M88 386l9 14" fill="none" stroke="#dc4f33" strokeWidth="6" strokeLinecap="round" />
        </>
      ),
    })}
  </g>
);

const PHYSALIA: Schema = {
  title: 'Une équipe sur un seul bateau',
  draw: manOfWar,
  parts: [
    { id: 'flotteur', name: 'Le flotteur', x: 160, y: 188, text: 'Un ballon rempli de gaz. Grâce à lui, toute l’équipe reste à la surface.' },
    { id: 'crete', name: 'La voile', x: 330, y: 46, text: 'Cette crête attrape le vent. Selon les physalies, elle penche à gauche ou à droite : elles ne partent pas toutes du même côté.' },
    { id: 'estomacs', name: 'Les mangeurs', x: 474, y: 298, text: 'Ces petits animaux ont une bouche et un estomac. Ils digèrent les proies pour toute l’équipe.' },
    { id: 'grappes', name: 'Les grappes à bébés', x: 320, y: 326, text: 'Ces grappes fabriquent les œufs ou ce qui les féconde. C’est ainsi que naissent de nouvelles physalies.' },
    {
      id: 'filaments',
      name: 'Les pêcheurs',
      x: 466,
      y: 520,
      text: 'De longs filaments qui traînent dans l’eau. Ils font souvent 10 mètres, parfois jusqu’à 30 !',
      danger: 'On ne les voit presque pas dans l’eau. En cas de piqûre : sortir de l’eau, prévenir un adulte, rincer à l’eau de mer sans frotter, jamais à l’eau douce. Si la personne se sent mal : appeler le 15.',
    },
    { id: 'cellules', name: 'Les mini-harpons', x: 34, y: 382, text: 'À la loupe : des capsules minuscules, avec un fil enroulé. Au moindre contact, le fil jaillit et pique. Il y en a des milliers !' },
  ],
  modes: [
    { id: 'vent', label: 'Elle navigue', icon: Wind, water: DAY, text: 'Elle ne sait pas nager. Le vent et les courants l’emportent, et peuvent la pousser jusqu’à nos plages.' },
    { id: 'peche', label: 'Elle pêche', icon: Fish, water: DAY, text: 'Un petit poisson touche un filament : il est piqué. Le filament se raccourcit et le remonte jusqu’aux mangeurs.' },
    { id: 'plage', label: 'Sur la plage', icon: TriangleAlert, water: ['#f3e3bb', '#e6d3a0'], text: 'Même échouée, même sèche, elle pique encore ! Je m’éloigne, je préviens les autres et je ne la touche pas, même avec un bâton.' },
  ],
};

/* ---------- Anémone ---------- */

/** Rang de derrière, puis rang de devant, plus court. */
const FINGERS = [
  ...Array.from({ length: 13 }, (_, i) => ({ a: -78 + i * 13, x: 162 + i * 23, y: 282 - Math.sin((i / 12) * Math.PI) * 16, l: 168, back: true })),
  ...Array.from({ length: 10 }, (_, i) => ({ a: -86 + i * 19.1, x: 156 + i * 32, y: 296 + Math.sin((i / 9) * Math.PI) * 10, l: 104, back: false })).filter((_, i) => i < 4 || i > 5),
];
const finger = (f: (typeof FINGERS)[number], i: number) => (
  <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`}>
    <g className="sc-ane-arm" style={css({ '--d': `${-((i * 5) % 9) * 0.45}s` })}>
      <path d={`M0 0Q-9 ${-f.l / 2} 0 ${-f.l}`} fill="none" stroke={INK} strokeWidth="29" strokeLinecap="round" />
      <path d={`M0 0Q-9 ${-f.l / 2} 0 ${-f.l}`} fill="none" className="sc-ane-line" strokeWidth="21" strokeLinecap="round" />
      <circle cx="0" cy={-f.l} r="11" className="sc-ane-tip" />
      {[0.25, 0.42, 0.59, 0.76].map((t) => (
        <circle key={t} className="sc-ane-alga" cx={t * (1 - t) * -18} cy={-f.l * t} r="4" />
      ))}
    </g>
  </g>
);
const WALL = Array.from({ length: 28 }, (_, i) => ({ x: (i % 2 ? 366 : 210) + ((Math.floor(i / 2) * 10) % 27), y: 336 + Math.floor(i / 2) * 10.4, d: ((i * 7) % 20) / 10 }));

const anemone: Schema['draw'] = (mode, P) => (
  <g className={`sc-ane is-${mode}`}>
    <path d="M-900 470Q-400 400 40 460 160 500 300 500T560 462Q900 410 1500 480V900H-900z" fill="#b9a68c" stroke="#8a7a66" strokeWidth="4" />
    <path d="M30 500h44M110 530h50M470 526h50M540 496h40M280 540h50" stroke="#8a7a66" strokeWidth="7" strokeLinecap="round" />
    {P({ id: 'tentacules', children: FINGERS.filter((f) => f.back).map(finger) })}
    {P({ id: 'pied', children: <path d="M196 440Q190 476 158 500 152 516 180 516H420Q448 516 442 500 410 476 404 440z" className="sc-ane-foot" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
    <path d="M136 296Q150 262 300 262T464 296Q456 332 408 340 396 400 408 462H192Q204 400 192 340 144 332 136 296z" className="sc-ane-skin" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    {P({
      id: 'estomac',
      children: <path d="M278 292Q276 330 252 352 236 380 244 436 250 452 300 452T356 436Q364 380 348 352 324 330 322 292z" fill="#f6b3a2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />,
    })}
    {P({
      id: 'bouche',
      children: (
        <>
          <ellipse cx="300" cy="286" rx="46" ry="15" fill="#f7a8c4" stroke={INK} strokeWidth="4" />
          <ellipse cx="300" cy="286" rx="25" ry="7" fill="#7a2f2a" />
        </>
      ),
    })}
    {P({
      id: 'algues',
      children: (
        <>
          <path d="M202 332h38v120h-38zM360 332h38v120h-38z" fill="transparent" />
          {WALL.map((a) => (
            <circle key={`${a.x}-${a.y}`} cx={a.x} cy={a.y} r="5.4" className="sc-ane-alga" style={css({ '--d': `${a.d}s` })} />
          ))}
        </>
      ),
    })}
    <g className="sc-ane-prey" pointerEvents="none">
      <path d="M-20 4Q-10-16 14-8 24-2 18 8L26 16M-20 4L-34-6M-20 4L-36 8M-6 8l-4 10M4 9v10" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-20 4Q-10-16 14-8 24-2 18 8L26 16M-20 4L-34-6M-20 4L-36 8M-6 8l-4 10M4 9v10" fill="none" stroke="#ffb199" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    {P({
      id: 'clown',
      children: (
        <g className="sc-ane-clown">
          <g transform="translate(166 170)">
            <path d="M52 0L92-28Q86 0 92 28z" fill="#fff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M-34-26Q8-58 46-20L30-14zM-20 28Q10 54 40 18z" fill="#f28a1e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M-66 2Q-40-36 6-36 50-30 62 0 50 30 6 36-40 36-66 2z" fill="#f28a1e" stroke={INK} strokeWidth="4" />
            <path d="M-30-29Q-16 0-30 31L-14 35Q-2 0-14-34zM16-35Q28 0 16 35L32 31Q42 0 32-31z" fill="#fff" stroke={INK} strokeWidth="3" />
            <circle cx="-42" cy="-6" r="7" fill="#fff" stroke={INK} strokeWidth="2.5" />
            <circle cx="-43" cy="-6" r="3.5" fill={INK} />
          </g>
        </g>
      ),
    })}
    <g pointerEvents="none">{FINGERS.filter((f) => !f.back).map(finger)}</g>
  </g>
);

const ANEMONE: Schema = {
  title: 'La fleur qui mange',
  draw: anemone,
  parts: [
    { id: 'tentacules', name: 'Les tentacules', x: 356, y: 96, text: 'Ils sont couverts de minuscules harpons qui piquent les proies. Ils peuvent aussi irriter notre peau : on ne touche pas.' },
    { id: 'clown', name: 'Le poisson-clown', x: 104, y: 112, text: 'Une couche de bave le protège des piqûres. Il chasse les poissons qui voudraient manger l’anémone, et ses crottes la nourrissent.' },
    { id: 'bouche', name: 'La bouche', x: 300, y: 320, text: 'Elle est au milieu des tentacules. Comme chez le corail, les restes ressortent par le même trou !' },
    { id: 'estomac', name: 'L’estomac', x: 300, y: 398, text: 'Une grande poche où elle digère. L’anémone est une cousine du corail, mais sans squelette.' },
    { id: 'algues', name: 'Les micro-algues', x: 424, y: 392, text: 'Elles vivent dans sa peau. Avec la lumière, elles fabriquent du sucre et le partagent avec elle.' },
    { id: 'pied', name: 'Le pied', x: 178, y: 490, text: 'Il colle à la roche comme une ventouse. Elle peut quand même se déplacer, mais très, très lentement.' },
  ],
  modes: [
    { id: 'amis', label: 'Les deux amis', icon: House, water: DAY, text: 'Le poisson-clown se glisse entre les tentacules : là, personne n’ose l’attraper. Chacun protège l’autre.' },
    { id: 'mange', label: 'Elle mange', icon: Utensils, water: DAY, text: 'Une crevette touche un tentacule : elle est piquée. Les tentacules la poussent alors vers la bouche.' },
    { id: 'chaud', label: 'Eau trop chaude', icon: Thermometer, water: ['#f2b48c', '#c46a55'], text: 'Elle perd ses micro-algues et devient toute blanche, comme le corail. Elle est encore vivante, mais elle a faim. Si l’eau refroidit vite, elle peut guérir.' },
  ],
};

/* ---------- Raies ---------- */

interface RayLook {
  title: string;
  skin: string;
  edge: string;
  /** Contour du corps vu de dessus, tête à gauche, symétrique autour de y = 290. */
  disc: string;
  eagle: boolean;
  parts: SchemaPart[];
  modes: [SchemaMode, SchemaMode, SchemaMode];
}
const SPOTS = [[214, 252], [250, 210], [262, 262], [280, 150], [298, 214], [312, 100], [316, 268], [330, 178], [352, 236], [374, 272], [230, 288], [282, 290], [344, 290], [392, 290]].flatMap(([x, y]) => (y === 290 || y === 288 ? [[x, 290]] : [[x, y], [x, 580 - y]]));
const RIPPLES = Array.from({ length: 30 }, (_, i) => ({ x: ((i * 397) % 1500) - 450, y: ((i * 211) % 620) - 30 }));

/** Le dessous de la tête : bouche, narines et cinq fentes de chaque côté. */
const belly = (eagle: boolean) => (
  <>
    <circle cx="508" cy="462" r="78" fill="#06415c" stroke="#fff" strokeWidth="5" />
    <path d={eagle ? 'M440 462Q442 442 466 442L492 424 520 396Q556 400 574 424V500Q556 524 520 528L492 500 466 482Q442 482 440 462z' : 'M438 462Q470 414 526 398 566 410 578 434V490Q566 514 526 526 470 510 438 462z'} fill="#fdf7ee" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M528 422v16M537 424v16M546 427v15M555 430v14M564 434v12M528 486v16M537 484v16M546 482v15M555 480v14M564 478v12" stroke="#c98a80" strokeWidth="4.5" strokeLinecap="round" />
    {eagle ? (
      <g className="sc-rai-chew">
        <rect x="484" y="438" width="20" height="48" rx="8" fill="#7a2f2a" stroke={INK} strokeWidth="3.5" />
        <path d="M488 446h12M488 454h12M488 462h12M488 470h12M488 478h12" stroke="#fff" strokeWidth="5.5" />
      </g>
    ) : (
      <g className="sc-rai-chew">
        <path d="M486 440Q506 462 486 484 474 462 486 440z" fill="#7a2f2a" stroke={INK} strokeWidth="3.5" />
        <path d="M487 450v24" stroke="#fff" strokeWidth="5" strokeDasharray="4 3" />
      </g>
    )}
    <path d="M470 450l8 4M470 474l8-4" stroke={INK} strokeWidth="4" strokeLinecap="round" />
  </>
);

const both = (node: ReactNode) => (
  <>
    {node}
    <g transform="matrix(1 0 0 -1 0 580)">{node}</g>
  </>
);

const rayBody = (look: RayLook, P: PartBox) => (
  <>
    <g className="sc-rai-tail">
      <path d={look.eagle ? 'M424 280Q540 282 590 60 566 304 424 300z' : 'M430 272Q560 276 588 76 582 306 430 308z'} fill={look.skin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {P({
        id: 'aiguillon',
        children: look.eagle ? (
          <>
            <circle cx="478" cy="272" r="30" fill="transparent" />
            <path d="M452 282L508 246 470 290zM446 290L514 272 462 298z" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          </>
        ) : (
          <>
            <circle cx="544" cy="220" r="34" fill="transparent" />
            <path d="M524 262L556 168 548 262z" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M549 206l8 6M548 222l9 6M548 238l8 6" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          </>
        ),
      })}
    </g>
    {both(<path d={look.eagle ? 'M404 268Q440 232 462 252 456 274 420 288z' : 'M420 262Q464 226 480 252 470 276 430 288z'} fill={look.edge} stroke={INK} strokeWidth="4" strokeLinejoin="round" />)}
    <g className="sc-rai-disc">
      {P({ id: 'ailes', children: <path d={look.disc} fill={look.skin} stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
      {!look.eagle && <path d="M150 290H424M206 226Q300 190 372 246M206 354Q300 390 372 334" fill="none" stroke={look.edge} strokeWidth="7" strokeLinecap="round" pointerEvents="none" />}
      {look.eagle &&
        P({
          id: 'taches',
          children: SPOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8.5" fill="#fff" stroke={look.edge} strokeWidth="2" />),
        })}
    </g>
    {look.eagle && (
      <>
        <path d="M112 246Q160 228 206 246V334Q160 352 112 334z" fill={look.skin} />
        <path d="M112 246Q136 236 158 236M112 334Q136 344 158 344" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </>
    )}
    {look.eagle &&
      P({ id: 'museau', children: <path className="sc-rai-snout" d="M34 290Q36 258 78 258L124 246V334L78 322Q36 322 34 290z" fill={look.edge} stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
    {!look.eagle && (
      <g className="sc-rai-cover" pointerEvents="none">
        <path d="M44 292Q110 214 180 168 240 88 326 98 424 150 462 276 560 270 574 150 604 310 462 312 424 430 326 484 240 492 180 414 110 368 44 292z" fill="#e9d6a3" />
        <path d="M250 180h40M300 420h44M330 240h40M240 380h36M360 330h40M300 300h34M120 292h30M400 220h26M240 240h30" stroke="#cdb67e" strokeWidth="8" strokeLinecap="round" />
      </g>
    )}
    {!look.eagle &&
      P({
        id: 'capteurs',
        children: (
          <>
            <path d="M80 290L150 226V354z" fill="transparent" />
            {both([[92, 282], [108, 268], [124, 256], [112, 284], [130, 274], [142, 244], [148, 262]].map(([x, y]) => <circle key={`${x}-${y}`} className="sc-rai-sense" cx={x} cy={y} r="4.6" fill="#ffd23f" stroke={INK} strokeWidth="1.8" />))}
          </>
        ),
      })}
    {P({
      id: 'yeux',
      children: both(
        <>
          <ellipse cx={look.eagle ? 142 : 178} cy={look.eagle ? 246 : 256} rx="17" ry="13" fill={look.edge} stroke={INK} strokeWidth="3.5" />
          <ellipse cx={look.eagle ? 140 : 176} cy={look.eagle ? 244 : 254} rx="9" ry="7.5" fill={INK} />
          <circle cx={look.eagle ? 137 : 173} cy={look.eagle ? 242 : 252} r="2.8" fill="#fff" />
        </>,
      ),
    })}
    {P({
      id: 'events',
      children: both(
        <>
          <circle cx={look.eagle ? 178 : 214} cy="252" r="24" fill="transparent" />
          <ellipse className="sc-rai-hole" cx={look.eagle ? 178 : 214} cy="252" rx="16" ry="10" fill="#120f1c" stroke={look.edge} strokeWidth="4" />
        </>,
      ),
    })}
  </>
);

const ray =
  (look: RayLook): Schema['draw'] =>
  (mode, P) => (
    <g className={`sc-rai ${look.eagle ? 'sc-rai-eagle' : 'sc-rai-whip'} is-${mode}`}>
      <rect className="sc-rai-sand" x="-900" y="-900" width="2400" height="2400" fill="#ecdcae" />
      <g className="sc-rai-sand" fill="none" stroke="#d3bf8a" strokeWidth="7" strokeLinecap="round" pointerEvents="none">
        {RIPPLES.map((r) => (
          <path key={r.x} d={`M${r.x} ${r.y}q22-12 44 0t44 0`} />
        ))}
      </g>
      {look.eagle && <path className="sc-rai-shadow" d={look.disc} fill="#04283a" pointerEvents="none" />}
      <g className="sc-rai-splash" fill="none" stroke="#fff" strokeWidth="9" pointerEvents="none">
        <ellipse cx="280" cy="290" rx="200" ry="190" />
        <ellipse cx="280" cy="290" rx="150" ry="140" />
      </g>
      {/* La proie est dessous : la raie passe au-dessus d'elle. */}
      {look.eagle ? (
        <g className="sc-rai-clam" pointerEvents="none">
          <path d="M-24 6Q-22-20 0-22 22-20 24 6 0 18-24 6z" fill="#fff3df" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M0-20V8M-11-16L-8 8M11-16L8 8" stroke="#c98a4a" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <g className="sc-rai-crab" pointerEvents="none">
          <g className="sc-rai-pulse" fill="none" stroke="#dc4f33" strokeWidth="5">
            <circle r="26" />
            <circle r="26" />
          </g>
          <path d="M-18-6l-14-10M18-6l14-10M-18 6l-16 6M18 6l16 6" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <ellipse rx="20" ry="14" fill="#e2694a" stroke={INK} strokeWidth="4" />
        </g>
      )}
      <g className="sc-rai-body">{rayBody(look, P)}</g>
      <g className="sc-rai-puff" fill="#e9d6a3" pointerEvents="none">
        {[[20, 250, 24], [4, 296, 30], [24, 338, 24], [60, 236, 18], [60, 350, 18]].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g className="sc-rai-water" pointerEvents="none">
        {[0, 1, 2, 3].flatMap((i) => [1, -1].map((s) => (
          <g key={`${i}${s}`} transform={s < 0 ? 'matrix(1 0 0 -1 0 580)' : undefined}>
            <circle className="sc-rai-drop" r="9" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${-i * 1.1}s` })} />
          </g>
        )))}
      </g>
      <g className="sc-rai-swimmer" fill="#0d4a63" pointerEvents="none">
        <circle cx="-88" cy="0" r="26" />
        <path d="M-62-24Q0-34 60-18L150-26 196-46 200-14 150-6H64V6H150L200 14 196 46 150 26 60 18Q0 34-62 24z" />
        <path d="M-50-20L-120-74M-50 20L-116 82" stroke="#0d4a63" strokeWidth="20" strokeLinecap="round" />
      </g>
      {P({ id: 'bouche', children: belly(look.eagle) })}
    </g>
  );

const STING = 'Il est venimeux. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.';
const RAYS: Record<string, RayLook> = {
  'raie-fouet': {
    title: 'Le tapis qui respire',
    skin: '#a98f74',
    edge: '#7f6850',
    disc: 'M66 290Q120 226 190 176 256 100 322 112 408 160 444 272L448 290 444 308Q408 420 322 468 256 480 190 404 120 354 66 290z',
    eagle: false,
    parts: [
      { id: 'yeux', name: 'Les yeux', x: 170, y: 206, text: 'Ils sont sur le dessus du corps. Même enterrée, elle voit ce qui se passe au-dessus d’elle.' },
      { id: 'events', name: 'Les trous pour respirer', x: 262, y: 246, text: 'Juste derrière les yeux, deux trous aspirent l’eau. Sa bouche est contre le sable : par là, elle avalerait des grains !' },
      { id: 'capteurs', name: 'Les capteurs', x: 78, y: 340, text: 'De minuscules trous sentent l’électricité que produit le corps des autres animaux. Elle repère ainsi un crabe caché sous le sable.' },
      { id: 'ailes', name: 'Les nageoires', x: 322, y: 146, text: 'Tout ce tapis, ce sont ses nageoires ! Elle les fait onduler pour nager, et pour se couvrir de sable.' },
      { id: 'aiguillon', name: 'L’aiguillon', x: 508, y: 196, text: 'Une pointe dentelée, posée sur la queue. Elle ne chasse pas avec : elle s’en sert seulement pour se défendre.', danger: STING },
      { id: 'bouche', name: 'La bouche', x: 446, y: 524, text: 'Voici le dessous de la raie. Sa bouche est là, avec cinq fentes de chaque côté : l’eau respirée ressort par ces fentes.' },
    ],
    modes: [
      { id: 'cache', label: 'Elle se cache', icon: EyeOff, water: DAY, text: 'Elle se couvre de sable. Seuls ses yeux et ses deux trous dépassent. Suis les gouttes : l’eau entre par les trous.' },
      { id: 'cherche', label: 'Elle cherche', icon: Search, water: DAY, text: 'Un crabe est enterré. Elle ne le voit pas, mais ses capteurs le sentent. Elle se pose dessus et l’avale.' },
      { id: 'derange', label: 'On l’embête', icon: Footprints, water: DUSK, text: 'Le plus souvent, elle s’enfuit. Mais si on la coince ou si on marche dessus, sa queue frappe. Je garde mes distances et je regarde où je pose les pieds.' },
    ],
  },
  'raie-aigle-tachetee': {
    title: 'L’oiseau du lagon',
    skin: '#2f3f5c',
    edge: '#5c7196',
    disc: 'M120 290L140 238Q214 214 246 140 268 72 336 44 322 150 424 262L432 290 424 318Q322 430 336 536 268 508 246 440 214 366 140 342z',
    eagle: true,
    parts: [
      { id: 'ailes', name: 'Les ailes', x: 258, y: 106, text: 'Ce sont deux grandes nageoires pointues. Elle les lève et les baisse, comme un oiseau qui vole.' },
      { id: 'museau', name: 'Le museau', x: 40, y: 234, text: 'Il ressemble à un bec de canard. Elle s’en sert comme d’une pelle pour fouiller le sable.' },
      { id: 'taches', name: 'Les taches', x: 366, y: 206, text: 'Chaque raie a ses propres taches. Sur une photo, les scientifiques peuvent reconnaître la même raie des années plus tard !' },
      { id: 'events', name: 'Les trous pour respirer', x: 196, y: 204, text: 'Derrière chaque œil, un trou fait entrer l’eau. C’est pratique quand le museau est dans le sable.' },
      { id: 'aiguillon', name: 'Les aiguillons', x: 512, y: 226, text: 'Des pointes à la base de la queue. Elle est timide : elle préfère s’enfuir et ne s’en sert que pour se défendre.', danger: STING },
      { id: 'bouche', name: 'Les dents plates', x: 446, y: 524, text: 'Voici le dessous de la tête. Ses dents forment deux plaques très dures qui écrasent les coquilles, comme un casse-noix.' },
    ],
    modes: [
      { id: 'vole', label: 'Elle vole', icon: Waves, water: DAY, text: 'Elle glisse dans l’eau en battant des ailes, seule ou en petit groupe. Je reste immobile et je la laisse passer.' },
      { id: 'fouille', label: 'Elle mange', icon: Utensils, water: DAY, text: 'Elle fouille le sable avec son museau et trouve un coquillage. Crac ! Ses dents plates l’écrasent, puis elle recrache les morceaux de coquille.' },
      { id: 'saute', label: 'Elle saute', icon: Sparkles, water: DUSK, text: 'Parfois, elle bondit hors de l’eau et retombe : plouf ! Peut-être pour échapper à un chasseur. Les scientifiques n’ont pas encore tout compris.' },
    ],
  },
};

export const STINGERS: Record<string, Schema> = {
  cone: CONE,
  physalie: PHYSALIA,
  anemone: ANEMONE,
  ...Object.fromEntries(Object.entries(RAYS).map(([id, look]) => [id, { title: look.title, parts: look.parts, modes: look.modes, draw: ray(look) }])),
};
