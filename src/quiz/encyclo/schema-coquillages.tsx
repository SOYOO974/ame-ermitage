// Schémas des grands coquillages vivants : triton géant, lambis, porcelaine. Vus de côté, la tête à gauche.
import type { CSSProperties } from 'react';
import { Egg, Footprints, Hand, Moon, Search, ShieldAlert, Sprout, Utensils } from 'lucide-react';
import type { Schema } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const INK = '#06324a';

/** Un trait épais cerné d'encre : tentacules, siphon, trompe. */
const limb = (d: string, w: number, color: string) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
const sand = <path d="M-700 500q350 20 700 4 150-14 300-2t300-4q350-16 700 0v400H-700z" fill="#f3e3bb" pointerEvents="none" />;
const weeds = (xs: number[]) => (
  <g stroke="#b8475f" strokeWidth="7" strokeLinecap="round" fill="none">
    {xs.map((x) => (
      <path key={x} d={`M${x} 506q-8-18 0-36M${x + 12} 506q8-16 4-42M${x + 24} 506q10-12 8-28`} />
    ))}
  </g>
);

/* ---------- Triton géant ---------- */

const triton: Schema['draw'] = (mode, P) => (
  <g className={`sc-tri is-${mode}`}>
    {sand}
    <g className="sc-tri-eggs" pointerEvents="none">
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${-14 + i * 11} ${508 - (i % 2) * 5}q-9-22 0-40 9-10 15 0 8 18-1 40z`} fill="#fffaf0" stroke={INK} strokeWidth="3" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} className="sc-tri-larva" cx={6 + ((i * 47) % 124)} cy="462" r="5" fill="#fff3b8" stroke={INK} strokeWidth="2" style={css({ '--d': `${-i * 0.8}s`, '--x': `${((i * 61) % 120) - 50}px` })} />
      ))}
    </g>
    <g className="sc-tri-star" pointerEvents="none">
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 27.7})`}>
          <path d="M-11-26L-7-66Q0-76 7-66L11-26z" fill="#7c6a94" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M-6-52l-10-8M6-52l10-8M-7-38l-10-6M7-38l10-6" stroke="#f08a4b" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <circle r="32" fill="#7c6a94" stroke={INK} strokeWidth="4" />
      <path d="M-14-8l-4-14M10-12l6-12M-4 8v-14M16 8l10-8M-18 12l-10-4M4 20l2-12" stroke="#f08a4b" strokeWidth="4.5" strokeLinecap="round" />
    </g>
    <g className="sc-tri-body">
      <g className="sc-tri-soft">
        {P({
          id: 'pied',
          children: (
            <>
              <path d="M150 392Q96 424 82 480 78 508 106 510H440Q500 508 474 482 440 440 350 396z" fill="#f0c978" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M150 456h30M204 484h38M262 462h34M320 488h36M352 454h26M122 492h30" stroke="#8a5a2c" strokeWidth="9" strokeLinecap="round" />
            </>
          ),
        })}
        {P({
          id: 'trompe',
          children: (
            <g className="sc-tri-trunk">
              {limb('M140 446Q100 442 66 456', 22, '#f3a68c')}
              <path d="M58 444l-9 5 7 4-9 5 7 4-7 6 13 2z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
            </g>
          ),
        })}
        <g className="sc-tri-feel" pointerEvents="none">
          {[['M142 414Q104 402 66 408', 0], ['M152 400Q118 380 82 376', 1]].map(([d]) => (
            <g key={d}>
              {limb(d as string, 11, '#f7d878')}
              <path d={d as string} fill="none" stroke={INK} strokeWidth="11" strokeDasharray="8 17" strokeDashoffset="-10" />
            </g>
          ))}
          <circle cx="146" cy="408" r="9" fill={INK} stroke="#fff" strokeWidth="3" />
        </g>
        {P({
          id: 'siphon',
          children: (
            <g className="sc-tri-siphon">
              {limb('M168 384Q134 340 118 284', 20, '#f7e2b0')}
              <ellipse cx="116" cy="278" rx="10" ry="6" fill={INK} transform="rotate(-16 116 278)" />
            </g>
          ),
        })}
      </g>
      {P({
        id: 'coquille',
        children: (
          <>
            <path d="M148 404Q116 300 214 246 268 214 318 214 330 184 390 180 404 152 448 152 462 130 500 128 520 110 566 102 558 150 528 170 530 204 490 222 488 264 436 284 428 346 356 384 260 446 148 404z" fill="#f8e6c8" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M318 214Q376 292 356 384M390 180Q440 224 436 284M448 152Q488 182 490 222M500 128Q526 144 528 170" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <g fill="none" stroke="#a65f34" strokeWidth="9" strokeLinecap="round">
              <path d="M176 290q12-14 26-18M160 330q8-14 18-20M158 372q4-12 12-18M226 254q14-8 30-10M270 236q12-4 26-4M338 226q12 12 18 30M374 262q8 16 8 36M384 322q0 16-6 32M352 200q16-6 28-4M404 200q14 10 20 26M452 238q2 14-6 28M418 176q14-6 24-6M462 172q12 10 16 22M494 146q12 4 16 14M534 122l12-4" />
            </g>
          </>
        ),
      })}
      <path d="M204 366Q196 306 248 272 306 250 334 292 344 350 300 380 236 400 204 366z" fill="#ffe9dc" stroke={INK} strokeWidth="4" pointerEvents="none" />
      {P({
        id: 'salive',
        children: (
          <>
            <path d="M204 366Q196 306 248 272 306 250 334 292 344 350 300 380 236 400 204 366z" fill="transparent" />
            {limb('M286 326Q240 332 216 376', 8, '#a9c93f')}
            <path d="M266 300Q276 272 302 280 326 290 320 318 312 348 284 344 258 332 266 300z" fill="#8fb02c" stroke={INK} strokeWidth="4" />
            <path d="M278 304q10-12 22-8M282 322q12-8 26-4" fill="none" stroke="#d8ec8a" strokeWidth="5" strokeLinecap="round" />
          </>
        ),
      })}
      <g className="sc-tri-mouth" pointerEvents="none">
        <ellipse cx="196" cy="378" rx="58" ry="34" fill="#e8823c" stroke={INK} strokeWidth="5" transform="rotate(-24 196 378)" />
      </g>
      {P({
        id: 'porte',
        children: (
          <g className="sc-tri-door">
            <ellipse cx="426" cy="462" rx="46" ry="22" fill="#6b4024" stroke={INK} strokeWidth="5" transform="rotate(20 426 462)" />
            <path d="M400 452q24-8 52 14M412 466q14-4 28 6" fill="none" stroke="#b07a4c" strokeWidth="4" strokeLinecap="round" />
          </g>
        ),
      })}
    </g>
  </g>
);

