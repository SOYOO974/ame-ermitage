// Schémas des petits animaux du fond (synapte, oursins, nacre, ver sapin, limaces, ophiure) et des milieux (sable, vase, débris).
import type { ReactNode } from 'react';
import { Anchor, Baby, CloudRain, Droplets, EyeOff, Fish, Footprints, Hammer, Hand, House, Moon, Mountain, Palette, ShieldAlert, Sprout, Sun, Users, Utensils, Waves, Wind } from 'lucide-react';
import { Act, Alt, bigFish, bush, crablet, DAY, DUSK, Flow, Grow, INK, limb, link, loupe, minnow, mode, MUD, NIGHT, only, part, Pass, rock, sandAt, shape, Show, stars, sunRays, weeds, wormlet } from './schema-outils';
import type { Schema, SchemaMode, SchemaPart } from './schemas';

const entry = (title: string, parts: SchemaPart[], modes: [SchemaMode, SchemaMode, SchemaMode], draw: Schema['draw']): Schema => ({ title, parts, modes, draw: (m, P) => draw(m, only(parts, P)) });
const spread = (n: number, x: number, y: number, w: number, h: number, f: (x: number, y: number, i: number) => ReactNode) => Array.from({ length: n }, (_, i) => f(x + ((i * 0.7548777) % 1) * w, y + ((i * 0.5698403) % 1) * h, i));

/* ---------- Synapte ---------- */

