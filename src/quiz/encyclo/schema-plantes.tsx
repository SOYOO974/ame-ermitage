// Schémas des plantes du bord de mer, de l'herbier et des algues. Le sol est coupé pour montrer racines ou crampons.
import type { ReactNode } from 'react';
import { Baby, Brush, Factory, Footprints, Leaf, Moon, Plane, Ship, Sprout, Sun, Sunset, Utensils, Waves, Wind } from 'lucide-react';
import { Act, Alt, bush, DAY, DUSK, Flow, Grow, Hide, INK, limb, link, loupe, minnow, mode, MUD, NIGHT, only, part, Pass, rock, sandAt, shape, Show, SKY, stars, sunRays } from './schema-outils';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

const entry = (title: string, parts: SchemaPart[], modes: [SchemaMode, SchemaMode, SchemaMode], draw: Schema['draw']): Schema => ({ title, parts, modes, draw: (m, P) => draw(m, only(parts, P)) });
const EVENING: [string, string] = ['#f2a27a', '#f7d8a8'];

/* ---------- Décors de plage ---------- */

/** Sable coupé : surface à y = 330, grains dessous. */
const beach = (
  <g pointerEvents="none">
    <path d="M-900 330q450 14 900 2 150-10 300 0t300-2q450-12 900 2V1200H-900z" fill="#f3e3bb" />
    <path d="M-900 330q450 14 900 2 150-10 300 0t300-2q450-12 900 2" fill="none" stroke="#d6c08c" strokeWidth="6" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={-200 + ((i * 0.7548777) % 1) * 1000} cy={360 + ((i * 0.5698403) % 1) * 190} r="5" fill="#d6c08c" />)}
  </g>
);
const swell = (y: number) => <path d={`M-900 ${y}${'q50-26 100 0t100 0'.repeat(12)}V1200H-900z`} fill="#3fb0cc" stroke="#fff" strokeWidth="7" pointerEvents="none" />;
const gusts = (
  <Alt m="translateX(80px)" t={1.4}>
    <path d="M-40 60h150q28 0 28-24t-26-18M20 110h120M-60 160h170q24 0 24 20t-20 16" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
  </Alt>
);
/** La graine part en mer : elle flotte de gauche à droite sur les vagues. */
const voyage = (seed: ReactNode) => (
  <>
    {swell(456)}
    <Pass a="translate(-60px, 440px)" b="translate(300px, 444px) rotate(20deg)" c="translate(680px, 440px) rotate(40deg)" t={8}>{seed}</Pass>
    <Pass a="translate(-60px, 440px)" b="translate(300px, 448px) rotate(-20deg)" c="translate(680px, 440px)" t={8} d={4}>{seed}</Pass>
  </>
);
const FLOAT = (text: string) => mode('voyage', 'Le voyage', Ship, SKY, text);

/* ---------- Plantes rampantes ---------- */

interface Creeper {
  leaf: ReactNode;
  flower: (open: boolean) => ReactNode;
  seed: ReactNode;
  stem: string;
}
const NODES = [90, 200, 310, 420, 530];
const creeper = (c: Creeper, m: string, P: PartBox, open = true) => (
  <Alt m={m === 'vent' ? 'skewX(-4deg)' : 'skewX(-1deg)'} t={1.6} o="300px 330px">
    {P({ id: 'racines', children: NODES.map((x, i) => <g key={x}>{limb(`M${x} 326Q${x - 12} 380 ${x - 6} ${430 + (i % 3) * 30}M${x} 360Q${x + 24} 390 ${x + 26} 430M${x - 4} 390Q${x - 34} 410 ${x - 36} 446`, 6, '#e8c79a')}</g>) })}
    {P({ id: 'tige', children: limb('M-900 322Q0 316 90 322 200 314 310 322T530 320Q800 316 1500 322', 11, c.stem) })}
    {P({ id: 'feuilles', children: [40, 130, 245, 355, 470, 570].map((x, i) => <g key={x} transform={`translate(${x} 318) rotate(${i % 2 ? 14 : -12})`}>{limb('M0 0V-54', 6, c.stem)}<g transform="translate(0 -52)">{c.leaf}</g></g>) })}
    {P({ id: 'fleur', children: [185, 415].map((x) => <g key={x} transform={`translate(${x} 316)`}>{limb('M0 0V-96', 6, c.stem)}<g transform="translate(0 -110)">{c.flower(open)}</g></g>) })}
  </Alt>
);
const HOLD = (text: string) => mode('vent', 'Vent et vagues', Wind, SKY, text);

