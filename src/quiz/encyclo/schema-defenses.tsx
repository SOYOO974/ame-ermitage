// Schémas des poissons à la défense spectaculaire : poisson-lion, poissons qui se gonflent (2 fiches), poisson-coffre.
// Poisson-ballon et porc-épic : un dessin commun, une entrée par espèce dans PUFFERS.
// Textes à faire relire (Mme Pavion, Nicolas, puis RNMR) avant diffusion.
import type { CSSProperties } from 'react';
import { ShieldAlert, TriangleAlert, Utensils, Waves, Wind } from 'lucide-react';
import type { Schema, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const INK = '#06324a';

const sand = <path d="M-700 510q350 20 700 4 150-14 300-2t300-4q350-16 700 0v52H-700z" fill="#f3e3bb" />;
/** Le gros poisson qui inquiète : le même que chez les chirurgiens. */
const bully = (
  <g className="sc-bully" fill="#0d4a63" pointerEvents="none">
    <path d="M1010 290q-120-120-330-20-30 14-40 26l70 14-62 22q150 110 362-42z" />
    <circle cx="730" cy="270" r="9" fill="#fff" />
  </g>
);

/* ---------- Poisson-lion ---------- */

const LION_BODY = 'M74 300Q112 232 196 206 330 178 450 248L508 264V296L450 314Q330 384 196 368 108 350 74 300z';
/** Une épine rayée ; elle se dresse de --a à --b. */
const quill = (x: number, y: number, len: number, a: number, b: number) => (
  <g key={x} transform={`translate(${x} ${y})`}>
    <g className="sc-quill" style={css({ '--a': `${a}deg`, '--b': `${b}deg` })}>
      <path d={`M-6.5 4L-1.5 ${-len}h3L6.5 4z`} fill="#fff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d={`M0 ${-len * 0.12}V${-len * 0.24}M0 ${-len * 0.38}V${-len * 0.48}M0 ${-len * 0.6}V${-len * 0.68}`} stroke="#a8321f" strokeWidth="6" />
    </g>
  </g>
);
const LION_BACK = Array.from({ length: 13 }, (_, i) => {
  const t = i / 12;
  return quill(182 + t * 208, 214 - Math.sin((t * 0.8 + 0.12) * Math.PI) * 16 + t * 14, 132 - Math.abs(i - 5) * 6, 14 + i * 4, -14 + i * 5);
});
const LION_RAYS = Array.from({ length: 13 }, (_, i) => ({ a: 112 + i * 7, b: 98 + i * 14.5, len: 176 - Math.abs(i - 6) * 5 }));

const lion: Schema['draw'] = (mode, P) => (
  <g className={`sc-lion is-${mode}`}>
    {sand}
    <path d="M-700 380q400-40 660-10 60 20 74 90l24 100H-700z" fill="#b9a68c" stroke="#8a7a66" strokeWidth="4" />
    {bully}
    <g className="sc-lion-fish">
      {P({ id: 'epines', children: LION_BACK })}
      {P({
        id: 'dessous',
        children: (
          <>
            {quill(236, 364, 84, 196, 178)}
            {quill(404, 330, 62, 158, 146)}
            {quill(424, 322, 60, 150, 134)}
            {quill(444, 314, 56, 142, 122)}
          </>
        ),
      })}
      <path d="M400 222Q430 150 474 170 490 210 466 254z" fill="#f7e9dc" fillOpacity="0.85" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path className="sc-tail" d="M500 264Q560 204 590 206 604 280 590 354 560 356 500 296z" fill="#f7e9dc" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {P({
        id: 'couleurs',
        children: (
          <>
            <clipPath id="sc-lion-clip">
              <path d={LION_BODY} />
            </clipPath>
            <path d={LION_BODY} fill="#b8432c" />
            <g clipPath="url(#sc-lion-clip)" fill="none" stroke="#fbeee2" strokeLinecap="round">
              {[116, 176, 204, 250, 278, 324, 350, 394, 418, 458, 484].map((x, i) => (
                <path key={x} d={`M${x} 160q${i % 2 ? 24 : 16} 130-6 250`} strokeWidth={i % 2 ? 6 : 11} />
              ))}
            </g>
            <path d={LION_BODY} fill="none" stroke={INK} strokeWidth="4" />
          </>
        ),
      })}
      {P({
        id: 'antennes',
        children: (
          <>
            <circle cx="140" cy="196" r="36" fill="transparent" />
            <path d="M150 226Q118 196 128 146" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
            <path d="M150 226Q118 196 128 146" fill="none" stroke="#fbeee2" strokeWidth="8" strokeLinecap="round" />
            <path d="M150 226Q118 196 128 146" fill="none" stroke="#3a2230" strokeWidth="8" strokeDasharray="11 13" />
          </>
        ),
      })}
      <circle cx="152" cy="250" r="19" fill="#fff" stroke={INK} strokeWidth="4" />
      <circle cx="149" cy="250" r="10" fill={INK} />
      {P({
        id: 'bouche',
        children: (
          <>
            <circle cx="92" cy="308" r="32" fill="transparent" />
            <path d="M72 296Q104 290 126 312 104 330 84 324z" fill="#5d1c22" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-lion-jaw" d="M72 302Q102 312 128 310 124 342 98 340 76 328 72 302z" fill="#d9785f" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'eventail',
        children: (
          <g transform="translate(236 306)">
            {LION_RAYS.map((r) => (
              <g key={r.a} className="sc-ray" style={css({ '--a': `${r.a}deg`, '--b': `${r.b}deg` })}>
                <path d={`M-15 ${-r.len * 0.52}L0 0L15 ${-r.len * 0.52}Q0 ${-r.len * 0.6}-15 ${-r.len * 0.52}z`} fill="#f7d9c0" fillOpacity="0.75" />
                <path d={`M0 0V${-r.len}`} stroke={INK} strokeWidth="8" strokeLinecap="round" />
                <path d={`M0 0V${-r.len}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
                <circle cy={-r.len * 0.36} r="6" fill="#2f5d8c" />
              </g>
            ))}
            <circle r="17" fill="#b8432c" stroke={INK} strokeWidth="4" />
          </g>
        ),
      })}
    </g>
    <g className="sc-lion-prey" pointerEvents="none">
      <path d="M0 0q20-18 44 0l16-12v24L44 0Q20 18 0 0z" fill="#ffd23f" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="12" cy="-2" r="3" fill={INK} />
    </g>
  </g>
);

const LIONFISH: Schema = {
  title: 'Beau, mais bien armé',
  draw: lion,
  parts: [
    { id: 'epines', name: 'Les épines du dos', x: 330, y: 74, text: 'Il en a treize, longues et rayées. Chacune est couverte d’une peau fine qui cache du venin.', danger: 'La piqûre fait très mal. On ne tend jamais la main. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.' },
    { id: 'dessous', name: 'Les épines cachées', x: 478, y: 372, text: 'Il en a aussi par-dessous : deux sous le ventre et trois près de la queue. Il est protégé de partout.' },
    { id: 'eventail', name: 'Les éventails', x: 300, y: 442, text: 'Ces longues nageoires de côté n’ont pas de venin. Il les ouvre en grand pour barrer la route à ses proies.' },
    { id: 'bouche', name: 'La bouche', x: 44, y: 256, text: 'Elle s’ouvre très vite et aspire la proie d’un seul coup.' },
    { id: 'couleurs', name: 'Les rayures', x: 372, y: 276, text: 'Elles se voient de loin et préviennent les autres : « Attention, je pique ! »' },
    { id: 'antennes', name: 'Les antennes', x: 84, y: 150, text: 'Deux longs brins rayés au-dessus des yeux. Son nom savant, antennata, parle d’elles.' },
  ],
  modes: [
    { id: 'plane', label: 'Il flotte', icon: Waves, water: DAY, text: 'Il nage lentement, nageoires déployées. Il n’a pas besoin de se dépêcher : peu d’animaux osent l’attaquer.' },
    { id: 'coince', label: 'Il chasse', icon: Utensils, water: DUSK, text: 'Il ouvre ses éventails et pousse le petit poisson contre le récif. Plus de sortie… et il l’aspire !' },
    { id: 'pointe', label: 'On l’embête !', icon: TriangleAlert, water: DUSK, text: 'Souvent, il ne fuit pas : il penche son dos et pointe ses épines vers l’intrus. Je garde mes distances.' },
  ],
};

/* ---------- Poissons qui se gonflent ---------- */

interface PufferLook {
  body: string;
  belly: string;
  fin: string;
  spot: string;
  spots: [number, number, number][];
  /** Longues épines couchées qui se dressent. */
  spiny?: boolean;
  title: string;
  skin: Omit<SchemaPart, 'x' | 'y' | 'id'>;
  beakText: string;
  extra: SchemaPart;
  fearText: string;
}

/** Au repos le corps est un ovale (200 × 118) ; gonflé, il devient presque rond (200 × 189). */
const PUFF = 1.6;
const SPIKES = [
  ...Array.from({ length: 22 }, (_, i) => ({ t: 28 + i * 14.6, r: 1 })),
  ...Array.from({ length: 12 }, (_, i) => ({ t: 40 + i * 26, r: 0.72 })),
]
  .filter((s) => s.t < 336 && !(s.r === 1 && s.t > 168 && s.t < 200) && !(s.r < 1 && s.t > 150 && s.t < 235))
  .map(({ t, r }) => {
    const rad = (t * Math.PI) / 180;
    const x = 300 + Math.cos(rad) * 200 * r;
    const y = Math.sin(rad) * 118 * r;
    return { x, y0: 280 + y, y1: 280 + y * PUFF, b: (Math.atan2(y * PUFF, x - 300) * 180) / Math.PI + 90 };
  });

const PUFFERS: Record<string, PufferLook> = {
  'poisson-ballon': {
    body: '#b9ad93',
    belly: '#ece4cf',
    fin: '#8f846c',
    spot: '#1f1d20',
    spots: [[230, 206, 7], [286, 186, 5], [350, 196, 8], [412, 230, 6], [444, 282, 9], [424, 306, 6], [384, 212, 5], [470, 270, 5], [262, 226, 4], [320, 214, 5]],
    title: 'Le ballon à eau',
    skin: { name: 'La peau', text: 'Pas d’écailles comme les autres poissons : sa peau est très élastique. Elle s’étire sans se déchirer.' },
    beakText: 'Quatre grosses dents soudées forment un bec. Il casse les coquilles et les carapaces.',
    extra: { id: 'poison', name: 'Le foie et le poison', x: 446, y: 216, text: 'En violet, son foie. Il contient un poison très puissant. Sa peau et d’autres parties du corps peuvent en contenir aussi.', danger: 'On ne le mange jamais, même bien cuit. Si quelqu’un en a mangé : appeler le 15 tout de suite.' },
    fearText: 'Il avale de l’eau, encore et encore. Le voilà rond et bien trop gros pour la bouche du chasseur ! Se gonfler le fatigue beaucoup.',
  },
  'poisson-porc-epic': {
    body: '#cfb98c',
    belly: '#f3ead2',
    fin: '#a58d5c',
    spot: '#2b2522',
    spots: Array.from({ length: 34 }, (_, i) => [130 + ((i * 0.7549) % 1) * 350, 180 + ((i * 0.5698) % 1) * 130, 4]),
    spiny: true,
    title: 'Le ballon à épines',
    skin: { name: 'Les épines', text: 'Couchées, elles ne gênent pas pour nager. Quand il se gonfle, la peau se tend et toutes les épines se dressent !', danger: 'S’il se gonfle, il a peur : je recule et je ne le touche pas. On ne le mange pas non plus, il peut être toxique.' },
    beakText: 'Deux plaques très dures, une en haut et une en bas. Il croque même les oursins !',
    extra: { id: 'oeil2', name: 'Les grands yeux', x: 212, y: 176, text: 'Ses yeux immenses l’aident à voir quand il y a peu de lumière. Il chasse surtout la nuit.' },
    fearText: 'Il avale de l’eau et ses épines se dressent. Une boule qui pique : personne ne veut l’avaler ! Se gonfler le fatigue beaucoup.',
  },
};

const puffer = (k: PufferLook): Schema['draw'] => (mode, P) => {
  const eye = (
    <>
      <circle cx="172" cy="232" r={k.spiny ? 32 : 24} fill="#fff" stroke={INK} strokeWidth="4" />
      <circle cx="168" cy="232" r={k.spiny ? 19 : 12} fill={INK} />
      <circle cx="161" cy="225" r="5" fill="#fff" />
    </>
  );
  return (
    <g className={`sc-puffer is-${mode}`}>
      {sand}
      {bully}
      <g className="sc-puffer-fish">
        <path className="sc-puff-up" d="M412 204Q420 138 466 140 482 170 456 226z" fill={k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path className="sc-puff-down" d="M412 356Q420 422 466 420 482 390 456 334z" fill={k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path className="sc-tail" d="M536 258L590 222Q604 280 590 338L536 302z" fill={k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        {P({
          id: 'peau',
          children: (
            <>
              <path d="M440 226L542 256V304L440 334z" fill={k.body} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <clipPath id="sc-puffer-clip">
                <ellipse cx="300" cy="280" rx="200" ry="118" />
              </clipPath>
              <g className="sc-balloon">
                <ellipse cx="300" cy="280" rx="200" ry="118" fill={k.body} />
                <g clipPath="url(#sc-puffer-clip)">
                  <path d="M90 300Q300 330 510 296V420H90z" fill={k.belly} />
                  {k.spots.map(([x, y, r]) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={k.spot} />
                  ))}
                </g>
                <ellipse cx="300" cy="280" rx="200" ry="118" fill="none" stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
              </g>
            </>
          ),
        })}
        {P({
          id: 'estomac',
          children: (
            <>
              <circle cx="318" cy="316" r="46" fill="transparent" />
              <g className="sc-stomach">
                <ellipse cx="318" cy="302" rx="132" ry="124" fill="#a9e4f5" stroke="#d0705f" strokeWidth="6" vectorEffect="non-scaling-stroke" />
              </g>
              <path className="sc-pleats" d="M288 290q8 14 0 28M303 282q8 20 0 44M318 280q8 22 0 48M333 282q8 20 0 44M348 290q8 14 0 28" fill="none" stroke="#d0705f" strokeWidth="5" strokeLinecap="round" />
            </>
          ),
        })}
        {!k.spiny && P({ id: 'poison', children: <path d="M376 236q34-22 66 0 10 26-22 34-40 4-44-34z" fill="#8a5bb5" stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}
        {/* Un groupe par zone répétée : une clé React par parent. */}
        {k.spiny && (
          <g>
            {P({
              id: 'peau',
              children: SPIKES.map((s) => (
                <g key={`${s.x}-${s.y0}`} className="sc-spike" style={css({ '--p': `translate(${s.x}px, ${s.y0}px) rotate(${s.y0 < 280 ? 74 : 106}deg)`, '--q': `translate(${s.x}px, ${s.y1}px) rotate(${s.b}deg)` })}>
                  <path d="M-6 3L0-42L6 3z" fill="#fff7df" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
                </g>
              )),
            })}
          </g>
        )}
        {k.spiny ? P({ id: 'oeil2', children: eye }) : eye}
        {P({
          id: 'nageoires',
          children: <path className="sc-fin" d="M214 268q54-26 78 6-10 44-70 30z" fill={k.fin} stroke={INK} strokeWidth="4" strokeLinejoin="round" />,
        })}
        {P({
          id: 'bec',
          children: (
            <>
              <circle cx="92" cy="282" r="36" fill="transparent" />
              <path d="M116 250Q74 254 68 282H116z" fill="#fffdf2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <path className="sc-beak-low" d="M72 286H116L114 314Q78 314 72 286z" fill="#fffdf2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              {!k.spiny && <path d="M90 258V280" stroke={INK} strokeWidth="3" />}
            </>
          ),
        })}
      </g>
      <g className="sc-shell" pointerEvents="none">
        <path d="M-24 14Q-26-18 0-22 26-20 26 12L8 18z" fill="#e58a5a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M-14 8Q-14-10 0-12 14-10 14 4M-4 8Q-4 0 4 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="sc-shards" pointerEvents="none" fill="#e58a5a" stroke={INK} strokeWidth="3" strokeLinejoin="round">
        {[[-26, 0], [-8, 0.12], [12, 0.05], [26, 0.18]].map(([dx, d]) => (
          <path key={dx} d="M-8-6L8-8L4 8z" style={css({ '--dx': `${dx}px`, '--d': `${d}s` })} />
        ))}
      </g>
      <g className="sc-gulps" pointerEvents="none">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} r="8" fill="#d8f7ff" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${i * 0.16}s`, '--y': `${((i * 7) % 5) * 26 - 52}px` })} />
        ))}
      </g>
    </g>
  );
};

const pufferFish = (k: PufferLook): Schema => ({
  title: k.title,
  draw: puffer(k),
  parts: [
    { id: 'estomac', name: 'L’estomac', x: 318, y: 366, text: 'Il est plié comme un accordéon. Rempli d’eau, il devient énorme. Et comme ce poisson n’a pas de côtes, rien ne le bloque !' },
    { id: 'bec', name: 'Le bec', x: 48, y: 330, text: k.beakText },
    { id: 'peau', x: 356, y: 196, ...k.skin },
    { id: 'nageoires', name: 'Les nageoires de côté', x: 250, y: 332, text: 'Petites et rapides, elles le font tourner et même reculer. Mais il nage lentement : il ne peut pas s’enfuir bien loin.' },
    k.extra,
  ],
  modes: [
    { id: 'flotte', label: 'Il nage', icon: Waves, water: DAY, text: 'Tranquille, il est dégonflé. Son estomac est tout plissé dans son ventre. Touche les numéros pour découvrir son corps.' },
    { id: 'croque', label: 'Il mange', icon: Utensils, water: DAY, text: 'Crac ! Son bec brise la coquille. Il mange l’animal qui était caché dedans.' },
    { id: 'gonfle', label: 'Il a peur !', icon: ShieldAlert, water: DUSK, text: k.fearText },
  ],
});

/* ---------- Poisson-coffre ---------- */

const BOX = 'M84 306L128 224Q150 172 206 164L414 172 474 246V304L428 388Q310 414 190 398 116 372 84 306z';
/** Nid d'abeilles : les plaques de la boîte. */
const HEXES = Array.from({ length: 11 }, (_, c) => Array.from({ length: 7 }, (_, r) => ({ x: 92 + c * 39, y: 160 + r * 45 + (c % 2) * 22.5 }))).flat();
const hex = (x: number, y: number) => `M${x - 26} ${y}l13-22.5h26l13 22.5-13 22.5h-26z`;

const box: Schema['draw'] = (mode, P) => (
  <g className={`sc-box is-${mode}`}>
    {sand}
    {P({ id: 'bave', children: <path className="sc-slime" d="M56 308Q90 130 210 132L430 142 506 236 500 320 440 420Q300 446 176 426 80 392 56 308z" fill="#c6e86a" stroke="#8fb83a" strokeWidth="4" strokeDasharray="4 14" strokeLinecap="round" /> })}
    {bully}
    <g className="sc-box-fish">
      {P({
        id: 'queue',
        children: (
          <>
            <path d="M462 240L522 258V296L462 312z" fill="#3b6f94" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-tail" d="M518 258Q566 226 588 236 600 278 588 320 566 328 518 296z" fill="#e8c65a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'nageoires',
        children: (
          <>
            <path className="sc-row-top" d="M366 172Q384 104 428 112 446 144 418 178z" fill="#e8d9a8" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-row-low" d="M376 398Q392 462 434 452 450 420 426 386z" fill="#e8d9a8" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'boite',
        children: (
          <>
            <clipPath id="sc-box-clip">
              <path d={BOX} />
            </clipPath>
            <path d={BOX} fill="#3f7ba6" />
            <g clipPath="url(#sc-box-clip)">
              <path d="M60 140H500V262Q300 230 60 262z" fill="#33343c" />
              <path d="M60 262Q300 230 500 262" fill="none" stroke="#e8a93a" strokeWidth="9" />
              {HEXES.map((h) => (
                <path key={`${h.x}-${h.y}`} d={hex(h.x, h.y)} fill="none" stroke={h.y < 235 ? '#6b6d78' : '#1f4f73'} strokeWidth="3.5" />
              ))}
              {HEXES.map((h) => (
                <circle key={`${h.x}-${h.y}`} cx={h.x} cy={h.y} r={h.y < 235 ? 7 : 5} fill={h.y < 235 ? '#fff' : '#9fd0ea'} />
              ))}
            </g>
            <path d={BOX} fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'trous',
        children: (
          <>
            <circle cx="172" cy="232" r="30" fill="#e8a93a" stroke={INK} strokeWidth="4" />
            <circle className="sc-look" cx="170" cy="232" r="15" fill={INK} />
            <circle className="sc-look" cx="164" cy="226" r="5" fill="#fff" />
            <path d="M232 262q16 26 0 52" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          </>
        ),
      })}
      <g>{P({ id: 'nageoires', children: <path className="sc-fin" d="M252 294q56-24 82 10-20 38-78 20z" fill="#e8d9a8" stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}</g>
      {P({
        id: 'bouche',
        children: (
          <>
            <circle cx="78" cy="312" r="32" fill="transparent" />
            <path d="M98 290Q62 290 56 308 58 332 104 332z" fill="#e7a18c" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="62" cy="312" rx="7" ry="10" fill="#5d1c22" stroke={INK} strokeWidth="3" />
          </>
        ),
      })}
    </g>
    <path d="M-700 474q400-30 680-12 80-6 116 26 30 20 60 30v42H-700z" fill="#f3e3bb" />
    <g className="sc-worm" pointerEvents="none">
      <path d="M20 476q8-16 18-4t18-6 16-2" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
      <path d="M20 476q8-16 18-4t18-6 16-2" fill="none" stroke="#e8748a" strokeWidth="8" strokeLinecap="round" />
    </g>
    <g className="sc-jet" pointerEvents="none">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} r="7" fill="#d8f7ff" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${i * 0.13}s`, '--x': `${((i * 7) % 5) * 7 - 14}px` })} />
      ))}
    </g>
    <g className="sc-puffs" fill="#f7e7bd" pointerEvents="none">
      {[[-8, 26], [30, 34], [64, 28], [90, 20]].map(([x, r]) => (
        <circle key={x} cx={x} cy="466" r={r} />
      ))}
    </g>
  </g>
);

const BOXFISH: Schema = {
  title: 'Le poisson dans sa boîte',
  draw: box,
  parts: [
    { id: 'boite', name: 'La boîte', x: 330, y: 214, text: 'Des plaques dures à six côtés, soudées comme un nid d’abeilles. Cette armure protège tout son corps, mais il ne peut pas se plier.' },
    { id: 'trous', name: 'Les ouvertures', x: 150, y: 168, text: 'La boîte a des trous pour les yeux, la bouche, les branchies et les nageoires. Eux seuls peuvent bouger.' },
    { id: 'bouche', name: 'La bouche', x: 44, y: 262, text: 'Petite et pointue. Il souffle de l’eau avec, pour trouver les animaux cachés dans le sable.' },
    { id: 'nageoires', name: 'Les nageoires', x: 330, y: 352, text: 'Il ne peut pas onduler. Alors il rame avec celles du dos, du ventre et des côtés, comme un petit bateau.' },
    { id: 'queue', name: 'La queue', x: 548, y: 206, text: 'Elle dépasse de la boîte. Elle sert de gouvernail, et de moteur quand il est pressé.' },
    { id: 'bave', name: 'La bave', x: 470, y: 386, text: 'Quand il a très peur, sa peau lâche une bave toxique dans l’eau. Elle est dangereuse pour les autres poissons.', danger: 'On ne le poursuit pas et on ne le touche pas.' },
  ],
  modes: [
    { id: 'rame', label: 'Il nage', icon: Waves, water: DAY, text: 'Son corps reste tout raide : seules ses nageoires battent. Touche les numéros pour découvrir son armure.' },
    { id: 'fouille', label: 'Il cherche', icon: Wind, water: DAY, text: 'Pfff ! Il souffle un jet d’eau sur le sable. Le sable s’envole et un petit ver apparaît : à table !' },
    { id: 'bave', label: 'Il a peur !', icon: ShieldAlert, water: DUSK, text: 'Il ne nage pas assez vite pour fuir. Il lâche sa bave toxique, et le chasseur s’éloigne.' },
  ],
};

export const DEFENSE_FISH: Record<string, Schema> = {
  'poisson-lion': LIONFISH,
  ...Object.fromEntries(Object.entries(PUFFERS).map(([id, look]) => [id, pufferFish(look)])),
  'poisson-coffre': BOXFISH,
};