const SNAKE = 'M150 300Q200 220 270 280T400 330 520 280 640 330 900 300';
const synapta = entry(
  'Le serpent qui n’en est pas un',
  [
    part('tentacules', 'La couronne', 74, 214, 'Une quinzaine de tentacules en forme de plume. Chacun à son tour, ils se posent sur le fond et vont à la bouche.'),
    part('peau', 'La peau', 330, 246, 'Très fine et molle. L’animal est rempli d’eau : hors de l’eau, il s’effondre et se déchire.'),
    part('ancres', 'Les petites ancres', 520, 172, 'Dans sa peau, de minuscules ancres s’accrochent comme du velcro. C’est ainsi qu’elle avance.'),
    part('intestin', 'L’intestin', 440, 400, 'Un long tube tout simple. Il garde la nourriture et rejette le sable propre.'),
  ],
  [
    mode('mange', 'Elle mange', Utensils, DAY, 'Elle balaie le fond avec ses plumes et les lèche une par une, comme des doigts pleins de confiture.'),
    mode('avance', 'Elle avance', Waves, DUSK, 'Elle se gonfle et se dégonfle par morceaux : une vague parcourt son corps. Elle n’a ni pattes ni pieds.'),
    mode('courte', 'Un danger\u00a0!', ShieldAlert, DUSK, 'Elle se raccourcit d’un coup. Si on la tire, elle peut se couper en deux. On ne la touche pas.'),
  ],
  (m, P) => (
    <g>
      {sandAt(360)}
      <g pointerEvents="none">{weeds([20, 240, 460, 560], 372)}</g>
      <Alt m={m === 'avance' ? 'translateX(-24px) scaleX(1.05)' : 'translateY(4px)'} t={1.6}>
        <Act m={m === 'courte' ? 'scaleX(.55)' : 'none'} t={5} o="620px 300px">
          {P({ id: 'tentacules', children: [-150, -120, -90, -60, 180, 150, 120].map((a, i) => <Alt key={a} m={`rotate(${m === 'mange' ? 30 : 8}deg)`} t={1.1} d={i * 0.4} o="150px 300px"><g transform={`translate(150 300) rotate(${a})`}>{limb('M10 0H78', 7, '#fff3df')}{[28, 44, 60, 76].map((x) => <path key={x} d={`M${x} 0l10-14M${x} 0l10 14`} stroke="#fff3df" strokeWidth="5" strokeLinecap="round" />)}</g></Alt>) })}
          {P({ id: 'peau', children: <>{limb(SNAKE, 58, '#c9a56a')}<path d={SNAKE} fill="none" stroke="#7a5230" strokeWidth="58" strokeDasharray="16 38" strokeOpacity=".55" /></> })}
          {P({ id: 'intestin', children: <><path d={SNAKE} fill="none" stroke="transparent" strokeWidth="30" /><path d={SNAKE} fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d={SNAKE} fill="none" stroke="#f0998a" strokeWidth="12" strokeLinecap="round" /></> })}
          <circle cx="150" cy="300" r="13" fill="#7a2f2a" stroke={INK} strokeWidth="4" pointerEvents="none" />
        </Act>
      </Alt>
      {link('M488 134Q460 190 430 290')}
      {P({ id: 'ancres', children: loupe(524, 88, [[-22, -14, -20], [20, -20, 30], [0, 22, 0]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(.8)`}>{limb('M0-24V20M-18 8Q-14 26 0 26 14 26 18 8', 5, '#fff')}<circle cy="-28" r="6" fill="none" stroke="#fff" strokeWidth="4" /></g>)) })}
      {m === 'mange' && <g pointerEvents="none"><Flow path={[[40, 390], [90, 350], [146, 302]]} spread={50} n={8} color="#b9893f" t={4} /></g>}
    </g>
  ),
);

/* ---------- Oursins, vus de côté ---------- */

const ball = (cx: number, cy: number, rx: number, ry: number, n: number, len: number, w: number, color: string, tip: string, from = -100, to = 100) =>
  Array.from({ length: n }, (_, i) => {
    const a = from + ((to - from) * i) / (n - 1);
    const r = (a * Math.PI) / 180;
    const x = cx + Math.sin(r) * rx;
    const y = cy - Math.cos(r) * ry;
    return (
      <Alt key={i} m={`rotate(${i % 2 ? 7 : -7}deg)`} t={2.2} d={i * 0.27} o={`${x}px ${y}px`}>
        <g transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d={`M${-w / 2} 6L${-w * 0.42} ${-len}Q0 ${-len - w * 0.7} ${w * 0.42} ${-len}L${w / 2} 6z`} fill={color} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d={`M${-w * 0.42} ${-len + 8}H${w * 0.42}`} stroke={tip} strokeWidth={Math.max(5, w * 0.4)} />
        </g>
      </Alt>
    );
  });
const feet = (xs: number[], y: number, h: number) => xs.map((x, i) => <Alt key={x} m="translateX(9px)" t={1.4} d={i * 0.3}>{limb(`M${x} ${y}q${i % 2 ? 10 : -10} ${h / 2} 0 ${h}`, 5, '#ff9f7a')}<ellipse cx={x} cy={y + h} rx="9" ry="5" fill="#ffc4a8" stroke={INK} strokeWidth="3" /></Alt>);
const mouthful = (x: number, y: number) => <>{shape(`M${x - 40} ${y - 44}Q${x} ${y - 62} ${x + 40} ${y - 44}L${x + 20} ${y}H${x - 20}z`, '#f1e2c2', 4)}<path d={`M${x - 20} ${y}l8 22 8-22zM${x - 4} ${y}l6 26 6-26zM${x + 8} ${y}l6 22 7-22z`} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></>;

const white = entry(
  'L’oursin au chapeau',
  [
    part('chapeau', 'Le chapeau', 300, 96, 'Des feuilles, des coquilles, des débris. Cela le protège du soleil et le cache sans doute des poissons.'),
    part('piquants', 'Les piquants', 500, 236, 'Courts et nombreux, blancs ou orangés.'),
    part('pinces', 'Les petites pinces', 92, 212, 'Entre les piquants, de minuscules pinces à trois dents. Elles nettoient sa coquille et le défendent.', 'Elles peuvent piquer un peu : je le regarde sans le prendre.'),
    part('pieds', 'Les pieds-ventouses', 420, 470, 'Ils collent au sol pour avancer. Ceux du dessus tiennent le chapeau !'),
    part('dents', 'Les dents', 300, 410, 'Cinq dents dessous. Elles coupent les algues et les feuilles de l’herbier.'),
  ],
  [
    mode('chapeau', 'Il s’habille', Sun, DAY, 'Le soleil tape ? Il attrape une feuille et la passe de pied en pied jusqu’en haut.'),
    mode('broute', 'Il broute', Utensils, DAY, 'C’est l’un des plus gros mangeurs de l’herbier. Quelques-uns, c’est très bien : l’algue reste courte.'),
    mode('petits', 'Ses petits', Baby, DUSK, 'Mâles et femelles lâchent leurs œufs et leur semence dans l’eau. Les bébés flottent plusieurs semaines avant de se poser.'),
  ],
  (m, P) => (
    <g>
      {m === 'chapeau' && <g pointerEvents="none">{sunRays}</g>}
      {sandAt(480)}
      <g pointerEvents="none">{weeds([20, 60, 480, 530], 494)}</g>
      <Alt m={m === 'broute' ? 'translateX(-18px)' : 'translateY(2px)'} t={2.4}>
        {P({ id: 'pieds', children: feet([190, 240, 360, 410], 406, 66) })}
        {P({ id: 'piquants', children: <>{ball(300, 310, 168, 122, 33, 40, 11, '#fffaf0', '#f2923c', -112, 112)}</> })}
        {shape('M126 330Q130 180 300 180 470 180 474 330 470 410 400 422H200Q130 410 126 330z', '#5a3f6b')}
        <path d="M200 420Q160 300 230 194M300 422V182M400 420Q440 300 370 194" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="8" strokeDasharray="2 14" strokeLinecap="round" pointerEvents="none" />
        {P({ id: 'dents', children: <Alt m="translateY(6px)" t={0.7}>{mouthful(300, 432)}</Alt> })}
        {P({ id: 'chapeau', children: <>{limb('M226 158Q270 130 330 150', 17, '#5fae5f')}{limb('M280 146Q330 120 390 160', 17, '#8a9a4c')}{shape('M296 140Q300 108 330 110 356 118 352 144z', '#f3dcc0', 4)}{m === 'chapeau' && <Pass a="translate(60px, 380px) rotate(-60deg)" b="translate(150px, 250px) rotate(-40deg)" c="translate(280px, 128px)" t={5}>{limb('M-34 0Q0-18 34 0', 15, '#6fae5a')}</Pass>}</> })}
      </Alt>
      {m === 'petits' && <g pointerEvents="none"><Flow path={[[300, 170], [330, 80], [420, -40]]} spread={60} n={22} color="#fff" /></g>}
      {link('M134 136Q150 170 176 226')}
      {P({ id: 'pinces', children: loupe(82, 116, <g>{limb('M0 52V6', 6, '#fff3df')}{[-1, 1].map((s) => <Alt key={s} m={`rotate(${s * 22}deg)`} t={1} o="0px 6px">{shape(`M0 8Q${s * 26}-6 ${s * 20}-34 ${s * 10}-46 ${s * 4}-40 ${s * 12}-18 0-6z`, '#e8c6e0', 4)}</Alt>)}</g>) })}
    </g>
  ),
);

const hole = rock('M-900 1200V330Q-300 300 40 330 110 340 120 400 130 500 300 506 470 500 480 400 490 340 560 330 1000 310 1500 330V1200z');
const pencil = entry(
  'L’oursin aux gros crayons',
  [
    part('crayons', 'Les crayons', 470, 132, 'Des piquants épais et ronds. Ils ne piquent presque pas : ils servent à se coincer. On a même écrit avec sur des ardoises !'),
    part('paves', 'Les petits pavés', 300, 300, 'De tout petits piquants plats couvrent la coquille, comme un carrelage.'),
    part('pieds', 'Les pieds-ventouses', 404, 452, 'Ils sont très forts. Même une grosse vague ne le décolle pas.'),
    part('dents', 'Les dents', 300, 440, 'Elles raclent les algues dures qui couvrent la roche.'),
    part('trou', 'Son trou', 100, 440, 'Toujours le même ou presque. Il y revient après sa sortie.'),
  ],
  [
    mode('jour', 'Le jour', House, DAY, 'Il écarte ses crayons et se coince dans son trou. Un poisson ne peut plus le tirer dehors.'),
    mode('nuit', 'La nuit', Moon, NIGHT, 'Il baisse ses crayons, sort et broute autour de chez lui.'),
    mode('vague', 'La vague', Waves, DUSK, 'Il vit là où la mer tape. Coincé et collé, il attend que la vague passe.'),
  ],
  (m, P) => (
    <g>
      {m === 'nuit' && <g pointerEvents="none">{stars}</g>}
      {P({ id: 'trou', children: hole })}
      <Alt m={m === 'nuit' ? 'translate(-40px, -14px)' : 'translateY(2px)'} t={m === 'nuit' ? 5 : 2}>
        {P({ id: 'pieds', children: feet([212, 252, 350, 390], 428, 46) })}
        {P({ id: 'crayons', children: ball(300, 330, 116, 92, 13, m === 'nuit' ? 118 : 138, 34, '#b8453a', '#f3dcc0', -96, 96) })}
        {shape('M166 350Q170 236 300 232 430 236 434 350 430 424 372 434H228Q170 424 166 350z', '#7a2f3a')}
        {P({ id: 'paves', children: spread(28, 190, 256, 220, 150, (x, y, i) => <circle key={i} cx={x} cy={y} r="13" fill="#d9705e" stroke={INK} strokeWidth="3.5" />) })}
        {P({ id: 'dents', children: mouthful(300, 442) })}
      </Alt>
      {m === 'vague' && <g pointerEvents="none"><Pass a="translate(-900px, 0)" b="translate(-100px, 0)" c="translate(900px, 0)" t={5}><path d="M-300 340Q-60 60 160 140 260 190 200 240 330 200 420 340z" fill="#fff" fillOpacity=".5" stroke="#fff" strokeWidth="8" /></Pass></g>}
    </g>
  ),
);

const borer = entry(
  'Le creuseur de roche',
  [
    part('piquants', 'Les piquants', 450, 214, 'Courts et pointus. Ils frottent la roche et agrandissent le trou.', 'Ils peuvent se casser dans la peau. Je ne marche pas sur le platier.'),
    part('dents', 'Les cinq dents', 300, 432, 'Elles grattent la roche pour manger les algues. Elles s’usent, mais repoussent toute la vie.'),
    part('trou', 'La maison', 100, 440, 'Il la creuse lui-même, petit à petit, pendant des années.'),
    part('jardin', 'Le jardin', 62, 288, 'Les algues qui poussent autour, et celles que les vagues lui apportent, font son repas.'),
    part('sable', 'La poudre', 470, 470, 'La roche grattée devient du sable très fin.'),
  ],
  [
    mode('creuse', 'Il creuse', Hammer, DAY, 'Dents dessous, piquants autour : il tourne et frotte. Le trou est pile à sa taille.'),
    mode('garde', 'C’est chez lui', ShieldAlert, DUSK, 'Un autre oursin arrive ? Il le repousse avec ses piquants. Un trou, un oursin.'),
    mode('trop', 'Trop nombreux', Users, DAY, 'S’il n’y a plus assez de poissons pour en manger, ils deviennent trop nombreux et le récif s’use.'),
  ],
  (m, P) => (
    <g>
      {P({ id: 'trou', children: hole })}
      {P({ id: 'jardin', children: <g stroke="#5fae5f" strokeWidth="7" strokeLinecap="round" fill="none">{[-20, 6, 30, 54, 78, 560, 586].map((x) => <path key={x} d={`M${x} ${322}q-6-14 0-28M${x + 11} ${322}q6-12 2-32`} />)}</g> })}
      <Alt m={m === 'creuse' ? 'rotate(9deg)' : 'rotate(2deg)'} t={m === 'creuse' ? 0.9 : 2.4} o="300px 350px">
        {P({ id: 'piquants', children: ball(300, 348, 108, 84, 25, 66, 15, '#6b4a7a', '#e9dcf0', -112, 112) })}
        {shape('M180 366Q184 260 300 256 416 260 420 366 414 424 366 432H234Q186 424 180 366z', '#3a2547')}
        <path d="M240 428Q216 340 262 266M300 430V260M360 428Q384 340 338 266" fill="none" stroke="#cbb6dd" strokeWidth="7" strokeDasharray="2 13" strokeLinecap="round" pointerEvents="none" />
        {P({ id: 'dents', children: <Alt m="translateY(12px)" t={0.6}>{mouthful(300, 446)}</Alt> })}
      </Alt>
      {P({ id: 'sable', children: <><circle cx="430" cy="470" r="40" fill="transparent" /><Flow path={[[330, 470], [410, 440], [500, 300]]} spread={24} n={9} r={5} color="#fffaf0" t={4} /></> })}
      <g pointerEvents="none">
        {m === 'garde' && <Alt m="translateX(-40px)" t={1.6}><g transform="translate(560 270) scale(.42) translate(-300 -350)">{ball(300, 348, 108, 84, 21, 66, 15, '#8a5a4a', '#f3dcc0', -112, 112)}{shape('M180 366Q184 260 300 256 416 260 420 366 414 424 366 432H234Q186 424 180 366z', '#5a2f25')}</g></Alt>}
        {m === 'trop' && [[40, 420], [560, 430], [90, 520], [500, 530]].map(([x, y]) => <g key={y} transform={`translate(${x} ${y}) scale(.36) translate(-300 -350)`}><circle cx="300" cy="356" r="180" fill="#5a4c3c" />{ball(300, 348, 108, 84, 17, 60, 17, '#6b4a7a', '#e9dcf0', -112, 112)}{shape('M180 366Q184 260 300 256 416 260 420 366 414 424 366 432H234Q186 424 180 366z', '#3a2547')}</g>)}
      </g>
    </g>
  ),
);

/* ---------- Nacre ---------- */

const pen = entry(
  'L’éventail planté dans le sable',
  [
    part('coquille', 'La coquille', 420, 300, 'Deux moitiés fines et cassantes. La pointe est enfoncée dans le sable.', 'Ses bords coupent comme du verre. Je regarde où je pose les pieds.'),
    part('branchies', 'Le filtre', 300, 246, 'Ses branchies prennent l’oxygène et trient les miettes de nourriture.'),
    part('muscle', 'Le muscle', 336, 350, 'Il ferme la coquille quand une ombre passe.'),
    part('fils', 'Les fils', 250, 500, 'Elle fabrique des fils solides et brillants. Ils l’accrochent aux grains de sable et aux cailloux.'),
    part('locataire', 'Le locataire', 210, 180, 'Une petite crevette ou un petit crabe vit parfois à l’intérieur, bien à l’abri.'),
  ],
  [
    mode('filtre', 'Elle filtre', Droplets, DAY, 'L’eau entre, passe dans le filtre, puis ressort plus claire.'),
    mode('ferme', 'Une ombre', EyeOff, DUSK, 'Elle sent la lumière changer et se referme.'),
    mode('pied', 'Un pied', Footprints, DAY, 'On ne voit que le bord qui dépasse. Un pas de trop et la coquille se casse. Je nage au lieu de marcher.'),
  ],
  (m, P) => (
    <g>
      <path d="M-900 370q450 18 900 0 150-12 300 0t300 0q450-14 900 0V1200H-900z" fill="#e6d3a2" pointerEvents="none" />
      <g pointerEvents="none">{weeds([30, 80, 500, 550], 376)}</g>
      <Act m={m === 'ferme' ? 'scaleX(.72)' : 'none'} t={5} o="300px 500px">
        {P({ id: 'coquille', children: <>{shape('M300 520Q180 330 150 150 190 96 300 90 410 96 450 150 420 330 300 520z', '#8a6b4a')}<path d="M170 170Q300 110 430 170M184 220Q300 166 416 220M206 280Q300 236 394 280" fill="none" stroke="#c9a878" strokeWidth="6" /></> })}
        {shape('M300 470Q214 320 190 170 220 128 300 124 380 128 410 170 386 320 300 470z', '#f7e2ec')}
        {P({ id: 'branchies', children: <>{shape('M226 180Q300 150 374 180 366 280 312 330H288Q234 280 226 180z', '#f6b3a2', 4)}<path d="M246 190L286 310M270 182L294 312M300 178V314M330 182L306 312M354 190L314 310" stroke="#b9475f" strokeWidth="4" strokeLinecap="round" /></> })}
        {P({ id: 'muscle', children: <circle cx="300" cy="366" r="26" fill="#e9b39a" stroke={INK} strokeWidth="4" /> })}
        {P({ id: 'locataire', children: <Alt m="translate(16px, 8px)" t={2.2}><g transform="translate(250 160) scale(.9)">{crablet}</g></Alt> })}
      </Act>
      <g>
        <path d="M-900 370q450 18 900 0 150-12 300 0t300 0q450-14 900 0V1200H-900z" fill="#f3e3bb" fillOpacity=".6" stroke="#d6c08c" strokeWidth="6" pointerEvents="none" />
        {P({ id: 'fils', children: <><path d="M220 450h160v90h-160z" fill="transparent" />{[-46, -24, 0, 24, 46].map((dx) => <path key={dx} d={`M300 480Q${300 + dx / 2} 510 ${300 + dx * 1.6} 540`} fill="none" stroke="#b9862f" strokeWidth="5" strokeLinecap="round" />)}</> })}
      </g>
      <g pointerEvents="none">
        {m === 'filtre' && <><Flow path={[[60, 40], [250, 170], [300, 300]]} spread={60} n={9} color="#8a6a3a" /><Flow path={[[330, 260], [390, 110], [560, 30]]} spread={40} n={7} color="#d8f7ff" /></>}
        {m === 'ferme' && <Pass a="translate(760px, 40px)" b="translate(320px, 30px)" c="translate(-160px, 40px)" t={5}><g transform="scale(.9)">{bigFish()}</g></Pass>}
        {m === 'pied' && <Act m="translateY(64px)" t={5}>{shape('M250-500L262-60Q258-16 236 20 226 50 260 54H398Q414 30 388 14 344 0 340-40L352-500z', '#d9a273')}</Act>}
      </g>
    </g>
  ),
);

/* ---------- Ver sapin ---------- */

const plume = (x: number, c: string) => (
  <g key={x}>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x} ${236 - i * 46}Q${x - 46 + i * 9} ${230 - i * 46} ${x - 76 + i * 15} ${198 - i * 46}M${x} ${236 - i * 46}Q${x + 46 - i * 9} ${230 - i * 46} ${x + 76 - i * 15} ${198 - i * 46}`} fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x} ${236 - i * 46}Q${x - 46 + i * 9} ${230 - i * 46} ${x - 76 + i * 15} ${198 - i * 46}M${x} ${236 - i * 46}Q${x + 46 - i * 9} ${230 - i * 46} ${x + 76 - i * 15} ${198 - i * 46}`} fill="none" stroke={c} strokeWidth="14" strokeLinecap="round" />)}
    {limb(`M${x} 290V66`, 13, c)}
  </g>
);
const treeWorm = entry(
  'Deux sapins pour un seul ver',
  [
    part('panaches', 'Les panaches', 386, 130, 'Deux spirales de plumes. Elles attrapent le plancton et servent aussi à respirer.'),
    part('bouchon', 'Le bouchon', 300, 262, 'Quand le ver rentre, ce petit couvercle ferme la porte derrière lui.'),
    part('tube', 'Le tube', 404, 400, 'Un tuyau de calcaire fabriqué par le ver. Il l’allonge à mesure que le corail grandit autour.'),
    part('corps', 'Le corps', 300, 446, 'Il ne sort jamais ! Le ver passe toute sa vie dans le même tube.'),
    part('corail', 'Le corail', 90, 430, 'Il s’est installé dessus tout petit. Le corail vivant l’entoure et le protège.'),
  ],
  [
    mode('peche', 'Il pêche', Utensils, DAY, 'De petits poils sur les plumes poussent la nourriture jusqu’à la bouche, au milieu.'),
    mode('ombre', 'Une ombre\u00a0!', EyeOff, DUSK, 'Des yeux minuscules sur ses plumes voient l’ombre arriver. Pfuit ! Il disparaît en un clin d’œil.'),
    mode('couleurs', 'Les couleurs', Palette, DAY, 'Bleu, jaune, rouge, blanc… Chaque ver garde la sienne. Ils vivent souvent à plusieurs sur le même corail.'),
  ],
  (m, P) => (
    <g>
      {P({ id: 'corail', children: <>{shape('M-900 1200V340Q-300 300 0 330 160 300 262 316V540H338V316Q460 300 620 330 1000 300 1500 340V1200z', '#c9a24e')}{spread(40, -40, 350, 680, 180, (x, y, i) => (x > 240 && x < 360 ? null : <circle key={i} cx={x} cy={y} r="8" fill="#e6c878" stroke={INK} strokeOpacity=".4" strokeWidth="3" />))}</> })}
      {P({ id: 'tube', children: shape('M262 310V500Q262 540 300 540 338 540 338 500V310L356 296H244z', '#fbf6e9') })}
      <path d="M274 312V498Q274 526 300 526 326 526 326 498V312z" fill="#6b5a3a" pointerEvents="none" />
      <g clipPath="url(#sp-tree)">
        <clipPath id="sp-tree"><path d="M-900-900H1500V310H326V526H274V310H-900z" /></clipPath>
        <Act m={m === 'ombre' ? 'translateY(262px)' : 'none'} t={6}>
          {P({ id: 'corps', children: <>{limb('M300 300V480', 26, m === 'couleurs' ? '#f2b632' : '#e8698d')}<path d="M288 330h24M288 356h24M288 382h24M288 408h24M288 434h24M288 460h24" stroke={INK} strokeOpacity=".5" strokeWidth="4" /></> })}
          {P({ id: 'panaches', children: <Act m={m === 'ombre' ? 'scaleX(.18)' : 'none'} t={6} o="300px 280px"><Alt m="rotate(3deg)" t={2.4} o="300px 300px">{plume(214, m === 'couleurs' ? '#f2b632' : '#e8698d')}{plume(386, m === 'couleurs' ? '#f2b632' : '#e8698d')}{limb('M214 290Q260 300 300 306M386 290Q340 300 300 306', 13, m === 'couleurs' ? '#f2b632' : '#e8698d')}</Alt></Act> })}
          {P({ id: 'bouchon', children: <>{limb('M300 306V270', 9, '#fff3df')}<ellipse cx="300" cy="262" rx="26" ry="11" fill="#fff3df" stroke={INK} strokeWidth="4" /></> })}
        </Act>
      </g>
      <g pointerEvents="none">
        {m === 'peche' && <Flow path={[[60, 20], [250, 130], [300, 290]]} spread={120} n={14} />}
        {m === 'ombre' && <Pass a="translate(760px, 60px)" b="translate(330px, 60px)" c="translate(-200px, 60px)" t={6}><g transform="scale(.9)">{bigFish()}</g></Pass>}
        {m === 'couleurs' && [[60, '#2f8fb0'], [540, '#fff']].map(([x, c]) => <g key={x} transform={`translate(${x} 324) scale(.42) translate(-300 -300)`}>{plume(214, c as string)}{plume(386, c as string)}</g>)}
      </g>
    </g>
  ),
);

/* ---------- Limaces de mer ---------- */

const slug = entry(
  'La limace qui se protège toute seule',
  [
    part('bosses', 'Les bosses', 330, 230, 'Des bosses jaunes sur des lignes bleues et noires. Impossible de ne pas la voir, et c’est voulu.'),
    part('cornes', 'Les cornes', 126, 208, 'Deux petites cornes jaunes. Elles sentent les odeurs dans l’eau et guident la limace vers son éponge.'),
    part('poison', 'La peau', 470, 292, 'Elle fabrique un liquide au très mauvais goût, avec le poison des éponges qu’elle mange.'),
    part('branchies', 'Les branchies', 410, 428, 'Beaucoup de limaces les portent en bouquet sur le dos. Les siennes sont cachées dessous, sur les côtés.'),
    part('pied', 'Le pied', 236, 440, 'Large et plat. Elle glisse dessus sur un peu de bave.'),
  ],
  [
    mode('mange', 'Elle mange', Utensils, DAY, 'Elle ne croque pas : elle ramollit l’éponge et l’aspire. Elle garde le poison pour elle.'),
    mode('poisson', 'Un poisson', Fish, DUSK, 'Il goûte… beurk ! Il recrache et n’oubliera pas ces couleurs.'),
    mode('oeufs', 'Les œufs', Baby, DAY, 'Elle pond un ruban d’œufs collé à la roche. Chaque limace est à la fois mâle et femelle.'),
  ],
  (m, P) => (
    <g>
      <g pointerEvents="none">{rock('M-900 1200V450Q-200 420 100 450 340 430 560 450 1000 430 1500 450V1200z')}</g>
      {m === 'mange' && <g pointerEvents="none" transform="translate(-10 452)">{shape('M-70 10Q-80-80-30-100 0-150 40-110 76-130 80-80 100-40 84 10z', '#e8823c')}{[[-20, -70], [30, -84], [10, -36], [-40, -30], [56, -44]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#7a3a16" />)}</g>}
      {m === 'oeufs' && <g pointerEvents="none"><path d="M430 512q20-40 60-30t60 34-40 34-60-20 14-34 44-22" fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" /><path d="M430 512q20-40 60-30t60 34-40 34-60-20 14-34 44-22" fill="none" stroke="#fff3df" strokeWidth="12" strokeLinecap="round" /></g>}
      <Alt m={m === 'mange' ? 'translateX(-16px)' : 'translateX(-7px) scaleX(1.02)'} t={2.4}>
        {P({ id: 'pied', children: shape('M100 424Q80 456 120 458H500Q560 456 520 420z', '#c9ccd0') })}
        {P({ id: 'branchies', children: Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${170 + i * 26} 410v26`} stroke={INK} strokeWidth="15" strokeLinecap="round" />).concat(Array.from({ length: 13 }, (_, i) => <path key={`b${i}`} d={`M${170 + i * 26} 410v26`} stroke="#f2a9a0" strokeWidth="8" strokeLinecap="round" />)) })}
        {P({ id: 'poison', children: <>{shape('M70 400Q90 290 210 250 350 214 470 270 556 320 552 404 540 424 480 420H120Q76 420 70 400z', '#8fb7d6')}<path d="M100 396Q200 300 320 300T540 390M150 330Q250 260 360 262T510 320" fill="none" stroke="#1d1d28" strokeWidth="19" strokeLinecap="round" /></> })}
        {P({ id: 'bosses', children: [[150, 366], [206, 316], [262, 354], [250, 280], [320, 330], [330, 262], [386, 306], [392, 364], [440, 288], [460, 344], [504, 376]].map(([x, y]) => <g key={`${x}`}><circle cx={x} cy={y} r="22" fill="#8fb7d6" stroke={INK} strokeWidth="4" /><circle cx={x} cy={y - 4} r="13" fill="#f7cf3a" /></g>) })}
        {P({ id: 'cornes', children: [118, 158].map((x, i) => <Alt key={x} m="rotate(12deg)" t={1.8} d={i * 0.7} o={`${x}px 330px`}>{limb(`M${x} ${330 - i * 22}V${262 - i * 22}`, 17, '#f7cf3a')}<path d={`M${x - 8} ${276 - i * 22}h16M${x - 8} ${292 - i * 22}h16M${x - 8} ${308 - i * 22}h16`} stroke={INK} strokeOpacity=".5" strokeWidth="4" /></Alt>) })}
      </Alt>
      <g pointerEvents="none">
        {m === 'poisson' && <><Act m="translate(60px, 90px)" t={5}><g transform="translate(120 90) scale(-2 2)">{minnow('#8fd3e8')}</g></Act><Show t={5}><path d="M230 170l26-18M240 200h32M226 226l24 16" stroke="#dc4f33" strokeWidth="9" strokeLinecap="round" /></Show></>}
      </g>
    </g>
  ),
);

