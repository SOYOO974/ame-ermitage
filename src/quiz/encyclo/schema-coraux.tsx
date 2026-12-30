// Schémas des autres coraux et des éponges : la colonie en grand, et une loupe sur ce qui y vit.
import { Baby, Brush, Droplets, Factory, Fish, Hand, House, Moon, Shield, Sprout, Sun, Thermometer, TriangleAlert, Utensils, Waves, Wind } from 'lucide-react';
import { Act, Alt, bush, crablet, DAY, DUSK, Flow, Grow, HOT, INK, limb, link, loupe, minnow, mode, MUD, NIGHT, only, part, Pass, polyp, rock, sandAt, shape, Show, sunRays } from './schema-outils';
import type { Schema, SchemaMode, SchemaPart } from './schemas';

const entry = (title: string, parts: SchemaPart[], modes: [SchemaMode, SchemaMode, SchemaMode], draw: Schema['draw']): Schema => ({ title, parts, modes, draw: (m, P) => draw(m, only(parts, P)) });
const dots = (n: number, x0: number, y0: number, w: number, h: number, r: number, color: string) =>
  Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + ((i * 0.7548777) % 1) * w} cy={y0 + ((i * 0.5698403) % 1) * h} r={r} fill={color} />);
/** Polypes dans une loupe, ouverts ou fermés. */
const polyps = (color: string, open: boolean, n = 6) => <g transform="translate(0 22)">{[-34, 0, 34].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? 0 : 6}) scale(.62)`}><Alt m="rotate(7deg)" t={2} d={i} o="0px 20px">{polyp(color, open, n)}</Alt></g>)}</g>;
const POLYPS = (x: number, y: number, extra = '') => part('polypes', 'Les polypes', x, y, `De minuscules animaux, tous reliés entre eux. Chacun a une bouche et des tentacules.${extra}`);
const HEAT = (text: string) => mode('chaud', 'Eau trop chaude', Thermometer, HOT, text);

/* ---------- Corail en table ---------- */

const table = entry(
  'Le parasol du récif',
  [
    part('plateau', 'Le plateau', 320, 212, 'Il s’étale à plat pour capter le plus de soleil possible.'),
    part('branches', 'Les petites branches', 470, 134, 'Elles poussent vers le haut, serrées comme une brosse.'),
    POLYPS(92, 176),
    part('pied', 'Le pied', 300, 380, 'Un seul pied porte tout le plateau. S’il casse, tout tombe.'),
    part('ombre', 'L’ombre', 470, 340, 'Dessous, il fait sombre. Les poissons s’y reposent et s’y cachent.'),
  ],
  [
    mode('jour', 'Le jour', Sun, DAY, 'Les micro-algues qui vivent dans le corail utilisent la lumière et fabriquent du sucre. Le corail en profite.'),
    mode('abri', 'Un abri', Fish, DAY, 'Un chasseur passe : les petits poissons filent sous la table.'),
    mode('tempete', 'La tempête', Wind, DUSK, 'De très grosses vagues peuvent le casser ou le retourner. Un pied posé dessus aussi ! Il lui faudra des années pour repousser.'),
  ],
  (m, P) => (
    <g>
      {sandAt(490)}
      {m === 'jour' && <g pointerEvents="none">{sunRays}</g>}
      {P({ id: 'ombre', children: <path d="M130 250H540Q520 480 430 486H200Q150 470 130 250z" fill="#06324a" fillOpacity=".28" /> })}
      <Act m={m === 'tempete' ? 'rotate(-13deg)' : 'none'} t={5} o="300px 480px">
        {P({ id: 'pied', children: shape('M262 240Q290 380 236 490H374Q326 380 352 240z', '#c98f5a') })}
        {P({ id: 'branches', children: Array.from({ length: 19 }, (_, i) => <g key={i}>{limb(`M${104 + i * 24} 200V${158 - ((i * 7) % 5) * 6}`, 11, '#e6b27c')}</g>) })}
        {P({ id: 'plateau', children: shape('M76 206Q300 172 556 206 566 226 540 236 310 276 96 236 70 226 76 206z', '#d79a57') })}
      </Act>
      {link('M126 128Q150 150 170 184')}
      {P({ id: 'polypes', children: loupe(82, 92, polyps('#e6b27c', true)) })}
      <g pointerEvents="none">
        {m === 'abri' && <Pass a="translate(700px, 80px)" b="translate(330px, 60px)" c="translate(-120px, 90px)" t={6}><g transform="scale(.55)"><path d="M-160 0Q-60-110 90-30L170-90Q150 0 170 90L90 30Q-60 110-160 0z" fill="#0d4a63" /></g></Pass>}
        {[[430, 400], [200, 420], [480, 440]].map(([x, y], i) => <Alt key={x} m={m === 'abri' ? 'translate(-30px, -30px)' : 'translate(14px, 4px)'} t={2.4} d={i}><g transform={`translate(${x} ${y})`}>{minnow(i % 2 ? '#f2b632' : '#8fd3e8', 0.9)}</g></Alt>)}
        {m === 'tempete' && <Alt m="translateX(70px)" t={1.2}><path d="M-60 60q60-40 120 0t120 0 120 0 120 0 120 0 120 0M-60 120q60-40 120 0t120 0 120 0 120 0 120 0 120 0" fill="none" stroke="#fff" strokeWidth="12" strokeOpacity=".6" strokeLinecap="round" /></Alt>}
      </g>
    </g>
  ),
);

/* ---------- Corail cerveau ---------- */

const MAZE = 'M150 330Q170 260 220 290T290 270 330 220 400 250 450 290 480 360M190 380Q240 330 270 380T350 350 400 390 460 420M230 230Q270 180 320 190T420 210M300 320Q330 290 370 310M170 430Q230 400 290 430T410 440';
const brain = entry(
  'Le labyrinthe vivant',
  [
    part('vallees', 'Les vallées', 352, 252, 'Au fond des creux, les polypes sont si serrés qu’ils partagent souvent la même vallée.'),
    part('cretes', 'Les crêtes', 216, 340, 'Ce sont des murs de squelette, durs comme la pierre, entre les vallées.'),
    POLYPS(92, 184, ' La nuit, ils sortent.'),
    part('coeur', 'L’intérieur', 494, 366, 'Du calcaire fabriqué couche après couche. Seule la surface est vivante.'),
  ],
  [
    mode('jour', 'Le jour', Sun, DAY, 'Les tentacules sont rentrés. On voit bien le labyrinthe.'),
    mode('nuit', 'La nuit', Moon, NIGHT, 'Les tentacules sortent des vallées et attrapent le plancton. Le cerveau devient tout doux !'),
    mode('voisin', 'Un voisin', Shield, DUSK, 'Les coraux se battent pour la place. Certains sortent de longs tentacules qui piquent le voisin trop proche.'),
  ],
  (m, P) => (
    <g>
      {sandAt(484)}
      {m === 'voisin' && <g pointerEvents="none" transform="translate(40 500) scale(1.2)">{bush('#8fb04c')}</g>}
      {P({ id: 'cretes', children: shape('M100 484Q90 160 310 150 540 160 536 484z', '#8fae62') })}
      {P({ id: 'vallees', children: <><path d={MAZE} fill="none" stroke="transparent" strokeWidth="40" /><path d={MAZE} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d={MAZE} fill="none" stroke="#4d6b34" strokeWidth="13" strokeLinecap="round" /></> })}
      {P({ id: 'coeur', children: <>{shape('M440 484Q436 330 470 214 536 300 536 484z', '#fbf6e9')}<path d="M452 420Q490 400 534 420M454 360Q490 336 528 360M460 300Q490 276 516 300M450 456Q490 440 536 456" fill="none" stroke="#c9bda0" strokeWidth="6" /></> })}
      <g pointerEvents="none">
        {m === 'nuit' && Array.from({ length: 34 }, (_, i) => { const a = Math.PI * (0.08 + 0.84 * (i / 33)); const x = 318 - Math.cos(a) * 214; const y = 470 - Math.sin(a) * 312; return <Alt key={i} m="rotate(18deg)" t={1.8} d={i * 0.2} o={`${x}px ${y}px`}><path d={`M${x} ${y}l${-Math.cos(a) * 28} ${-Math.sin(a) * 28}`} stroke="#cfe89a" strokeWidth="7" strokeLinecap="round" /></Alt>; })}
        {m === 'voisin' && [0, 1, 2].map((i) => <Alt key={i} m="rotate(-16deg)" t={2} d={i * 0.4} o={`${120 + i * 8}px ${330 + i * 34}px`}>{limb(`M${124 + i * 8} ${330 + i * 34}Q80 ${290 + i * 40} ${52 + i * 6} ${340 + i * 36}`, 5, '#fff')}</Alt>)}
      </g>
      {link('M126 128Q170 170 216 226')}
      {P({ id: 'polypes', children: loupe(82, 92, polyps('#b9d67e', m !== 'jour')) })}
    </g>
  ),
);

/* ---------- Porites ---------- */

const porites = entry(
  'Le grand-père du récif',
  [
    part('surface', 'La peau vivante', 196, 250, 'Seule une couche très fine, à la surface, est vivante. Tout le reste est du squelette.'),
    part('anneaux', 'Les anneaux', 430, 330, 'Il s’épaissit d’environ un centimètre par an et laisse des traces, comme les anneaux d’un arbre. Les savants y lisent l’histoire de la mer.'),
    POLYPS(92, 184, ' Ici, ils sont tout petits.'),
    part('trous', 'Les petits locataires', 262, 372, 'Des vers sapins et des bénitiers s’installent dans sa surface. Le corail pousse autour d’eux.'),
  ],
  [
    mode('grandit', 'Il grandit', Sprout, DAY, 'Très lentement ! Une boule plus haute que toi peut avoir plusieurs centaines d’années.'),
    mode('abrite', 'Il abrite', Fish, DAY, 'Il est solide : il résiste bien aux vagues. Les poissons tournent autour de lui et se cachent dessous.'),
    HEAT('Il résiste mieux que d’autres, mais il peut blanchir lui aussi. S’il meurt, des siècles de travail s’arrêtent.'),
  ],
  (m, P) => {
    const skin = m === 'chaud' ? '#fdf3ee' : '#c9a24e';
    const ball = (
      <>
        {P({ id: 'surface', children: shape('M84 488Q50 330 130 240 190 130 320 136 470 140 522 260 570 370 540 488z', skin) })}
        {P({ id: 'anneaux', children: <>{shape('M316 488V152Q456 154 508 266 552 370 524 488z', '#fbf6e9')}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M316 ${184 + i * 46}Q${430 - i * 14} ${186 + i * 46} ${480 - i * 26} ${290 + i * 34} ${512 - i * 30} ${380 + i * 18} ${494 - i * 28} 486`} fill="none" stroke="#c9bda0" strokeWidth="6" />)}</> })}
        {P({ id: 'trous', children: [[216, 330, '#e8698d'], [152, 390, '#2f8fb0'], [250, 430, '#f2b632']].map(([x, y, c]) => <g key={x}><path d={`M${x} ${y}l-18-6M${x} ${(y as number) - 10}l-14-6M${x} ${y}l18-6M${x} ${(y as number) - 10}l14-6M${x} ${(y as number) + 8}v-34`} stroke={INK} strokeWidth="11" strokeLinecap="round" /><path d={`M${x} ${y}l-18-6M${x} ${(y as number) - 10}l-14-6M${x} ${y}l18-6M${x} ${(y as number) - 10}l14-6M${x} ${(y as number) + 8}v-34`} stroke={c as string} strokeWidth="6" strokeLinecap="round" /></g>) })}
      </>
    );
    return (
      <g>
        {sandAt(484)}
        {m === 'grandit' ? <Grow m="scale(.3)" t={9} o="300px 488px">{ball}</Grow> : ball}
        {link('M126 128Q160 160 180 206')}
        {P({ id: 'polypes', children: loupe(82, 92, polyps(m === 'chaud' ? '#fdf3ee' : '#e0c06a', true)) })}
        {m === 'abrite' && <g pointerEvents="none">{[[40, 420], [560, 200], [420, 90]].map(([x, y], i) => <Alt key={x} m="translate(-50px, 10px)" t={4} d={i * 1.4}><g transform={`translate(${x} ${y})`}>{minnow(i ? '#f2b632' : '#8fd3e8')}</g></Alt>)}</g>}
      </g>
    );
  },
);