const TRITON: Schema = {
  title: 'Le chasseur d’étoiles',
  draw: triton,
  parts: [
    { id: 'siphon', name: 'Le siphon', x: 92, y: 306, text: 'Ce tube aspire l’eau. Le triton y sent l’odeur des étoiles de mer et les suit à la trace.' },
    { id: 'trompe', name: 'La trompe', x: 40, y: 500, text: 'Au bout, il a une langue-râpe : la radula, couverte de petites dents. Elle perce la peau dure de l’étoile.' },
    { id: 'salive', name: 'La salive', x: 240, y: 306, text: 'Elle se prépare ici. Elle coule dans la plaie et endort l’étoile, qui ne peut plus s’enfuir.' },
    { id: 'pied', name: 'Le pied', x: 236, y: 484, text: 'Un gros muscle. Il sert à glisser sur le fond, mais aussi à tenir la proie, malgré ses piquants.' },
    { id: 'porte', name: 'La porte', x: 494, y: 440, text: 'Une plaque dure, appelée opercule. Quand il rentre dans sa coquille, elle ferme l’entrée.' },
    { id: 'coquille', name: 'La coquille', x: 414, y: 236, text: 'Elle grandit avec lui, tour après tour, en commençant par la pointe. Si on la lui prend, il meurt.' },
  ],
  modes: [
    { id: 'chasse', label: 'Il chasse', icon: Search, water: DAY, text: 'Il sent une couronne d’épines, la rattrape et la tient avec son pied. Il est lent, mais elle aussi !' },
    { id: 'porte', label: 'Un danger\u00a0!', icon: ShieldAlert, water: DUSK, text: 'Il rentre tout son corps dans la coquille et ferme la porte derrière lui.' },
    { id: 'oeufs', label: 'Les œufs', icon: Egg, water: DAY, text: 'La femelle pond des petits sacs blancs, collés en paquet. Les bébés partent au large et flottent longtemps, jusqu’à trois mois, avant de se poser.' },
  ],
};