const hare = entry(
  'La limace aux grandes oreilles',
  [
    part('oreilles', 'Les oreilles', 150, 134, 'Elles n’entendent rien : elles sentent les odeurs. C’est son nez !'),
    part('coquille', 'La coquille cachée', 372, 236, 'Une petite plaque fine, sous la peau. C’est tout ce qui reste de la coquille de ses ancêtres.'),
    part('voiles', 'Les voiles', 440, 330, 'Deux grands plis de peau. Ils font circuler l’eau vers la branchie. Certains lièvres de mer s’en servent pour nager.'),
    part('encre', 'La poche d’encre', 520, 212, 'Elle fabrique le nuage violet avec la couleur des algues rouges qu’il mange.'),
    part('bouche', 'La bouche', 54, 442, 'Une langue-râpe couverte de petites dents, parfaite pour couper les algues.'),
  ],
  [
    mode('broute', 'Il broute', Utensils, DAY, 'Il mange des algues presque toute la journée et grandit très vite.'),
    mode('encre', 'Il a peur', ShieldAlert, DUSK, 'Pouf ! Un nuage violet. Le chasseur ne voit plus rien et l’odeur le dérange.'),
    mode('oeufs', 'Les œufs', Baby, DAY, 'Il pond un long fil emmêlé, comme des spaghettis. Il contient des milliers d’œufs, parfois des millions.'),
  ],
  (m, P) => (
    <g>
      {sandAt(470)}
      <g pointerEvents="none">{weeds([10, 40, 70], 480, '#b8475f')}{weeds([500, 550], 482)}</g>
      {m === 'oeufs' && <g pointerEvents="none"><path d="M400 520q30-40 60 0t60 0-30-34-70 6 40 40 90 20 10-50-60-40-90 40-30 44" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" /><path d="M400 520q30-40 60 0t60 0-30-34-70 6 40 40 90 20 10-50-60-40-90 40-30 44" fill="none" stroke="#f7d84a" strokeWidth="7" strokeLinecap="round" /></g>}
      <Alt m={m === 'broute' ? 'translateX(-14px)' : 'translateX(-5px)'} t={2.4}>
        {shape('M90 460Q60 380 110 330 130 260 200 270 260 180 380 190 520 210 560 330 590 430 540 468 300 490 90 460z', '#a98a5a')}
        {spread(22, 150, 290, 370, 160, (x, y, i) => <circle key={i} cx={x} cy={y} r={7 + (i % 3) * 3} fill="none" stroke="#5a4426" strokeWidth="5" />)}
        {P({ id: 'coquille', children: <>{shape('M300 250Q320 206 380 208 430 214 440 254 370 276 300 250z', '#fff3df', 4)}<path d="M330 246Q344 222 380 222" fill="none" stroke="#c9a878" strokeWidth="5" /></> })}
        {P({ id: 'voiles', children: <Alt m="scaleY(1.12)" t={1.6} o="380px 390px">{shape('M240 380Q250 280 330 290 380 250 430 290 510 280 530 380 460 350 400 372 320 350 240 380z', '#c9a878')}</Alt> })}
        {P({ id: 'oreilles', children: [150, 206].map((x, i) => <Alt key={x} m="rotate(10deg)" t={2} d={i * 0.8} o={`${x}px 290px`}>{shape(`M${x - 18} 300Q${x - 34} 210 ${x - 14} 170 ${x + 6} 158 ${x + 14} 178 ${x + 26} 230 ${x + 16} 300z`, '#b9995f')}<path d={`M${x - 8} 280Q${x - 14} 220 ${x - 2} 190`} fill="none" stroke="#7a5a30" strokeWidth="7" strokeLinecap="round" /></Alt>) })}
        {P({ id: 'bouche', children: <>{shape('M96 396Q60 380 52 408 56 434 96 436z', '#c9a878')}<path d="M56 414h26" stroke={INK} strokeWidth="5" strokeLinecap="round" /></> })}
        <circle cx="132" cy="350" r="8" fill={INK} stroke="#fff" strokeWidth="3" pointerEvents="none" />
      </Alt>
      {link('M486 146Q470 200 452 270')}
      {P({ id: 'encre', children: loupe(524, 112, <><path d="M-36 20Q-40-30 0-34 40-30 36 20 0 44-36 20z" fill="#8a3fae" stroke={INK} strokeWidth="4" />{[[-14, -6], [12, -12], [0, 14], [20, 10]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#d9a5f0" />)}</>) })}
      {m === 'encre' && <g pointerEvents="none">{[[420, 230, 60], [480, 180, 74], [380, 160, 66], [320, 200, 56], [540, 240, 60], [440, 110, 60]].map(([x, y, r], i) => <Grow key={x} m="scale(.05)" t={6} d={-i * 0.1} o="430px 270px"><circle cx={x} cy={y} r={r} fill="#8a3fae" fillOpacity=".55" /></Grow>)}</g>}
    </g>
  ),
);

/* ---------- Ophiure ---------- */

const ARMS = [
  'M300 300Q220 220 150 250T20 190',
  'M300 300Q300 200 350 150T330 30',
  'M300 300Q390 240 450 270T590 220',
  'M300 300Q360 380 340 440T420 530',
  'M300 300Q230 370 200 430T80 500',
];
const brittle = entry(
  'Cinq bras en liberté',
  [
    part('disque', 'Le disque', 300, 300, 'Tout est là : l’estomac et la bouche, dessous. Pas de derrière : les déchets ressortent par la bouche !'),
    part('bras', 'Les bras', 470, 226, 'Faits de petits os emboîtés, comme une colonne vertébrale. Ils se tordent dans tous les sens.'),
    part('epines', 'Les petites épines', 124, 196, 'Elles s’accrochent au sol et tiennent une colle qui attrape la nourriture.'),
    part('pieds', 'Les petits pieds', 92, 420, 'Sans ventouse. Ils se passent la nourriture, de l’un à l’autre, jusqu’à la bouche.'),
  ],
  [
    mode('balaie', 'La mer monte', Waves, DAY, 'Dès les premières vagues, elle sort ses bras et balaie la surface de l’eau, là où flottent les miettes.'),
    mode('file', 'Elle file', Wind, DUSK, 'Elle est bien plus rapide que l’étoile de mer : deux bras tirent, les autres poussent.'),
    mode('bras', 'Un bras perdu', Hand, DUSK, 'Attrapée, elle laisse un bout de bras qui remue encore, et se sauve. Le bras repousse.'),
  ],
  (m, P) => (
    <g>
      <path d="M-900-900H1500V1200H-900z" fill="#b9a68c" fillOpacity=".55" pointerEvents="none" />
      <g pointerEvents="none" fill="#8f7d66">{spread(16, -80, 0, 760, 560, (x, y, i) => <ellipse key={i} cx={x} cy={y} rx={24 + (i % 4) * 8} ry={14 + (i % 3) * 5} opacity=".5" />)}</g>
      <Alt m={m === 'file' ? 'translate(50px, -36px)' : 'none'} t={2}>
        {P({ id: 'epines', children: ARMS.filter((_, i) => m !== 'bras' || i !== 2).map((d) => <g key={d}><path d={d} fill="none" stroke={INK} strokeWidth="52" strokeDasharray="4 13" /></g>) })}
        {P({
          id: 'bras',
          children: ARMS.map((d, i) => {
            const arm = <><path d={d} fill="none" stroke={INK} strokeWidth="30" strokeLinecap="round" /><path d={d} fill="none" stroke="#a5814e" strokeWidth="21" strokeLinecap="round" /><path d={d} fill="none" stroke="#5a4426" strokeWidth="21" strokeDasharray="10 26" /></>;
            const lost = m === 'bras' && i === 2;
            return lost ? <g key={d}><path d="M300 300Q390 240 430 262" fill="none" stroke={INK} strokeWidth="30" strokeLinecap="round" /><path d="M300 300Q390 240 430 262" fill="none" stroke="#a5814e" strokeWidth="21" strokeLinecap="round" /><Alt m="rotate(16deg)" t={0.5} o="560px 330px"><g transform="translate(60 70)">{limb('M450 270Q520 250 560 230', 20, '#a5814e')}</g></Alt><Grow m="scale(.1)" t={8} o="430px 262px">{limb('M430 262Q470 262 500 244', 11, '#d9b98a')}</Grow></g> : <Alt key={d} m={`rotate(${m === 'balaie' ? (i % 2 ? 14 : -14) : m === 'file' ? 12 : 4}deg)`} t={m === 'file' ? 0.6 : 1.8} d={i * 0.4} o="300px 300px">{arm}</Alt>;
          }),
        })}
        {P({ id: 'disque', children: <>{shape('M300 238Q352 244 362 292 362 346 318 362 262 368 240 322 232 262 300 238z', '#8a6233')}<path d="M300 262l10 24 24 2-18 16 6 24-22-14-22 14 6-24-18-16 24-2z" fill="#d9b98a" stroke={INK} strokeWidth="4" strokeLinejoin="round" /></> })}
      </Alt>
      {P({ id: 'pieds', children: <g><g transform="translate(0 210)">{link('M130 118Q160 150 190 180')}{loupe(92, 128, <g><path d="M-60 34Q0 14 60 34 40 66 0 66T-60 34z" fill="#a5814e" stroke={INK} strokeWidth="4" />{[-34, -10, 14, 38].map((x, i) => <Alt key={x} m="rotate(24deg)" t={0.9} d={i * 0.25} o={`${x}px 28px`}>{limb(`M${x} 28Q${x - 6} 6 ${x + 2} -14`, 6, '#ffb59a')}</Alt>)}<Alt m="translateX(-60px)" t={2.4}><circle cx="34" cy="-26" r="8" fill="#fbd679" stroke={INK} strokeWidth="3" /></Alt></g>, 0.9)}</g></g> })}
      {m === 'balaie' && <g pointerEvents="none"><Alt m="translateY(-50px)" t={3}><path d={`M-900 470${'q50-26 100 0t100 0'.repeat(12)}V1200H-900z`} fill="#8fdbe6" fillOpacity=".45" stroke="#fff" strokeWidth="7" /></Alt><Flow path={[[500, 60], [380, 160], [310, 290]]} spread={110} n={14} /></g>}
    </g>
  ),
);

/* ---------- Sable ---------- */

const GRAINS = (
  <g>
    {shape('M-40-6l14-16 20 6 4 18-20 10z', '#fff3df', 3)}
    {shape('M6-34l20-6 14 14-10 18-22-6z', '#f2b9a5', 3)}
    <circle cx="-10" cy="32" r="14" fill="#fff" stroke={INK} strokeWidth="3" />
    <path d="M-10 32q6-8 8 2t-12 6-8-14 16-8" fill="none" stroke={INK} strokeWidth="2.5" />
    {shape('M20 14l24-4 6 18-18 14-16-10z', '#cfe8a8', 3)}
    {shape('M-52 20l12-8 10 10-8 14-14-2z', '#e6d8bd', 3)}
    {limb('M-14-46l22 6', 4, '#c9b3dd')}
  </g>
);
const sand = entry(
  'Des millions d’histoires dans la main',
  [
    part('grains', 'Les grains', 92, 212, 'Regarde de près : morceaux de corail, de coquilles, d’algues dures et d’oursins. Presque tout vient d’êtres vivants !'),
    part('surface', 'La surface', 420, 236, 'Les vagues dessinent de petites dunes. Elles se déplacent tout le temps.'),
    part('habitants', 'Les habitants', 330, 440, 'Vers, crabes, coquillages… Le sable a l’air vide, mais il est habité.'),
    part('usine', 'L’usine à sable', 520, 118, 'Le poisson-perroquet racle la roche et la rejette en poudre blanche.'),
    part('fond', 'En profondeur', 150, 500, 'Plus bas, le sable est gris : il y a très peu d’oxygène.'),
  ],
  [
    mode('naissance', 'Il naît', Hammer, DAY, 'Vagues, oursins et poissons-perroquets cassent la roche. Les morceaux deviennent de plus en plus petits.'),
    mode('voyage', 'Il voyage', Waves, DAY, 'Les vagues l’apportent sur la plage ou l’emportent. Le récif casse les vagues, et les plantes le retiennent.'),
    mode('trop', 'Trop de sable', Wind, DUSK, 'S’il recouvre le corail, il l’étouffe. Avec mes pieds, je remue le moins possible.'),
  ],
  (m, P) => (
    <g>
      {P({ id: 'fond', children: <path d="M-900 420H1500V1200H-900z" fill="#b9ad92" /> })}
      {P({ id: 'surface', children: <><Alt m={m === 'voyage' ? 'translateX(60px)' : 'translateX(6px)'} t={3}><path d={`M-900 300${'q40-34 80 0t70 0'.repeat(16)}V440H-900z`} fill="#f3e3bb" stroke="#d6c08c" strokeWidth="6" /></Alt><path d="M-900 410q450 26 900 8 300-14 600 4 450 14 900 0V440H-900z" fill="#dccfae" /></> })}
      {P({ id: 'habitants', children: <><path d="M200 360h260v110h-260z" fill="transparent" /><path d="M250 330Q240 400 300 440T400 430" fill="none" stroke="#8a7a56" strokeWidth="32" strokeLinecap="round" /><Alt m="translateX(24px)" t={1.6}><g transform="translate(330 440)">{wormlet}</g></Alt>{shape('M470 400Q466 370 496 366 526 372 522 402 496 420 470 400z', '#f7d6c4', 4)}<path d="M482 398Q484 380 496 376M496 406V378M510 398Q508 382 498 376" fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="4" /></> })}
      {P({ id: 'usine', children: <Alt m="translate(-16px, 6px)" t={2.4}><g transform="translate(470 170) scale(2)">{minnow('#1fa7a0')}</g></Alt> })}
      <g pointerEvents="none">
        {m === 'naissance' && <Flow path={[[540, 190], [550, 250], [550, 310]]} spread={16} n={10} r={5} color="#fffaf0" t={3} />}
        {m === 'voyage' && <Flow path={[[-60, 290], [260, 200], [660, 290]]} spread={50} n={18} r={5} color="#f3e3bb" t={4} />}
        {m === 'trop' && <><g transform="translate(300 330) scale(1.05)">{bush('#d58ab0')}</g><Grow m="scale(1, .05)" t={8} o="300px 334px">{shape('M170 334Q230 210 300 220 380 216 440 334z', '#f3e3bb')}</Grow></>}
      </g>
      {link('M126 170Q150 230 176 290')}
      {P({ id: 'grains', children: loupe(82, 116, GRAINS, 1.05) })}
    </g>
  ),
);

/* ---------- Vase ---------- */

const mud = entry(
  'D’où vient l’eau marron ?',
  [
    part('pente', 'La pente', 120, 170, 'Là où il n’y a plus de plantes, la pluie arrache la terre.'),
    part('racines', 'Les racines', 220, 130, 'Elles tiennent la terre comme des doigts. Un sol planté perd très peu de terre.'),
    part('ravine', 'La ravine', 300, 296, 'Elle descend de la montagne et emporte tout vers le lagon : terre, engrais et déchets.'),
    part('nuage', 'Le nuage', 420, 392, 'Des grains bien plus fins que le sable. Ils flottent longtemps et cachent la lumière.'),
    part('corail', 'Le corail', 548, 486, 'Il fabrique une bave pour se nettoyer, mais cela le fatigue. S’il y en a trop, il étouffe.'),
  ],
  [
    mode('pluie', 'Grosse pluie', CloudRain, ['#7f97a8', '#b9c6cc'], 'La ravine coule fort et devient marron. En quelques heures, le lagon se trouble.'),
    mode('depot', 'Après', Mountain, MUD, 'La vase se dépose doucement et recouvre les coraux et l’herbier. Chaque vague la soulève encore.'),
    mode('plantes', 'On plante', Sprout, ['#a9def0', '#e6f6fa'], 'Arbres et herbe sur les berges : les racines gardent la terre, et l’eau reste claire.'),
  ],
  (m, P) => {
    const brown = m !== 'plantes';
    return (
      <g>
        {P({ id: 'pente', children: shape('M-900-60Q-200-40 60 120 200 210 300 330L300 1200H-900z', brown ? '#a5693a' : '#6fae5a') })}
        {P({ id: 'racines', children: [[30, 108, 0.7], [190, 200, 0.8]].map(([x, y, s], i) => (m === 'plantes' || i === 1) && <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>{limb('M0 0V-60', 15, '#8a7460')}{limb('M0 4L-24 50M0 4V64M0 4L30 46', 7, '#e8c79a')}<circle cy="-86" r="44" fill="#5fae5f" stroke={INK} strokeWidth="5" /></g>) })}
        <path d={`M280 380${'q50-20 100 0t100 0'.repeat(7)}V1200H280z`} fill={brown ? '#a98a5a' : '#3fb0cc'} pointerEvents="none" />
        <path d="M250 560Q330 500 500 510 900 500 1500 520V1200H-200z" fill="#f3e3bb" pointerEvents="none" />
        {P({ id: 'ravine', children: <><path d="M110 146Q210 230 300 384" fill="none" stroke={INK} strokeWidth="42" strokeLinecap="round" /><path d="M110 146Q210 230 300 384" fill="none" stroke={brown ? '#8a5a2c' : '#7fd6e6'} strokeWidth="32" strokeLinecap="round" /><Alt m="translate(16px, 22px)" t={0.5}><path d="M130 166l16 14M180 214l14 18M226 270l12 18M264 326l10 20" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" /></Alt></> })}
        {P({ id: 'nuage', children: brown ? <Alt m="translateX(30px)" t={3}>{[[340, 410, 44], [400, 440, 54], [460, 410, 46], [380, 390, 40]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#7a4a22" fillOpacity=".5" />)}</Alt> : <circle cx="410" cy="420" r="60" fill="transparent" /> })}
        {P({ id: 'corail', children: <><g transform="translate(520 520) scale(.8)">{bush(m === 'depot' ? '#c9b08a' : '#d58ab0')}</g>{m === 'depot' && <Grow m="scale(1, .1)" t={8} o="520px 520px">{shape('M430 522Q470 462 520 456 580 462 620 522z', '#8a6033', 4)}</Grow>}</> })}
        <g pointerEvents="none">
          {m === 'pluie' && <><Alt m="translate(-14px, 60px)" t={0.35}><path d="M40-20l-10 40M120 20l-10 40M210-10l-10 40M300 30l-10 40M390 0l-10 40M480 40l-10 40M560 10l-10 40M260 90l-10 40M430 110l-10 40M350 160l-10 40M520 150l-10 40" stroke="#eafaff" strokeWidth="7" strokeLinecap="round" /></Alt><Flow path={[[120, 160], [230, 280], [420, 430]]} spread={16} n={14} color="#5a3a16" t={3} /></>}
          {m === 'depot' && <Flow path={[[400, 390], [430, 440], [480, 510]]} spread={80} n={14} r={4} color="#5a3a16" t={5} />}
          {m === 'plantes' && <><Alt m="translateX(-20px)" t={3}><g transform="translate(440 430) scale(.8)">{minnow('#f2b632')}</g></Alt></>}
        </g>
      </g>
    );
  },
);

/* ---------- Débris de corail ---------- */

const PIECES: [number, number, number][] = [[90, 470, 20], [170, 500, -30], [250, 474, 60], [330, 506, -10], [410, 478, 34], [490, 504, -50], [130, 526, 80], [290, 534, 10], [450, 536, -24], [560, 484, 14]];
const stick = (a: number, c = '#efe8d8') => <g transform={`rotate(${a})`}>{limb('M-40 0H40M-6 0L-24-24M14 0L32-22', 17, c)}{[-28, -10, 8, 26].map((x) => <circle key={x} cx={x} cy="0" r="3.5" fill="#b9ad92" />)}</g>;
const rubble = entry(
  'Le puzzle cassé',
  [
    part('morceaux', 'Les morceaux', 330, 462, 'Des bouts de branches de corail. Avec le temps, ils deviennent gris, puis se couvrent d’algues.'),
    part('trous', 'Les cachettes', 196, 452, 'Entre les morceaux, il y a des trous. Ophiures, crabes et petits poissons s’y abritent un moment.'),
    part('reste', 'Ce qui reste', 480, 250, 'Le corail d’où viennent les morceaux. S’il est encore vivant, il peut repousser.'),
    part('bebe', 'Le bébé corail', 92, 212, 'Il lui faut un sol qui ne bouge pas. Sur des morceaux qui roulent, il est écrasé.'),
  ],
  [
    mode('casse', 'Il casse', Anchor, DUSK, 'Une ancre, une palme, un pied ou une tempête : quelques secondes suffisent pour casser des années de travail.'),
    mode('roule', 'Ça roule', Waves, DAY, 'À chaque vague, les morceaux roulent et cognent. Rien ne peut pousser dessus.'),
    mode('colle', 'Ça se fixe', Sprout, DAY, 'Si les morceaux restent en place, des algues roses très dures les collent. Alors, de nouveaux coraux peuvent s’installer.'),
  ],
  (m, P) => (
    <g>
      {sandAt(486)}
      {P({ id: 'reste', children: <g transform="translate(470 470) scale(1.35)"><Act m={m === 'casse' ? 'rotate(16deg) translateX(8px)' : 'none'} t={5} o="0px 0px">{bush('#d58ab0')}</Act></g> })}
      {P({ id: 'morceaux', children: PIECES.map(([x, y, a], i) => <Alt key={x} m={m === 'roule' ? `translateX(${i % 2 ? 46 : -46}px) rotate(${i % 2 ? 120 : -120}deg)` : 'none'} t={1.8} d={i * 0.2} o={`${x}px ${y}px`}><g transform={`translate(${x} ${y})`}>{stick(a, m === 'colle' && i % 2 ? '#f0b3c4' : undefined)}</g></Alt>) })}
      {P({ id: 'trous', children: m === 'roule' ? <circle cx="210" cy="486" r="34" fill="transparent" /> : <><ellipse cx="210" cy="492" rx="34" ry="19" fill="#4b3a22" stroke={INK} strokeWidth="4" /><Alt m="translateY(-10px)" t={2.2}><g transform="translate(210 488) scale(.8)">{crablet}</g></Alt></> })}
      <g pointerEvents="none">
        {m === 'casse' && <><Act m="translate(-40px, 150px)" t={5}><g transform="translate(470 40)">{limb('M0-700V60M-46 24Q-40 74 0 78 40 74 46 24M-26-20H26', 15, '#7f8f94')}</g></Act><Show t={5}>{[[380, 300, 30], [560, 280, -30], [420, 220, 70]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) scale(.7)`}>{stick(a, '#d58ab0')}</g>)}</Show></>}
        {m === 'colle' && <Grow m="scale(.05)" t={7} o="330px 490px"><g transform="translate(330 492) scale(.6)">{bush('#f2a07a')}</g></Grow>}
      </g>
      {P({ id: 'bebe', children: loupe(82, 116, <g><path d="M-62 30Q0 14 62 30 40 64 0 66T-62 30z" fill="#efe8d8" stroke={INK} strokeWidth="4" />{shape('M-14 26Q-20-6 0-10 20-6 14 26z', '#f2a07a', 4)}{[-40, -14, 14, 40].map((a) => <g key={a} transform={`translate(0 -8) rotate(${a})`}>{limb('M0 0V-20', 5, '#f2a07a')}</g>)}</g>) })}
    </g>
  ),
);

export const SMALL_LIFE: Record<string, Schema> = {
  'synapte': synapta,
  'oursin-blanc': white,
  'oursin-crayon': pencil,
  'oursin-perforant': borer,
  'grande-nacre': pen,
  'ver-sapin': treeWorm,
  'nudibranche': slug,
  'lievre-de-mer': hare,
  'ophiure': brittle,
  'sable': sand,
  'vase': mud,
  'debris-coralliens': rubble,
};
