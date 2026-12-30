// Schémas des autres poissons : une silhouette par espèce, tournée vers la gauche, et une entrée par espèce dans FISH.
import type { ReactNode } from 'react';
import { Baby, Bird, Brush, Eye, EyeOff, Fish, Footprints, Leaf, Moon, Mountain, Palette, Search, ShieldAlert, TriangleAlert, Users, Utensils, Waves, Zap } from 'lucide-react';
import { Act, Alt, bigFish, bush, crablet, DAY, DUSK, Hide, INK, limb, minnow, mode, NIGHT, only, part, Pass, PLAIN, rock, sandAt, shape, Show, sunRays, urchinet, weeds, wormlet } from './schema-outils';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

export interface FishLook {
  title: string;
  body: string;
  skin: string;
  /** Autre couleur de peau pour une situation. */
  skins?: Record<string, string>;
  fin: string;
  finSkins?: Record<string, string>;
  tail: string;
  tailFill?: string;
  /** Pointes ou dessins posés sur la queue, les nageoires du dos, la nageoire de côté : ils bougent avec elles. */
  tailMark?: ReactNode;
  finMark?: ReactNode;
  armMark?: ReactNode;
  fins: string[];
  /** Nageoire de côté et trait de l'ouïe. */
  arm?: string;
  gill?: string;
  eye?: [number, number, number];
  mouth?: ReactNode;
  pattern?: (m: string) => ReactNode;
  under?: (m: string, P: PartBox) => ReactNode;
  over?: (m: string, P: PartBox) => ReactNode;
  back?: (m: string) => ReactNode;
  front?: (m: string) => ReactNode;
  /** Mouvement du poisson, et place d'un compagnon, par situation. */
  act?: Record<string, { m: string; t?: number; o?: string }>;
  mates?: Record<string, string[]>;
  mateSkin?: string;
  /** Ce qui change chez le compagnon (un jeune, par exemple). */
  mateLook?: Partial<FishLook>;
  /** Place et taille du poisson dans une situation (ses numéros s'effacent). */
  place?: Record<string, string>;
  parts: SchemaPart[];
  modes: [SchemaMode, SchemaMode, SchemaMode];
}

const teeth = (d: string) => <path d={d} fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
const band = (d: string, w: number, color: string) => <path key={d} d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />;