/* ---------- Lambis ---------- */

/** Un doigt creux de la coquille : base, bout, courbure. */
const FINGERS = [
  { x: 206, y: 262, d: 'M184 272Q176 196 128 152 206 176 232 254z', o: '208px 264px' },
  { x: 262, y: 226, d: 'M236 244Q246 160 208 96 276 144 290 226z', o: '262px 236px' },
  { x: 322, y: 212, d: 'M294 226Q316 140 292 66 350 128 350 218z', o: '322px 222px' },
  { x: 382, y: 216, d: 'M352 220Q388 146 378 76 422 146 408 228z', o: '380px 224px' },
  { x: 436, y: 238, d: 'M406 230Q454 176 462 110 490 184 456 254z', o: '432px 242px' },
  { x: 480, y: 276, d: 'M454 252Q520 220 562 150 562 238 482 300z', o: '470px 276px' },
];

const spider: Schema['draw'] = (mode, P) => (
  <g className={`sc-lam is-${mode}`}>
    {sand}
    <g className="sc-lam-weeds" pointerEvents="none">{weeds([24, 66, 108, 520, 560])}</g>
    <g className="sc-lam-body">
      <g className="sc-lam-soft">
        {P({
          id: 'pied',
          children: (
            <g className="sc-lam-foot">
              <path d="M300 360Q310 420 356 452L420 500Q444 508 446 490L416 430Q398 390 392 350z" fill="#e9c39a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M330 398l22 18M362 432l20 14M372 390l12 18" stroke="#a8703f" strokeWidth="8" strokeLinecap="round" />
            </g>
          ),
        })}
        {P({
          id: 'griffe',
          children: (
            <g className="sc-lam-foot">
              <path d="M410 484Q462 474 504 518 512 532 492 528 440 524 404 506z" fill="#7a431f" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M430 496q30 2 48 20" fill="none" stroke="#c78a55" strokeWidth="4" strokeLinecap="round" />
            </g>
          ),
        })}
        {P({ id: 'trompe', children: <g className="sc-lam-trunk">{limb('M236 372Q196 424 158 474', 27, '#d99a72')}<ellipse cx="152" cy="482" rx="15" ry="8" fill="#7a2f2a" transform="rotate(38 152 482)" /></g> })}
        {P({
          id: 'yeux',
          children: [['M226 364Q170 372 118 346', 108, 340, 0], ['M222 380Q170 410 112 410', 100, 410, -1.4]].map(([d, x, y, t]) => (
            <g key={d} className="sc-lam-eye" style={css({ '--d': `${t}s` })}>
              {limb(d as string, 14, '#e9c39a')}
              <circle cx={x} cy={y} r="19" fill="#fbd679" stroke={INK} strokeWidth="5" />
              <circle cx={x} cy={y} r="12" fill="#fff" />
              <circle cx={x} cy={y} r="8" fill={INK} />
            </g>
          )),
        })}
      </g>
      {P({
        id: 'doigts',
        children: FINGERS.map((f, i) => (
          <g key={f.x} className="sc-lam-finger" style={css({ transformOrigin: f.o, '--d': `${i * 0.12}s` })}>
            <path d={f.d} fill="#f4dfc0" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </g>
        )),
      })}
      {P({
        id: 'coquille',
        children: (
          <>
            <path d="M160 338Q168 262 262 230 380 198 460 246 508 262 548 330 500 350 470 356 380 396 262 388 190 380 160 338z" fill="#f8ead2" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M442 262Q478 300 470 354M492 288Q512 314 506 346" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M214 288l30-14M270 262l34-8M334 252l32 0M396 262l22 8M290 306l30-8M356 300l34 4M252 330l22-6M418 312l20 8M480 316l8 10" stroke="#8d5a3b" strokeWidth="11" strokeLinecap="round" />
            <path d="M176 350Q230 366 300 362 390 362 452 338 384 392 268 384 200 378 176 350z" fill="#f0906a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
    </g>
  </g>
);

const SPIDER: Schema = {
  title: 'Le coquillage qui saute',
  draw: spider,
  parts: [
    { id: 'doigts', name: 'Les doigts', x: 322, y: 154, text: 'Six longs doigts creux, qui font partie de la coquille. Chez les femelles, ils sont plus longs que chez les mâles.' },
    { id: 'yeux', name: 'Les yeux', x: 60, y: 376, text: 'Deux gros yeux au bout de deux tiges. Il les sort de sous sa coquille pour regarder autour de lui.' },
    { id: 'trompe', name: 'La trompe', x: 206, y: 446, text: 'C’est une bouche au bout d’un tuyau. Il s’en sert pour brouter de fines algues, souvent rouges.' },
    { id: 'pied', name: 'Le pied', x: 352, y: 424, text: 'Il est étroit et très musclé. Il ne glisse pas comme celui des autres escargots : il pousse, comme un ressort.' },
    { id: 'griffe', name: 'La griffe', x: 522, y: 490, text: 'Chez d’autres coquillages, c’est une porte. Chez lui, elle est pointue : il la plante dans le sable pour s’élancer.' },
    { id: 'coquille', name: 'La coquille', x: 376, y: 340, text: 'Tachée de brun dessus, rose orangé dessous. Elle est lourde et solide.' },
  ],
  modes: [
    { id: 'saute', label: 'Il saute', icon: Footprints, water: DAY, text: 'Il plante sa griffe dans le sable, pousse sur son pied, et hop ! il avance d’un petit bond. S’il est sur le dos, il se retourne de la même façon.' },
    { id: 'mange', label: 'Il mange', icon: Utensils, water: DAY, text: 'Il promène sa trompe sur le fond et broute les algues. Il aide ainsi à garder de la place pour les coraux.' },
    { id: 'grandit', label: 'Il grandit', icon: Sprout, water: DUSK, text: 'Jeune, il n’a pas de doigts ! Ils poussent quand il devient adulte. Ensuite, sa coquille s’épaissit mais ne s’allonge plus.' },
  ],
};

/* ---------- Porcelaine ---------- */

const DOME = 'M106 446Q104 206 316 182 520 190 522 446 470 470 314 470 160 470 106 446z';
const PAPILLAE = [[150, 366], [196, 296], [252, 250], [318, 226], [384, 244], [440, 288], [482, 356], [214, 380], [414, 386], [494, 424], [140, 428]];

const cowrie: Schema['draw'] = (mode, P) => (
  <g className={`sc-cow is-${mode}`}>
    {sand}
    <g className="sc-cow-eggs" pointerEvents="none">
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={150 + (i % 17) * 20.5} cy={i > 16 ? 500 : 512} r="11" fill="#fbe08a" stroke={INK} strokeWidth="3" />
      ))}
    </g>
    <g className="sc-cow-weeds" pointerEvents="none">{weeds([-6, 30, 62])}</g>
    <g className="sc-cow-body">
      <g className="sc-cow-soft">
        {P({
          id: 'pied',
          children: (
            <>
              <path d="M130 440Q96 470 84 494 84 510 108 510H546Q590 508 566 488 540 462 500 440z" fill="#cbb8b0" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M150 494h40M230 498h46M320 494h44M410 498h40M486 492h36" stroke="#8d7470" strokeWidth="7" strokeLinecap="round" />
            </>
          ),
        })}
        {P({
          id: 'tentacules',
          children: (
            <g className="sc-cow-feel">
              <path d="M126 450L36 430" stroke="transparent" strokeWidth="50" />
              {limb('M126 452Q82 440 36 446', 10, '#8d7470')}
              {limb('M132 438Q92 412 50 402', 10, '#8d7470')}
              <circle cx="92" cy="428" r="10" fill={INK} stroke="#fff" strokeWidth="3.5" />
            </g>
          ),
        })}
      </g>
      {P({
        id: 'coquille',
        children: (
          <>
            <path d={DOME} fill="#6b3d22" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <g fill="#e0a45c">
              {[[176, 300, 13], [214, 254, 14], [262, 222, 13], [318, 210, 14], [376, 220, 13], [424, 250, 14], [462, 296, 13], [150, 350, 11], [488, 348, 11], [242, 288, 9], [394, 284, 9], [200, 340, 9], [446, 344, 9]].map(([x, y, r]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
              ))}
            </g>
            <path className="sc-cow-shine" d="M168 280Q206 220 284 204" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
          </>
        ),
      })}
      <g className="sc-cow-mantle">
        {P({ id: 'manteau', children: <path d={DOME} fill="#4f5b78" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
        {P({
          id: 'papilles',
          children: PAPILLAE.map(([x, y], i) => (
            <g key={`${x}-${y}`} className="sc-cow-papilla" style={css({ transformOrigin: `${x}px ${y}px`, '--d': `${-i * 0.35}s` })}>
              <path d={`M${x} ${y}V${y - 34}M${x} ${y - 14}l-13-15M${x} ${y - 18}l13-14`} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M${x} ${y}V${y - 34}M${x} ${y - 14}l-13-15M${x} ${y - 18}l13-14`} fill="none" stroke="#c7d2ee" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )),
        })}
      </g>
      {P({
        id: 'spirale',
        children: (
          <>
            <circle cx="316" cy="366" r="74" fill="#ffe9dc" stroke={INK} strokeWidth="5" />
            <path d="M262 400Q246 340 292 316 348 300 368 350 374 398 326 408 286 406 288 368 296 342 322 346 342 354 334 376 322 384 314 372" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
            <path d="M262 400Q246 340 292 316 348 300 368 350 374 398 326 408 286 406 288 368 296 342 322 346 342 354 334 376 322 384 314 372" fill="none" stroke="#c98a5a" strokeWidth="6" strokeLinecap="round" />
          </>
        ),
      })}
    </g>
    <g className="sc-cow-hand" pointerEvents="none">
      <path d="M330-420L300-60Q262-30 244 34 240 56 258 58 274 58 284 30L296 14 286 92Q286 112 302 112 318 112 322 92L334 32 340 100Q344 118 360 116 374 112 372 94L370 30 390 84Q398 100 412 94 424 86 418 70L402-4 430 26Q444 36 454 26 460 14 450 2L414-70 440-420z" fill="#d9a273" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    </g>
  </g>
);

const COWRIE: Schema = {
  title: 'Le coquillage qui se polit tout seul',
  draw: cowrie,
  parts: [
    { id: 'manteau', name: 'Le manteau', x: 436, y: 432, text: 'Une peau souple qui sort de dessous et remonte sur la coquille. Elle dépose sans cesse une couche lisse : voilà pourquoi ça brille.' },
    { id: 'papilles', name: 'Les papilles', x: 194, y: 426, text: 'De petites branches sur le manteau. Elles l’aident à se cacher parmi les algues et à prendre l’oxygène de l’eau.' },
    { id: 'coquille', name: 'La coquille', x: 384, y: 232, text: 'Bombée, brune, avec des taches claires. Dessous, l’entrée est une fente étroite, bordée de petites dents.' },
    { id: 'spirale', name: 'La spirale cachée', x: 316, y: 440, text: 'La porcelaine est un escargot ! Jeune, on voit sa spirale. Chez l’adulte, le dernier tour l’a recouverte.' },
    { id: 'tentacules', name: 'Les tentacules', x: 50, y: 366, text: 'Deux antennes pour toucher et sentir. Un petit œil se trouve à la base de chacune.' },
    { id: 'pied', name: 'Le pied', x: 544, y: 494, text: 'Il est large et plat. Elle glisse dessus, bien collée à la roche.' },
  ],
  modes: [
    { id: 'nuit', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Elle sort de son trou, étale son manteau et broute les algues. Le jour, elle dort souvent sous une pierre.' },
    { id: 'main', label: 'On la dérange', icon: Hand, water: DUSK, text: 'Elle rentre son manteau et son pied d’un coup. Elle n’a pas de porte, mais son entrée est très étroite. Je la laisse où elle est.' },
    { id: 'oeufs', label: 'Les œufs', icon: Egg, water: DAY, text: 'La femelle s’installe sur ses œufs et les couvre avec son pied jusqu’à l’éclosion. Si je soulève une pierre, je peux les abîmer.' },
  ],
};

export const BIG_SHELLS: Record<string, Schema> = { triton: TRITON, lambi: SPIDER, porcelaine: COWRIE };