/* ---------- Corail mou ---------- */

const soft = entry(
  'Le corail sans squelette',
  [
    part('doigts', 'Les doigts', 330, 250, 'Souples et charnus. Ils plient avec les vagues au lieu de casser.'),
    part('polypes', 'Les polypes', 92, 184, 'Regarde bien : chacun a 8 tentacules, avec de petites barbes comme une plume. Les coraux durs en ont 6, 12 ou plus.'),
    part('aiguilles', 'Les petites aiguilles', 512, 190, 'Pas de squelette dur, mais des milliers d’aiguilles de calcaire dans la chair. Elles le tiennent debout.'),
    part('pied', 'Le pied', 300, 452, 'Il colle à la roche. Il ne construit pas le récif : quand il meurt, il disparaît presque entièrement.'),
  ],
  [
    mode('ondule', 'Il ondule', Waves, DAY, 'Il se balance avec la houle. Ses micro-algues lui donnent une partie de son repas.'),
    mode('mange', 'Il mange', Utensils, DUSK, 'Les polypes s’ouvrent et attrapent de minuscules morceaux dans le courant.'),
    mode('ferme', 'On le touche', Hand, DUSK, 'Tous les polypes rentrent d’un coup et il devient lisse. On le laisse tranquille.'),
  ],
  (m, P) => {
    const FINGERS = [[150, 300, -16], [214, 210, -8], [286, 170, 0], [362, 200, 6], [430, 276, 14]];
    return (
      <g>
        {sandAt(500)}
        <g pointerEvents="none">{rock('M-900 1200V500Q-100 470 160 480 300 440 460 476 800 500 1500 490V1200z')}</g>
        {P({ id: 'pied', children: shape('M170 480Q150 400 190 360H420Q460 400 440 480 300 506 170 480z', '#b98a62') })}
        {P({
          id: 'doigts',
          children: FINGERS.map(([x, y, a], i) => (
            <Alt key={x} m={`rotate(${m === 'ferme' ? 1 : 8}deg)`} t={2.4} d={i * 0.4} o={`${x}px 420px`}>
              <g transform={`rotate(${a} ${x} 430)`}>
                {limb(`M${x} 430V${y}`, 50, '#d3a57c')}
                {m !== 'ferme' && Array.from({ length: Math.floor((430 - y) / 26) }, (_, k) => [-1, 1].map((s) => <path key={`${k}${s}`} d={`M${x + s * 30} ${y + k * 26}l${s * (m === 'mange' ? 20 : 11)} -7m0 7l0-14`} stroke="#fff3df" strokeWidth="5" strokeLinecap="round" fill="none" />))}
              </g>
            </Alt>
          )),
        })}
        {m === 'mange' && <g pointerEvents="none"><Flow path={[[-40, 200], [240, 240], [620, 160]]} spread={90} n={12} /></g>}
        {m === 'ferme' && <Act m="translateY(90px)" t={5}><g pointerEvents="none">{limb('M330-200Q300-60 290 40', 30, '#d9a273')}</g></Act>}
        {link('M126 128Q150 170 180 230')}
        {P({ id: 'polypes', children: loupe(82, 92, <g transform="translate(0 20)">{polyp('#f2d9b8', m !== 'ferme', 8)}</g>) })}
        {link('M484 146Q450 170 410 210')}
        {P({ id: 'aiguilles', children: loupe(520, 100, <g stroke="#fff" strokeWidth="6" strokeLinecap="round">{[[-34, -10, 30], [-10, 24, -20], [16, -30, 60], [30, 14, 10], [-20, -40, -40], [4, 0, 80]].map(([x, y, a]) => <path key={x} transform={`translate(${x} ${y}) rotate(${a})`} d="M-16 0H16M-8-6v12M8-6v12" />)}</g>) })}
      </g>
    );
  },
);