const FISH: Record<string, FishLook> = {
  'baliste-picasso': {
    title: 'Le poisson à verrou',
    body: 'M56 304Q140 200 260 150 360 130 450 230 500 258 520 262V306Q500 312 450 340 360 440 260 420 130 380 56 304z',
    skin: '#d3b98a',
    fin: '#cfe6ea',
    tail: 'M512 258L584 222Q568 284 584 346L512 310z',
    fins: ['M344 144Q420 116 478 206L446 232z', 'M326 424Q410 446 474 356L446 338z'],
    arm: 'M250 296q46-20 74 12-26 32-66 14z',
    eye: [244, 214, 17],
    mouth: (
      <>
        {shape('M50 304Q80 286 116 296 122 306 114 318 80 324 50 304z', '#f2c230', 4)}
        {teeth('M62 303h36l-6 9-6-9-6 9-6-9-6 7z')}
      </>
    ),
    pattern: () => (
      <>
        <path d="M40 320Q200 330 330 300L420 460H40z" fill="#fbfaf2" />
        <path d="M236 120L276 120 252 420 214 420z" fill="#2f5f9e" />
        <path d="M280 330L520 236V340L330 450z" fill="#2b2f3a" />
        <path d="M310 372L390 300M344 396L430 306M382 408L460 306" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
        <path d="M60 330Q150 340 214 322" stroke="#f2c230" strokeWidth="12" fill="none" />
      </>
    ),
    over: (m, P) =>
      P({
        id: 'verrou',
        children: (
          <g style={{ transformOrigin: '300px 146px', transform: m === 'coince' ? undefined : 'rotate(80deg)', transition: 'transform .6s' }}>
            {shape('M280 152L300 74 322 146z', '#2b2f3a')}
            {shape('M318 148L338 106 346 150z', '#2b2f3a')}
          </g>
        ),
      }),
    back: (m) => (m === 'nid' ? <>{sandAt(470)}<ellipse cx="300" cy="506" rx="150" ry="30" fill="#dcc68f" />{[250, 280, 310, 340, 265, 325].map((x, i) => <circle key={x} cx={x} cy={i > 3 ? 498 : 510} r="10" fill="#fbe08a" stroke={INK} strokeWidth="3" />)}</> : m === 'coince' ? rock('M-900-900H1500V60Q1000 90 620 66 460 40 330 72 180 60 0 90-400 60-900 80z') : sandAt(500)),
    front: (m) =>
      m === 'coince' ? (
        rock('M-900 1200V470Q-300 440 0 470 200 410 380 436 560 460 700 440 1100 470 1500 450V1200z')
      ) : m === 'oursin' ? (
        <Pass a="translate(-60px, 470px)" b="translate(20px, 372px)" c="translate(-30px, 470px) rotate(170deg)" t={6}>{urchinet}</Pass>
      ) : (
        <Pass a="translate(-220px, 160px) scale(-.6, .6)" b="translate(-30px, 180px) scale(-.6, .6)" c="translate(-260px, 160px) scale(-.6, .6)" t={6}>{bigFish()}</Pass>
      ),
    act: { nid: { m: 'translate(-26px, -8px)', t: 6 }, oursin: { m: 'translate(-14px, 18px) rotate(-5deg)', t: 6 } },
    parts: [
      part('verrou', 'L’épine à verrou', 360, 84, 'Il peut dresser cette grosse épine. Une plus petite, derrière, la bloque comme un verrou.'),
      part('bouche', 'Les dents', 70, 362, 'Petite bouche, dents très solides. Il croque les oursins, les crabes et les coquillages.'),
      part('oeil', 'Les yeux', 214, 262, 'Très loin de la bouche ! Ainsi, les piquants des oursins ne lui abîment pas les yeux.'),
      part('dos', 'Les nageoires', 444, 142, 'Il fait onduler ses nageoires du dos et du ventre. Il peut avancer, reculer et rester sur place.'),
      part('corps', 'Les dessins', 352, 268, 'Des traits et des couleurs vives, comme un tableau. Voilà d’où vient son nom.'),
    ],
    modes: [
      mode('oursin', 'Il mange', Utensils, DAY, 'Il souffle de l’eau sur l’oursin pour le retourner, puis il mord dessous, là où les piquants sont courts.'),
      mode('coince', 'Il se coince', ShieldAlert, DUSK, 'Pour dormir ou échapper à un chasseur, il entre dans un trou et dresse son épine. Impossible de le tirer dehors !'),
      mode('nid', 'Son nid', TriangleAlert, DAY, 'Les œufs sont posés dans un creux du sable. Il grogne et fonce sur tous ceux qui approchent. Je m’éloigne.'),
    ],
  },
  'grondin-volant': {
    title: 'Le marcheur aux grandes ailes',
    body: 'M66 280Q80 222 170 218 330 226 510 264V296Q330 334 170 342 80 338 66 280z',
    skin: '#c9a877',
    fin: '#d9bd8e',
    tail: 'M504 262L580 230 566 280 580 330 504 298z',
    fins: [],
    pattern: () => <>{[[210, 256], [270, 300], [330, 262], [390, 292], [440, 274], [240, 316], [300, 246]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="#7d5a36" />)}</>,
    under: (m, P) => (
      <>
        <g>
          {P({
            id: 'ailes',
            children: [1, -1].map((s) => (
              <g key={s} style={{ transformOrigin: '300px 280px', transform: `scale(1, ${s * (m === 'peur' ? 1 : m === 'file' ? 0.32 : 0.46)})`, transition: 'transform .7s' }}>
                <Alt m="scale(1, .94)" t={1.6} o="300px 280px">
                  {shape('M180 250Q150 96 280 46 400 30 466 120 480 190 440 262 320 270 180 250z', '#8f7a55')}
                  <path d="M204 224Q186 120 286 74 390 62 440 132" fill="none" stroke="#3fb3ff" strokeWidth="11" strokeLinecap="round" />
                  <path d="M250 246L262 110M300 250L318 92M350 252L382 108M398 252L432 160" stroke={INK} strokeOpacity=".45" strokeWidth="5" />
                  {[[284, 160], [344, 150], [394, 190], [250, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" fill="#2b2f3a" />)}
                </Alt>
              </g>
            )),
          })}
        </g>
        {P({
          id: 'pattes',
          children: [1, -1].map((s) => (
            <g key={s} transform={s < 0 ? 'matrix(1 0 0 -1 0 560)' : undefined}>
              {[0, 1, 2].map((i) => (
                <Alt key={i} m={m === 'marche' ? 'rotate(24deg)' : 'rotate(4deg)'} t={0.5} d={i * 0.3} o={`${150 + i * 18}px 224px`}>{limb(`M${150 + i * 18} 226L${120 + i * 14} 176`, 8, '#f2d9a8')}</Alt>
              ))}
            </g>
          )),
        })}
      </>
    ),
    over: (_, P) => (
      <>
        {P({ id: 'casque', children: shape('M70 280Q84 230 160 226 210 228 226 252 232 280 226 308 210 332 160 334 84 330 70 280z', '#a5814e') })}
        {P({ id: 'oeil', children: [246, 314].map((y) => <g key={y}><circle cx="122" cy={y} r="16" fill="#fbd679" stroke={INK} strokeWidth="4" /><circle cx="120" cy={y} r="7" fill={INK} /></g>) })}
      </>
    ),
    back: () => <><rect x="-900" y="-900" width="2400" height="2400" fill="#e7d3a4" opacity=".55" /><path d="M20 60h50M500 60h60M30 500h60M520 500h50M280 530h50M260 20h50" stroke="#c9b27c" strokeWidth="9" strokeLinecap="round" /></>,
    front: (m) => (m === 'peur' ? <Pass a="translate(-260px, 480px) scale(-.7, .7)" b="translate(-20px, 470px) scale(-.7, .7)" c="translate(-280px, 500px) scale(-.7, .7)" t={6}>{bigFish()}</Pass> : null),
    act: { marche: { m: 'translateX(-26px)', t: 5 }, file: { m: 'translateX(-40px)', t: 3 } },
    parts: [
      part('ailes', 'Les ailes', 330, 128, 'Ce sont de très grandes nageoires, bordées de bleu. Elles ne servent pas à voler, mais à surprendre.'),
      part('pattes', 'Les doigts', 120, 142, 'Quelques rayons libres, comme des doigts. Il s’en sert pour marcher et remuer le sable.'),
      part('casque', 'Le casque', 190, 280, 'Sa tête est protégée par des plaques très dures.'),
      part('oeil', 'Les yeux', 60, 336, 'Placés haut : il voit arriver le danger, même posé sur le sable.'),
      part('corps', 'La peau', 360, 278, 'Couleur de sable, avec des taches. Ailes fermées, on ne le voit presque pas.'),
    ],
    modes: [
      mode('marche', 'Il marche', Footprints, ['#e7d3a4', '#d3bd84'], 'Il avance pas à pas sur le sable et cherche de petits crustacés. Vu d’en haut, on dirait un insecte !'),
      mode('peur', 'Il a peur', ShieldAlert, ['#e7d3a4', '#d3bd84'], 'Hop ! Il ouvre ses ailes d’un coup. Il paraît énorme et le chasseur hésite.'),
      mode('file', 'Il file', Zap, ['#e7d3a4', '#d3bd84'], 'Pour nager vite, il replie ses ailes le long du corps, comme une fléchette.'),
    ],
  },
  'rouget-barbet': {
    title: 'Le poisson à moustaches',
    body: 'M66 326Q90 240 190 206 330 180 470 248 506 262 520 268V306Q500 322 470 326 330 370 180 364 92 358 66 326z',
    skin: '#e8c9a0',
    skins: { nuit: '#d9705e' },
    fin: '#e2a07a',
    tail: 'M512 264L590 206Q552 286 590 368L512 310z',
    fins: ['M210 202Q236 128 300 126 312 160 320 194z', 'M366 208Q400 160 446 176L452 240z', 'M350 362Q376 408 424 402L430 342z'],
    arm: 'M230 300q50-14 74 16-30 26-70 8z',
    gill: 'M188 232q30 50 0 112',
    eye: [146, 268, 17],
    mouth: <path d="M70 330q26 8 52 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: (m) => (m === 'nuit' ? <>{[[230, 260], [310, 300], [380, 250], [440, 300], [280, 220]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="26" fill="#a83a34" />)}</> : <>{[240, 340, 440].map((x) => band(`M${x} 150v150`, 44, '#4a3a44'))}</>),
    under: (m, P) =>
      P({
        id: 'barbillons',
        children: [0, 1].map((i) => (
          <Alt key={i} m={m === 'nuit' ? 'rotate(4deg)' : 'rotate(28deg)'} t={0.5} d={i * 0.35} o={`${110 + i * 26}px 352px`}>{limb(i ? 'M136 354Q132 400 104 444' : 'M110 350Q92 396 58 428', 8, '#fff3df')}</Alt>
        )),
      }),
    back: (m) => <>{sandAt(446)}{m === 'suivi' && <Alt m="translate(-20px, 8px)" t={3}><g transform="translate(400 110) scale(.8)">{bigFish('#2f7fa0')}</g></Alt>}</>,
    front: (m) => (m === 'nuit' ? null : <Pass a="translate(60px, 500px)" b="translate(50px, 452px)" c="translate(76px, 340px) scale(.3)" t={4}>{m === 'suivi' ? minnow('#fff', 0.6) : wormlet}</Pass>),
    act: { fouille: { m: 'translate(-12px, 14px) rotate(-6deg)', t: 4 } },
    parts: [
      part('barbillons', 'Les barbillons', 150, 430, 'Ces deux moustaches goûtent et touchent le sable. Il peut trouver un ver enfoui sans le voir.'),
      part('bouche', 'La bouche', 40, 306, 'Placée vers le bas. Dès que les moustaches trouvent quelque chose, elle fouille et aspire.'),
      part('corps', 'Les couleurs', 340, 280, 'Il peut en changer vite, par exemple la nuit ou quand il se fait nettoyer.'),
      part('bras', 'La nageoire de côté', 268, 350, 'Elle l’aide à se tenir juste au-dessus du sable.'),
      part('queue', 'La queue', 566, 288, 'En forme de V : elle le pousse vers l’avant.'),
    ],
    modes: [
      mode('fouille', 'Il fouille', Search, DAY, 'Ses moustaches remuent sans arrêt. Elles trouvent un ver, et hop, il l’aspire !'),
      mode('suivi', 'On le suit', Users, DAY, 'D’autres poissons nagent derrière lui. Quand il remue le sable, ils attrapent les petites proies qui s’échappent.'),
      mode('nuit', 'La nuit', Moon, NIGHT, 'Il se repose près du fond. Il prend souvent d’autres couleurs, avec des taches rouges.'),
    ],
  },
  'poisson-lezard': {
    title: 'Le lézard du sable',
    body: 'M46 306Q120 246 230 244 380 250 520 286V312Q380 340 230 344 120 346 46 318z',
    skin: '#d9c3a0',
    fin: '#e9dcc0',
    tail: 'M512 284L580 236 562 298 580 362 512 314z',
    fins: ['M260 246Q290 172 336 178 346 214 344 250z', 'M392 334q24 28 54 24l-6-32z'],
    gill: 'M206 260q24 34 0 70',
    eye: [146, 262, 16],
    pattern: () => <>{[250, 310, 370, 430, 484].map((x) => band(`M${x} 236v64`, 26, '#a5744c'))}</>,
    under: (_, P) => P({ id: 'pattes', children: <>{limb('M236 336L200 400M250 338L262 404', 11, '#e9dcc0')}</> }),
    over: (_, P) =>
      P({
        id: 'bouche',
        children: (
          <>
            <path d="M50 312Q130 314 196 296" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            {teeth('M64 312l6 12 6-12zM86 312l6 13 6-13zM108 311l6 13 6-13zM130 309l6 13 6-14zM152 305l6 13 6-15zM76 312l5-11 5 11zM98 312l5-11 5 11zM120 310l5-11 5 10zM142 307l5-11 5 10z')}
          </>
        ),
      }),
    back: () => <>{sandAt(400)}{weeds([20, 500, 548], 410, '#8a9a4c')}</>,
    front: (m) => (m === 'enfoui' ? sandAt(296, '#ecd9a8') : m === 'bondit' ? <Pass a="translate(-60px, 120px)" b="translate(10px, 150px)" c="translate(40px, 236px) scale(.3)" t={5}>{minnow('#8fd3e8')}</Pass> : null),
    act: { bondit: { m: 'translate(-20px, -90px) rotate(18deg)', t: 5 } },
    parts: [
      part('bouche', 'Les dents', 92, 366, 'Des dizaines de petites dents pointues. Il en a même sur la langue !'),
      part('oeil', 'Les yeux', 146, 212, 'Tout en haut de la tête : il surveille ce qui passe au-dessus de lui.'),
      part('pattes', 'Les pattes', 300, 392, 'Ce sont des nageoires. Il se pose dessus, tête levée, comme un lézard au soleil.'),
      part('corps', 'La peau', 340, 296, 'Des taches couleur de sable et de roche. S’il ne bouge pas, on ne le voit pas.'),
      part('queue', 'La queue', 566, 220, 'Un seul grand coup suffit pour bondir.'),
    ],
    modes: [
      mode('attend', 'Il attend', Eye, DAY, 'Il reste immobile, posé sur ses nageoires. Il peut attendre longtemps.'),
      mode('bondit', 'Il bondit', Zap, DAY, 'Un petit poisson passe. Il s’élance, l’attrape, et retourne se poser.'),
      mode('enfoui', 'Il s’enfouit', EyeOff, DUSK, 'Il s’enfonce dans le sable en remuant. Seuls ses yeux dépassent.'),
    ],
  },
  'idole-des-maures': {
    title: 'La belle au long ruban',
    body: 'M46 298Q120 262 186 196 262 110 340 118 440 156 476 264V306Q440 420 340 446 262 446 186 376 120 330 46 310z',
    skin: '#fdf9ea',
    skins: { nuit: '#c9c3a6' },
    fin: '#2b2b33',
    tail: 'M470 262L536 224Q520 286 536 346L470 306z',
    fins: ['M330 122Q420 60 470 90 458 180 474 262 430 160 330 122z', 'M330 446Q420 510 470 476 458 390 474 306 430 410 330 446z'],
    arm: 'M262 304q44-12 66 14-28 24-62 6z',
    eye: [184, 270, 17],
    mouth: <path d="M46 304h54" stroke={INK} strokeWidth="6" strokeLinecap="round" />,
    pattern: () => (
      <>
        <path d="M170 90H250Q206 280 250 470H170Q140 280 170 90z" fill="#2b2b33" />
        <path d="M360 90H452Q470 280 452 470H360Q392 280 360 90z" fill="#2b2b33" />
        <path d="M452 90H500V470H452Q470 280 452 90z" fill="#f2c230" />
        <path d="M84 262L132 236 140 262 96 282z" fill="#f2923c" />
      </>
    ),
    under: (_, P) => P({ id: 'ruban', children: <Alt m="rotate(-9deg)" t={2.6} o="330px 122px">{limb('M326 126Q360 10 470 16 560 26 604 110', 9, '#fff')}</Alt> }),
    back: (m) => (m === 'mange' ? <g transform="translate(-6 470)">{shape('M-60 60Q-70-90-20-110 0-160 40-120 80-150 90-90 130-60 110 60z', '#e8823c')}<circle cx="10" cy="-84" r="13" fill="#7a3a16" /><circle cx="60" cy="-70" r="12" fill="#7a3a16" /></g> : m === 'couple' ? null : rock('M-900 1200V480Q-200 430 120 480 300 520 620 470 1100 500 1500 480V1200z')),
    act: { mange: { m: 'translate(-12px, 46px) rotate(-14deg)', t: 4 } },
    mates: { couple: ['translate(150px, 140px) scale(.5)'] },
    place: { couple: 'translate(-90px, -80px) scale(.55)' },
    parts: [
      part('ruban', 'Le ruban', 470, 34, 'C’est une nageoire du dos très allongée. Elle flotte derrière lui. Avec l’âge, elle raccourcit souvent.'),
      part('bouche', 'Le museau', 60, 352, 'Long et fin comme une pince. Il va chercher des éponges et des algues au fond des fentes.'),
      part('corps', 'Les bandes', 300, 210, 'Noires, blanches et jaunes. Elles cachent l’œil et cassent sa forme : le chasseur ne sait plus où viser.'),
      part('bras', 'La nageoire de côté', 296, 366, 'Elle rame doucement. Il se glisse ainsi partout dans le récif.'),
      part('queue', 'La queue', 520, 210, 'Noire et courte. Son corps plat tourne très vite entre les coraux.'),
    ],
    modes: [
      mode('mange', 'Elle mange', Utensils, DAY, 'Elle glisse son long museau dans les trous et grignote des éponges.'),
      mode('couple', 'À deux', Users, DAY, 'Elle nage souvent en couple ou en petit groupe.'),
      mode('nuit', 'La nuit', Moon, NIGHT, 'Elle se repose près du fond. Ses couleurs deviennent plus ternes : elle se voit moins.'),
    ],
  },
  'merou-tapis': {
    title: 'Le grand chasseur immobile',
    body: 'M46 306Q80 214 200 180 340 158 450 230 500 256 520 260V322Q500 334 450 356 340 414 200 404 80 388 46 306z',
    skin: '#a98a63',
    fin: '#8f7350',
    tail: 'M510 256L578 238Q602 290 578 344L510 326z',
    fins: ['M214 180L230 130 252 162 270 118 294 154 314 116 336 154 358 122 376 164 404 138 440 226z', 'M340 404Q370 452 424 432L436 364z', 'M206 402Q214 452 262 462L268 408z'],
    arm: 'M232 308q58-26 88 16-34 38-82 10z',
    gill: 'M196 208q36 74 0 168',
    eye: [142, 252, 19],
    pattern: () => <>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={70 + ((i * 0.7548777) % 1) * 440} cy={180 + ((i * 0.5698403) % 1) * 220} r={9 + (i % 3) * 4} fill={i % 2 ? '#6d5236' : '#d6c09a'} />)}</>,
    over: (m, P) =>
      P({
        id: 'bouche',
        children: (
          <>
            {m === 'aspire' ? (
              <>
                <Show t={6}>{shape('M44 300Q80 262 128 270 150 320 132 366 84 366 44 330z', '#5a1f22')}</Show>
                <Hide t={6}><path d="M48 316Q100 330 150 306" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" /></Hide>
              </>
            ) : (
              <path d="M48 316Q100 330 150 306" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            )}
            <path d="M46 306Q90 300 150 306V360Q80 370 46 306z" fill="transparent" />
          </>
        ),
      }),
    back: () => <>{sandAt(490)}{rock('M420 1200Q400 520 470 470 600 420 900 440L1500 460V1200z')}</>,
    front: (m) => (m === 'guette' ? rock('M-900 1200V420Q-200 390 60 440 200 420 300 460 380 520 360 1200z') : m === 'aspire' ? <Pass a="translate(-120px, 260px)" b="translate(-10px, 312px)" c="translate(110px, 318px) scale(.3)" t={6}>{minnow('#f2b632')}</Pass> : null),
    mates: { change: ['translate(210px, 190px) scale(.42)'] },
    place: { change: 'translate(-40px, -40px) scale(.72)' },
    parts: [
      part('bouche', 'La bouche', 84, 372, 'Immense. Il l’ouvre d’un coup et la proie est aspirée avec l’eau, tout entière.'),
      part('corps', 'Les taches', 330, 262, 'Brunes et claires. Il peut les rendre plus sombres ou plus pâles pour se fondre dans le récif.'),
      part('dos', 'Les épines', 340, 104, 'Les rayons durs du dos se dressent quand il est inquiet.'),
      part('queue', 'La queue', 566, 214, 'Large et ronde : parfaite pour démarrer d’un coup, pas pour courir longtemps.'),
      part('bras', 'La nageoire de côté', 272, 372, 'Elle lui permet de rester sur place, sans un bruit.'),
    ],
    modes: [
      mode('guette', 'Il guette', Eye, DUSK, 'Il se cache derrière une roche et attend, presque sans bouger.'),
      mode('aspire', 'Il aspire', Utensils, DAY, 'Un poisson s’approche. Sa bouche s’ouvre et gloup !'),
      mode('change', 'Il change', Palette, DAY, 'Chez beaucoup de mérous, on naît femelle. En grandissant, certaines deviennent mâles. Si on pêche tous les gros, il manque des papas.'),
    ],
  },
  'labre-nettoyeur': {
    title: 'Le docteur du récif',
    body: 'M66 288Q150 232 280 230 420 236 520 268V308Q420 342 280 346 150 342 66 296z',
    skin: '#7fd0ea',
    fin: '#4aa3d0',
    tail: 'M512 264L580 238Q570 288 580 340L512 312z',
    fins: ['M200 238Q330 184 470 248z', 'M280 344Q380 386 466 324z'],
    arm: 'M232 300q42-14 62 12-26 22-58 6z',
    eye: [148, 276, 14],
    mouth: <path d="M64 291q24 6 46 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: () => <path d="M50 284Q240 262 540 228V346Q240 306 50 296z" fill="#1d1d28" />,
    back: (m) =>
      m === 'soigne' ? (
        <g transform="translate(-60 0)">{shape('M-300-40Q-60-60 60 60 150 150 150 280 150 430 20 520-120 600-300 600z', '#d9a24a')}<circle cx="20" cy="150" r="26" fill="#fff" stroke={INK} strokeWidth="6" /><circle cx="28" cy="150" r="12" fill={INK} />{[[126, 292], [110, 350], [134, 236]].map(([x, y], i) => <Alt key={x} m="scale(.2)" t={2.4} d={i} o={`${x}px ${y}px`}><circle cx={x} cy={y} r="9" fill="#5a3a16" stroke={INK} strokeWidth="3" /></Alt>)}</g>
      ) : m === 'dort' ? (
        rock('M-900 1200V450Q-200 420 200 460 420 440 620 460 1100 440 1500 460V1200z')
      ) : (
        <g transform="translate(300 540)">{bush('#d58ab0', 0.8)}</g>
      ),
    front: (m) => (m === 'dort' ? <><ellipse cx="310" cy="288" rx="290" ry="130" fill="#d9f6ff" fillOpacity=".18" stroke="#e8fbff" strokeOpacity=".8" strokeWidth="5" /><path d="M110 216Q190 178 290 176" stroke="#fff" strokeOpacity=".7" strokeWidth="9" strokeLinecap="round" fill="none" /></> : null),
    act: { danse: { m: 'translateY(-34px) rotate(9deg)', t: 1.6 }, soigne: { m: 'translate(16px, 10px)', t: 2.4 } },
    parts: [
      part('bouche', 'Les petites dents', 60, 344, 'Fines comme une pince à épiler. Il retire les parasites sans faire mal.'),
      part('corps', 'La bande noire', 380, 284, 'C’est son uniforme ! Les autres poissons le reconnaissent et ne le mangent pas.'),
      part('bras', 'La nageoire de côté', 262, 366, 'Il touche doucement son client avec ses nageoires : cela le calme.'),
      part('oeil', 'Les yeux', 148, 220, 'Il repère un parasite minuscule sur la peau d’un géant.'),
      part('queue', 'La queue', 566, 214, 'Il la remue de haut en bas quand il danse.'),
    ],
    modes: [
      mode('danse', 'Il danse', Waves, DAY, 'Il monte et descend devant son corail. Cela veut dire : « Le docteur est ouvert ! »'),
      mode('soigne', 'Il soigne', Brush, DAY, 'Le gros poisson ne bouge plus et se laisse faire. Il est soigné, et le labre a mangé.'),
      mode('dort', 'Il dort', Moon, NIGHT, 'La nuit, il dort dans un trou, dans une bulle de mucus. Le groupe a un seul mâle : s’il disparaît, la plus grande femelle devient mâle.'),
    ],
  },
  'poisson-flute': {
    title: 'La paille vivante',
    body: 'M14 280L170 262 480 264 512 276V294L480 306 170 312 14 294z',
    skin: '#9fc4b4',
    fin: '#cfe6dc',
    tail: 'M506 276L552 244 540 285 552 326 506 294z',
    fins: ['M410 266L446 226 456 266z', 'M410 304L446 344 456 304z'],
    arm: 'M216 288q24-10 38 6-16 16-36 4z',
    eye: [160, 284, 15],
    mouth: <path d="M14 287h40" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: (m) => (m === 'rayures' ? <>{[200, 256, 312, 368, 424, 478].map((x) => band(`M${x} 250v80`, 26, '#4a6a5c'))}</> : <path d="M180 276H500M180 298H500" stroke="#5fb0e8" strokeWidth="6" strokeDasharray="20 14" />),
    under: (_, P) => P({ id: 'fil', children: <Alt m="rotate(7deg)" t={1.8} o="520px 285px"><path d="M520 285H640" stroke="transparent" strokeWidth="40" />{limb('M520 285Q580 276 650 296', 5, '#fff')}</Alt> }),
    back: () => <>{sandAt(500)}{weeds([60, 120, 420, 480], 512)}</>,
    front: (m) => (m === 'aspire' ? <Pass a="translate(-140px, 240px)" b="translate(-30px, 287px)" c="translate(80px, 287px) scale(.2)" t={4}>{minnow('#f2b632', 0.8)}</Pass> : null),
    act: { approche: { m: 'translateX(-40px)', t: 7 }, aspire: { m: 'translateX(-16px)', t: 4 } },
    parts: [
      part('bouche', 'Le tube', 90, 340, 'Sa tête est un long tube avec une petite bouche au bout. Il aspire ses proies comme avec une paille.'),
      part('oeil', 'Les yeux', 160, 226, 'Gros et placés loin du bout du museau. Il vise bien.'),
      part('corps', 'Le corps', 320, 236, 'Fin comme un bâton. De face, on ne voit presque rien : la proie ne se méfie pas.'),
      part('dos', 'Les petites nageoires', 440, 386, 'Placées loin en arrière. Elles ondulent sans faire de remous.'),
      part('fil', 'Le long fil', 560, 226, 'Un filament au milieu de la queue. Il l’aide sans doute à sentir les mouvements de l’eau.'),
    ],
    modes: [
      mode('approche', 'Il approche', Eye, DAY, 'Il avance tout droit, très lentement. Pour les petits poissons, ce n’est qu’un bâton.'),
      mode('aspire', 'Il aspire', Utensils, DAY, 'Il ouvre la bouche d’un coup : l’eau entre dans le tube, et la proie avec.'),
      mode('rayures', 'Il se cache', Palette, DUSK, 'Il peut faire apparaître des bandes sombres sur son corps. Il se voit moins près du fond ou la nuit.'),
    ],
  },
  'poisson-trompette': {
    title: 'Le roi du déguisement',
    body: 'M24 280L200 248 440 242 512 268V302L440 324 200 316 24 298z',
    skin: '#f2c63a',
    skins: { debout: '#a5814e' },
    fin: '#f7dc7c',
    tail: 'M506 266L566 246Q560 286 566 326L506 304z',
    fins: ['M410 244L450 196 470 252z', 'M410 324L450 370 470 316z'],
    arm: 'M236 288q28-12 44 8-18 18-42 4z',
    eye: [184, 274, 15],
    mouth: <path d="M24 289h44" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: () => <path d="M220 270H480M220 298H480" stroke="#fff" strokeOpacity=".5" strokeWidth="6" />,
    under: (_, P) => (
      <>
        {P({ id: 'epines', children: <path d="M260 246l8-26 8 25M296 244l8-26 8 25M332 243l8-26 8 25M368 242l8-26 8 25" fill="#fff3df" stroke={INK} strokeWidth="4" strokeLinejoin="round" /> })}
        {P({ id: 'barbe', children: <Alt m="rotate(16deg)" t={1.6} o="52px 300px">{limb('M52 300Q48 322 34 336', 6, '#fff3df')}</Alt> })}
      </>
    ),
    back: (m) => (m === 'cache' ? <Alt m="translateX(-14px)" t={3}><g transform="translate(330 160) scale(1.5)">{bigFish('#1fa7a0')}</g></Alt> : <>{sandAt(510)}{m === 'debout' && [110, 200, 410, 500].map((x) => <g key={x}>{limb(`M${x} 520Q${x - 16} 300 ${x + 10} 90`, 20, '#a5814e')}</g>)}</>),
    front: (m) => (m === 'aspire' ? <Pass a="translate(-140px, 330px)" b="translate(-20px, 290px)" c="translate(90px, 288px) scale(.2)" t={4}>{minnow('#dfeaf0', 0.8)}</Pass> : null),
    act: { aspire: { m: 'translateX(-18px)', t: 4 } },
    place: { debout: 'rotate(-86deg) scale(.86)' },
    parts: [
      part('bouche', 'La trompette', 110, 336, 'La bouche s’ouvre très large, au bout du museau. Il aspire des poissons étonnamment gros.'),
      part('barbe', 'La petite barbe', 24, 372, 'Un seul petit poil sous le menton. On le reconnaît à cela.'),
      part('corps', 'Les couleurs', 350, 284, 'Brun, gris, rayé ou tout jaune. Il peut changer pour ressembler à son décor.'),
      part('epines', 'Les épines du dos', 318, 186, 'Une rangée de petites épines séparées, qu’il peut coucher ou dresser.'),
      part('queue', 'La queue', 566, 214, 'Petite. Il ne poursuit pas ses proies : il les trompe.'),
    ],
    modes: [
      mode('cache', 'Il se cache', EyeOff, DAY, 'Il nage collé à un gros poisson qui ne chasse pas. Les petits ne se méfient pas de lui.'),
      mode('debout', 'Il fait le bâton', Leaf, DUSK, 'Il se met à la verticale, au milieu des branches, et il ne bouge plus.'),
      mode('aspire', 'Il aspire', Utensils, DAY, 'Il arrive tout près, ouvre grand la bouche et la proie disparaît.'),
    ],
  },
  'poisson-oiseau': {
    title: 'Le poisson au long bec',
    body: 'M30 304Q120 294 180 258 290 196 430 244 490 260 512 264V308Q480 322 430 332 290 370 180 326 120 310 30 312z',
    skin: '#2b7fa8',
    skins: {},
    fin: '#3fb3a0',
    tail: 'M506 262L580 232Q560 286 580 342L506 310z',
    fins: ['M210 246Q330 176 460 252z', 'M290 354Q380 398 460 326z'],
    arm: 'M236 296q60-30 88 18-36 34-80 8z',
    gill: 'M204 256q22 34 0 74',
    eye: [176, 288, 15],
    mouth: <path d="M30 308h64" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: () => <path d="M210 270q14 8 0 16M250 252q14 8 0 16M290 246q14 8 0 16M330 248q14 8 0 16M370 256q14 8 0 16M340 300q14 8 0 16M390 300q14 8 0 16M430 280q14 8 0 16" fill="none" stroke="#7fd6e6" strokeWidth="5" strokeLinecap="round" />,
    back: (m) => <>{sandAt(510)}{m === 'fouille' && <g transform="translate(20 510)">{bush('#d58ab0', 1.5)}</g>}</>,
    front: (m) => (m === 'fouille' ? <Pass a="translate(-14px, 330px) scale(.7)" b="translate(4px, 314px) scale(.7)" c="translate(90px, 306px) scale(.1)" t={5}>{crablet}</Pass> : null),
    act: { fouille: { m: 'translate(-18px, 6px)', t: 5 }, rame: { m: 'translate(-34px, -14px)', t: 4 } },
    mates: { change: ['translate(80px, 150px) scale(.56)'] },
    mateSkin: '#d9c4a4',
    place: { change: 'translate(-60px, -60px) scale(.72)' },
    parts: [
      part('bouche', 'Le bec', 76, 356, 'Un museau très long. Il passe entre les branches du corail, là où les autres ne vont pas.'),
      part('bras', 'Les rames', 286, 362, 'Il nage avec ses nageoires de côté, comme un oiseau qui bat des ailes.'),
      part('oeil', 'Les yeux', 176, 230, 'Il regarde droit au bout de son bec, comme on vise avec une pince.'),
      part('corps', 'Les couleurs', 380, 228, 'Les mâles sont bleu-vert, les femelles plus claires. Les jeunes ont un museau court.'),
      part('queue', 'La queue', 572, 216, 'Il la garde pour les départs rapides.'),
    ],
    modes: [
      mode('fouille', 'Il fouille', Search, DAY, 'Il plonge son bec entre les branches et attrape un petit crabe.'),
      mode('rame', 'Il rame', Bird, DAY, 'Il ne s’arrête presque jamais. On dirait qu’il vole au-dessus du récif.'),
      mode('change', 'Il change', Palette, DAY, 'Chez lui aussi, une femelle peut devenir un mâle. Sa couleur change alors complètement.'),
    ],
  },
  'girelle-paon': {
    title: 'La curieuse du récif',
    body: 'M60 288Q120 218 220 202 360 194 470 250 500 260 514 264V310Q500 316 470 326 360 376 220 368 120 350 60 296z',
    skin: '#8fdc9a',
    fin: '#5fbf8a',
    tail: 'M506 262L578 222 556 286 578 352 506 310z',
    fins: ['M190 212Q330 150 474 250z', 'M280 370Q380 408 470 326z'],
    arm: 'M236 300q58-28 84 16-34 32-76 8z',
    eye: [156, 268, 15],
    mouth: <path d="M58 292q22 8 44 2" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: () => (
      <>
        {[230, 286, 342, 398, 452].map((x, i) => band(`M${x} 190v${116 - i * 12}`, 30, '#2f6f5c'))}
        <path d="M100 262L144 262M108 300L150 284M170 252L206 226M176 270L216 266M172 286L212 312" stroke="#e8698d" strokeWidth="10" strokeLinecap="round" />
      </>
    ),
    back: (m) => (m === 'dort' ? <><rect x="-900" y="-900" width="2400" height="2400" fill="#6f604e" />{shape('M30 290Q50 120 310 110 590 130 590 290 580 460 300 470 40 450 30 290z', '#0b2f52')}</> : <>{sandAt(500)}<g transform="translate(60 512)">{bush('#d9a24a', 0.9)}</g></>),
    front: (m) => (m === 'mange' ? <Pass a="translate(-30px, 470px)" b="translate(20px, 340px)" c="translate(86px, 296px) scale(.2)" t={4}>{wormlet}</Pass> : null),
    act: { nage: { m: 'translate(-30px, -18px)', t: 3 }, mange: { m: 'translate(-14px, 20px) rotate(-8deg)', t: 4 } },
    place: { dort: 'translate(20px, 10px) scale(.74)' },
    parts: [
      part('bras', 'Les rames', 284, 364, 'Elle nage surtout avec ses nageoires de côté. Sa queue ne sert que pour filer.'),
      part('corps', 'Les bandes', 372, 232, 'Des selles sombres sur un corps vert vif, comme de la lumière entre les branches.'),
      part('oeil', 'Le masque', 150, 214, 'Des traits roses partent de l’œil, comme des rayons.'),
      part('bouche', 'La bouche', 56, 346, 'De petites dents pointues devant. Elle picore des crustacés, des vers et des œufs.'),
      part('queue', 'La queue', 566, 208, 'En croissant. Elle sert à démarrer quand un chasseur arrive.'),
    ],
    modes: [
      mode('nage', 'Elle nage', Waves, DAY, 'Elle bouge toute la journée et vient voir tout ce qui est nouveau, même les nageurs.'),
      mode('mange', 'Elle mange', Utensils, DAY, 'Elle picore partout. Quand un autre animal remue le fond, elle arrive tout de suite.'),
      mode('dort', 'Elle dort', Moon, NIGHT, 'La nuit, elle disparaît dans un trou du récif. Elle ressort avec le soleil.'),
    ],
  },
  'platax': {
    title: 'L’assiette et la feuille',
    body: 'M76 284Q106 170 240 138 380 128 462 238L506 262V304L462 330Q380 438 240 428 106 398 76 284z',
    skin: '#cfd6d2',
    skins: { feuille: '#c77a2e' },
    finSkins: { feuille: '#d98f45' },
    fin: '#a9b0a6',
    tail: 'M500 260L570 226Q560 284 570 342L500 306z',
    fins: ['M200 148Q320 20 480 40 448 140 460 236 340 124 200 148z', 'M200 420Q320 550 480 528 448 430 460 332 340 444 200 420z'],
    arm: 'M262 300q38-12 56 12-24 22-54 6z',
    eye: [150, 258, 18],
    mouth: <path d="M78 292q22 10 40 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />,
    pattern: (m) => (m === 'feuille' ? <path d="M100 290H500M180 290l60-90M260 290l60-110M260 290l60 110M180 290l60 90M340 290l60-90M340 290l60 90" stroke="#7a4315" strokeWidth="7" /> : <>{band('M154 120v340', 34, '#3a3f4d')}{band('M236 120v340', 22, '#6b7078')}</>),
    back: (m) => (m === 'feuille' ? <><path d="M-900-900H1500V60Q1200 80 900 60T300 60-300 60-900 60z" fill="#d5f1f8" />{[[60, 120], [520, 90], [470, 210]].map(([x, y], i) => <Alt key={x} m="translate(10px, 16px) rotate(20deg)" t={3} d={i} o={`${x}px ${y}px`}>{shape(`M${x - 40} ${y}Q${x} ${y - 34} ${x + 40} ${y} ${x} ${y + 34} ${x - 40} ${y}z`, '#c77a2e')}</Alt>)}</> : sandAt(530)),
    act: { feuille: { m: 'rotate(-26deg) translateY(20px)', t: 4 } },
    place: { feuille: 'translate(-20px, -40px) rotate(70deg) scale(.42)', groupe: 'translate(-90px, 60px) scale(.52)' },
    mates: { groupe: ['translate(130px, -110px) scale(.44)', 'translate(170px, 120px) scale(.36)'] },
    parts: [
      part('corps', 'Le corps plat', 330, 284, 'Rond et plat comme une assiette. De face, il devient presque invisible.'),
      part('dos', 'Les voiles', 410, 92, 'De grandes nageoires en haut et en bas. Chez les jeunes, elles sont encore plus longues.'),
      part('bouche', 'La bouche', 60, 340, 'Petite. Il mange des algues, du plancton et de petits animaux.'),
      part('oeil', 'La bande sur l’œil', 160, 200, 'Elle cache l’œil. Un chasseur vise souvent les yeux : là, il ne les trouve pas.'),
      part('queue', 'La queue', 566, 200, 'Courte et large. Il nage lentement, sans se presser.'),
    ],
    modes: [
      mode('nage', 'Il nage', Waves, DAY, 'Il se promène tranquillement et s’approche parfois des nageurs. On ne le nourrit pas.'),
      mode('feuille', 'Bébé feuille', Leaf, DAY, 'Tout petit, il est orange-brun. Il se penche sur le côté et se laisse flotter comme une feuille morte !'),
      mode('groupe', 'En groupe', Users, DAY, 'Les adultes nagent souvent à plusieurs, au-dessus du récif.'),
    ],
  },
  'bichique': {
    title: 'Le grimpeur de cascades',
    body: 'M56 304Q74 244 160 234 320 228 506 270V312Q320 350 160 354 70 354 56 304z',
    skin: '#8d7a4f',
    skins: { mer: '#cfe6ea' },
    fin: '#c9b98a',
    tail: 'M500 268L566 246Q582 290 566 336L500 314z',
    fins: ['M190 236Q210 178 262 184 268 208 266 232z', 'M310 232Q370 178 450 220L460 262z', 'M340 344Q400 378 460 318z'],
    arm: 'M216 288q54-26 80 14-32 34-74 10z',
    eye: [126, 262, 15],
    pattern: (m) => (m === 'mer' ? null : <>{[200, 260, 320, 380, 440].map((x) => band(`M${x} 226v90`, 20, '#5a4c2c'))}</>),
    under: (_, P) => P({ id: 'ventouse', children: <>{shape('M160 346Q164 376 200 380 238 378 242 346z', '#f0c9a0')}<ellipse cx="201" cy="380" rx="44" ry="12" fill="#f7dfc0" stroke={INK} strokeWidth="5" /></> }),
    mouth: shape('M58 312Q60 344 92 348 118 346 116 326 86 322 58 312z', '#d98f7c', 4),
    back: (m) =>
      m === 'grimpe' ? (
        <>
          <rect x="-900" y="-900" width="2400" height="2400" fill="#7d7468" />
          <path d="M330-900H900V1200H330Q360 300 330-900z" fill="#8fdbe6" />
          <Alt m="translateY(60px)" t={0.7}><path d="M380-60v110M440 60v130M500-20v120M400 260v120M470 330v130M550 220v120M390 470v100" stroke="#fff" strokeWidth="11" strokeLinecap="round" /></Alt>
        </>
      ) : m === 'mer' ? (
        sunRays
      ) : (
        rock('M-900 1200V392Q-200 372 100 392 300 380 520 396 1000 380 1500 392V1200z')
      ),
    front: (m) => (m === 'broute' ? <g stroke="#5fae5f" strokeWidth="7" strokeLinecap="round">{[20, 44, 300, 330, 420, 520].map((x) => <path key={x} d={`M${x} 392v-20M${x + 10} 392v-26`} />)}</g> : null),
    act: { grimpe: { m: 'translateY(-56px)', t: 3 }, broute: { m: 'translateX(-22px)', t: 3 } },
    place: { grimpe: 'translate(-60px, 0) rotate(84deg) scale(.7)', mer: 'translate(20px, -10px) scale(.5)' },
    mates: { mer: ['translate(-150px, 150px) scale(.3)', 'translate(170px, 170px) scale(.34)', 'translate(-140px, -160px) scale(.28)'] },
    parts: [
      part('ventouse', 'La ventouse', 262, 404, 'Deux nageoires du ventre soudées ensemble. Elle colle à la roche mouillée.'),
      part('bouche', 'La bouche ronde', 60, 384, 'Placée sous le museau. Elle racle les petites algues des rochers.'),
      part('bras', 'Les nageoires de côté', 316, 300, 'Elles le tiennent contre le courant.'),
      part('corps', 'La peau', 420, 292, 'Presque transparent quand il arrive de la mer, il devient brun dans la rivière.'),
      part('oeil', 'Les yeux', 126, 208, 'Placés en haut de la tête : il surveille la surface.'),
    ],
    modes: [
      mode('broute', 'Dans la rivière', Utensils, ['#a9dfe0', '#4a9a96'], 'Adulte, il vit en eau douce et broute les rochers. C’est là qu’il pond ses œufs.'),
      mode('mer', 'Bébé en mer', Baby, DAY, 'À peine nés, les bébés sont emportés vers l’océan. Ils y grandissent plusieurs mois.'),
      mode('grimpe', 'Il grimpe', Mountain, ['#7d7468', '#7d7468'], 'Puis il revient et remonte la rivière. Ventouse collée, il escalade même les cascades !'),
    ],
  },
  'carangue-bleue': {
    title: 'La flèche bleue',
    body: 'M54 296Q96 208 220 178 360 168 480 262 510 274 520 278V292Q510 298 480 308 360 402 220 394 96 368 54 296z',
    skin: '#b9c9cc',
    fin: '#1f8fe0',
    tail: 'M512 274L596 168Q556 285 596 402L512 296z',
    fins: ['M250 176Q300 108 340 122 320 170 480 256 380 190 250 176z', 'M260 396Q310 456 346 440 326 396 480 312 380 386 260 396z'],
    arm: 'M232 292Q300 290 356 340 280 344 232 306z',
    gill: 'M190 208q32 74 0 160',
    eye: [138, 268, 17],
    mouth: <path d="M54 302Q92 320 128 306" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />,
    pattern: () => <>{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={210 + ((i * 53) % 260)} cy={196 + ((i * 41) % 150)} r="5" fill="#0d4a8a" />)}</>,
    over: (_, P) => P({ id: 'ecussons', children: <>{shape('M404 276L512 280V292L404 300z', '#eef4f5', 4)}<path d="M424 277v22M444 278v20M464 279v18M484 280v15" stroke={INK} strokeWidth="4" /></> }),
    back: (m) => (m === 'suit' ? <>{sandAt(510)}{rock('M-900 1200V480Q-200 450 60 500 200 520 220 1200z')}<Alt m="translateX(16px)" t={2}>{limb('M-40 470Q80 400 180 450 250 480 330 450', 38, '#a5814e')}<circle cx="330" cy="444" r="6" fill={INK} /></Alt></> : null),
    front: (m) => (m === 'chasse' ? <>{[0, 1, 2, 3].map((i) => <Pass key={i} a={`translate(${60 + i * 20}px, ${120 + i * 90}px) scale(.8)`} b={`translate(${-40 - i * 10}px, ${150 + i * 74}px) scale(.8)`} c={`translate(-260px, ${60 + i * 130}px) scale(.8)`} t={3}>{minnow()}</Pass>)}</> : m === 'suit' ? <Pass a="translate(120px, 520px) scale(.8)" b="translate(40px, 400px) scale(.8)" c="translate(-60px, 300px) scale(.3)" t={5}>{minnow('#f2b632')}</Pass> : null),
    act: { chasse: { m: 'translateX(-46px)', t: 3 }, suit: { m: 'translate(-16px, 24px)', t: 5 } },
    mates: { groupe: ['translate(140px, -130px) scale(.42)', 'translate(160px, 130px) scale(.38)'] },
    place: { groupe: 'translate(-90px, 20px) scale(.5)' },
    parts: [
      part('queue', 'La queue', 572, 284, 'En forme de faux. C’est la queue des poissons les plus rapides.'),
      part('ecussons', 'Les écussons', 448, 340, 'Une rangée de petites plaques dures, juste avant la queue. Elles renforcent l’endroit qui pousse le plus.'),
      part('bras', 'Les longues nageoires', 306, 344, 'Elles servent à tourner court, même à grande vitesse.'),
      part('corps', 'Les points bleus', 330, 238, 'Argentée avec des points bleu nuit. Ils sont plus nombreux chez les adultes.'),
      part('oeil', 'Les grands yeux', 138, 214, 'Elle repère le poisson qui s’éloigne du groupe.'),
    ],
    modes: [
      mode('chasse', 'Elle chasse', Zap, DAY, 'Elle fonce dans un banc de petits poissons. Le banc éclate, et elle vise celui qui est tout seul.'),
      mode('suit', 'Elle suit', Users, DAY, 'Elle accompagne une murène qui fouille les trous. Les proies qui sortent sont pour elle.'),
      mode('groupe', 'En groupe', Fish, DAY, 'Elle chasse seule, à deux ou à plusieurs, souvent tôt le matin ou le soir.'),
    ],
  },
  'barracuda': {
    title: 'Le sprinteur aux grandes dents',
    body: 'M24 300Q110 250 230 242 400 246 520 272V312Q400 342 230 346 110 340 34 318z',
    skin: '#cfd9da',
    fin: '#7f8f94',
    tail: 'M512 270L590 204Q556 290 590 380L512 314z',
    fins: ['M236 242L262 196 290 242z', 'M410 252L436 204 466 262z', 'M400 338L430 382 462 324z'],
    arm: 'M218 296q42-12 60 14-26 20-56 4z',
    gill: 'M196 256q24 34 0 76',
    eye: [148, 276, 17],
    pattern: () => <><path d="M180 230H530V276H180z" fill="#8fa5ab" />{[260, 304, 348, 392, 436, 480].map((x) => band(`M${x} 250l-10 40`, 10, '#5f7379'))}</>,
    over: (_, P) =>
      P({
        id: 'dents',
        children: (
          <>
            {shape('M28 306Q100 304 166 304 130 336 60 332 34 326 20 314z', '#a9b8bb', 4)}
            {teeth('M44 304l6 15 6-15zM66 304l5 13 5-13zM86 304l7 17 7-17zM110 304l5 12 5-12zM130 304l5 11 5-11zM56 318l5-12 5 12zM78 318l5-12 5 12zM100 318l5-11 5 11z')}
          </>
        ),
      }),
    back: (m) => (m === 'jeune' ? <>{sandAt(480)}{weeds([20, 70, 120, 170, 330, 380, 430, 480, 530], 492)}</> : null),
    front: (m) => (m === 'fonce' ? <Pass a="translate(-60px, 180px)" b="translate(-20px, 300px)" c="translate(-200px, 320px)" t={4}>{minnow('#f2b632')}</Pass> : null),
    act: { fonce: { m: 'translateX(-60px)', t: 4 }, attend: { m: 'translateY(6px)', t: 6 } },
    place: { jeune: 'translate(20px, 80px) scale(.4)' },
    mates: { jeune: ['translate(-120px, 20px) scale(.3)', 'translate(150px, 20px) scale(.3)'] },
    parts: [
      part('dents', 'Les dents', 70, 372, 'De tailles différentes, très pointues. La mâchoire du bas dépasse celle du haut.'),
      part('corps', 'Le corps-torpille', 340, 296, 'Long et lisse : l’eau glisse dessus. L’argent reflète la lumière et le rend difficile à voir.'),
      part('oeil', 'Les grands yeux', 148, 222, 'Il chasse à la vue. Un bijou qui brille peut ressembler à un poisson.'),
      part('dos', 'Deux nageoires sur le dos', 350, 192, 'Très éloignées l’une de l’autre. Elles le gardent bien droit.'),
      part('queue', 'La queue', 572, 288, 'Large et puissante. Quelques coups suffisent pour partir comme une flèche.'),
    ],
    modes: [
      mode('attend', 'Il attend', Eye, DAY, 'Il flotte sans bouger et regarde. Il a l’air fâché, mais il est surtout curieux.'),
      mode('fonce', 'Il fonce', Zap, DAY, 'Il accélère d’un coup, sur une courte distance. Il ne sait pas poursuivre longtemps.'),
      mode('jeune', 'Les jeunes', Baby, DAY, 'Petits, ils grandissent près de la côte, à l’abri. Ils rejoignent ensuite le récif et le large.'),
    ],
  },
};

