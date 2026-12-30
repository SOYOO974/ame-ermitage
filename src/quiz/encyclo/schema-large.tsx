// Requins, raie manta et poissons du large : une entrée par espèce dans LOOKS, dessinée par le moteur de schema-poissons-plus.tsx.
// Le requin-marteau et la raie manta sont vus de dessus, les autres de profil, tournés vers la gauche.
import { Baby, CloudSun, Droplets, Egg, Fish, Flag, Moon, Palette, Search, ShieldAlert, Sparkles, Sun, Trash2, Users, Utensils, Waves, Wind, Zap } from 'lucide-react';
import { Alt, bigFish, bush, DAY, DUSK, Flow, INK, limb, loupe, minnow, mode, MUD, NIGHT, part, Pass, rock, sandAt, shape, SKY, sunRays, weeds, type Water } from './schema-outils';
import { drawFish, type FishLook } from './schema-poissons-plus';
import type { Schema } from './schemas';

const OPEN: Water = ['#3fa9cc', '#0a4a72'];
const DEEP: Water = ['#0d3f66', '#03182c'];
const RIVER: Water = ['#a8c4a0', '#5d7f63'];
const BITE = 'Il peut blesser gravement. Je me baigne seulement dans le lagon ou dans une zone surveillée.';

const teeth = (d: string) => <path d={d} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
const tip = (d: string, color: string) => <path d={d} fill={color} stroke={INK} strokeWidth="4" strokeLinejoin="round" />;
/** Surface de l'eau à la hauteur `y`, avec le ciel au-dessus. */
const surface = (y: number, sky = '#d8f1fb') => (
  <>
    <path d={`M-900-1400H1500V${y}${'q-50-14-100 0t-100 0'.repeat(12)}z`} fill={sky} />
    <path d={`M1500 ${y}${'q-50-14-100 0t-100 0'.repeat(12)}`} fill="none" stroke="#fff" strokeWidth="7" />
  </>
);
const slits = (x: number, y: number, h: number, gap = 13) => (
  <path d={Array.from({ length: 5 }, (_, i) => `M${x + i * gap} ${y - i}q7 ${h / 2} 0 ${h}`).join('')} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
);
/** Banc de petits poissons qui s'éparpille. */
const scatter = (n: number, color?: string, t = 4) =>
  Array.from({ length: n }, (_, i) => (
    <Pass key={i} a={`translate(${70 + i * 16}px, ${120 + i * 62}px) scale(.8)`} b={`translate(${-20 - i * 8}px, ${140 + i * 58}px) scale(.8)`} c={`translate(-260px, ${20 + i * 100}px) scale(.8)`} t={t}>
      {minnow(color)}
    </Pass>
  ));
/** Poisson volant vu de loin. */
const flyer = (
  <g>
    {shape('M6-6Q10-54 50-62 40-24 26-4z', '#bfe3f2', 4)}
    {minnow('#4f8fc4', 0.9)}
  </g>
);
const jelly = (
  <g>
    <path d="M-22 8q-6 26 2 46M0 10q-6 30 0 54M22 8q8 26-2 46" fill="none" stroke="#f3c3dc" strokeWidth="6" strokeLinecap="round" />
    {shape('M-38 10Q-36-34 0-36 36-34 38 10 20 18 0 10-20 18-38 10z', '#f7d5e6', 4)}
  </g>
);

// Silhouette de requin commune : corps, dos, ventre. Chaque espèce choisit ses proportions.
const SHARK = {
  body: 'M28 288Q66 236 176 222 310 208 424 256 482 274 516 274V300Q470 312 402 326 290 352 170 344 84 332 28 288z',
  tail: 'M506 272L592 140Q578 236 552 284L582 362Q530 336 506 302z',
  fins: ['M250 220Q276 132 336 112 322 176 348 232z', 'M430 262L462 230 466 272z', 'M424 320L456 354 456 308z', 'M340 336L376 374 388 328z'],
  arm: 'M204 314Q226 400 292 442 296 370 264 310z',
};
const belly = (color: string, y = 306) => <path d={`M0 ${y}Q140 ${y + 14} 280 ${y + 8} 420 ${y} 540 286V460H0z`} fill={color} />;
const jaw = <path d="M62 318Q100 324 132 304" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />;

/** Rayures du requin-tigre : elles pâlissent avec l'âge. */
const tiger = (opacity: number, color = '#4c5957') => (
  <>
    {belly('#f0f2ea', 320)}
    {[190, 230, 270, 310, 350, 388, 424, 456].map((x, i) => <path key={x} d={`M${x} 200q-12 ${30 - i * 2} 2 ${84 - i * 6}`} stroke={color} strokeOpacity={opacity} strokeWidth={19 - i} strokeLinecap="round" fill="none" />)}
  </>
);