/* ---------- Corail chou-fleur ---------- */

const KNOBS = [[170, 330, 44], [230, 250, 50], [310, 210, 54], [394, 248, 50], [452, 330, 44], [270, 340, 46], [356, 340, 46]];
const cauliflower = entry(
  'L’immeuble miniature',
  [
    part('branches', 'Les branches', 310, 196, 'Courtes et serrées. Un gros poisson ne peut pas y entrer.'),
    part('bosses', 'Les bosses', 446, 286, 'De petites bosses couvrent les branches. On dit des « verrues ».'),
    part('crabe', 'Le crabe gardien', 208, 412, 'Il vit entre les branches. Il pince ceux qui veulent manger le corail.'),
    part('poissons', 'Les locataires', 562, 300, 'De jeunes demoiselles se cachent là au moindre danger.'),
    POLYPS(92, 184),
  ],
  [
    mode('abri', 'La maison', House, DAY, 'Danger ! Tous les petits poissons rentrent en même temps. Le danger passé, ils ressortent.'),
    mode('nuit', 'La nuit', Moon, NIGHT, 'Les polypes s’ouvrent et pêchent le plancton. Les poissons dorment entre les branches.'),
    HEAT('Il est l’un des premiers à blanchir. S’il meurt, ses habitants perdent leur maison.'),
  ],
  (m, P) => {
    const c = m === 'chaud' ? '#fdf3ee' : '#d58ab0';
    return (
      <g>
        {sandAt(492)}
        {P({ id: 'branches', children: <>{KNOBS.map(([x, y, w]) => <g key={x}>{limb(`M310 480Q${(x + 310) / 2} 440 ${x} ${y}`, w, c)}</g>)}</> })}
        {P({ id: 'bosses', children: KNOBS.map(([x, y]) => <g key={x}>{[[-14, -8], [12, -12], [0, 12], [16, 14], [-16, 18]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r="7" fill={m === 'chaud' ? '#fff' : '#f3c1da'} stroke={INK} strokeOpacity=".5" strokeWidth="3" />)}</g>) })}
        {P({ id: 'crabe', children: <Alt m="translate(20px, -6px)" t={2}><g transform="translate(262 432) scale(1.2)">{crablet}</g></Alt> })}
        {P({ id: 'poissons', children: [[470, 200], [520, 260], [490, 350], [130, 240]].map(([x, y], i) => m === 'abri' ? <Act key={y} m={`translate(${(310 - x) * 0.8}px, ${(330 - y) * 0.8}px) scale(1)`} t={5} o="0px 0px"><g transform={`translate(${x} ${y})`}>{minnow('#8fe0d8', 0.8)}</g></Act> : <Alt key={y} m="translate(8px, 5px)" t={3} d={i}><g transform={`translate(${m === 'nuit' ? 230 + i * 50 : x} ${m === 'nuit' ? 400 - (i % 2) * 40 : y})`}>{minnow('#8fe0d8', 0.7)}</g></Alt>) })}
        {link('M126 128Q160 170 196 226')}
        {P({ id: 'polypes', children: loupe(82, 92, polyps(c, m === 'nuit')) })}
      </g>
    );
  },
);