const single = (f: FishLook, m: string, P: PartBox, key: string) => {
  const clip = `sf-${key}`;
  const fin = f.finSkins?.[m] ?? f.fin;
  return (
    <>
      {P({ id: 'queue', children: <g className="sc-tail">{shape(f.tail, f.tailFill ?? fin)}{f.tailMark}</g> })}
      {P({ id: 'dos', children: <>{f.fins.map((d) => <g key={d}>{shape(d, fin)}</g>)}{f.finMark}</> })}
      <g>{f.under?.(m, P)}</g>
      <clipPath id={clip}><path d={f.body} /></clipPath>
      {P({
        id: 'corps',
        children: (
          <>
            <path d={f.body} fill={f.skins?.[m] ?? f.skin} />
            <g clipPath={`url(#${clip})`}>{f.pattern?.(m)}</g>
            <path d={f.body} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          </>
        ),
      })}
      {f.gill && <path d={f.gill} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />}
      {f.mouth && P({ id: 'bouche', children: f.mouth })}
      <g>{f.over?.(m, P)}</g>
      {f.eye && P({ id: 'oeil', children: <><circle cx={f.eye[0]} cy={f.eye[1]} r={f.eye[2]} fill="#fff" stroke={INK} strokeWidth="4.5" /><circle cx={f.eye[0] - 2} cy={f.eye[1]} r={f.eye[2] * 0.5} fill={INK} /></> })}
      {f.arm && P({ id: 'bras', children: <g className="sc-fin">{shape(f.arm, fin, 4)}{f.armMark}</g> })}
    </>
  );
};