const hoof = <g>{shape('M0 0Q-60-10-52-56-34-84-10-74L0-56 10-74Q34-84 52-56 60-10 0 0z', '#5fae5f', 4)}<path d="M0-4V-54M0-20l-30-20M0-20l30-20" stroke="#cfe8a8" strokeWidth="4" strokeLinecap="round" /></g>;
const trumpet = (fill: string) => (open: boolean) => (open ? <g>{shape('M0 20Q-20-6-52-14-46-52 0-54 46-52 52-14 20-6 0 20z', fill, 4)}<path d="M0 16V-44M0 6L-34-26M0 6L34-26" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" /><circle cy="-8" r="9" fill="#7a2a5c" /></g> : shape('M0 20Q-22-10-8-52L8-52Q22-10 0 20z', fill, 4));
const three = <g>{[[-34, -6, -62], [34, -6, 62], [0, -14, 0]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>{shape('M0 0Q-30-20-24-50 0-76 24-50 30-20 0 0z', '#4f9a52', 4)}<path d="M0-6V-54" stroke="#cfe8a8" strokeWidth="4" /></g>)}</g>;
const pea = (open: boolean) => <g>{open && shape('M0 6Q-50-10-44-48 0-74 44-48 50-10 0 6z', '#e07fc0', 4)}{shape('M0 18Q-28 6-22-16 0-28 22-16 28 6 0 18z', '#b8478f', 4)}</g>;
const fat = <g>{[[-30, -4, -56], [30, -4, 56], [-16, -26, -24], [16, -26, 24]].map(([x, y, a]) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a})`}>{shape('M0 6Q-16-8-13-38 0-56 13-38 16-8 0 6z', '#6fae5a', 4)}<path d="M-4-10v-22" stroke="#d8efb8" strokeWidth="5" strokeLinecap="round" /></g>)}</g>;
const starlet = (open: boolean) => <g>{(open ? [0, 72, 144, 216, 288] : [-14, 0, 14]).map((a) => <g key={a} transform={`rotate(${a})`}>{shape('M0 0Q-15-14 0-42 15-14 0 0z', '#e87fb5', 4)}</g>)}{open && <circle r="8" fill="#fbd679" stroke={INK} strokeWidth="3" />}</g>;

const POTATO: Creeper = { leaf: hoof, flower: trumpet('#c76bc0'), stem: '#8a5a7a', seed: <><circle r="15" fill="#7a5230" stroke={INK} strokeWidth="4" /><path d="M-10-8l-5-6M0-12v-7M10-8l5-6" stroke={INK} strokeWidth="3" /></> };
const potato = entry(
  'La couverture du sable',
  [
    part('feuilles', 'Les feuilles', 355, 208, 'En forme de sabot, épaisses et lisses. Elles supportent le soleil et les embruns salés.'),
    part('fleur', 'Les fleurs', 118, 186, 'En trompette. Elles s’ouvrent le matin et fanent dans la journée. D’autres prennent leur place le lendemain.'),
    part('tige', 'Les longues tiges', 560, 352, 'Elles rampent sur plusieurs mètres et forment un filet sur le sable.'),
    part('racines', 'Les racines', 250, 440, 'Il en pousse à chaque nœud de la tige. La plante est donc accrochée partout.'),
  ],
  [
    HOLD('Le vent pousse le sable, mais le filet de tiges et de racines le retient. La plage reste en place.'),
    FLOAT('Ses graines flottent et résistent à l’eau salée. Les courants les déposent sur d’autres plages, même très loin.'),
    mode('pieds', 'Des pas', Footprints, SKY, 'Si on marche dessus, les tiges cassent et le sable s’en va. Je passe à côté !'),
  ],
  (m, P) => (
    <g>
      {beach}
      {m === 'pieds' ? <g>{creeper(POTATO, m, P)}<Act m="translateY(176px)" t={5}><g pointerEvents="none">{shape('M250-500L262-20Q258 24 236 60 226 90 260 94H398Q414 70 388 54 344 40 340 0L352-500z', '#d9a273')}</g></Act></g> : m === 'voyage' ? <g>{creeper(POTATO, m, P)}<g pointerEvents="none">{voyage(POTATO.seed)}</g></g> : <g>{creeper(POTATO, m, P)}<g pointerEvents="none">{gusts}</g></g>}
    </g>
  ),
);

const COWVINE: Creeper = { leaf: three, flower: pea, stem: '#6f8f3f', seed: shape('M-22 0Q-18-16 4-15 24-12 22 4 14 16-6 14-22 12-22 0z', '#7a4a2a', 4) };
const cowVine = entry(
  'La plante qui nourrit le sable',
  [
    part('feuilles', 'Les feuilles', 355, 196, 'Toujours par trois. Quand il fait très chaud, elles se redressent pour prendre moins de soleil.'),
    part('fleur', 'Les fleurs', 118, 186, 'Roses, en forme de papillon, comme celles du petit pois. C’est la même famille !'),
    part('boules', 'Les petites boules', 338, 470, 'Sur ses racines, des boules abritent des bactéries. Elles prennent l’azote de l’air et en font un engrais naturel.'),
    part('tige', 'Les tiges', 560, 352, 'Elles courent sur le sable et le couvrent.'),
    part('gousse', 'Les gousses', 60, 420, 'De longs haricots durs. On ne les mange pas !', 'Ses graines peuvent rendre malade si on les mange.'),
  ],
  [
    HOLD('Elle résiste au sel et à la sécheresse. Son tapis empêche le vent d’emporter le sable.'),
    mode('engrais', 'Son engrais', Sprout, SKY, 'Le sable est très pauvre. Grâce à ses bactéries, elle se nourrit et enrichit le sol pour les autres plantes.'),
    FLOAT('Ses graines dures flottent longtemps. La mer les sème de plage en plage.'),
  ],
  (m, P) => (
    <g>
      {beach}
      {creeper(COWVINE, m, P)}
      {P({ id: 'boules', children: NODES.flatMap((x, i) => [[x - 8, 400], [x + 22, 408], [x - 30, 424]].map(([a, b]) => <Alt key={`${a}`} m={m === 'engrais' ? 'scale(1.5)' : 'scale(1.05)'} t={1.4} d={i * 0.3} o={`${a}px ${b}px`}><circle cx={a} cy={b} r="9" fill="#e58a6a" stroke={INK} strokeWidth="3.5" /></Alt>)) })}
      {P({ id: 'gousse', children: <g transform="rotate(-8 60 366)">{shape('M4 362Q60 336 122 352 130 372 116 382 60 392 10 380z', '#9fb35a')}<path d="M34 364v14M60 358v20M88 358v20" stroke={INK} strokeOpacity=".4" strokeWidth="4" /></g> })}
      <g pointerEvents="none">
        {m === 'vent' && gusts}
        {m === 'voyage' && voyage(COWVINE.seed)}
        {m === 'engrais' && <Flow path={[[300, 520], [300, 440], [300, 350]]} spread={200} n={16} color="#fbd679" t={4} />}
      </g>
    </g>
  ),
);

const PURSLANE: Creeper = { leaf: fat, flower: starlet, stem: '#c0605a', seed: null };
const purslane = entry(
  'La gourde du bord de mer',
  [
    part('feuilles', 'Les feuilles', 355, 196, 'Épaisses et pleines d’eau, comme de petites gourdes. Le sel y est rangé sans abîmer la plante.'),
    part('fleur', 'Les fleurs', 118, 200, 'De petites étoiles roses. Chacune ne s’ouvre que quelques heures, quand il y a du soleil.'),
    part('coupe', 'Dans la feuille', 520, 176, 'Les cellules sont gonflées d’eau. C’est sa réserve pour les jours secs.'),
    part('tige', 'Les tiges', 560, 352, 'Souvent rouges, elles rampent tout près de l’eau salée.'),
    part('racines', 'Les racines', 250, 440, 'Il en pousse le long des tiges. Elles tiennent le sable et la terre.'),
  ],
  [
    mode('soleil', 'En plein soleil', Sun, SKY, 'Elle vit là où presque rien ne pousse : du sel, du vent et peu d’eau douce.'),
    mode('maree', 'L’eau monte', Waves, SKY, 'Une vague la recouvre ? Elle supporte l’eau de mer. Peu de plantes en sont capables.'),
    mode('soir', 'Le soir', Sunset, EVENING, 'Les fleurs se ferment. D’autres s’ouvriront demain.'),
  ],
  (m, P) => (
    <g>
      {beach}
      {m === 'soleil' && <g pointerEvents="none">{sunRays}</g>}
      {creeper(PURSLANE, m, P, m !== 'soir')}
      {P({ id: 'coupe', children: loupe(520, 88, <>{shape('M-46 0Q-40-34 0-36 40-34 46 0 40 34 0 36-40 34-46 0z', '#6fae5a', 4)}{[[-22, -10], [2, -16], [24, -6], [-14, 12], [12, 14]].map(([x, y], i) => <Alt key={x} m="scale(1.12)" t={2} d={i * 0.3} o={`${x}px ${y}px`}><circle cx={x} cy={y} r="11" fill="#bfeaf5" stroke={INK} strokeWidth="3" /></Alt>)}</>) })}
      {m === 'maree' && <Act m="translateY(-240px)" t={6}><path d={`M-900 460${'q50-26 100 0t100 0'.repeat(12)}V1200H-900z`} fill="#3fb0cc" fillOpacity=".55" stroke="#fff" strokeWidth="7" pointerEvents="none" /></Act>}
    </g>
  ),
);

/* ---------- Arbres et arbustes ---------- */

interface TreeLook {
  trunk: string;
  bark: string;
  leaf: (x: number, y: number, a: number) => ReactNode;
  spots: [number, number, number][];
  shade?: string;
}
const tree = (t: TreeLook, m: string, P: PartBox) => (
  <Alt m={m === 'vent' ? 'rotate(-5deg)' : 'rotate(-1deg)'} t={1.8} o="300px 330px">
    {P({ id: 'racines', children: limb('M300 330Q290 390 230 440M300 330Q300 420 306 500M300 330Q320 390 384 450M262 402Q200 400 160 420M340 400Q400 396 450 420', 13, t.bark) })}
    {P({ id: 'tronc', children: limb(t.trunk, 34, t.bark) })}
    {P({ id: 'feuilles', children: <>{t.shade && <path d="M110 200Q100 60 240 40 400 10 480 90 530 190 450 230 300 260 160 240z" fill={t.shade} stroke={INK} strokeWidth="5" />}{t.spots.map(([x, y, a]) => <g key={`${x}-${y}`}>{t.leaf(x, y, a)}</g>)}</> })}
  </Alt>
);
const CANOPY: [number, number, number][] = [[150, 170, -40], [196, 110, -20], [250, 66, -8], [312, 50, 6], [372, 66, 18], [430, 110, 30], [470, 170, 46], [200, 200, -30], [262, 160, -10], [330, 130, 8], [392, 170, 24], [430, 216, 40], [250, 226, -16], [318, 210, 4], [376, 232, 20]];

const seaGrape: TreeLook = {
  trunk: 'M300 332Q290 270 316 220M304 270L230 200M312 240L390 180',
  bark: '#a98a63',
  shade: '#3f7a44',
  spots: CANOPY,
  leaf: (x, y, a) => <g transform={`translate(${x} ${y}) rotate(${a})`}><circle r="34" fill="#5fae5f" stroke={INK} strokeWidth="4" /><path d="M0 32V-26M0 10L-22-6M0 10L22-6M0-6L-14-20M0-6L14-20" stroke="#e88a7a" strokeWidth="4" strokeLinecap="round" /></g>,
};
const grapes = (ripe: boolean) => <g>{[[-13, -16], [12, -14], [-22, 4], [0, 2], [21, 5], [-11, 21], [11, 22], [0, 39]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="12" fill={ripe ? '#7a3f8f' : i % 3 ? '#9fcf6a' : '#7a3f8f'} stroke={INK} strokeWidth="3.5" />)}<path d="M0-26V-48" stroke={INK} strokeWidth="6" strokeLinecap="round" /></g>;
const raisin = entry(
  'Le parasol à grappes',
  [
    part('feuilles', 'Les feuilles', 316, 122, 'Rondes, épaisses, avec des nervures rouges. Leur peau cirée garde l’eau et arrête le sel.'),
    part('fruit', 'Les grappes', 92, 212, 'Les fruits ne mûrissent pas tous en même temps : on voit du vert et du violet sur la même grappe.'),
    part('tronc', 'Le tronc', 352, 288, 'Souvent tordu et penché : il a poussé avec le vent.'),
    part('racines', 'Les racines', 420, 470, 'Elles s’étalent dans le sable et le retiennent.'),
  ],
  [
    mode('ombre', 'Son ombre', Sun, SKY, 'Ses grandes feuilles arrêtent le soleil. En dessous, le sable reste plus frais, pour nous et pour les petits animaux.'),
    HOLD('Il plie mais tient bon. Il protège du vent et du sel les plantes qui poussent derrière lui.'),
    mode('murit', 'Il mûrit', Sprout, SKY, 'Les grains verts deviennent violets un par un. Les oiseaux les mangent et sèment les graines plus loin.'),
  ],
  (m, P) => (
    <g>
      {m === 'ombre' && <g pointerEvents="none">{sunRays}</g>}
      {beach}
      {m === 'ombre' && <ellipse cx="300" cy="344" rx="210" ry="16" fill="#06324a" fillOpacity=".28" pointerEvents="none" />}
      {tree(seaGrape, m, P)}
      {link('M136 134Q160 160 180 196')}
      {P({ id: 'fruit', children: loupe(82, 116, m === 'murit' ? <><Hide t={6}>{grapes(false)}</Hide><Show t={6}>{grapes(true)}</Show></> : grapes(false)) })}
      {m === 'vent' && <g pointerEvents="none">{gusts}</g>}
    </g>
  ),
);

const heartTree: TreeLook = {
  trunk: 'M300 332V220M302 280L228 200M300 250L384 176',
  bark: '#8a7460',
  shade: '#2f6b46',
  spots: CANOPY,
  leaf: (x, y, a) => <g transform={`translate(${x} ${y}) rotate(${a + 180})`}>{shape('M0-36Q-40 0-30 22-14 36 0 20 14 36 30 22 40 0 0-36z', '#57a85c', 4)}<path d="M0 18V-26" stroke="#cfe8a8" strokeWidth="4" /></g>,
};
const hibiscus = (fill: string) => <g>{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}>{shape('M0 0Q-30-14-22-46 0-60 22-46 30-14 0 0z', fill, 4)}</g>)}<circle r="17" fill="#8a1f34" /><path d="M0 0L20-26" stroke="#fbe08a" strokeWidth="8" strokeLinecap="round" /></g>;
const porcher = entry(
  'La fleur qui change de couleur',
  [
    part('feuilles', 'Les feuilles', 316, 122, 'En forme de cœur, avec une longue tige. Elles bougent au moindre vent.'),
    part('fleur', 'La fleur', 92, 212, 'Jaune le matin, avec un cœur rouge foncé. Les insectes viennent y chercher à manger.'),
    part('fruit', 'Le fruit', 520, 212, 'Une petite boule ronde. Elle flotte et protège les graines de l’eau salée.'),
    part('tronc', 'Le tronc', 352, 288, 'Son bois est dur. On en a fait des bols et des meubles dans beaucoup d’îles.'),
    part('racines', 'Les racines', 420, 470, 'Elles supportent le sel et tiennent le bord de l’eau.'),
  ],
  [
    mode('matin', 'Le matin', Sun, SKY, 'La fleur s’ouvre : elle est jaune.'),
    mode('soir', 'Le soir', Sunset, EVENING, 'La même fleur est devenue rose orangé. Elle tombera bientôt : elle ne vit qu’un jour ou deux.'),
    FLOAT('Ses fruits flottent des mois. C’est ainsi qu’il a voyagé d’île en île sous les tropiques.'),
  ],
  (m, P) => (
    <g>
      {beach}
      {tree(heartTree, m, P)}
      <g pointerEvents="none">{m === 'voyage' && voyage(<circle r="19" fill="#8fa05a" stroke={INK} strokeWidth="4" />)}</g>
      {link('M136 134Q160 160 180 196')}
      {P({ id: 'fleur', children: loupe(82, 116, m === 'soir' ? hibiscus('#e8836a') : hibiscus('#f7d84a')) })}
      {link('M466 140Q440 160 420 190')}
      {P({ id: 'fruit', children: loupe(524, 112, <g><circle r="36" fill="#8fa05a" stroke={INK} strokeWidth="4" /><path d="M0-34V34M-24-24Q-8 0-24 24M24-24Q8 0 24 24" stroke={INK} strokeOpacity=".4" strokeWidth="4" fill="none" /><path d="M-20-40Q0-28 20-40" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" /></g>) })}
    </g>
  ),
);

const scaevola: TreeLook = {
  trunk: 'M300 332Q280 290 230 250M300 332Q300 290 306 230M300 332Q330 290 390 246',
  bark: '#9a8a68',
  spots: [[150, 210, -50], [196, 150, -26], [250, 110, -10], [306, 92, 0], [364, 112, 14], [420, 152, 30], [462, 212, 50], [216, 220, -30], [276, 176, -8], [340, 180, 12], [398, 222, 34]],
  leaf: (x, y, a) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{[-50, -18, 18, 50].map((b) => <g key={b} transform={`rotate(${b})`}>{shape('M0 30Q-22-10-12-48 0-60 12-48 22-10 0 30z', '#7fc46a', 4)}</g>)}</g>,
};
const halfFlower = <g>{[-64, -32, 0, 32, 64].map((a) => <g key={a} transform={`translate(0 -10) rotate(${180 + a})`}>{shape('M0 0Q-14-20-9-46 0-54 9-46 14-20 0 0z', '#fff', 4)}</g>)}<path d="M0-14V-34" stroke="#7fc46a" strokeWidth="10" strokeLinecap="round" /><circle cy="-8" r="8" fill="#fbd679" stroke={INK} strokeWidth="3" /></g>;
const veloutier = entry(
  'Le bouclier à la demi-fleur',
  [
    part('feuilles', 'Les feuilles', 306, 150, 'Grandes, cirées et groupées en bouquets. L’eau salée glisse dessus.'),
    part('fleur', 'La demi-fleur', 92, 212, 'On dirait qu’on l’a coupée en deux ! C’est normal : elle est toujours comme cela.'),
    part('fruit', 'Les boules blanches', 520, 212, 'Des fruits blancs et légers. Les oiseaux les mangent, et la mer les transporte.'),
    part('tronc', 'Les tiges', 392, 300, 'Nombreuses et souples. Ensemble, elles forment un mur vert.'),
    part('racines', 'Les racines', 420, 470, 'Elles retiennent le sable sous l’arbuste, même quand la houle attaque.'),
  ],
  [
    HOLD('Il est au premier rang. Il coupe le vent et retient le sable qui vole. Derrière lui, une petite dune se forme.'),
    FLOAT('Ses fruits flottent sur la mer. Beaucoup de plages tropicales ont reçu leurs premiers veloutiers comme cela.'),
    mode('abri', 'Un abri', Leaf, SKY, 'Bernard-l’ermite, lézards et insectes vivent à son pied, à l’ombre. Si on casse ses branches, ils perdent leur maison.'),
  ],
  (m, P) => (
    <g>
      {beach}
      {m === 'abri' && <ellipse cx="300" cy="344" rx="190" ry="15" fill="#06324a" fillOpacity=".28" pointerEvents="none" />}
      {tree(scaevola, m, P)}
      <g pointerEvents="none">
        {m === 'vent' && <>{gusts}<Grow m="scale(.2, .1)" t={7} o="520px 334px"><path d="M420 336Q500 280 640 336z" fill="#f3e3bb" stroke="#d6c08c" strokeWidth="6" /></Grow></>}
        {m === 'voyage' && voyage(<circle r="16" fill="#fff" stroke={INK} strokeWidth="4" />)}
        {m === 'abri' && <Alt m="translateX(60px)" t={5}>{shape('M190 334Q186 296 220 290 252 296 250 334z', '#d98f5a', 4)}<path d="M206 330Q204 306 222 306 236 312 228 322" fill="none" stroke={INK} strokeWidth="4" />{limb('M190 334l-12 6M184 326l-14-2', 5, '#e8623c')}</Alt>}
      </g>
      {link('M136 134Q160 160 170 186')}
      {P({ id: 'fleur', children: loupe(82, 116, halfFlower) })}
      {link('M466 140Q450 160 440 180')}
      {P({ id: 'fruit', children: loupe(524, 112, [[-22, -8], [18, -20], [4, 20]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="20" fill="#fff" stroke={INK} strokeWidth="4" />)) })}
    </g>
  ),
);

const casuarina: TreeLook = {
  trunk: 'M300 332V30M300 220L200 160M300 180L410 120M300 130L220 80M300 90L372 50',
  bark: '#8a7460',
  spots: [[180, 170, -14], [140, 190, -20], [230, 190, -6], [210, 90, -16], [260, 60, -8], [320, 40, 4], [380, 60, 12], [420, 130, 16], [460, 160, 20], [370, 170, 8], [330, 110, 4], [270, 130, -4]],
  leaf: (x, y, a) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{[-26, -13, 0, 13, 26].map((dx) => <path key={dx} d={`M${dx / 3} 0Q${dx} 30 ${dx * 1.3} 84`} fill="none" stroke={dx % 2 ? '#5a8f5a' : '#7fae72'} strokeWidth="6" strokeLinecap="round" />)}</g>,
};
const filao = entry(
  'L’arbre aux fausses aiguilles',
  [
    part('feuilles', 'Les rameaux', 372, 216, 'Ce ne sont pas des aiguilles de pin. Ce sont de fines branches vertes, qui font le travail des feuilles.'),
    part('ecailles', 'Les vraies feuilles', 92, 212, 'De toutes petites écailles, en anneau à chaque joint. Avec elles, il perd très peu d’eau.'),
    part('fruit', 'Les petits cônes', 520, 212, 'Durs et piquants sous les pieds ! Ils s’ouvrent et lâchent des graines avec une petite aile.'),
    part('boules', 'Les petites boules', 212, 482, 'Sur ses racines vivent des microbes qui prennent l’azote de l’air. Il pousse donc même dans le sable pauvre.'),
  ],
  [
    HOLD('Il siffle dans le vent et protège ce qui est derrière lui. Mais ses racines tiennent moins bien le sable au bord de l’eau que celles des plantes rampantes.'),
    mode('graines', 'Ses graines', Plane, SKY, 'Elles s’envolent avec leur petite aile. Venu d’Australie, il a été planté à La Réunion par les hommes.'),
    mode('tapis', 'Son tapis', Leaf, SKY, 'Ses rameaux tombent et couvrent le sol. Les plantes d’ici ont alors du mal à germer dessous.'),
  ],
  (m, P) => (
    <g>
      {beach}
      {tree(casuarina, m, P)}
      {P({ id: 'boules', children: [[232, 438], [250, 420], [300, 470], [312, 490], [380, 446], [170, 416], [440, 416]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="12" fill="#e58a6a" stroke={INK} strokeWidth="4" />) })}
      <g pointerEvents="none">
        {m === 'vent' && gusts}
        {m === 'graines' && [0, 1, 2, 3, 4].map((i) => <Pass key={i} a={`translate(${380 - i * 30}px, ${90 + i * 20}px)`} b={`translate(${240 - i * 60}px, ${190 + i * 20}px) rotate(200deg)`} c={`translate(${60 - i * 60}px, 330px) rotate(460deg)`} t={6} d={i * 1.2}><path d="M0 0Q14-18 34-8 20 6 0 0z" fill="#e9d6a8" stroke={INK} strokeWidth="3" /><circle r="5" fill="#7a4a2a" /></Pass>)}
        {m === 'tapis' && <><Flow path={[[300, 120], [300, 240], [300, 336]]} spread={180} n={10} r={4} color="#8fae5a" t={5} /><path d="M60 334l30-6M110 332l26 6M160 336l30-8M210 332l28 6M350 334l30-6M400 332l26 6M450 336l30-8M500 332l28 6M80 340l24-4M430 342l24-4" stroke="#9a8a4a" strokeWidth="7" strokeLinecap="round" /></>}
      </g>
      {link('M136 134Q160 160 176 200')}
      {P({ id: 'ecailles', children: loupe(82, 116, <g>{[-36, -4, 28].map((y) => <g key={y}>{shape(`M-13 ${y + 32}V${y}H13V${y + 32}z`, '#7fae72', 4)}<path d={`M-13 ${y}l4-9 4 9 5-9 5 9 4-9 4 9`} fill="#5a3a16" stroke={INK} strokeWidth="3" strokeLinejoin="round" /></g>)}</g>) })}
      {link('M466 140Q440 160 430 176')}
      {P({ id: 'fruit', children: loupe(524, 112, <g>{shape('M-30 0Q-30-40 0-40 30-40 30 0 30 40 0 40-30 40-30 0z', '#9a6b3f', 4)}{[[-14, -20], [12, -22], [-18, 4], [6, 2], [20, 10], [-6, 24]].map(([x, y]) => <path key={x} d={`M${x - 8} ${y}l8-7 8 7-8 7z`} fill="#5a3a16" />)}</g>) })}
    </g>
  ),
);

/* ---------- Herbier ---------- */

const BLADES = Array.from({ length: 15 }, (_, i) => 40 + i * 37);
const seagrass = entry(
  'La prairie sous la mer',
  [
    part('feuilles', 'Les feuilles', 300, 150, 'De longs rubans verts. Avec la lumière, elles fabriquent du sucre et rejettent de l’oxygène.'),
    part('fleur', 'La fleur', 92, 212, 'Oui, elle fleurit sous l’eau ! C’est le courant qui transporte son pollen, pas les abeilles.'),
    part('tige', 'La tige cachée', 510, 384, 'Elle court sous le sable et fait pousser de nouvelles feuilles un peu plus loin.'),
    part('racines', 'Les racines', 250, 470, 'De vraies racines, contrairement aux algues. Elles tiennent le sable et y puisent de quoi manger.'),
  ],
  [
    mode('jour', 'Il respire', Sun, DAY, 'En plein soleil, de petites bulles d’oxygène montent des feuilles.'),
    mode('nurserie', 'La crèche', Baby, DAY, 'Les bébés poissons s’y cachent. Les feuilles sont trop serrées pour les gros chasseurs.'),
    mode('tortue', 'Le repas', Utensils, DAY, 'La tortue verte coupe le haut des feuilles. L’herbier repousse par le bas, comme une pelouse tondue.'),
  ],
  (m, P) => (
    <g>
      {m === 'jour' && <g pointerEvents="none">{sunRays}</g>}
      {beach}
      {P({ id: 'racines', children: BLADES.filter((_, i) => i % 2).map((x, i) => <g key={x}>{limb(`M${x} 384Q${x - 8} 430 ${x - 4} ${470 + (i % 3) * 20}M${x} 400l20 50M${x - 2} 410l-22 44`, 5, '#fff3df')}</g>) })}
      {P({ id: 'tige', children: limb('M-900 382Q0 376 300 384T1500 380', 14, '#d9b98a') })}
      {P({ id: 'feuilles', children: BLADES.map((x, i) => { const h = m === 'tortue' && x < 340 ? 70 : 170 + ((i * 53) % 70); return <Alt key={x} m="rotate(7deg)" t={2.6} d={i * 0.25} o={`${x}px 380px`}>{limb(`M${x} 380Q${x - 14} ${340 - h / 2} ${x + 6} ${340 - h}`, 13, i % 2 ? '#5fae5f' : '#4a9650')}</Alt>; }) })}
      <g pointerEvents="none">
        {m === 'jour' && <Flow path={[[300, 260], [300, 120], [320, -30]]} spread={240} n={16} color="#eafaff" />}
        {m === 'nurserie' && [[120, 260], [260, 300], [400, 250], [500, 300]].map(([x, y], i) => <Alt key={x} m="translate(26px, -8px)" t={2.4} d={i * 0.7}><g transform={`translate(${x} ${y})`}>{minnow(i % 2 ? '#f2b632' : '#8fd3e8', 0.7)}</g></Alt>)}
        {m === 'tortue' && <Alt m="translate(-22px, 10px)" t={2}><g transform="translate(170 140)">{shape('M40 40Q70-40 160-30 230-20 240 50 150 84 40 40z', '#8a6b3a')}<path d="M90 30L120-16M140 48L160-26M190 48L204-6" stroke={INK} strokeOpacity=".5" strokeWidth="5" />{shape('M46 40Q10 20-2 60 4 88 36 82 60 70 60 50z', '#b9a45c')}{shape('M100 60Q90 120 60 150 110 150 140 68z', '#b9a45c')}<circle cx="16" cy="56" r="6" fill={INK} /></g></Alt>}
      </g>
      {P({ id: 'fleur', children: loupe(82, 116, <g><path d="M0 60Q-6 20 0 0" fill="none" stroke="#7fc46a" strokeWidth="10" strokeLinecap="round" />{[-50, 0, 50].map((a) => <g key={a} transform={`rotate(${a})`}>{shape('M0 0Q-16-20 0-44 16-20 0 0z', '#fff', 4)}</g>)}<circle r="8" fill="#fbd679" stroke={INK} strokeWidth="3" /></g>) })}
    </g>
  ),
);

/* ---------- Algues ---------- */

const hold = (y: number) => rock(`M-900 1200V${y}Q-200 ${y - 24} 100 ${y} 300 ${y - 26} 520 ${y} 1000 ${y - 14} 1500 ${y}V1200z`);
const CHAINS = [[300, 440, 0], [250, 440, -26], [350, 440, 26], [276, 440, -12], [326, 440, 13]];
const halimeda = entry(
  'Le collier qui devient sable',
  [
    part('disques', 'Les disques', 372, 270, 'Chaque disque contient du calcaire. L’algue est donc dure et peu appétissante.'),
    part('joints', 'Les joints', 226, 236, 'Entre deux disques, un joint souple : le collier plie dans le courant sans casser.'),
    part('neuf', 'Le disque neuf', 300, 60, 'Il pousse tout en haut. Au début, il est blanc et mou.'),
    part('crampon', 'Le crampon', 300, 470, 'Il accroche l’algue au fond. Ce n’est pas une vraie racine : il ne la nourrit pas.'),
  ],
  [
    mode('nuit', 'La nuit', Moon, NIGHT, 'Un nouveau disque se forme et devient vert avant le matin. Les poissons qui broutent, eux, dorment.'),
    mode('jour', 'Le jour', Sun, DAY, 'Avec la lumière, elle fabrique sa nourriture, et les disques neufs durcissent.'),
    mode('sable', 'Le sable', Wind, DAY, 'Quand elle meurt, elle blanchit, les disques se séparent et se cassent. Sous tes pieds, il y a peut-être de l’Halimeda !'),
  ],
  (m, P) => (
    <g>
      {m === 'nuit' && <g pointerEvents="none">{stars}</g>}
      {sandAt(470)}
      {P({ id: 'crampon', children: limb('M300 440L260 500M300 440L300 516M300 440L342 500M300 440L226 476M300 440L376 478', 8, '#a9b98a') })}
      <g>
        {CHAINS.map(([x, y, a], c) => {
          const n = c ? 5 : 6;
          return (
            <Alt key={x} m="rotate(5deg)" t={2.8} d={c * 0.5} o={`${x}px ${y}px`}>
              <g transform={`rotate(${a} ${x} ${y})`}>
                {P({ id: 'joints', children: <path d={`M${x} ${y}V${y - n * 58}`} stroke={INK} strokeWidth="13" strokeLinecap="round" /> })}
                {P({ id: 'disques', children: Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${x} ${y - 28 - i * 58})`}>{shape('M-30 0Q-32-26 0-26 32-26 30 0 28 24 0 24-28 24-30 0z', m === 'sable' ? '#f3efe2' : i % 2 ? '#6fae5a' : '#5a9a4c', 4)}</g>) })}
                {!c && P({ id: 'neuf', children: m === 'nuit' ? <><Grow m="scale(.05)" t={7} o={`${x}px ${y - n * 58}px`}><g transform={`translate(${x} ${y - 28 - n * 58})`}>{shape('M-26 0Q-28-24 0-24 28-24 26 0 24 24 0 24-24 24-26 0z', '#fff', 4)}</g></Grow></> : <g transform={`translate(${x} ${y - 28 - n * 58})`}>{shape('M-26 0Q-28-24 0-24 28-24 26 0 24 24 0 24-24 24-26 0z', m === 'sable' ? '#f3efe2' : '#cfe8a8', 4)}</g> })}
              </g>
            </Alt>
          );
        })}
      </g>
      <g pointerEvents="none">
        {m === 'jour' && sunRays}
        {m === 'sable' && [0, 1, 2, 3, 4, 5].map((i) => <Pass key={i} a={`translate(${180 + i * 50}px, ${200 + (i % 3) * 50}px)`} b={`translate(${150 + i * 62}px, 380px) rotate(140deg) scale(.7)`} c={`translate(${120 + i * 74}px, 500px) rotate(280deg) scale(.25)`} t={5} d={i * 0.8}>{shape('M-26 0Q-28-22 0-22 28-22 26 0 24 20 0 20-24 20-26 0z', '#fffaf0', 4)}</Pass>)}
      </g>
    </g>
  ),
);

