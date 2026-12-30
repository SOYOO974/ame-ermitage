// Schémas des oiseaux : quatre oiseaux de mer (un dessin commun en vol, tête à gauche, une entrée par espèce dans SEABIRDS), et le héron strié.
import type { CSSProperties, ReactNode } from 'react';
import { Bug, Egg, Eye, Fish, Heart, House, Lightbulb, Moon, Music, Smile, Utensils, Waves } from 'lucide-react';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const SKY: [string, string] = ['#a9def0', '#e6f6fa'];
const SEA: [string, string] = ['#5cc4da', '#0f6f94'];
const NIGHT: [string, string] = ['#0b2347', '#2b4a78'];
const INK = '#06324a';

/** Un trait épais cerné d'encre : pattes, plumes, os. */
const limb = (d: string, w: number, color: string) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
/** Sans zone à toucher : pour le deuxième oiseau. */
const PLAIN: PartBox = ({ id, children }) => <g key={id}>{children}</g>;
const waves = (y: number) => `M-900 ${y}${'q50-14 100 0t100 0'.repeat(12)}`;

/* ---------- Décors ---------- */

const sea = (
  <g pointerEvents="none">
    <path d={`${waves(468)}V1200H-900z`} fill="#1c93b0" />
    <path d={waves(468)} fill="none" stroke="#fff" strokeWidth="7" strokeOpacity="0.85" />
  </g>
);
const night = (
  <g fill="#fff3b8" pointerEvents="none">
    <path d="M520 40a44 44 0 1 0 44 60 38 38 0 0 1-44-60z" />
    {[[40, 40], [120, 24], [250, 34], [400, 70], [30, 170], [570, 200], [80, 350], [540, 360], [430, 24]].map(([x, y], i) => (
      <circle key={x} className="sc-ois-twinkle" cx={x} cy={y} r="5" style={css({ '--d': `${-i * 0.6}s` })} />
    ))}
  </g>
);
const peaks = <path d="M-900 640V470L-300 420-120 470 0 430 90 480 190 420 270 474 360 436 460 486 600 440 760 500 1500 440V1200H-900z" fill="#1d4a6b" stroke={INK} strokeWidth="5" pointerEvents="none" />;
const town = (
  <g pointerEvents="none">
    <rect x="-900" y="508" width="2400" height="700" fill="#3a3f55" />
    {[[-40, 90], [40, 130], [120, 80], [430, 110], [510, 150], [590, 90]].map(([x, h]) => (
      <g key={x}>
        <rect x={x} y={510 - h} width="64" height={h} fill="#2b2f45" stroke={INK} strokeWidth="5" />
        {[0, 1, 2].map((i) => (30 + i * 36 < h ? <path key={i} d={`M${x + 12} ${510 - h + 20 + i * 36}h14v14h-14zM${x + 38} ${510 - h + 20 + i * 36}h14v14h-14z`} fill="#ffd23f" /> : null))}
      </g>
    ))}
    {[220, 390].map((x) => (
      <g key={x}>
        <path d={`M${x} 402L${x - 78} 510H${x + 78}z`} fill="#ffe98a" fillOpacity="0.45" />
        <path d={`M${x} 510V400`} stroke={INK} strokeWidth="9" />
        <circle className="sc-ois-lamp" cx={x} cy="396" r="17" fill="#fff3b8" stroke={INK} strokeWidth="5" />
      </g>
    ))}
  </g>
);
const chick = (fluff: string, bill: string) => (
  <g className="sc-ois-chick">
    <path d="M104 470Q92 424 126 406 128 372 158 372 188 374 188 406 214 430 202 470z" fill={fluff} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M186 388l28 8-28 10z" fill={bill} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <circle cx="170" cy="392" r="6" fill={INK} />
    <path d="M122 440l8 10M146 430l8 10M168 446l8 10" stroke={INK} strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
  </g>
);
const cavity = (
  <>
    <path d="M-900 260Q-200 240 60 280 210 270 290 330 330 400 320 480 360 540 350 1200H-900z" fill="#7d7468" stroke={INK} strokeWidth="5" />
    <path d="M0 330l60-14M210 316l40 26M20 520l70 14M250 520l50-10M-120 420l60 20" stroke="#5f574c" strokeWidth="10" strokeLinecap="round" />
    <path d="M56 474Q50 350 160 340 270 350 268 474z" fill="#3b342b" stroke={INK} strokeWidth="5" />
  </>
);
const burrow = (
  <>
    <path d="M-900 290Q-200 270 60 300 260 300 420 420 520 470 1500 480V1200H-900z" fill="#7a5a3c" stroke={INK} strokeWidth="5" />
    <path d="M-900 290Q-200 270 60 300 260 300 420 420 520 470 1500 480" fill="none" stroke="#4fae6b" strokeWidth="16" />
    <path d="M60 474Q50 366 150 362 250 366 300 410L396 402 436 432 330 476z" fill="#33261a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
  </>
);
const ledge = (
  <>
    <path d="M-900 470Q-100 450 330 474 380 520 360 1200H-900z" fill="#7d7468" stroke={INK} strokeWidth="5" />
    <path d="M52 470L250 452M60 452L262 474M44 462H268M80 440L236 478M92 478L240 438" stroke={INK} strokeWidth="13" strokeLinecap="round" />
    <path d="M52 470L250 452M60 452L262 474M44 462H268M80 440L236 478M92 478L240 438" stroke="#b08a58" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="156" cy="424" rx="28" ry="22" fill="#f4e6cf" stroke={INK} strokeWidth="5" />
    <path d="M144 418h2M160 412h2M168 426h2M150 432h2" stroke="#a65f34" strokeWidth="7" strokeLinecap="round" />
  </>
);