export const drawFish =
  (id: string, f: FishLook): Schema['draw'] =>
  (m, P) => {
    const act = f.act?.[m];
    const place = f.place?.[m];
    const fish = single(f, m, only(f.parts, P), id);
    return (
      <g className={place ? 'sg-placed' : undefined}>
        <g pointerEvents="none">{f.back?.(m)}</g>
        <g pointerEvents="none">{f.mates?.[m]?.map((t, i) => <g key={t} style={{ transform: t, transformOrigin: '300px 285px' }}><Alt m="translateY(12px)" t={3} d={i + 1}>{single({ ...f, ...(f.mateSkin && { skin: f.mateSkin }), ...f.mateLook }, m, PLAIN, `${id}-${i}`)}</Alt></g>)}</g>
        {act ? <Act {...act}><g style={place ? { transform: place, transformOrigin: '300px 285px' } : undefined}>{fish}</g></Act> : <Alt m="translateY(10px)" t={3}><g style={place ? { transform: place, transformOrigin: '300px 285px' } : undefined}>{fish}</g></Alt>}
        <g pointerEvents="none">{f.front?.(m)}</g>
      </g>
    );
  };

export const MORE_FISH: Record<string, Schema> = Object.fromEntries(Object.entries(FISH).map(([id, f]) => [id, { title: f.title, parts: f.parts, modes: f.modes, draw: drawFish(id, f) }]));