/* ---------- Corail champignon ---------- */

const mushroom = entry(
  'Le corail qui vit tout seul',
  [
    part('bouche', 'La bouche', 310, 260, 'Une seule grande fente au milieu. Ici, un seul polype fait tout le corail !'),
    part('lames', 'Les lames', 170, 250, 'Des dizaines de murs fins, en rayons. C’est son squelette, comme sous un chapeau de champignon.'),
    part('tentacules', 'Les tentacules', 478, 196, 'Courts et bien écartés. Ils sortent surtout la nuit pour attraper le plancton.'),
    part('dessous', 'Le dessous', 310, 446, 'Bébé, il est fixé sur un petit pied. Puis il se détache et vit posé au fond, libre.'),
  ],
  [
    mode('jour', 'Le jour', Sun, DAY, 'Il est plat et profite de la lumière.'),
    mode('nuit', 'La nuit', Moon, NIGHT, 'Il se gonfle d’eau et sort ses tentacules. On dirait une anémone.'),
    mode('sable', 'Sous le sable', Wind, DUSK, 'Une vague le recouvre de sable ? Il se gonfle, se secoue et se dégage tout seul. S’il est petit, il peut même se retourner.'),
  ],
  (m, P) => (
    <g>
      {sandAt(420)}
      <Alt m={m === 'jour' ? 'scale(1.01)' : 'scale(1.05, 1.1)'} t={m === 'sable' ? 1.4 : 3} o="310px 400px">
        {P({ id: 'dessous', children: shape('M70 320Q90 440 310 460 530 440 550 320z', '#a8794a') })}
        {P({ id: 'lames', children: <><ellipse cx="310" cy="280" rx="244" ry="142" fill="#d9a55c" stroke={INK} strokeWidth="5" />{Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * Math.PI * 2; return <path key={i} d={`M${310 + Math.cos(a) * (i % 2 ? 90 : 60)} ${280 + Math.sin(a) * (i % 2 ? 40 : 20)}L${310 + Math.cos(a) * 234} ${280 + Math.sin(a) * 134}`} stroke="#8a5a2c" strokeWidth="5" strokeLinecap="round" />; })}</> })}
        {P({ id: 'tentacules', children: Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2; const r = i % 2 ? 0.86 : 0.56; const x = 310 + Math.cos(a) * 236 * r; const y = 280 + Math.sin(a) * 136 * r; return <Alt key={i} m="rotate(16deg)" t={2} d={i * 0.3} o={`${x}px ${y}px`}>{limb(`M${x} ${y}v${m === 'nuit' ? -40 : -8}`, m === 'nuit' ? 9 : 7, '#bfe6a0')}</Alt>; }) })}
        {P({ id: 'bouche', children: <><ellipse cx="310" cy="280" rx="52" ry="17" fill="#f08f7c" stroke={INK} strokeWidth="5" /><ellipse cx="310" cy="280" rx="34" ry="7" fill="#7a2f2a" /></> })}
      </Alt>
      {m === 'sable' && <g pointerEvents="none">{[[160, 230], [230, 190], [310, 180], [390, 196], [460, 240], [270, 330], [370, 340]].map(([x, y], i) => <Act key={x} m={`translate(${(x - 310) * 1.2}px, 200px)`} t={5} d={i * 0.1}>{shape(`M${x - 44} ${y + 16}Q${x} ${y - 30} ${x + 44} ${y + 16}z`, '#f3e3bb', 4)}</Act>)}</g>}
      {m === 'nuit' && <g pointerEvents="none"><Flow path={[[60, 20], [260, 160], [310, 270]]} spread={70} color="#ffd9a0" /></g>}
    </g>
  ),
);