const FAN = 'M0 0Q-120-60-130-170-70-250 0-252 70-250 130-170 120-60 0 0z';
const padine = entry(
  'L’éventail rayé',
  [
    part('eventail', 'L’éventail', 316, 250, 'Très fin et souple. Il s’étale pour prendre beaucoup de lumière.'),
    part('bord', 'Le bord enroulé', 300, 112, 'C’est ici qu’elle grandit. Le bord est roulé sur lui-même pour protéger les cellules neuves.'),
    part('rayures', 'Les rayures', 446, 226, 'Des lignes courbes, comme sur une coquille. Elles se forment à mesure qu’elle pousse.'),
    part('poudre', 'La poudre blanche', 176, 250, 'Une fine couche de calcaire. Très peu d’algues brunes savent en fabriquer.'),
    part('crampon', 'Le crampon', 300, 470, 'Il la colle à la roche. Dans les endroits très battus, elle s’arrache.'),
  ],
  [
    mode('ondule', 'Elle ondule', Waves, DAY, 'Elle vit près de la surface, dans l’eau calme et bien éclairée.'),
    mode('pousse', 'Elle pousse', Sprout, DAY, 'Le bord se déroule petit à petit : l’éventail s’élargit.'),
    mode('broute', 'On la broute', Utensils, DAY, 'Des poissons et des oursins en mangent. Ils l’empêchent de prendre toute la place.'),
  ],
  (m, P) => {
    const fan = (
      <>
        {P({ id: 'eventail', children: shape(FAN, '#a5793f') })}
        {P({ id: 'poudre', children: <path d="M-20-20Q-100-80-104-160-80-196-50-210-30-120-20-20z" fill="#fff" fillOpacity=".45" /> })}
        {P({ id: 'rayures', children: <path d="M-44-40Q0-70 44-40M-76-80Q0-126 76-80M-100-122Q0-182 100-122M-112-164Q0-232 112-164" fill="none" stroke="#f3e0b0" strokeWidth="8" strokeLinecap="round" /> })}
        {P({ id: 'bord', children: limb('M-130-172Q-70-252 0-254 70-252 130-172', 13, '#d9b36a') })}
      </>
    );
    return (
      <g>
        <g pointerEvents="none">{hold(446)}</g>
        {P({ id: 'crampon', children: limb('M300 430L270 466M300 430V474M300 430L332 466', 8, '#8a6a3a') })}
        <g pointerEvents="none">{[[140, 460, 0.5, -14], [470, 460, 0.55, 14]].map(([x, y, s, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{shape(FAN, '#8f6833')}<path d="M-76-80Q0-126 76-80M-100-122Q0-182 100-122" fill="none" stroke="#f3e0b0" strokeWidth="9" /></g>)}</g>
        <Alt m="rotate(6deg)" t={2.6} o="300px 436px">{m === 'pousse' ? <Grow m="scale(.4)" t={8} o="300px 436px"><g transform="translate(300 436) scale(1.28)">{fan}</g></Grow> : <g transform="translate(300 436) scale(1.28)">{fan}</g>}</Alt>
        {m === 'broute' && <g pointerEvents="none"><Alt m="translate(-30px, 8px)" t={0.9}><g transform="translate(500 150) scale(1.8)">{minnow('#e2b04a')}</g></Alt></g>}
      </g>
    );
  },
);

const caulerpe = entry(
  'Une seule cellule géante',
  [
    part('boules', 'Les petites boules', 196, 168, 'Comme du raisin. Elles captent la lumière et sont pleines de liquide.'),
    part('tige', 'La tige rampante', 500, 318, 'Elle avance sur le fond et fait pousser une nouvelle grappe tous les quelques centimètres.'),
    part('poils', 'Les petits fils', 250, 430, 'Ils s’accrochent au sable et à la roche. Ce ne sont pas de vraies racines.'),
    part('cellule', 'La cellule', 520, 212, 'Nous sommes faits de milliards de cellules. Elle, elle n’en a qu’une, immense, sans aucune cloison à l’intérieur !'),
  ],
  [
    mode('avance', 'Elle avance', Sprout, DAY, 'La tige s’allonge et une grappe apparaît. Elle peut couvrir le fond rapidement.'),
    mode('coupe', 'Un morceau', Wind, DUSK, 'Une vague l’arrache ? Le petit morceau se referme, se repose plus loin et repousse.'),
    mode('mange', 'Le brouteur', Utensils, DAY, 'De petites limaces de mer percent la paroi et boivent l’intérieur, comme avec une paille.'),
  ],
  (m, P) => {
    const bunch = (x: number) => <g key={x}>{limb(`M${x} 330V150`, 9, '#5a9a4c')}{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={x + (i % 2 ? 19 : -19)} cy={300 - i * 13} r="13" fill={i % 3 ? '#8fcf6a' : '#a9dd86'} stroke={INK} strokeWidth="3.5" />)}<circle cx={x} cy="140" r="13" fill="#a9dd86" stroke={INK} strokeWidth="3.5" /></g>;
    return (
      <g>
        {beach}
        {P({ id: 'poils', children: [70, 150, 250, 350, 440].map((x) => <g key={x}>{limb(`M${x} 334L${x - 14} 392M${x} 334V404M${x} 334L${x + 14} 392`, 4, '#cfe0a8')}</g>) })}
        {P({ id: 'tige', children: limb('M-900 332Q0 326 200 332T530 330', 15, '#5a9a4c') })}
        {P({ id: 'boules', children: <>{[90, 196, 310].map((x, i) => <Alt key={x} m="rotate(4deg)" t={2.4} d={i * 0.6} o={`${x}px 330px`}>{bunch(x)}</Alt>)}{m === 'avance' ? <Grow m="scale(.05)" t={7} o="430px 330px">{bunch(430)}</Grow> : m === 'coupe' ? <Act m="translate(120px, 60px) rotate(60deg)" t={6} o="430px 330px">{bunch(430)}</Act> : bunch(430)}</> })}
        {P({ id: 'cellule', children: loupe(524, 112, <g>{shape('M-50 26Q-50 6-20 6V-20Q-20-44 0-44T20-20V6Q50 6 50 26 50 40 0 40T-50 26z', '#a9dd86', 4)}{[[-34, 24], [-6, 22], [24, 26], [0, -4], [-8, -26], [8, 6]].map(([x, y], i) => <Alt key={i} m="translate(8px, -4px)" t={1.6} d={i * 0.3}><circle cx={x} cy={y} r="4.5" fill="#2f6b34" /></Alt>)}</g>) })}
        {m === 'mange' && <g pointerEvents="none"><Alt m="translateY(-30px)" t={5}>{shape('M326 270Q322 220 344 196 364 200 362 230L360 276Q344 290 326 270z', '#6fae5a')}{limb('M340 198l-10-18M352 198l8-18', 5, '#6fae5a')}</Alt></g>}
      </g>
    );
  },
);

const turbinaria = entry(
  'L’algue à flotteurs',
  [
    part('couronnes', 'Les couronnes', 392, 170, 'Des lames très dures, avec des pointes. Peu de poissons aiment les manger.'),
    part('flotteur', 'Les flotteurs', 520, 212, 'À l’intérieur, il y a souvent une bulle de gaz. Elle garde l’algue bien droite vers la lumière.'),
    part('tige', 'La tige', 256, 330, 'Raide et solide. Elle résiste aux vagues du platier.'),
    part('crampon', 'Le crampon', 300, 472, 'De petites griffes collées à la roche.'),
  ],
  [
    mode('debout', 'Elle résiste', Waves, DAY, 'Elle vit là où les vagues tapent fort. De petits animaux se cachent entre ses couronnes.'),
    mode('radeau', 'Le radeau', Ship, SKY, 'Arrachée, elle flotte ! Elle voyage en radeau, parfois avec de petits passagers, et peut s’installer ailleurs.'),
    mode('engrais', 'Trop d’engrais', Factory, MUD, 'Les saletés des ravines la nourrissent. Elle forme alors de grands tapis et prend la place du corail.'),
  ],
  (m, P) => {
    const crown = (x: number, y: number, a: number, s = 1) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{shape('M0 30L-34-14-24-10-22-26-10-16 0-32 10-16 22-26 24-10 34-14z', '#a5793f', 4)}<ellipse cy="-10" rx="17" ry="7" fill="#d9b36a" stroke={INK} strokeWidth="3" /></g>;
    const plant = (
      <>
        {P({ id: 'crampon', children: limb('M300 440L262 472M300 440L284 482M300 440L322 482M300 440L340 470', 9, '#8a6a3a') })}
        {P({ id: 'tige', children: limb('M300 440V130', 17, '#8a6233') })}
        {P({ id: 'couronnes', children: [[236, 380, -60], [364, 360, 60], [230, 306, -56], [370, 286, 56], [236, 232, -50], [366, 212, 50], [256, 162, -34], [348, 144, 34], [300, 104, 0]].map(([x, y, a]) => crown(x, y, a, 1.25)) })}
      </>
    );
    return (
      <g className={m === 'radeau' ? 'sg-placed' : undefined}>
        <g pointerEvents="none">{m !== 'radeau' && hold(446)}{m === 'engrais' && <Grow m="scale(1, .1)" t={8} o="300px 450px">{[[60, 440], [130, 446], [470, 440], [540, 446]].map(([x, y]) => <g key={x}>{limb(`M${x} ${y}V${y - 110}`, 10, '#8a6233')}{crown(x - 24, y - 60, -50)}{crown(x + 24, y - 80, 50)}{crown(x, y - 124, 0)}</g>)}</Grow>}</g>
        {m === 'radeau' ? <><Alt m="translate(-30px, 14px) rotate(-5deg)" t={3}><g transform="translate(560 60) rotate(74) scale(.86)">{plant}</g></Alt><path d={`M-900 330${'q50-26 100 0t100 0'.repeat(12)}V1200H-900z`} fill="#3fb0cc" fillOpacity=".6" stroke="#fff" strokeWidth="7" pointerEvents="none" /></> : <Alt m="rotate(5deg)" t={2} o="300px 440px">{plant}</Alt>}
        {P({ id: 'flotteur', children: loupe(524, 112, <g>{shape('M0 46L-40-8-28-4-26-26-12-14 0-34 12-14 26-26 28-4 40-8z', '#a5793f', 4)}<Alt m="scale(1.1)" t={1.8} o="0px 6px"><circle cy="6" r="15" fill="#eafaff" stroke={INK} strokeWidth="4" /></Alt></g>) })}
        {m === 'engrais' && <g pointerEvents="none"><Flow path={[[-40, 60], [200, 240], [320, 420]]} spread={100} n={14} color="#5a3a16" /></g>}
      </g>
    );
  },
);

const LAMES = [[180, -14], [240, -6], [300, 2], [360, 8], [420, 16]];
const softWeed = entry(
  'Les rubans qui poussent vite',
  [
    part('lame', 'La lame', 306, 230, 'Molle et très fine. Elle prend sa nourriture directement dans l’eau, par toute sa surface.'),
    part('bord', 'Les bords ondulés', 424, 256, 'Ils bougent sans arrêt : l’eau se renouvelle et la nourriture arrive.'),
    part('crampon', 'Le crampon', 300, 470, 'Un petit pied la fixe. Elle n’a ni racine, ni tige, ni fleur.'),
    part('voisin', 'Le corail voisin', 540, 390, 'Sous un tapis d’algues, il manque de lumière et de place.'),
  ],
  [
    mode('peu', 'Un peu', Sun, DAY, 'Quelques algues, c’est normal. Elles donnent de l’oxygène et nourrissent des poissons.'),
    mode('trop', 'Trop d’engrais', Factory, MUD, 'Les eaux usées agissent comme un engrais. Les algues grandissent très vite et couvrent tout.'),
    mode('broute', 'Les jardiniers', Brush, DAY, 'Poissons et oursins herbivores les tondent. Si on les protège, le corail garde sa place.'),
  ],
  (m, P) => {
    const blades = (
      <>
        {P({ id: 'lame', children: LAMES.map(([x, a], i) => <Alt key={x} m="rotate(9deg)" t={2.6} d={i * 0.4} o={`${x}px 440px`}><g transform={`rotate(${a} ${x} 440)`}>{shape(`M${x} 444Q${x - 44} 380 ${x - 26} 320T${x - 30} 200 ${x} ${110 + (i % 2) * 40}Q${x + 44} 180 ${x + 28} 250T${x + 34} 370 ${x} 444z`, i % 2 ? '#a9d85f' : '#8fc94e')}</g></Alt>) })}
        {P({ id: 'bord', children: LAMES.map(([x, a], i) => <Alt key={x} m="rotate(9deg)" t={2.6} d={i * 0.4} o={`${x}px 440px`}><path transform={`rotate(${a} ${x} 440)`} d={`M${x} 420V${160 + (i % 2) * 40}`} stroke="#e4f5b0" strokeWidth="6" strokeDasharray="26 14" strokeLinecap="round" /></Alt>) })}
      </>
    );
    return (
      <g>
        <g pointerEvents="none">{hold(450)}</g>
        {P({ id: 'voisin', children: <g transform="translate(530 456) scale(1.05)">{bush(m === 'trop' ? '#d9d2c4' : '#d58ab0')}</g> })}
        {P({ id: 'crampon', children: LAMES.map(([x]) => <g key={x}>{limb(`M${x} 440l-12 16M${x} 440l12 16`, 7, '#6f9a3a')}</g>) })}
        {m === 'trop' ? <Grow m="scale(.35)" t={8} o="300px 446px">{blades}<g pointerEvents="none" transform="translate(180 40) scale(.92)"><path d="M400 444Q356 380 374 320T370 200 400 140Q444 200 428 270T434 380 400 444z" fill="#8fc94e" stroke={INK} strokeWidth="5" /></g></Grow> : <g style={m === 'peu' ? { transform: 'scale(.7)', transformOrigin: '300px 446px' } : undefined}>{blades}</g>}
        <g pointerEvents="none">
          {m === 'trop' && <Flow path={[[-40, 40], [180, 200], [320, 400]]} spread={110} n={14} color="#5a3a16" />}
          {m === 'peu' && sunRays}
          {m === 'broute' && [[70, 200], [110, 330], [500, 180]].map(([x, y], i) => <Alt key={x} m={`translateX(${i === 2 ? -36 : 36}px)`} t={0.8} d={i * 0.3}><g transform={`translate(${x} ${y}) scale(${i === 2 ? 1.5 : -1.5} 1.5)`}>{minnow('#2f8fb0')}</g></Alt>)}
        </g>
      </g>
    );
  },
);

const TURF = Array.from({ length: 44 }, (_, i) => ({ x: 96 + i * 9.6, h: 26 + ((i * 37) % 30), c: ['#6f9a4a', '#8a5a3a', '#b8475f'][i % 3] }));
const top = (x: number) => 330 - Math.sin(((x - 90) / 430) * Math.PI) * 120;
const turf = entry(
  'Le gazon du récif',
  [
    part('gazon', 'Le gazon d’algues', 300, 156, 'Un mélange de filaments verts, bruns et rouges, souvent plus courts que ton petit doigt.'),
    part('corail', 'Le corail mort', 306, 350, 'Un corail vivant se défend contre les algues. Mort, il ne le peut plus : elles s’installent en quelques jours.'),
    part('sable', 'Le sable piégé', 470, 240, 'Les filaments retiennent le sable et la poussière. Un bébé corail ne peut plus s’y coller.'),
    part('propre', 'La place nette', 150, 420, 'Là où c’est bien brouté, la roche redevient propre. Un nouveau corail peut s’y fixer.'),
  ],
  [
    mode('pousse', 'Elles poussent', Sprout, DAY, 'Elles grandissent très vite et couvrent toute la place libre.'),
    mode('broute', 'On les broute', Brush, DAY, 'Perroquets, chirurgiens et oursins raclent sans arrêt. Le gazon reste court.'),
    mode('trop', 'Plus de brouteurs', Factory, MUD, 'Trop de pêche et d’eaux sales : le gazon devient une forêt, et le corail ne revient pas.'),
  ],
  (m, P) => {
    const s = m === 'trop' ? 2.6 : m === 'broute' ? 0.7 : 1.3;
    const grass = P({ id: 'gazon', children: TURF.filter((t) => m !== 'broute' || t.x > 230).map((t, i) => <path key={t.x} d={`M${t.x} ${top(t.x) + 4}q${i % 2 ? 7 : -7} ${(-t.h * s) / 2} 0 ${-t.h * s}`} fill="none" stroke={t.c} strokeWidth="7" strokeLinecap="round" />) });
    return (
      <g>
        {sandAt(490)}
        {m === 'pousse' && <Grow m="translateY(26px)" t={6}>{grass}</Grow>}
        {P({ id: 'corail', children: <>{shape('M80 492Q70 330 150 260 240 190 310 206 400 190 470 270 540 340 528 492z', '#c9c4b8')}{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={120 + ((i * 0.7548777) % 1) * 370} cy={320 + ((i * 0.5698403) % 1) * 150} r="7" fill="#a39d8f" />)}</> })}
        {P({ id: 'propre', children: <path d="M98 400Q100 320 160 270 214 226 240 218L236 300Q160 330 150 440 100 460 98 400z" fill={m === 'broute' ? '#fbf6e9' : 'transparent'} /> })}
        {m !== 'pousse' && <Alt m="skewX(-3deg)" t={2} o="300px 330px">{grass}</Alt>}
        {P({ id: 'sable', children: Array.from({ length: 12 }, (_, i) => { const x = 380 + i * 11; return <circle key={i} cx={x} cy={top(x) - 4 - (i % 3) * 6} r="5" fill="#fff3df" stroke={INK} strokeWidth="2.5" />; }) })}
        {m === 'broute' && <g pointerEvents="none"><Alt m="translate(20px, 10px)" t={0.8}><g transform="translate(130 180) scale(-2 2)">{minnow('#1fa7a0')}</g></Alt><Alt m="translate(-18px, 8px)" t={0.7}><g transform="translate(520 150) scale(1.7)">{minnow('#4a6a9a')}</g></Alt></g>}
      </g>
    );
  },
);

export const PLANTS: Record<string, Schema> = {
  'raisin-bord-de-mer': raisin,
  'patate-a-durand': potato,
  'porcher': porcher,
  'liane-cochon': cowVine,
  'veloutier-bord-de-mer': veloutier,
  'filao': filao,
  'pourpier-bord-de-mer': purslane,
  'herbier-marin': seagrass,
  'halimeda': halimeda,
  'padine': padine,
  'caulerpe': caulerpe,
  'turbinaria': turbinaria,
  'macroalgues-molles': softWeed,
  'algues-sur-coraux-morts': turf,
};