/* ---------- Oiseaux de mer ---------- */

interface SeabirdLook {
  title: string;
  /** Dessus, ventre, dessous de l'aile. */
  top: string;
  under: string;
  wing: string;
  bill: ReactNode;
  tail: ReactNode;
  feet: string;
  headMarks?: ReactNode;
  wingMarks?: ReactNode;
  scenes: Record<string, ReactNode>;
  parts: SchemaPart[];
  modes: [SchemaMode, SchemaMode, SchemaMode];
}
const WING = 'M212 250Q222 168 290 116 380 56 540 34 462 94 424 150 396 214 356 268 290 290 212 250z';
const BONES = 'M252 246L324 200 306 130 430 78';

const seabird = (look: SeabirdLook, P: PartBox) => (
  <>
    <g className="sc-ois-far" pointerEvents="none">
      <path d={WING} fill={look.wing} stroke={INK} strokeWidth="6" strokeLinejoin="round" transform="translate(440 38) scale(-0.78 0.86)" />
    </g>
    {P({ id: 'queue', children: look.tail })}
    {P({
      id: 'pattes',
      children: (
        <>
          {limb('M344 334L394 362', 8, look.feet)}
          <path d="M386 352L444 346 434 366 446 386 388 372z" fill={look.feet} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        </>
      ),
    })}
    {P({
      id: 'plumes',
      children: (
        <>
          <path d="M140 232Q210 216 280 230 380 246 470 288 410 348 300 348 200 346 144 306z" fill={look.top} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M150 292Q230 300 320 306 400 306 458 292 400 344 300 344 200 342 150 304z" fill={look.under} />
          <path d="M224 322q12 8 24 0M268 328q12 8 24 0M312 326q12 8 24 0M356 318q12 6 22-2" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="5" strokeLinecap="round" />
        </>
      ),
    })}
    <g className="sc-ois-head">
      {P({ id: 'bec', children: look.bill })}
      <g pointerEvents="none">
        <ellipse cx="156" cy="262" rx="54" ry="47" fill={look.top} stroke={INK} strokeWidth="5" />
        <path d="M108 274Q150 288 204 280 190 306 156 306 122 304 108 274z" fill={look.under} />
        {look.headMarks}
        <circle cx="136" cy="264" r="10" fill={INK} stroke="#fff" strokeWidth="3" />
        <circle cx="133" cy="261" r="3" fill="#fff" />
      </g>
      {P({
        id: 'sel',
        children: (
          <>
            <path d="M120 240Q138 218 168 228 176 240 162 246 140 240 126 250 116 250 120 240z" fill="#f59ab0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-ois-drop" d="M60 292q-8 12 0 17 8-5 0-17z" fill="#fff" stroke={INK} strokeWidth="3" />
          </>
        ),
      })}
    </g>
    {P({
      id: 'ailes',
      children: (
        <g className="sc-ois-wing">
          <path d={WING} fill={look.wing} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          {look.wingMarks}
          <path d="M392 196l-22-30M420 150l-30-28M462 100l-32-18" stroke={INK} strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
          <path d={BONES} fill="none" stroke={INK} strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
          <path d={BONES} fill="none" stroke="#ffe9dc" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
          {limb(BONES, 7, '#fff')}
          {[[324, 200], [306, 130]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#fff" stroke={INK} strokeWidth="4" />)}
        </g>
      ),
    })}
  </>
);

const flyer =
  (look: SeabirdLook): Schema['draw'] =>
  (mode, P) => (
    <g className={`sc-ois is-${mode}`}>
      {look.scenes[mode]}
      {(mode === 'parade' || mode === 'salue') && <g className="sc-ois-mate" pointerEvents="none">{seabird(look, PLAIN)}</g>}
      <g className="sc-ois-body">{seabird(look, P)}</g>
      {mode === 'plonge' && (
        <>
          {sea}
          <g className="sc-ois-splash" pointerEvents="none">
            <path d="M176 470q-24-30-10-70M212 466q-8-44 8-90M250 470q20-30 14-66" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
          </g>
        </>
      )}
    </g>
  );

const tubeBill = (color: string) => (
  <>
    <path d="M116 252L72 254Q46 256 42 290 58 276 74 278L118 284z" fill={color} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M112 252H76Q66 252 66 243 66 235 76 235H116z" fill={color} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
    <ellipse cx="69" cy="243" rx="4" ry="6" fill="#fff" />
  </>
);
const shortTail = (color: string) => <path d="M424 270L516 274 530 298 508 322 428 318z" fill={color} stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
const bubbles = (
  <g fill="#fff" fillOpacity="0.75" pointerEvents="none">
    {[[210, 0], [300, 1.2], [390, 0.5], [470, 1.9], [150, 2.4]].map(([x, d]) => (
      <circle key={x} className="sc-ois-bubble" cx={x} cy="420" r="9" style={css({ '--d': `${-d}s` })} />
    ))}
  </g>
);
const smallFish = (x: number, y: number, k: number) => (
  <g key={x} transform={`translate(${x} ${y})`}>
    <g className="sc-ois-leap" style={css({ '--d': `${-k * 0.5}s` })}>
      <path d="M-26 0Q-6-15 14 0L28-11V11L14 0Q-6 15-26 0z" fill="#dfeaf0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="-14" cy="-2" r="2.5" fill={INK} />
    </g>
  </g>
);

const SALT: SchemaPart = { id: 'sel', name: 'La glande à sel', x: 176, y: 204, text: 'Il peut boire l’eau de mer ! Cette glande, au-dessus de l’œil, retire le sel en trop. Il ressort en gouttes salées, par les narines.' };
const wings = (text: string): SchemaPart => ({ id: 'ailes', name: 'Les ailes', x: 372, y: 142, text });
const LIGHTS: SchemaMode = {
  id: 'lumieres',
  label: 'Les lumières',
  icon: Lightbulb,
  water: NIGHT,
  text: 'Les lampes l’attirent et il tombe. Au sol, il a du mal à repartir. J’éteins les lumières inutiles. Si j’en trouve un, je préviens vite un adulte : il appelle la SEOR.',
};

const SEABIRDS: Record<string, SeabirdLook> = {
  'paille-en-queue': {
    title: 'Le plongeur aux longues plumes',
    top: '#ffffff',
    under: '#f1f5f8',
    wing: '#ffffff',
    feet: '#3a3f4d',
    bill: (
      <>
        <path d="M118 244Q74 244 38 276 76 290 120 284z" fill="#f2c230" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        <path d="M44 276l12-4 6 5 7-6 7 5 7-6 7 5 7-6 12 4" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </>
    ),
    tail: (
      <>
        <g className="sc-ois-streamer">
          <path d="M456 290Q540 290 600 380" stroke="transparent" strokeWidth="34" fill="none" />
          {limb('M452 286Q540 280 606 356', 7, '#fff')}
          {limb('M450 298Q524 306 578 398', 7, '#fff')}
        </g>
        <path d="M424 268L500 276 508 298 488 318 428 316z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </>
    ),
    headMarks: <path d="M112 262Q140 244 184 258 168 268 150 272 124 278 112 262z" fill="#2b2f3a" />,
    wingMarks: <path d="M238 262Q300 262 348 236L364 250Q300 292 238 262zM446 72L530 40 466 90z" fill="#2b2f3a" />,
    scenes: {
      parade: null,
      nid: (
        <g pointerEvents="none">
          {cavity}
          {chick('#e9e6df', '#8a8f9c')}
        </g>
      ),
    },
    parts: [
      { id: 'bec', name: 'Le bec', x: 52, y: 322, text: 'Jaune et pointu, avec des bords en petites dents. Un poisson glissant ne s’échappe pas.' },
      SALT,
      wings('Dedans, il y a des os, comme dans notre bras : on voit le coude et le poignet. Il peut voler très loin au-dessus de l’océan.'),
      { id: 'plumes', name: 'Les plumes blanches', x: 300, y: 312, text: 'Il les graisse avec son bec. Ainsi, l’eau glisse dessus et il reste au sec.' },
      { id: 'pattes', name: 'Les pattes', x: 420, y: 408, text: 'Palmées, mais toutes petites et placées loin en arrière. À terre, il ne sait presque pas marcher !' },
      { id: 'queue', name: 'Les pailles', x: 544, y: 254, text: 'Deux plumes très longues, qui lui donnent son nom. Elles servent surtout à séduire. Les jeunes n’en ont pas encore.' },
    ],
    modes: [
      { id: 'plonge', label: 'Il pêche', icon: Utensils, water: SKY, text: 'Il repère un poisson de haut, ferme ses ailes et plouf ! Il ressort aussitôt et repart en volant.' },
      { id: 'parade', label: 'Ils dansent', icon: Heart, water: SKY, text: 'Le couple vole ensemble, l’un au-dessus de l’autre. Celui du dessus baisse sa longue queue et touche parfois l’autre.' },
      { id: 'nid', label: 'Le petit', icon: Egg, water: SKY, text: 'Un seul œuf, posé dans un creux de falaise. Les parents le couvent chacun leur tour, pendant environ 40 jours.' },
    ],
  },
  'petrel-de-barau': {
    title: 'Le voyageur de la nuit',
    top: '#59626f',
    under: '#ffffff',
    wing: '#7b8593',
    feet: '#f2b3ac',
    bill: tubeBill('#3a3f4d'),
    tail: shortTail('#59626f'),
    headMarks: <path d="M104 268Q100 232 128 220 140 230 124 250 118 262 122 278z" fill="#fff" />,
    wingMarks: <path d="M226 236Q250 170 300 128 400 72 520 42 440 92 410 124 340 190 300 262z" fill="#454d5a" fillOpacity="0.5" />,
    scenes: {
      retour: (
        <>
          {night}
          {peaks}
        </>
      ),
      lumieres: (
        <>
          {night}
          {town}
        </>
      ),
      terrier: (
        <g pointerEvents="none">
          {night}
          {burrow}
          {chick('#8a8f9c', '#3a3f4d')}
        </g>
      ),
    },
    parts: [
      { id: 'bec', name: 'Le bec à tube', x: 40, y: 326, text: 'Ses narines sont dans un petit tube, sur le bec. Il a un très bon odorat, ce qui est plutôt rare chez les oiseaux.' },
      SALT,
      wings('Longues et étroites, avec un coude et un poignet comme notre bras. Il plane sur le vent et se fatigue très peu.'),
      { id: 'plumes', name: 'Les couleurs', x: 300, y: 318, text: 'Sombre dessus, blanc dessous. Vu d’en haut, il se confond avec la mer ; vu d’en bas, avec le ciel.' },
      { id: 'pattes', name: 'Les pattes', x: 420, y: 408, text: 'Palmées pour nager. Elles servent aussi à creuser le terrier. Mais pour marcher, elles sont trop faibles.' },
      { id: 'queue', name: 'La queue', x: 548, y: 268, text: 'Courte. Elle l’aide à tourner et à freiner, comme le gouvernail d’un bateau.' },
    ],
    modes: [
      { id: 'retour', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Le jour, il pêche loin en mer. La nuit, il remonte vers les hautes montagnes pour nourrir son petit.' },
      { ...LIGHTS, text: 'En avril, les jeunes s’envolent et suivent la lune et les étoiles. Les lampes les trompent, et ils tombent. J’éteins les lumières inutiles. Si j’en trouve un, je préviens vite un adulte : il appelle la SEOR.' },
      { id: 'terrier', label: 'Le terrier', icon: House, water: NIGHT, text: 'Un tunnel creusé dans la terre, à plus de 2 000 mètres d’altitude. Au fond, un seul œuf par an, puis un petit tout en duvet.' },
    ],
  },
  'puffin-tropical': {
    title: 'L’oiseau qui vole sous l’eau',
    top: '#33343b',
    under: '#ffffff',
    wing: '#4b4d57',
    feet: '#d9a9b4',
    bill: tubeBill('#5f6573'),
    tail: shortTail('#33343b'),
    wingMarks: <path d="M252 262Q330 244 392 170 380 214 350 262 300 280 252 262z" fill="#e9edf2" />,
    scenes: {
      nage: (
        <>
          {bubbles}
          <g className="sc-ois-prey" pointerEvents="none">{[[0, 330, 0], [40, 420, 1], [-60, 392, 2]].map(([x, y, k]) => smallFish(x, y, k))}</g>
        </>
      ),
      cri: (
        <>
          {night}
          {peaks}
          <g className="sc-ois-sound" fill="none" stroke="#ffd23f" strokeWidth="9" strokeLinecap="round" pointerEvents="none">
            {['M28 250Q8 272 22 300', 'M4 230Q-26 270-6 320', 'M-22 210Q-62 270-34 340'].map((d, i) => <path key={d} d={d} style={css({ '--d': `${i * 0.25}s` })} />)}
          </g>
        </>
      ),
      lumieres: (
        <>
          {night}
          {town}
        </>
      ),
    },
    parts: [
      { id: 'bec', name: 'Le bec à tube', x: 44, y: 326, text: 'Ses narines s’ouvrent dans un petit tube. Le bout du bec est crochu : parfait pour tenir un poisson.' },
      SALT,
      wings('Il s’en sert deux fois : pour voler dans l’air, et pour nager sous l’eau, comme avec des rames.'),
      { id: 'plumes', name: 'Les couleurs', x: 300, y: 318, text: 'Noir dessus, blanc dessous. C’est un bon camouflage, dans l’eau comme dans le ciel.' },
      { id: 'pattes', name: 'Les pattes', x: 420, y: 408, text: 'Palmées et placées loin en arrière. Pratique dans l’eau, mais à terre, il se traîne sur le ventre.' },
      { id: 'queue', name: 'La queue', x: 548, y: 268, text: 'Courte et arrondie. Elle l’aide à se diriger.' },
    ],
    modes: [
      { id: 'nage', label: 'Sous l’eau', icon: Waves, water: SEA, text: 'Il plonge et bat des ailes sous l’eau pour poursuivre les petits poissons et les calmars.' },
      { id: 'cri', label: 'Son cri', icon: Music, water: NIGHT, text: 'La nuit, il rentre au nid et pousse un drôle de cri. Dans une ravine, on peut se demander qui pleure !' },
      LIGHTS,
    ],
  },
  'noddi-brun': {
    title: 'L’oiseau qui dit oui',
    top: '#5b4334',
    under: '#5b4334',
    wing: '#6d5140',
    feet: '#2b2f3a',
    bill: <path d="M118 250Q74 254 24 284 76 290 120 282z" fill="#2b2f3a" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />,
    tail: <path d="M420 264L560 282 546 302 562 322 424 320z" fill="#4a3529" stroke={INK} strokeWidth="5" strokeLinejoin="round" />,
    headMarks: <path d="M104 256Q112 216 158 216 192 220 204 240 160 238 104 256z" fill="#e6dfd6" />,
    scenes: {
      peche: (
        <>
          {sea}
          <g className="sc-ois-tuna" fill="#0d4a63" pointerEvents="none">
            <path d="M60 536q80-44 170-6l36-22-8 28 8 28-36-20q-90 34-170-8z" />
            <path d="M330 548q80-44 170-6l36-22-8 28 8 28-36-20q-90 34-170-8z" />
          </g>
          <g pointerEvents="none">{[[60, 470, 0], [140, 476, 1], [220, 470, 2]].map(([x, y, k]) => smallFish(x, y, k))}</g>
        </>
      ),
      salue: <path d="M-900 440Q-100 420 300 436T1500 430V1200H-900z" fill="#7d7468" stroke={INK} strokeWidth="5" pointerEvents="none" />,
      oeuf: <g pointerEvents="none">{ledge}</g>,
    },
    parts: [
      { id: 'bec', name: 'Le bec', x: 52, y: 322, text: 'Long, fin et pointu. Il cueille les petits poissons à la surface, sans presque se mouiller.' },
      SALT,
      wings('Longues et pointues, avec un coude et un poignet comme notre bras. Il vole vite, juste au-dessus des vagues.'),
      { id: 'plumes', name: 'Les couleurs', x: 300, y: 312, text: 'Beaucoup d’oiseaux de sa famille sont blancs avec un bonnet noir. Lui, c’est l’inverse : tout brun, avec un bonnet clair !' },
      { id: 'pattes', name: 'Les pattes', x: 420, y: 412, text: 'Palmées. Parfois, il tapote l’eau avec ses pattes en faisant du surplace.' },
      { id: 'queue', name: 'La queue', x: 572, y: 262, text: 'Longue, en forme de coin. Elle permet de le reconnaître de loin.' },
    ],
    modes: [
      { id: 'peche', label: 'Il pêche', icon: Fish, water: SKY, text: 'Des thons chassent sous l’eau et font monter les petits poissons. Le noddi n’a plus qu’à se servir. Il ne plonge pas profond.' },
      { id: 'salue', label: 'Il salue', icon: Smile, water: SKY, text: 'Pour plaire à l’autre, chacun hoche la tête : oui, oui, oui ! C’est ce geste qui lui a donné son nom.' },
      { id: 'oeuf', label: 'L’œuf', icon: Egg, water: SKY, text: 'Un seul œuf par saison, sur quelques brindilles, sur un rocher ou dans un arbre. Les deux parents le couvent.' },
    ],
  },
};

/* ---------- Héron strié ---------- */

const NECK = 'M330 262Q246 268 262 214 274 170 214 156';
const heronHead = (P: PartBox) => (
  <>
    {P({ id: 'bec', children: <path d="M176 138L44 172 178 178z" fill="#3a3f4d" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
    <path d="M160 156Q164 118 210 116 252 122 252 156 246 190 204 190 166 186 160 156z" fill="#a9b3ae" stroke={INK} strokeWidth="5" pointerEvents="none" />
    {P({
      id: 'calotte',
      children: (
        <>
          <path className="sc-her-crest" d="M226 124Q250 126 262 146L316 176 296 178 318 196 242 168z" fill="#22343c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M162 142Q172 112 212 112 244 116 256 144 256 162 246 170 206 138 162 142z" fill="#22343c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </>
      ),
    })}
    {P({
      id: 'oeil',
      children: (
        <>
          <circle cx="188" cy="158" r="15" fill="#fbd679" stroke={INK} strokeWidth="4.5" />
          <circle cx="185" cy="160" r="6.5" fill={INK} />
        </>
      ),
    })}
  </>
);

const heron: Schema['draw'] = (mode, P) => (
  <g className={`sc-her is-${mode}`}>
    <path d={`${waves(452)}V1200H-900z`} fill="#4fb9cf" pointerEvents="none" />
    <path d={waves(452)} fill="none" stroke="#fff" strokeWidth="6" strokeOpacity="0.8" pointerEvents="none" />
    <path d="M262 1200Q230 520 290 470 360 446 460 456 700 440 1500 460V1200z" fill="#7d7468" stroke={INK} strokeWidth="5" pointerEvents="none" />
    <path d="M320 500l50-12M430 520h60M520 486l50 8" stroke="#5f574c" strokeWidth="9" strokeLinecap="round" pointerEvents="none" />
    <g className="sc-her-fish" pointerEvents="none">
      <path d="M-34 0Q-8-20 18 0L36-14V14L18 0Q-8 20-34 0z" fill="#f2b632" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      <circle cx="-18" cy="-3" r="3.5" fill={INK} />
    </g>
    <g className="sc-her-bug" pointerEvents="none">
      <ellipse rx="12" ry="8" fill="#6b4a12" stroke={INK} strokeWidth="3.5" />
      <path d="M-4-6q-10-14-16-8M4-6q10-14 16-8M-8 6l-6 8M8 6l6 8" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    </g>
    <g className="sc-her-ring" fill="none" stroke="#fff" strokeWidth="5" pointerEvents="none">
      <ellipse cx="96" cy="458" rx="34" ry="9" />
      <ellipse cx="96" cy="458" rx="60" ry="16" />
    </g>
    <g className="sc-her-body">
      {P({
        id: 'pattes',
        children: (
          <>
            {limb('M378 354L366 404 382 464M382 464L336 470M382 464L424 472M382 464L356 482', 9, '#f2c230')}
            {limb('M420 350L426 402 444 462M444 462L400 466M444 462L486 470M444 462L426 480', 9, '#f2c230')}
          </>
        ),
      })}
      <g pointerEvents="none">
        <path d="M280 270Q292 226 362 226 450 232 520 300L566 346 502 344Q440 384 372 374 292 352 280 270z" fill="#a9b3ae" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
      {P({
        id: 'ailes',
        children: (
          <g className="sc-her-wing">
            <path d="M330 256Q400 226 466 274L546 336Q470 352 402 338 340 314 330 256z" fill="#4d6f66" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M356 278q20 18 46 14M384 304q22 14 48 8M420 326q24 8 48 2M400 270q22 12 42 8M440 298q20 10 40 6" fill="none" stroke="#e9e2b8" strokeWidth="5" strokeLinecap="round" />
          </g>
        ),
      })}
      <g className="sc-her-coiled">
        {P({
          id: 'cou',
          children: (
            <>
              {limb(NECK, 46, '#c3cbc4')}
              <path d={NECK} fill="none" stroke="#ffe9dc" strokeWidth="28" strokeLinecap="round" />
              <path d={NECK} fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" strokeDasharray="1 20" />
              <path d={NECK} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeDasharray="1 20" />
            </>
          ),
        })}
        {heronHead(P)}
      </g>
      <g className="sc-her-strike" pointerEvents="none">
        {limb('M330 268Q270 300 216 368', 40, '#c3cbc4')}
        <g transform="translate(6 222) rotate(-28 200 160)">{heronHead(PLAIN)}</g>
      </g>
    </g>
  </g>
);

const HERON: Schema = {
  title: 'Le pêcheur au cou-ressort',
  draw: heron,
  parts: [
    { id: 'bec', name: 'Le bec', x: 82, y: 204, text: 'Long et pointu comme un poignard. Il attrape les petits poissons et les crabes.' },
    { id: 'oeil', name: 'Les yeux', x: 138, y: 112, text: 'Il surveille l’eau sans bouger. Il doit viser juste : dans l’eau, le poisson n’est pas exactement là où on le voit !' },
    { id: 'calotte', name: 'La huppe', x: 296, y: 128, text: 'Des plumes sombres sur la tête. Quand il s’inquiète, il les dresse.' },
    { id: 'cou', name: 'Le cou', x: 246, y: 262, text: 'Il a l’air court, mais il est replié en S. Beaucoup de petits os lui permettent de se détendre d’un coup, comme un ressort.' },
    { id: 'ailes', name: 'Les ailes', x: 440, y: 246, text: 'Gris-vert, avec un bord clair autour des plumes. Entre les branches, on ne le voit presque pas.' },
    { id: 'pattes', name: 'Les pattes', x: 478, y: 412, text: 'Fines, avec de longs doigts. Il s’agrippe aux rochers et aux branches, juste au-dessus de l’eau.' },
  ],
  modes: [
    { id: 'guette', label: 'Il guette', icon: Eye, water: SKY, text: 'Il reste immobile, longtemps, le cou replié. Un poisson passe… tchac ! Le cou se détend et le bec frappe.' },
    { id: 'appat', label: 'Sa ruse', icon: Bug, water: SKY, text: 'Parfois, il pose un insecte sur l’eau et attend. Le poisson vient voir. Un oiseau qui pêche avec un appât !' },
    { id: 'alerte', label: 'On approche', icon: Waves, water: SKY, text: 'Il dresse sa huppe, puis il s’envole. Sa pêche est perdue. Je reste loin et je l’observe sans bruit.' },
  ],
};

export const BIRDS: Record<string, Schema> = {
  ...Object.fromEntries(Object.entries(SEABIRDS).map(([id, look]) => [id, { title: look.title, parts: look.parts, modes: look.modes, draw: flyer(look) }])),
  'heron-strie': HERON,
};