/* ---------- Corail de feu ---------- */

const fire = entry(
  'Le faux corail qui brûle',
  [
    part('lames', 'Les lames', 330, 260, 'Lisses, jaune-brun, avec le bord blanc : c’est là qu’il grandit.'),
    part('pores', 'Les mille trous', 440, 380, 'Sa surface est percée de trous minuscules. Dans chacun, un petit animal.'),
    part('piqueurs', 'Les piqueurs', 170, 160, 'Longs, fins comme des poils et sans bouche. Ils piquent et attrapent les proies.', 'Leur venin brûle la peau. On ne touche pas, et on ne pose pas les pieds dessus.'),
    part('mangeurs', 'Les mangeurs', 92, 190, 'Courts et ronds, au milieu des piqueurs. Eux ont une bouche : ils avalent pour toute la colonie.'),
  ],
  [
    mode('chasse', 'Il chasse', Utensils, DAY, 'Chacun son métier : les piqueurs arrêtent le plancton, les mangeurs l’avalent. Des micro-algues l’aident aussi à se nourrir.'),
    mode('meduses', 'Ses bébés', Baby, DUSK, 'Il lâche de minuscules méduses ! Elles portent les œufs. Voilà la preuve : c’est un cousin des méduses.'),
    mode('main', 'Une main', TriangleAlert, DAY, 'Il ressemble à un corail ordinaire. C’est pour cela qu’on se fait avoir. Je garde mes distances avec tout ce qui est fixé.'),
  ],
  (m, P) => (
    <g>
      {sandAt(496)}
      {P({ id: 'lames', children: [['M150 494Q140 330 200 200 236 180 260 220 280 360 270 494z', 0], ['M252 494Q250 280 330 120 380 110 400 160 420 340 390 494z', 1], ['M372 494Q390 330 460 210 506 200 520 250 530 380 490 494z', 2]].map(([d]) => <g key={d}>{shape(d as string, '#c9973f')}</g>) })}
      <path d="M196 210Q236 180 260 222M326 130Q378 108 402 166M456 218Q506 198 522 254" fill="none" stroke="#fff8e6" strokeWidth="15" strokeLinecap="round" pointerEvents="none" />
      {P({ id: 'pores', children: <><path d="M160 300H520V490H160z" fill="transparent" />{dots(46, 176, 260, 320, 220, 4.5, '#6b4413')}</> })}
      {link('M150 150Q200 180 236 260')}
      {P({ id: 'mangeurs', children: loupe(92, 104, <><path d="M-62 26Q0 16 62 26 40 62 0 64-40 62-62 26z" fill="#c9973f" stroke={INK} strokeWidth="4" /><g transform="translate(0 14) scale(.7)">{polyp('#f2d9a8', false, 5)}</g></>, 1.2) })}
      {P({ id: 'piqueurs', children: <g transform="translate(92 104) scale(1.2)">{[-44, -26, 26, 44].map((x, i) => <Alt key={x} m="rotate(14deg)" t={1.4} d={i * 0.3} o={`${x}px 24px`}>{limb(`M${x} 24Q${x + 6} -4 ${x * 1.02} -30`, 4, '#fff')}<circle cx={x * 1.02} cy="-32" r="5" fill="#ffb3a0" stroke={INK} strokeWidth="2.5" /></Alt>)}</g> })}
      <g pointerEvents="none">
        {m === 'chasse' && <Flow path={[[560, 60], [380, 190], [330, 300]]} spread={70} />}
        {m === 'meduses' && [0, 1, 2, 3, 4, 5].map((i) => <Pass key={i} a={`translate(${220 + i * 50}px, 300px) scale(.3)`} b={`translate(${200 + i * 66}px, 120px)`} c={`translate(${160 + i * 80}px, -60px)`} t={6} d={i}><path d="M-15 0Q0-24 15 0z" fill="#eafaff" stroke={INK} strokeWidth="3" /><path d="M-9 2v14M0 2v18M9 2v14" stroke="#eafaff" strokeWidth="4" strokeLinecap="round" /></Pass>)}
        {m === 'main' && <Act m="translate(-30px, 70px)" t={5}><path d="M560-160L470-40Q420-20 420 20 424 40 442 32L470 4 420 70Q414 92 432 96L484 34 452 100Q450 122 470 122L514 46 498 108Q502 126 518 122L556 30 640-100z" fill="#d9a273" stroke={INK} strokeWidth="5" strokeLinejoin="round" /></Act>}
        {m === 'main' && <Show t={5}><path d="M380 130l-20-24M420 170l-32-4M396 90l-6-30" stroke="#dc4f33" strokeWidth="10" strokeLinecap="round" /></Show>}
      </g>
    </g>
  ),
);