const LOOKS: Record<string, FishLook> = {
  'requin-corail': {
    title: 'Le dormeur des grottes',
    body: 'M30 290Q58 246 176 236 310 226 430 262 484 276 516 276V298Q470 308 402 318 290 338 170 334 78 326 30 290z',
    skin: '#a39c8e',
    fin: '#8f897c',
    tail: SHARK.tail,
    tailMark: tip('M592 140L557 194 580 216Q588 180 592 140z', '#fff'),
    fins: ['M270 232Q294 156 344 138 334 188 356 240z', 'M424 264L458 226 464 274z', 'M424 314L456 348 456 304z', 'M340 326L374 362 386 318z'],
    finMark: tip('M344 138Q318 148 302 168L336 182Q338 160 344 138z', '#fff'),
    arm: 'M204 308Q222 382 280 420 286 356 258 304z',
    eye: [116, 270, 13],
    mouth: <>{jaw}{teeth('M74 319l5 10 5-9zM90 319l5 10 5-11zM106 315l5 10 5-13z')}</>,
    pattern: () => <>{belly('#ece7da')}{[[250, 256], [330, 268], [400, 280], [290, 288]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#6f695d" />)}</>,
    over: (_, P) => (
      <>
        {P({ id: 'ouies', children: <><rect x="160" y="250" width="76" height="60" fill="transparent" />{slits(172, 258, 46)}</> })}
        {P({ id: 'narines', children: <>{limb('M54 306L44 322', 6, '#ece7da')}<circle cx="60" cy="300" r="6" fill={INK} /></> })}
      </>
    ),
    back: (m) =>
      m === 'jour' ? rock('M-900-900H1500V560H1040Q700 520 640 430 640 180 500 110 300 40 120 96 10 130-60 60-400-40-900 60z') : <>{m === 'nuit' && rock('M-900 1200V330Q-300 290-60 330 60 360 76 440 200 470 260 520 300 560 320 1200z')}{sandAt(486)}{m === 'croise' && <g transform="translate(500 506)">{bush('#d58ab0', 0.8)}</g>}</>,
    front: (m) =>
      m === 'jour' ? <>{sandAt(374)}<Flow path={[[10, 300], [120, 300], [240, 250]]} n={5} color="#d8f7ff" t={5} spread={10} /></> : m === 'nuit' ? <Pass a="translate(-20px, 420px) scale(.8)" b="translate(10px, 400px) scale(.8)" c="translate(60px, 320px) scale(.2)" t={5}>{minnow('#f2b632')}</Pass> : null,
    act: { nuit: { m: 'translate(-22px, 36px) rotate(-8deg)', t: 5 }, jour: { m: 'translateY(3px)', t: 5 } },
    parts: [
      part('ouies', 'Les fentes pour respirer', 198, 214, 'L’eau entre par la bouche et sort par ces cinq fentes. Lui sait pomper l’eau sans nager : il peut donc se reposer, posé au fond.'),
      part('dos', 'Les pointes blanches', 318, 112, 'Le bout de cette nageoire et celui de la queue sont blancs. C’est le meilleur moyen de le reconnaître.'),
      part('narines', 'Les narines', 34, 352, 'De petits tubes de peau les entourent. Il sent une proie cachée dans un trou, même dans le noir.'),
      part('bouche', 'Les dents', 116, 354, 'Petites et pointues : elles attrapent, elles ne découpent pas. Quand une dent tombe, une autre la remplace.'),
      part('corps', 'Le corps', 350, 286, 'Mince et souple, avec une peau solide. Il se glisse dans les fentes du corail sans se blesser.'),
    ],
    modes: [
      mode('jour', 'Le jour', Sun, DUSK, 'Il se repose dans une grotte, souvent à plusieurs. Suis les gouttes : l’eau continue de passer dans ses fentes.'),
      mode('nuit', 'La nuit', Moon, NIGHT, 'Il sort et fouille les trous du récif. Il se tortille pour attraper le poisson caché.'),
      mode('croise', 'On le croise', Waves, DAY, 'Il est timide et préfère s’éloigner. On ne l’attrape pas, on ne le nourrit pas, et on sort de l’eau calmement.'),
    ],
  },
  'requin-pointes-noires': {
    title: 'Le requin trempé dans l’encre',
    ...SHARK,
    skin: '#c4ab84',
    fin: '#b59c76',
    tailMark: <>{tip('M592 140L560 190 578 224Q590 184 592 140z', '#1d1a22')}{tip('M582 362L552 346 566 320z', '#1d1a22')}</>,
    finMark: tip('M336 112Q304 122 282 152L325 164Q328 138 336 112z', '#1d1a22'),
    armMark: tip('M292 442Q264 424 246 402L294 400z', '#1d1a22'),
    eye: [118, 264, 14],
    mouth: <>{jaw}{teeth('M72 320l6 11 6-10zM90 321l6 11 6-12zM108 317l6 11 6-14z')}</>,
    pattern: () => <>{belly('#fbf6ea')}<path d="M250 320Q360 300 470 282" stroke="#c4ab84" strokeWidth="15" strokeLinecap="round" fill="none" /></>,
    over: (_, P) => (
      <>
        {P({ id: 'ouies', children: <><rect x="164" y="244" width="78" height="66" fill="transparent" />{slits(176, 250, 54)}</> })}
        {P({ id: 'capteurs', children: <><path d="M36 288Q50 262 88 250L84 306z" fill="transparent" />{[[54, 284], [66, 272], [68, 292], [80, 262], [82, 282], [86, 300]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.6" fill={INK} />)}</> })}
      </>
    ),
    back: (m) => <>{surface(m === 'petits' ? 96 : 70)}{sandAt(478)}{m === 'petits' && weeds([20, 80, 410, 470, 530], 492)}</>,
    front: (m) => (m === 'chasse' ? scatter(5) : null),
    act: { chasse: { m: 'translateX(-44px)', t: 4 } },
    place: { petits: 'translate(-70px, 0px) scale(.44)' },
    mates: { petits: ['translate(130px, -40px) scale(.36)', 'translate(110px, 110px) scale(.36)'] },
    parts: [
      part('capteurs', 'Les capteurs', 40, 226, 'De minuscules trous, remplis de gelée. Ils sentent l’électricité que produit le corps des autres animaux.'),
      part('dos', 'Les pointes noires', 274, 116, 'Le bout des nageoires est noir. Celle du dos dépasse souvent de l’eau quand il nage près du bord.'),
      part('ouies', 'Les fentes pour respirer', 206, 206, 'L’eau passe par la bouche et sort par là. Il nage presque sans arrêt pour bien respirer.'),
      part('corps', 'Deux couleurs', 372, 290, 'Beige dessus, blanc dessous. Vu d’en haut, il se confond avec le sable ; vu d’en bas, avec la lumière.'),
      part('queue', 'La queue', 566, 262, 'Le haut est plus long que le bas. Elle bat de droite à gauche. Celle d’un dauphin bat de haut en bas !'),
    ],
    modes: [
      mode('nage', 'Il patrouille', Waves, DAY, 'Il va et vient dans très peu d’eau, au bord du récif. Il repasse souvent par les mêmes endroits.'),
      mode('chasse', 'Il chasse', Zap, DAY, 'Il fonce dans un banc de petits poissons. Le plus lent se fait attraper.'),
      mode('petits', 'Les petits', Baby, DAY, 'Pas d’œufs : la mère donne naissance à quelques bébés déjà formés. Ils grandissent près du bord, là où les grands chasseurs ne vont pas.'),
    ],
  },
  'requin-marteau': {
    title: 'Le détecteur géant',
    body: 'M96 246Q180 224 260 232 400 246 520 276V294Q400 324 260 338 180 346 96 324z',
    skin: '#8f9a96',
    fin: '#7d8884',
    tail: 'M510 274L596 236 562 285 596 334 510 296z',
    fins: ['M206 236Q236 150 312 112 308 180 288 238z', 'M206 334Q236 420 312 458 308 390 288 332z', 'M400 256L444 222 448 268z', 'M400 314L444 348 448 302z'],
    pattern: () => <path d="M120 285H510" stroke="#6d7773" strokeWidth="14" strokeLinecap="round" />,
    over: (_, P) => (
      <>
        {P({ id: 'dos2', children: shape('M280 278Q330 270 386 285 330 300 280 292z', '#6d7773', 4) })}
        {P({ id: 'ouies', children: <><rect x="144" y="236" width="66" height="98" fill="transparent" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${148 + i * 13} 240v20M${148 + i * 13} 310v20`} stroke={INK} strokeWidth="5" strokeLinecap="round" />)}</> })}
        {P({ id: 'marteau', children: shape('M84 88Q56 92 50 130 34 170 44 200 26 226 38 254 24 285 38 316 26 344 44 370 34 400 50 440 56 478 84 482 112 470 104 420 100 370 124 336 134 285 124 234 100 200 104 150 112 100 84 88z', '#98a39f') })}
        {P({ id: 'capteurs', children: <>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={62 + ((i * 17) % 34)} cy={124 + i * 12.6} r="4" fill={INK} />)}<path d="M54 130H98V440H54z" fill="transparent" /></> })}
        {P({ id: 'yeux', children: [94, 476].map((y) => <g key={y}><circle cx="82" cy={y} r="16" fill="#fff" stroke={INK} strokeWidth="4.5" /><circle cx="80" cy={y} r="8" fill={INK} /></g>) })}
      </>
    ),
    back: (m) =>
      m === 'cherche' ? (
        <>
          <rect x="-900" y="-900" width="2400" height="2400" fill="#e7d3a4" opacity=".6" />
          <g transform="translate(-60 380)" opacity=".75">{shape('M-60 0Q-20-54 30-46 70-24 84 0 70 24 30 46-20 54-60 0z', '#cdb27c', 4)}{limb('M84 0H170', 6, '#cdb27c')}</g>
        </>
      ) : m === 'jeunes' ? (
        <rect x="-900" y="-900" width="2400" height="2400" fill="#d9c795" opacity=".45" />
      ) : null,
    front: (m) =>
      m === 'cherche' ? (
        <g fill="none" stroke="#fff3b8" strokeWidth="6" strokeLinecap="round">{[0, 1, 2].map((i) => <Pass key={i} a="translate(-50px, 380px) scale(.3)" b="translate(-20px, 350px) scale(1)" c="translate(30px, 320px) scale(1.6)" t={3} d={i}><path d="M0-34Q24 0 0 34" /></Pass>)}</g>
      ) : null,
    act: { cherche: { m: 'rotate(-5deg)', t: 5, o: '520px 285px' } },
    place: { groupe: 'translate(-110px, 0px) scale(.4)', jeunes: 'translate(-90px, -70px) scale(.36)' },
    mates: { groupe: ['translate(70px, -170px) scale(.36)', 'translate(90px, 150px) scale(.38)', 'translate(200px, -20px) scale(.34)'], jeunes: ['translate(110px, 0px) scale(.34)', 'translate(-60px, 130px) scale(.34)'] },
    parts: [
      part('marteau', 'Le marteau', 24, 170, 'Large et plat, il l’aide à tourner vite, comme une aile. Il sert aussi à coincer une raie contre le sable.'),
      part('yeux', 'Les yeux', 124, 60, 'Un à chaque bout. En bougeant la tête, il voit presque tout autour de lui.'),
      part('capteurs', 'Les capteurs', 24, 400, 'Ils sentent l’électricité des animaux. Sur une tête si large, il y a de la place : il balaie le sable comme un détecteur de métaux.'),
      part('ouies', 'Les fentes pour respirer', 178, 192, 'Il y en a cinq de chaque côté. L’eau sort par là quand il nage.'),
      part('dos2', 'La nageoire du dos', 366, 226, 'Vue d’en haut, elle paraît fine. De côté, elle est haute : elle l’empêche de rouler dans l’eau.'),
    ],
    modes: [
      mode('cherche', 'Il cherche', Search, ['#e7d3a4', '#d3bd84'], 'Une raie est cachée sous le sable. Il balance la tête, et ses capteurs la trouvent.'),
      mode('groupe', 'En groupe', Users, OPEN, 'Le jour, ils se rassemblent parfois, jusqu’à plusieurs centaines. La nuit, chacun part chasser de son côté.'),
      mode('jeunes', 'Les jeunes', Baby, MUD, 'Les bébés naissent près des côtes, souvent dans l’eau trouble des baies. Elle les cache. Ils partent au large en grandissant.'),
    ],
  },
  'requin-tigre': {
    title: 'L’éboueur de l’océan',
    ...SHARK,
    body: 'M32 262Q60 220 176 208 320 200 430 254 484 274 516 274V300Q470 314 402 332 290 366 170 360 70 350 40 316 26 290 32 262z',
    skin: '#8e9d99',
    fin: '#7b8a87',
    arm: 'M208 326Q230 408 298 448 300 378 268 322z',
    eye: [120, 256, 16],
    mouth: <>{shape('M44 316Q90 326 142 300 136 342 96 344 60 340 44 316z', '#7a2f2a', 4)}{teeth('M52 318l9 12 6-12zM70 321l9 12 6-13zM88 320l9 12 6-15zM106 315l9 12 5-17z')}</>,
    pattern: (m) => tiger(m === 'grandit' ? 0.22 : 1),
    mateLook: { pattern: () => tiger(1, '#1f2a2c') },
    over: (_, P) => P({ id: 'ouies', children: <><rect x="164" y="248" width="78" height="70" fill="transparent" />{slits(176, 256, 56)}</> }),
    back: (m) => (m === 'grandit' ? null : m === 'dechets' ? surface(80) : sunRays),
    front: (m) =>
      m === 'mange' ? (
        <Pass a="translate(-60px, 190px)" b="translate(0px, 300px)" c="translate(70px, 330px) scale(.2)" t={6}>{minnow('#dfeaf0', 1.4)}</Pass>
      ) : m === 'dechets' ? (
        <>
          <Pass a="translate(-40px, 150px)" b="translate(0px, 290px)" c="translate(80px, 330px) scale(.2)" t={7}>{shape('M-20-24H20L28 34Q0 44-28 34z', '#f4f8fa', 4)}<path d="M-12-24Q0-50 12-24" fill="none" stroke={INK} strokeWidth="4" /></Pass>
          <Alt m="translate(10px, 8px) rotate(8deg)" t={3}><g transform="translate(500 110)">{shape('M-12-44H12V-28L20-14V40H-20V-14L-12-28z', '#a9d8ea', 4)}</g></Alt>
        </>
      ) : null,
    act: { mange: { m: 'translate(-14px, 4px)', t: 6 } },
    place: { grandit: 'translate(-40px, 90px) scale(.8)' },
    mates: { grandit: ['translate(40px, -180px) scale(.36)'] },
    parts: [
      part('bouche', 'Les dents', 60, 386, 'En forme de crête de coq, avec un bord en scie. Elles coupent même une carapace.', BITE),
      part('corps', 'Les rayures', 376, 268, 'Très nettes chez les jeunes, elles s’effacent avec l’âge. C’est d’elles que vient son nom.'),
      part('oeil', 'Les yeux', 124, 206, 'Grands, avec une paupière spéciale qui les protège quand il mord.'),
      part('ouies', 'Les fentes pour respirer', 208, 292, 'Cinq de chaque côté. L’eau y laisse son oxygène avant de ressortir.'),
      part('queue', 'La queue', 566, 262, 'Longue et puissante. Il nage lentement, mais il peut accélérer d’un coup.'),
    ],
    modes: [
      mode('mange', 'Il mange', Utensils, OPEN, 'Poissons, tortues, oiseaux, animaux morts : il n’est pas difficile. En mangeant les plus faibles et les morts, il nettoie l’océan.'),
      mode('dechets', 'Nos déchets', Trash2, DAY, 'Il goûte presque tout ce qui flotte. Un sac ou une bouteille peut finir dans son ventre et le rendre malade.'),
      mode('grandit', 'Il grandit', Sparkles, OPEN, 'Le petit a des rayures bien noires. Chez les très grands, on ne les voit presque plus.'),
    ],
  },
  'requin-bouledogue': {
    title: 'Le costaud des eaux troubles',
    ...SHARK,
    body: 'M46 268Q74 212 184 196 320 184 430 250 484 272 516 272V302Q470 318 402 338 290 376 180 368 84 356 52 316 40 292 46 268z',
    skin: '#9aa3a6',
    fin: '#838c90',
    fins: ['M236 196Q262 100 332 88 320 160 352 216z', ...SHARK.fins.slice(1, 3), 'M340 346L376 386 388 336z'],
    arm: 'M212 330Q234 414 304 454 306 384 272 326z',
    eye: [124, 254, 10],
    mouth: <>{shape('M56 318Q104 332 154 304 146 344 106 348 72 342 56 318z', '#7a2f2a', 4)}{teeth('M66 321l7 13 7-11zM84 324l7 13 7-13zM102 323l7 13 7-14zM120 317l7 13 7-16z')}</>,
    pattern: () => belly('#f2f3ee', 318),
    over: (_, P) => (
      <>
        {P({ id: 'ouies', children: <><rect x="168" y="244" width="78" height="72" fill="transparent" />{slits(180, 250, 58)}</> })}
        {P({ id: 'museau', children: <><path d="M52 268Q66 238 100 222L96 308 58 312z" fill="transparent" />{[[66, 270], [78, 254], [80, 278], [92, 240], [94, 264], [70, 292], [90, 294]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.8" fill={INK} />)}</> })}
      </>
    ),
    back: (m) =>
      m === 'lagon' ? (
        <>
          {surface(130)}
          <g transform="translate(-120 0)">
          <path d="M330 1200Q350 420 390 260 420 160 470 168 520 176 548 250 700 290 1700 290V1200z" fill="#b59f80" stroke={INK} strokeWidth="5" />
          <path d="M548 250Q700 290 1700 290V350H610Q564 310 548 250z" fill="#f3e3bb" />
          <path d="M398 142q26-34 58-8 30-26 50 10" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
          <g transform="translate(446 176) scale(.42)">{bush('#e0719a')}</g>
          <g transform="translate(404 250) scale(.4)">{bush('#f5b83d')}</g>
          <Alt m="translateX(-10px)" t={2}><g transform="translate(566 214)">{minnow('#f2b632', 0.6)}</g></Alt>
          <Alt m="translateX(12px)" t={2.6}><g transform="translate(660 236)">{minnow('#e8f3f7', 0.6)}</g></Alt>
          </g>
        </>
      ) : m === 'fleuve' ? (
        <>{surface(90, '#dff0dc')}{sandAt(490, '#a58d5e')}{weeds([10, 60, 500, 550], 500, '#5f8a3c')}</>
      ) : (
        sandAt(500, '#9c8455')
      ),
    front: (m) => (m === 'trouble' ? <rect x="-900" y="-900" width="2400" height="2400" fill="#8a7148" opacity=".38" /> : null),
    act: { trouble: { m: 'translateX(-30px)', t: 6 } },
    place: { lagon: 'translate(-196px, 110px) scale(.36)' },
    parts: [
      part('museau', 'Le museau', 36, 214, 'Court et arrondi, couvert de capteurs. Dans l’eau trouble, il sent mieux qu’il ne voit.'),
      part('bouche', 'Les dents', 72, 390, 'Larges et coupantes en haut, fines en bas : comme un couteau et une fourchette.', BITE),
      part('oeil', 'Les petits yeux', 138, 200, 'Ils lui servent moins que son nez et ses capteurs.'),
      part('ouies', 'Les fentes pour respirer', 214, 282, 'Il y en a cinq de chaque côté.'),
      part('corps', 'Le corps', 380, 290, 'Large et musclé. Il sait garder ou rejeter le sel : voilà pourquoi il supporte l’eau douce.'),
    ],
    modes: [
      mode('trouble', 'Eau trouble', Droplets, MUD, 'Après la pluie, les ravines salissent la mer. Il y chasse facilement, et on ne le voit pas. On ne se baigne pas dans l’eau trouble.'),
      mode('fleuve', 'En eau douce', Waves, RIVER, 'Dans certains pays, il remonte de grands fleuves très loin de la mer. Peu de requins en sont capables.'),
      mode('lagon', 'Et moi ?', Flag, DAY, 'La barrière de corail et le peu d’eau arrêtent presque toujours les gros requins. Je me baigne dans le lagon, avec un adulte, et je regarde le drapeau avant d’entrer dans l’eau.'),
    ],
  },
  'requin-baleine': {
    title: 'Le géant qui mange des miettes',
    body: 'M30 246Q60 196 190 186 330 180 440 246 490 270 520 272V302Q470 322 400 342 290 378 180 380 70 376 34 338z',
    skin: '#4f7186',
    fin: '#456478',
    tail: 'M508 270L596 130Q580 236 556 286L588 392Q532 346 508 304z',
    fins: ['M300 188Q330 128 372 122 366 174 384 218z', 'M428 246L456 214 464 262z', 'M420 330L450 366 456 316z'],
    arm: 'M214 336Q232 424 312 474 314 396 276 332z',
    eye: [92, 266, 10],
    mouth: shape('M30 244Q56 240 62 292 58 340 34 340 20 292 30 244z', '#13293a', 5),
    pattern: () => (
      <>
        {belly('#f1f4ee', 338)}
        <path d="M150 218Q330 208 510 276M150 252Q330 246 510 284M160 290Q330 292 500 294" stroke="#7d9bac" strokeWidth="5" fill="none" />
        {[170, 206, 242, 278, 314, 350, 386, 420].map((x) => <path key={x} d={`M${x} 190v140`} stroke="#8fabb9" strokeWidth="4" />)}
        {Array.from({ length: 36 }, (_, i) => <circle key={i} cx={152 + (i % 9) * 36 + (i % 2) * 4} cy={206 + Math.floor(i / 9) * 34 + (i % 9) * 3} r="7" fill="#eef6f7" />)}
        {[[100, 224], [122, 214], [116, 240], [128, 262], [82, 236], [112, 292]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#eef6f7" />)}
      </>
    ),
    over: (_, P) => P({ id: 'ouies', children: <><rect x="150" y="256" width="86" height="80" fill="transparent" />{slits(162, 262, 66, 15)}</> }),
    back: (m) => (m === 'filtre' ? sunRays : null),
    front: (m) =>
      m === 'filtre' ? (
        <><Flow path={[[-150, 290], [30, 292], [90, 292]]} n={12} r={5} t={5} spread={56} /><Flow path={[[190, 300], [250, 340], [330, 480]]} n={4} r={6} color="#d8f7ff" t={4} spread={12} /></>
      ) : m === 'taches' ? (
        loupe(470, 110, <>{[[-30, -20], [0, -34], [28, -14], [-14, 8], [18, 20], [-34, 28], [4, 42]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#eef6f7" />)}<path d="M-30-20L0-34 28-14 18 20 4 42-34 28-14 8z" fill="none" stroke="#fbd679" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" /></>, 1.1, '#4f7186')
      ) : (
        <>
          {[[150, 420], [230, 450], [80, 410], [330, 430]].map(([x, y], i) => <Alt key={x} m="translate(-12px, 6px)" t={1.6} d={i * 0.4}><g transform={`translate(${x} ${y})`}>{minnow(i % 2 ? '#e8c84a' : '#dfeaf0', 0.7)}</g></Alt>)}
          <g transform="translate(300 110) rotate(8)">{limb('M-34 0H22', 11, '#e8553a')}<circle cx="-46" cy="-2" r="10" fill="#f2c9a5" stroke={INK} strokeWidth="4" />{limb('M22 0L50-7M22 2L50 10', 5, '#2b2f3a')}</g>
        </>
      ),
    parts: [
      part('bouche', 'La bouche', 20, 206, 'Large de plus d’un mètre et tout à l’avant. Ses dents sont minuscules et ne servent presque pas.'),
      part('ouies', 'Le filtre', 196, 232, 'Derrière ces grandes fentes, des filtres retiennent la nourriture. L’eau, elle, ressort.'),
      part('corps', 'Les taches', 350, 286, 'Chaque requin-baleine a son propre dessin. Avec une photo, on peut le reconnaître des années après.'),
      part('oeil', 'Les yeux', 96, 312, 'Tout petits pour un si grand corps, de chaque côté de la tête.'),
      part('queue', 'La queue', 568, 268, 'Elle se balance lentement de droite à gauche. Il ne nage pas plus vite qu’une personne qui marche.'),
    ],
    modes: [
      mode('filtre', 'Il mange', Utensils, OPEN, 'Il avance bouche ouverte. Suis les points : le plancton reste dedans, l’eau ressort par les fentes.'),
      mode('taille', 'Sa taille', Users, OPEN, 'Compare avec le plongeur ! De petits poissons l’accompagnent : près d’un géant, ils sont à l’abri.'),
      mode('taches', 'Son dessin', Search, OPEN, 'Les scientifiques relient ses points comme des étoiles dans le ciel. Chacun a sa carte d’identité.'),
    ],
  },
  'raie-manta': {
    title: 'Le cerf-volant géant',
    body: 'M120 228Q170 214 210 160 262 60 372 12 350 130 384 214 412 262 440 285 412 308 384 356 350 440 372 558 262 510 210 410 170 356 120 342 108 285 120 228z',
    skin: '#2c3a4c',
    fin: '#39495e',
    tail: 'M432 276L592 281V289L432 294z',
    fins: [],
    pattern: () => <><path d="M176 220Q236 226 276 150 262 232 214 262zM176 350Q236 344 276 420 262 338 214 308z" fill="#eef2f3" /><path d="M250 285H420" stroke="#1f2a38" strokeWidth="12" strokeLinecap="round" /></>,
    under: (m, P) =>
      P({
        id: 'cornes',
        children: [1, -1].map((s) => (
          <g key={s} transform={s < 0 ? 'matrix(1 0 0 -1 0 570)' : undefined}>
            <g style={{ transformOrigin: '130px 232px', transform: m === 'mange' ? 'rotate(14deg) scale(1, 1.5)' : undefined, transition: 'transform .6s' }}>{shape('M136 222Q84 208 40 228 46 250 78 250 108 252 132 256z', '#39495e')}</g>
          </g>
        )),
      }),
    over: (_, P) => (
      <>
        {P({ id: 'bouche', children: shape('M112 244Q98 285 112 326 124 326 126 285 124 244 112 244z', '#0c1620', 4) })}
        {P({ id: 'yeux', children: [222, 348].map((y) => <g key={y}><circle cx="142" cy={y} r="13" fill="#fff" stroke={INK} strokeWidth="4" /><circle cx="140" cy={y} r="6" fill="#1d1a22" /></g>) })}
        {P({ id: 'ailes', children: <path d="M222 156Q270 70 360 26 344 120 370 196L300 220zM222 414Q270 500 360 544 344 450 370 374L300 350z" fill="#fff" fillOpacity=".07" /> })}
      </>
    ),
    back: (m) => (m === 'nettoie' ? <>{[[40, 540, '#d58ab0'], [560, 550, '#f5b83d'], [470, 560, '#e0719a']].map(([x, y, c]) => <g key={x} transform={`translate(${x} ${y})`}>{bush(c as string, 0.8)}</g>)}</> : null),
    front: (m) =>
      m === 'mange' ? (
        <Flow path={[[-130, 285], [70, 285], [150, 285]]} n={14} r={5} t={4} spread={50} />
      ) : m === 'nettoie' ? (
        <>{[[250, 220], [310, 330], [200, 300], [330, 170], [280, 420]].map(([x, y], i) => <Alt key={x} m="translate(-12px, 9px)" t={1.2} d={i * 0.3}><g transform={`translate(${x} ${y}) scale(.6)`}>{limb('M-30 0H30', 14, '#3fb3ff')}<path d="M-30 0H30" stroke="#1d1a22" strokeWidth="6" /></g></Alt>)}</>
      ) : null,
    act: { mange: { m: 'translateX(-30px)', t: 5 } },
    parts: [
      part('cornes', 'Les « cornes »', 60, 184, 'Deux nageoires souples. Roulées, elles aident à nager. Déroulées, elles poussent l’eau vers la bouche.'),
      part('bouche', 'La bouche', 70, 285, 'Très large, à l’avant de la tête. L’eau y entre avec le plancton et ressort par des fentes, sous le corps.'),
      part('yeux', 'Les yeux', 176, 322, 'Sur les côtés de la tête. Son cerveau est l’un des plus gros chez les poissons : elle est très curieuse.'),
      part('ailes', 'Les ailes', 322, 120, 'Elle les lève et les baisse lentement, sans effort. Parfois, elle bondit même hors de l’eau !'),
      part('queue', 'La queue', 520, 246, 'Fine et courte. Pas de piqûre venimeuse : elle fuit au lieu de se défendre.'),
    ],
    modes: [
      mode('plane', 'Elle plane', Wind, OPEN, 'Elle nage sans arrêt, car elle doit avancer pour respirer. On dirait un oiseau au ralenti.'),
      mode('mange', 'Elle mange', Utensils, OPEN, 'Elle déroule ses cornes et ouvre la bouche. Elle peut faire des tours sur elle-même dans un nuage de plancton.'),
      mode('nettoie', 'Au nettoyage', Sparkles, DAY, 'Elle vient sur le récif, toujours au même endroit. Des labres nettoyeurs mangent les parasites de sa peau.'),
    ],
  },
  'poisson-lune': {
    title: 'La tête qui nage',
    body: 'M80 290Q80 200 170 150 280 104 400 146 452 172 458 285 452 398 400 424 280 466 170 420 80 370 80 290z',
    skin: '#aab8bf',
    fin: '#8d9ca5',
    tail: 'M440 160Q490 180 482 210 502 236 486 262 506 285 486 310 502 336 482 362 490 392 440 410z',
    fins: ['M340 134Q372 40 440 8 456 80 424 166z', 'M340 436Q372 530 440 562 456 490 424 404z'],
    arm: 'M252 262Q306 246 322 284 300 316 252 306z',
    eye: [168, 244, 19],
    mouth: <>{shape('M70 292Q84 268 108 278 118 292 108 306 84 314 70 292z', '#d6dee2', 4)}<ellipse cx="82" cy="292" rx="7" ry="10" fill="#13293a" /></>,
    pattern: () => <>{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={170 + ((i * 67) % 270)} cy={140 + ((i * 43) % 290)} r={6 + (i % 4) * 3} fill="#c9d4d9" />)}</>,
    over: (_, P) => P({ id: 'ouie', children: <><circle cx="226" cy="284" r="26" fill="transparent" /><ellipse cx="226" cy="284" rx="10" ry="16" fill="#13293a" stroke="#d6dee2" strokeWidth="4" /></> }),
    back: (m) => (m === 'soleil' ? <>{surface(180)}<circle cx="80" cy="50" r="40" fill="#fbd679" /></> : null),
    front: (m) =>
      m === 'mange' ? (
        <><Pass a="translate(-80px, 180px)" b="translate(20px, 270px) scale(.9)" c="translate(100px, 292px) scale(.15)" t={6}>{jelly}</Pass><Pass a="translate(-120px, 440px)" b="translate(0px, 420px)" c="translate(-160px, 380px)" t={9}>{jelly}</Pass></>
      ) : m === 'soleil' ? (
        <g transform="translate(330 96)">{shape('M-46 6Q-20-22 20-14L54-30 38 0Q10 22-30 18z', '#fff', 4)}<path d="M-46 4L-66 10" stroke="#f0a03c" strokeWidth="8" strokeLinecap="round" /><circle cx="-32" cy="-2" r="4" fill={INK} /></g>
      ) : null,
    act: { plonge: { m: 'translateY(40px) rotate(-14deg)', t: 7 } },
    place: { soleil: 'translate(0px, -70px) scale(.8, .3) rotate(-4deg)' },
    parts: [
      part('dos', 'Les deux ailerons', 388, 74, 'Il les agite ensemble, de droite à gauche. C’est comme ça qu’il avance. En surface, on les prend parfois pour un aileron de requin !'),
      part('queue', 'La fausse queue', 512, 285, 'Pas de vraie queue : juste un bord ondulé, qui sert de gouvernail.'),
      part('bouche', 'Le bec', 40, 330, 'Ses dents sont soudées en bec. Il a aussi d’autres dents, au fond de la gorge.'),
      part('ouie', 'Le trou pour respirer', 226, 340, 'L’eau entre par la bouche et sort par ce petit trou rond.'),
      part('corps', 'La peau', 370, 300, 'Très épaisse et rugueuse. Beaucoup de parasites s’y accrochent : il se fait nettoyer par des poissons et des oiseaux.'),
    ],
    modes: [
      mode('mange', 'Il mange', Utensils, OPEN, 'Il aspire une méduse, la recrache et l’aspire encore, jusqu’à la couper en morceaux. Un sac plastique lui ressemble : danger !'),
      mode('plonge', 'Il plonge', Moon, DEEP, 'Il descend à des centaines de mètres chercher sa nourriture. Là-bas, il fait noir et très froid.'),
      mode('soleil', 'Bain de soleil', CloudSun, DAY, 'Il se couche sur le côté à la surface pour se réchauffer. Des oiseaux en profitent pour picorer ses parasites.'),
    ],
  },
  'coryphene': {
    title: 'L’arc-en-ciel du large',
    body: 'M66 250Q66 190 120 186 260 192 420 262 480 276 516 278V298Q470 308 400 322 260 364 130 364 78 340 66 250z',
    skin: '#e8cf3f',
    skins: { couleurs: '#7fb9c9' },
    fin: '#1f8fa8',
    tail: 'M508 278L594 170Q540 286 594 406L508 298z',
    tailFill: '#e0c23a',
    fins: ['M118 188Q150 116 240 124 360 156 494 268L420 268 260 204z', 'M250 354Q290 386 340 366L490 306 400 316z'],
    arm: 'M196 296Q256 288 280 326 236 344 196 318z',
    gill: 'M178 226q34 52 0 116',
    eye: [130, 288, 15],
    mouth: <path d="M80 316Q110 324 136 316" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />,
    over: (_, P) => P({ id: 'front', children: <path d="M70 250Q68 192 122 188L128 256z" fill="#fff" fillOpacity=".12" /> }),
    pattern: (m) => <><path d="M40 160Q260 180 540 270V288Q300 262 60 260z" fill={m === 'couleurs' ? '#3f6f9a' : '#3fae7a'} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={190 + ((i * 59) % 290)} cy={232 + ((i * 31) % 100)} r="5" fill="#1f6fa8" />)}</>,
    back: (m) => (m === 'chasse' ? surface(150) : m === 'abri' ? <>{surface(80)}<g transform="translate(300 88)">{limb('M-190 0H190', 46, '#8a6a44')}<path d="M-150-6h80M-20 4h110M120-6h40" stroke="#5e4529" strokeWidth="5" strokeLinecap="round" />{weeds([-150, -60, 60, 130], 74, '#5f8a3c')}</g></> : null),
    front: (m) => (m === 'chasse' ? <Pass a="translate(100px, 220px)" b="translate(0px, 110px)" c="translate(-260px, 60px)" t={4}>{flyer}</Pass> : m === 'abri' ? <>{[[120, 170], [190, 190], [260, 166], [420, 186]].map(([x, y], i) => <Alt key={x} m="translate(-10px, 6px)" t={1.6} d={i * 0.4}><g transform={`translate(${x} ${y})`}>{minnow('#dfeaf0', 0.6)}</g></Alt>)}</> : null),
    act: { chasse: { m: 'translate(-40px, -30px) rotate(5deg)', t: 4 } },
    place: { abri: 'translate(-60px, 110px) scale(.62)' },
    mates: { abri: ['translate(150px, 170px) scale(.42)'] },
    parts: [
      part('front', 'Le front', 64, 196, 'Haut et carré chez le mâle, arrondi chez la femelle.'),
      part('dos', 'La grande nageoire', 262, 112, 'Elle va de la tête à la queue. Dressée ou repliée, elle l’aide à tourner et à filer droit.'),
      part('corps', 'Les couleurs', 350, 284, 'Doré, vert, bleu. Elles peuvent changer en quelques secondes. Elles disparaissent quand le poisson meurt.'),
      part('queue', 'La queue', 566, 288, 'En forme de fourche : c’est une très bonne nageuse.'),
      part('bouche', 'La bouche', 86, 370, 'Remplie de petites dents serrées. Une proie attrapée ne glisse plus.'),
    ],
    modes: [
      mode('chasse', 'Elle chasse', Zap, OPEN, 'Un poisson volant s’échappe dans les airs. Elle le suit par-dessous et l’attend à l’endroit où il retombe !'),
      mode('abri', 'Sous un tronc', Fish, OPEN, 'Au large, un simple tronc qui flotte attire toute une foule. Les petits s’y cachent, les grands viennent manger.'),
      mode('couleurs', 'Elle change', Palette, OPEN, 'Excitée ou en danger, elle change de couleurs. Et elle grandit très vite : plus de 1 m en un an environ !'),
    ],
  },
  'voilier': {
    title: 'La voile et l’épée',
    body: 'M10 270L128 250Q240 226 380 254 470 270 520 276V292Q470 304 380 318 240 334 140 312L104 288z',
    skin: '#3b6ea3',
    skins: { chasse: '#5a4f9a' },
    fin: '#2a4f8a',
    tail: 'M510 274L594 160Q536 284 594 408L510 294z',
    fins: ['M400 316L424 352 452 306z'],
    arm: 'M196 296Q256 304 292 350 226 344 188 308z',
    gill: 'M190 242q30 38 0 74',
    eye: [156, 268, 14],
    pattern: (m) => <><path d="M0 292Q240 300 540 284V400H0z" fill="#e4ecef" />{[230, 270, 310, 350, 390, 430].map((x) => <path key={x} d={`M${x} 236v66`} stroke={m === 'chasse' ? '#a8e0f5' : '#6fa3cf'} strokeWidth="9" strokeDasharray="6 9" />)}</>,
    under: (m, P) => (
      <>
        {P({
          id: 'voile',
          children: (
            <g style={{ transformOrigin: '320px 246px', transform: m === 'file' ? 'scale(1, .1)' : undefined, transition: 'transform .6s' }}>
              {shape('M180 246Q190 110 260 78 330 50 400 84 456 122 462 266 320 236 180 246z', '#2f5fae')}
              <path d="M220 240Q222 140 262 82M262 238L286 74M304 240L322 66M346 244L360 72M388 252L394 86M426 258L426 112" stroke={INK} strokeOpacity=".5" strokeWidth="4" fill="none" />
              {[[250, 150], [296, 120], [340, 160], [380, 126], [300, 190], [400, 190], [244, 200]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#17305c" />)}
            </g>
          ),
        })}
        {P({ id: 'filets', children: limb('M210 318Q270 380 340 400', 6, '#2a4f8a') })}
      </>
    ),
    over: (_, P) => P({ id: 'epee', children: shape('M-6 270L132 250 140 274 100 282z', '#2a4f8a', 4) }),
    front: (m) => (m === 'chasse' ? <>{[0, 1, 2, 3, 4].map((i) => <Alt key={i} m="translate(-14px, 10px)" t={1.2} d={i * 0.3}><g transform={`translate(${-20 - (i % 2) * 50} ${190 + i * 40})`}>{minnow('#dfeaf0', 0.8)}</g></Alt>)}</> : null),
    act: { chasse: { m: 'rotate(7deg)', t: 2.4, o: '400px 285px' }, file: { m: 'translateX(-50px)', t: 3 } },
    parts: [
      part('voile', 'La voile', 320, 128, 'Il la dresse pour paraître plus grand, bloquer un banc de poissons ou tourner sans déraper.'),
      part('epee', 'L’épée', 40, 230, 'C’est le haut de sa mâchoire. Bordée de toutes petites dents, elle sert à frapper.'),
      part('filets', 'Les deux fils', 316, 426, 'Ce sont des nageoires très fines, sous le ventre. Il peut les ranger dans un creux.'),
      part('corps', 'Les couleurs', 450, 286, 'Il peut les allumer en un instant : des barres claires brillent quand il attaque.'),
      part('queue', 'La queue', 568, 284, 'Haute et rigide. C’est elle qui le propulse.'),
    ],
    modes: [
      mode('voile', 'Voile dressée', Wind, OPEN, 'Il nage tranquillement, voile ouverte. En surface, elle dépasse parfois de l’eau.'),
      mode('chasse', 'Il chasse', Users, OPEN, 'Ils attaquent chacun leur tour. Un coup d’épée sur le côté, et un petit poisson blessé quitte le banc.'),
      mode('file', 'Il file', Zap, OPEN, 'Il range sa voile dans un creux de son dos. L’eau glisse mieux et il part comme une flèche.'),
    ],
  },
  'poisson-volant': {
    title: 'Le planeur des vagues',
    body: 'M66 288Q100 248 200 244 380 248 516 278V294Q380 326 200 330 100 324 66 288z',
    skin: '#3f7fb8',
    fin: '#bfe3f2',
    tail: 'M508 276L572 222Q552 284 592 384L508 296z',
    fins: ['M404 262L446 228 460 272z', 'M360 312Q392 368 452 384 440 336 412 304z'],
    gill: 'M184 256q26 32 0 64',
    eye: [130, 278, 19],
    mouth: <path d="M68 292Q84 300 98 296" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: () => <path d="M0 294Q260 300 540 288V400H0z" fill="#eef4f6" />,
    over: (m, P) =>
      P({
        id: 'ailes',
        children: (
          <g style={{ transformOrigin: '210px 276px', transform: m === 'fuit' ? 'rotate(14deg) scale(1, .28)' : undefined, transition: 'transform .6s' }}>
            <Alt m="rotate(3deg)" t={0.7} o="210px 276px">
              {shape('M204 280Q230 120 420 50 446 60 430 96 400 214 262 288z', '#cfeaf6')}
              <path d="M222 272Q270 150 410 70M236 276Q300 190 424 100M250 280Q330 226 410 150" stroke={INK} strokeOpacity=".4" strokeWidth="4" fill="none" />
            </Alt>
          </g>
        ),
      }),
    back: (m) =>
      m === 'plane' ? (
        <><path d={`M-900 470${'q50-22 100 0t100 0'.repeat(12)}V1300H-900z`} fill="#1c7fa8" stroke="#fff" strokeWidth="6" /><circle cx="520" cy="70" r="40" fill="#fbd679" /></>
      ) : m === 'oeufs' ? (
        surface(90)
      ) : (
        surface(110)
      ),
    front: (m) =>
      m === 'fuit' ? (
        <Pass a="translate(720px, 440px)" b="translate(420px, 440px)" c="translate(200px, 460px)" t={5}>{bigFish('#1d6f5c')}</Pass>
      ) : m === 'oeufs' ? (
        <g>{limb('M330 96Q360 170 330 250 300 330 340 420', 12, '#a08a3c')}{limb('M340 170Q400 160 420 190M326 260Q270 250 250 280M322 340Q380 330 404 360', 8, '#a08a3c')}{[[372, 176], [398, 172], [420, 206], [296, 250], [262, 262], [250, 300], [360, 326], [392, 338], [404, 378], [330, 410]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="10" fill="#fbe08a" stroke={INK} strokeWidth="3" />)}</g>
      ) : null,
    act: { plane: { m: 'translate(-20px, -26px)', t: 5 }, fuit: { m: 'translate(-60px, -60px) rotate(16deg)', t: 5 } },
    place: { oeufs: 'translate(-150px, 120px) scale(.5)' },
    parts: [
      part('ailes', 'Les ailes', 330, 150, 'Ce sont ses nageoires de côté, très grandes. Il ne les bat pas : il plane, comme un avion en papier.'),
      part('queue', 'La queue', 566, 330, 'Le bas est plus long. Elle continue de battre dans l’eau quand le corps est déjà dehors : un vrai moteur !'),
      part('oeil', 'Les grands yeux', 116, 230, 'Il voit bien dans l’eau et aussi dans l’air.'),
      part('corps', 'Deux couleurs', 300, 306, 'Bleu dessus, argent dessous. Les oiseaux et les gros poissons le repèrent mal.'),
      part('dos', 'Les petites ailes', 404, 356, 'Chez certaines espèces, les nageoires du ventre s’ouvrent aussi. Cela fait quatre ailes !'),
    ],
    modes: [
      mode('plane', 'Il plane', Wind, SKY, 'Il file sous la surface, sort et ouvre ses ailes. Il peut planer sur plus de 100 m.'),
      mode('fuit', 'Il s’échappe', ShieldAlert, OPEN, 'Une coryphène arrive ! Ailes serrées, il accélère et perce la surface. Le chasseur ne le voit plus.'),
      mode('oeufs', 'Ses œufs', Egg, OPEN, 'Beaucoup d’espèces accrochent leurs œufs à des algues ou des objets qui flottent, avec de petits fils collants.'),
    ],
  },
};

export const OFFSHORE: Record<string, Schema> = Object.fromEntries(
  Object.entries(LOOKS).map(([id, f]) => [id, { title: f.title, parts: f.parts, modes: f.modes, draw: drawFish(id, f) }]),
);