/* ---------- Corail récemment mort ---------- */

const dead = entry(
  'Que s’est-il passé ?',
  [
    part('squelette', 'Le squelette', 310, 300, 'Le calcaire reste debout, mais plus personne ne l’entretient. Il casse plus facilement.'),
    part('loges', 'Les loges', 92, 184, 'De petites maisons rondes. Quand le corail est mort, elles sont vides : les polypes ont disparu.'),
    part('couleur', 'La couleur', 440, 190, 'Elle vient surtout des micro-algues. Blanc ne veut pas toujours dire mort : il faut regarder s’il reste des polypes.'),
    part('base', 'La base', 310, 470, 'Si l’eau est propre et fraîche, un bébé corail peut venir s’installer ici un jour.'),
  ],
  [
    mode('vivant', 'Avant', Sun, DAY, 'Le corail est vivant : coloré, avec ses polypes dans chaque loge.'),
    mode('blanc', 'Il blanchit', Thermometer, HOT, 'L’eau est restée trop chaude. Il a perdu ses micro-algues. Il vit encore, mais il a faim. Si l’eau refroidit vite, il peut guérir.'),
    mode('mort', 'Il est mort', TriangleAlert, DUSK, 'Les polypes sont morts. Un corail mort ne revit pas. Les algues arrivent et le couvrent peu à peu.'),
  ],
  (m, P) => {
    const c = m === 'vivant' ? '#d79a57' : m === 'blanc' ? '#fffaf4' : '#c9c4b8';
    return (
      <g>
        {sandAt(492)}
        {P({ id: 'base', children: shape('M170 500Q200 440 310 436 430 440 460 500z', '#b9a68c') })}
        {P({ id: 'squelette', children: ['M310 450V250M310 380L210 300V190M310 340L410 260V160M310 250L280 150', 'M210 250L150 200M410 220L470 180M310 200L350 120'].map((d) => <g key={d}>{limb(d, 34, c)}</g>) })}
        {P({ id: 'couleur', children: <>{[[210, 190], [410, 160], [280, 150], [150, 200], [470, 180], [350, 120]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" fill={m === 'vivant' ? '#f3c98f' : c} stroke={INK} strokeWidth="4" />)}</> })}
        <g pointerEvents="none">
          {m === 'mort' && <Grow m="scale(1, .1)" t={9} o="310px 450px">{[[210, 240], [230, 320], [300, 290], [320, 400], [400, 270], [410, 200], [290, 200], [350, 320]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}q-8-16 0-30M${x + 10} ${y}q6-14 2-34M${x - 10} ${y}q-6-10-6-24`} stroke="#6f9a4a" strokeWidth="6" strokeLinecap="round" fill="none" />)}</Grow>}
          {m === 'blanc' && <Flow path={[[310, 280], [420, 120], [520, -40]]} spread={60} color="#8a5a12" n={10} />}
        </g>
        {link('M126 128Q160 170 200 220')}
        {P({ id: 'loges', children: loupe(82, 92, m === 'mort' ? <>{[[-28, -10], [22, -24], [0, 22], [36, 20], [-36, 32]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="16" fill="#e6e0d2" stroke={INK} strokeWidth="4" /><circle cx={x} cy={y} r="7" fill={INK} /></g>)}</> : polyps(m === 'blanc' ? '#fffaf4' : '#e6b27c', m === 'vivant')) })}
      </g>
    );
  },
);

/* ---------- Éponges ---------- */

const whips = (
  <g>
    {[-34, 0, 34].map((x, i) => (
      <g key={x}>
        <ellipse cx={x} cy="22" rx="15" ry="18" fill="#f6b3a2" stroke={INK} strokeWidth="4" />
        <path d={`M${x - 9} 6L${x - 12}-10M${x + 9} 6L${x + 12}-10M${x - 3} 4v-14M${x + 3} 4v-14`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <Alt m="rotate(30deg)" t={0.4} d={i * 0.12} o={`${x}px 4px`}><path d={`M${x} 4q8-14 0-24t0-20`} fill="none" stroke="#fbd679" strokeWidth="5" strokeLinecap="round" /></Alt>
      </g>
    ))}
  </g>
);
const sponge = entry(
  'Le filtre vivant',
  [
    part('pores', 'Les pores', 232, 440, 'Des milliers de trous minuscules. L’eau entre par là.'),
    part('fouets', 'Les petits fouets', 92, 184, 'À l’intérieur, des cellules remuent un petit fouet. Elles font avancer l’eau et attrapent la nourriture.'),
    part('cavite', 'Le tuyau', 338, 330, 'Pas de cœur, pas de ventre, pas de cerveau : juste des canaux où l’eau circule.'),
    part('sortie', 'La sortie', 338, 138, 'L’eau filtrée ressort par le grand trou du haut.'),
    part('squelette', 'Les aiguilles', 520, 350, 'De fines aiguilles tiennent l’éponge en forme.'),
  ],
  [
    mode('filtre', 'Elle filtre', Droplets, DAY, 'Suis les points : l’eau entre sale par les côtés et ressort plus propre par le haut. Elle filtre chaque jour bien plus que son propre volume.'),
    mode('bebes', 'Ses bébés', Baby, DUSK, 'Parfois, elle lâche un nuage. Il contient de quoi faire de nouvelles éponges.'),
    mode('repousse', 'Elle repousse', Sprout, DAY, 'Un morceau est cassé ? Il peut repousser. Mais je ne l’arrache pas : c’est un animal.'),
  ],
  (m, P) => (
    <g>
      {sandAt(496)}
      <g>
        {shape('M60 500Q50 360 110 300 170 300 180 380L190 500z', '#c9642f')}
        <ellipse cx="124" cy="306" rx="30" ry="12" fill="#5a2a12" stroke={INK} strokeWidth="4" />
        {m === 'repousse' ? <><Grow m="scale(1, .3)" t={8} o="500px 500px">{shape('M440 500Q430 330 470 250 530 240 550 300L560 500z', '#c9642f')}<ellipse cx="504" cy="256" rx="36" ry="13" fill="#5a2a12" stroke={INK} strokeWidth="4" /></Grow></> : <>{shape('M440 500Q430 330 470 250 530 240 550 300L560 500z', '#c9642f')}<ellipse cx="504" cy="256" rx="36" ry="13" fill="#5a2a12" stroke={INK} strokeWidth="4" /></>}
      </g>
      {P({ id: 'pores', children: <>{shape('M206 500Q190 300 240 180 340 140 440 180 480 300 466 500z', '#e8823c')}{dots(30, 212, 210, 50, 270, 5.5, '#7a3a16')}{dots(24, 414, 210, 44, 270, 5.5, '#7a3a16')}</> })}
      {P({ id: 'cavite', children: shape('M276 500Q268 320 290 200H386Q408 320 398 500z', '#ffe0cc') })}
      {P({ id: 'sortie', children: <ellipse cx="338" cy="186" rx="58" ry="22" fill="#7a3a16" stroke={INK} strokeWidth="5" /> })}
      {P({ id: 'squelette', children: <><path d="M480 300L540 480" stroke="transparent" strokeWidth="60" /><path d="M480 320l30 16M486 370l34-10M500 410l26 18M488 450l34-8M516 320l16 20M530 380l10 26" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></> })}
      <g pointerEvents="none">
        {m !== 'bebes' && <><Flow path={[[90, 420], [300, 380], [338, 60]]} spread={50} t={5} color="#8a6a3a" /><Flow path={[[600, 330], [380, 320], [350, 30]]} spread={50} t={5} color="#d8f7ff" /></>}
        {m === 'bebes' && <Flow path={[[338, 230], [350, 110], [420, -30]]} spread={50} t={4} n={22} color="#fff" r={9} />}
      </g>
      {link('M126 132Q190 200 270 280')}
      {P({ id: 'fouets', children: loupe(82, 92, whips) })}
    </g>
  ),
);

const dysidea = entry(
  'L’éponge aux grains de sable',
  [
    part('bosses', 'La peau à pointes', 200, 300, 'De petites pointes couvrent toute sa surface. Au toucher, elle serait molle, mais on ne la touche pas.'),
    part('sorties', 'Les sorties', 398, 220, 'L’eau filtrée ressort par ces trous plus grands.'),
    part('sable', 'Des grains de sable', 92, 184, 'Elle n’a pas d’aiguilles à elle : elle range des grains de sable dans ses fibres pour se renforcer !'),
    part('bord', 'Le bord', 500, 440, 'Elle s’étale doucement sur la roche et peut recouvrir un corail affaibli.'),
  ],
  [
    mode('filtre', 'Elle filtre', Droplets, DAY, 'L’eau entre par des trous minuscules et ressort par les grands. Elle garde les petits morceaux à manger.'),
    mode('sale', 'Eau sale', Factory, MUD, 'Plus il y a de saletés et d’engrais dans l’eau, plus elle a à manger. Elle grandit et prend la place des coraux.'),
    mode('propre', 'Eau propre', Brush, DAY, 'Quand l’eau redevient propre, elle prend moins de place. Le corail peut de nouveau respirer.'),
  ],
  (m, P) => {
    const lump = (
      <>
        {P({ id: 'bord', children: shape('M96 492Q60 440 130 420 300 392 470 414 560 440 530 492z', '#6b8f5a') })}
        {P({ id: 'bosses', children: <>{shape('M120 470Q100 350 170 290 220 200 310 210 400 170 460 260 530 340 500 470 310 500 120 470z', '#7fa66a')}{Array.from({ length: 26 }, (_, i) => { const x = 150 + ((i * 0.7548777) % 1) * 320; const y = 270 + ((i * 0.5698403) % 1) * 190; return <path key={i} d={`M${x - 9} ${y}l9-17 9 17`} fill="#a9c98f" stroke={INK} strokeOpacity=".6" strokeWidth="3" strokeLinejoin="round" />; })}</> })}
        {P({ id: 'sorties', children: [[300, 250], [398, 262], [236, 350], [430, 380], [330, 400]].map(([x, y]) => <ellipse key={y} cx={x} cy={y} rx="20" ry="13" fill="#33472a" stroke={INK} strokeWidth="4" />) })}
      </>
    );
    return (
      <g>
        {sandAt(496)}
        <g pointerEvents="none" transform="translate(556 500) scale(1.2)">{bush(m === 'sale' ? '#c9c4b8' : '#d58ab0')}</g>
        {m === 'sale' ? <Alt m="scale(1.14, 1.08)" t={5} o="280px 496px">{lump}</Alt> : <g style={m === 'propre' ? { transform: 'scale(.72)', transformOrigin: '240px 496px' } : undefined}>{lump}</g>}
        <g pointerEvents="none"><Flow path={[[40, 360], [240, 340], [320, 60]]} spread={60} color={m === 'sale' ? '#5a3a16' : '#d8f7ff'} n={m === 'sale' ? 16 : 8} /></g>
        {link('M126 132Q170 190 210 260')}
        {P({ id: 'sable', children: loupe(82, 92, <><path d="M-50 30Q-20-10 0 10T50-30M-40-30Q0-20 40 36" fill="none" stroke="#a9c98f" strokeWidth="13" strokeLinecap="round" />{[[-36, 14], [-12, 0], [14, 6], [36, -14], [-20, -24], [18, 22]].map(([x, y]) => <path key={x} d={`M${x - 8} ${y}l7-9 10 4 2 9-10 6z`} fill="#fff3df" stroke={INK} strokeWidth="3" />)}</>) })}
      </g>
    );
  },
);

export const CORALS: Record<string, Schema> = {
  'corail-dur-acropora-tabulaire': table,
  'corail-dur-cerveau': brain,
  'corail-dur-porites': porites,
  'corail-mou': soft,
  'corail-chou-fleur': cauliflower,
  'corail-champignon': mushroom,
  'corail-de-feu': fire,
  'corail-recemment-mort': dead,
  'eponge': sponge,
  'eponge-dysidea': dysidea,
};
