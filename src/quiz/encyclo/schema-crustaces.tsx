// Schémas des crustacés : langouste, et quatre crabes (un dessin commun vu de dessus, une entrée par espèce dans CRABS).
import type { CSSProperties, ReactNode } from 'react';
import { Egg, Footprints, House, Moon, Shield, ShieldAlert, Sprout, Utensils, Waves } from 'lucide-react';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];
const INK = '#06324a';

/** Un trait épais cerné d'encre : pattes, bras, antennes. */
const limb = (d: string, w: number, color: string) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
/** Sans zone à toucher : pour la carapace vide laissée par la mue. */
const PLAIN: PartBox = ({ id, children }) => <g key={id}>{children}</g>;

/* ---------- Crabes ---------- */

interface CrabLook {
  title: string;
  shell: string;
  claw: string;
  /** Paires de pattes visibles. */
  legs: 3 | 4;
  /** Hauteur des yeux au-dessus de la carapace. */
  stalk: number;
  fans?: boolean;
  /** Une pince plus petite que l'autre. */
  uneven?: boolean;
  marks: ReactNode;
  back: ReactNode;
  water: [string, string];
  /** Dessiné devant le crabe dans la troisième situation. */
  extra: ReactNode;
  parts: SchemaPart[];
  modes: [SchemaMode, SchemaMode, SchemaMode];
}
const SHELL = 'M190 268Q204 218 300 212 396 218 410 268 418 334 372 382 300 408 228 382 182 334 190 268z';

const crabBody = (look: CrabLook, P: PartBox) => (
  <>
    {P({
      id: 'pattes',
      children: Array.from({ length: look.legs }, (_, i) =>
        [0, 1].map((s) => (
          <g key={`${i}${s}`} transform={s ? 'translate(600 0) scale(-1 1)' : undefined}>
            <g className="sc-cra-leg" style={css({ '--d': `${-(i % 2) * 0.35 - s * 0.2}s` })}>
              {limb(`M214 ${290 + i * 24}L${112 + i * 12} ${254 + i * 44}L${62 + i * 26} ${336 + i * 46}`, 13, look.shell)}
            </g>
          </g>
        )),
      ),
    })}
    {P({
      id: 'pinces',
      children: [0, 1].map((s) => (
        <g key={s} transform={s ? 'translate(600 0) scale(-1 1)' : undefined}>
          <g className="sc-cra-arm">
            <g transform={look.uneven && s ? 'translate(56 62) scale(0.75)' : undefined}>
            {limb('M226 250L148 210 166 152', 21, look.claw)}
            <path d="M144 158Q128 104 164 62 176 52 180 66L180 104 194 72Q206 62 208 78 212 128 188 160 164 174 144 158z" fill={look.claw} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            </g>
          </g>
        </g>
      )),
    })}
    {P({
      id: 'yeux',
      children: [262, 338].map((x) => (
        <g key={x}>
          {limb(`M${x} 224V${212 - look.stalk}`, 9, look.shell)}
          <ellipse cx={x} cy={206 - look.stalk} rx="14" ry={look.stalk > 30 ? 20 : 14} fill={INK} stroke="#fff" strokeWidth="3" />
          {look.stalk > 30 && <path d={`M${x} ${184 - look.stalk}v-20`} stroke={INK} strokeWidth="7" strokeLinecap="round" />}
          <circle cx={x - 4} cy={200 - look.stalk} r="4" fill="#fff" />
        </g>
      )),
    })}
    {P({ id: 'carapace', children: (<><path d={SHELL} fill={look.shell} stroke={INK} strokeWidth="5" strokeLinejoin="round" />{look.marks}</>) })}
  </>
);
const gill = (
  <>
    <path d="M222 292Q230 258 262 262 274 300 262 346 230 352 222 292z" fill="#f59ab0" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <path d="M232 280l28-6M228 294l38-4M230 308l36-2M234 322l30 0M240 336l22 2" stroke="#b9475f" strokeWidth="4" strokeLinecap="round" />
  </>
);

const crab =
  (look: CrabLook): Schema['draw'] =>
  (mode, P) => (
    <g className={`sc-cra is-${mode}`}>
      <g pointerEvents="none">{look.back}</g>
      {mode === 'mue' && <g className="sc-cra-old" pointerEvents="none">{crabBody(look, PLAIN)}</g>}
      <g className="sc-cra-body">
        {look.fans &&
          P({
            id: 'eventails',
            children: [0, 1].map((s) => (
              <g key={s} transform={s ? 'translate(600 0) scale(-1 1)' : undefined}>
                <g className="sc-cra-fan" style={css({ '--d': `${-s * 0.9}s` })}>
                  {limb('M284 226Q262 190 236 176', 7, '#fff3df')}
                  <path d="M240 178L176 156M238 176L184 130M238 174L204 108M240 172L232 98M244 174L258 104M248 178L280 122" stroke={INK} strokeWidth="6" strokeLinecap="round" />
                  <path d="M240 178L176 156M238 176L184 130M238 174L204 108M240 172L232 98M244 174L258 104M248 178L280 122" stroke="#ffe08a" strokeWidth="3" strokeLinecap="round" />
                </g>
              </g>
            )),
          })}
        {crabBody(look, P)}
        <path d="M214 284Q226 246 300 244 374 246 386 284 390 334 356 362 300 378 244 362 210 334 214 284z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
        {P({ id: 'branchies', children: (<>{gill}<g transform="translate(600 0) scale(-1 1)">{gill}</g></>) })}
        {look.fans ? (
          <ellipse cx="300" cy="306" rx="22" ry="26" fill="#f6b3a2" stroke={INK} strokeWidth="4" />
        ) : (
          P({
            id: 'estomac',
            children: (
              <>
                <path d="M276 274Q300 254 324 274 334 300 318 318 300 328 282 318 266 300 276 274z" fill="#f6b3a2" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
                <path className="sc-cra-mill" d="M284 284l10 8-10 8M316 284l-10 8 10 8" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
              </>
            ),
          })
        )}
      </g>
      <g className="sc-cra-extra" pointerEvents="none">{look.extra}</g>
    </g>
  );

const walk = (text: string, water = DAY): SchemaMode => ({ id: 'marche', label: 'Il marche', icon: Footprints, text, water });
const moult = (water = DAY): SchemaMode => ({
  id: 'mue',
  label: 'Il grandit',
  icon: Sprout,
  water,
  text: 'Sa carapace ne grandit pas. Elle s’ouvre par-derrière, il en sort à reculons, tout mou, et une nouvelle durcit. La carapace vide sur la plage ? C’est peut-être son ancien habit !',
});
const EYES = { x: 300, y: 158 };
const stomach: SchemaPart = { id: 'estomac', name: 'L’estomac', x: 300, y: 348, text: 'Il a des dents… dans l’estomac ! Elles finissent d’écraser la nourriture.' };
const armour = (text: string): SchemaPart => ({ id: 'carapace', name: 'La carapace', x: 300, y: 412, text });
const beach = (fill: string, mark: string) => (
  <>
    <rect x="-900" y="-900" width="2400" height="2400" fill={fill} />
    <path d="M30 60h50M480 40h60M20 470h46M520 480h50M90 530h44M430 530h50M300 520h40M60 170h34M520 200h40" stroke={mark} strokeWidth="8" strokeLinecap="round" />
  </>
);

const CRABS: Record<string, CrabLook> = {
  'crabe-fantome': {
    title: 'Le coureur de la plage',
    shell: '#e6cf9c',
    claw: '#f7ecd0',
    legs: 4,
    uneven: true,
    stalk: 34,
    marks: <path d="M212 256q30-22 60-24M388 256q-30-22-60-24M232 372q60 22 136 0" fill="none" stroke="#b99a5c" strokeWidth="7" strokeLinecap="round" />,
    back: (
      <>
        {beach('#f0dfb2', '#d3bd84')}
        <g className="sc-cra-hole"><ellipse cx="300" cy="486" rx="74" ry="34" fill="#d3bd84" /><ellipse cx="300" cy="490" rx="54" ry="23" fill="#4b3a22" /></g>
      </>
    ),
    water: ['#f0dfb2', '#e2cc92'],
    extra: (
      <path className="sc-cra-bird" d="M0 0Q-60-70-190-60-110-20-40 26L-20 70 0 50 20 70 40 26Q110-20 190-60 60-70 0 0z" fill="#3d3420" fillOpacity="0.4" />
    ),
    parts: [
      { id: 'yeux', name: 'Les yeux', ...EYES, y: 126, text: 'Dressés au bout de deux tiges, ils surveillent toute la plage. Une petite pointe dépasse au-dessus chez les adultes.' },
      { id: 'pinces', name: 'Les pinces', x: 118, y: 128, text: 'L’une est plus grosse que l’autre. Elles creusent, attrapent et portent la nourriture à la bouche.' },
      { id: 'pattes', name: 'Les pattes', x: 520, y: 262, text: 'Huit pattes longues et fines. C’est l’un des crabes les plus rapides du monde !' },
      { id: 'branchies', name: 'Les branchies', x: 204, y: 336, text: 'Il respire hors de l’eau, mais ses branchies doivent rester humides. Il va donc se mouiller au bord des vagues.' },
      stomach,
      armour('Couleur de sable : dès qu’il s’arrête, on ne le voit plus. Voilà pourquoi on l’appelle fantôme.'),
    ],
    modes: [
      walk('Il court de côté : ses pattes se plient comme des genoux, mais vers l’extérieur. Il peut changer de direction d’un coup.', ['#f0dfb2', '#e2cc92']),
      moult(['#f0dfb2', '#e2cc92']),
      { id: 'terrier', label: 'Un oiseau !', icon: House, water: ['#f0dfb2', '#e2cc92'], text: 'Une ombre passe : il file dans son terrier. Le fond reste frais et humide. C’est sa maison, je ne la bouche pas.' },
    ],
  },
  'crabe-de-rocher': {
    title: 'L’escaladeur des rochers',
    shell: '#4d6b4f',
    claw: '#b0523c',
    legs: 4,
    stalk: 8,
    marks: <path d="M206 268l22-8M212 300l-14 2M394 268l-22-8M388 300l14 2M236 376l16-10M300 392v-10M364 376l-16-10M250 234l10 6M350 234l-10 6" stroke="#a9c49a" strokeWidth="6" strokeLinecap="round" />,
    back: (
      <>
        <rect x="-900" y="-900" width="2400" height="2400" fill="#7d7468" />
        <path d="M-300 120Q60 60 180 150T560 110 900 160M-300 430Q80 380 230 470T620 430 900 470" fill="none" stroke="#5f574c" strokeWidth="10" />
        {[[40, 60], [90, 480], [540, 60], [560, 500], [300, 530], [300, 40], [30, 210], [570, 210]].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}q-6-16 0-28M${x + 12} ${y}q6-14 2-30M${x + 24} ${y}q8-10 6-22`} stroke="#5fae5f" strokeWidth="6" strokeLinecap="round" fill="none" />
        ))}
      </>
    ),
    water: ['#7d7468', '#7d7468'],
    extra: (
      <g className="sc-cra-wave">
        <path d="M-900-900H1500V60Q1400 110 1300 60T1100 60 900 60 700 60 500 60 300 60 100 60-100 60-300 60-500 60-700 60-900 60z" fill="#6fc7dd" fillOpacity="0.62" />
        <path d="M1500 60Q1400 110 1300 60T1100 60 900 60 700 60 500 60 300 60 100 60-100 60-300 60-500 60-700 60-900 60" fill="none" stroke="#fff" strokeWidth="16" />
      </g>
    ),
    parts: [
      { id: 'yeux', name: 'Les yeux', ...EYES, text: 'Au moindre mouvement, il se sauve. Il nous voit bien avant que nous le voyions !' },
      { id: 'pinces', name: 'Les pinces', x: 118, y: 128, text: 'Le bout est creux, comme une petite cuillère. C’est parfait pour racler les algues sur la roche.' },
      { id: 'pattes', name: 'Les pattes', x: 520, y: 262, text: 'Leur bout pointu se coince dans les moindres creux. Il peut grimper sur un rocher presque vertical.' },
      { id: 'branchies', name: 'Les branchies', x: 204, y: 336, text: 'Il garde un peu d’eau autour de ses branchies. Il peut ainsi rester longtemps hors de la mer.' },
      stomach,
      armour('Elle est très plate : les vagues glissent dessus, et il se faufile dans les fentes.'),
    ],
    modes: [
      walk('Il court de côté sur les rochers et broute les algues. Je le regarde de loin : les rochers mouillés glissent.', ['#7d7468', '#7d7468']),
      moult(['#7d7468', '#7d7468']),
      { id: 'vague', label: 'Une vague !', icon: Waves, water: ['#7d7468', '#7d7468'], text: 'Il se plaque contre la roche, toutes ses pattes accrochées. La vague passe, et lui reste là.' },
    ],
  },
  'crabe-porcelaine': {
    title: 'Le pêcheur aux éventails',
    shell: '#fbf4ea',
    claw: '#fbf4ea',
    legs: 3,
    stalk: 4,
    fans: true,
    marks: (
      <g fill="#c4453a">
        {[[208, 262], [230, 236], [262, 226], [338, 226], [370, 236], [392, 262], [200, 300], [400, 300], [206, 336], [394, 336], [232, 372], [264, 388], [300, 392], [336, 388], [368, 372]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" />
        ))}
      </g>
    ),
    back: (
      <>
        <rect x="-900" y="-900" width="2400" height="2400" fill="#b0567f" />
        {Array.from({ length: 60 }, (_, i) => ({ x: ((i * 0.7548777) % 1) * 1100 - 250, y: ((i * 0.5698403) % 1) * 640 - 20 })).map((t) => (
          <g key={t.x}>
            <circle cx={t.x} cy={t.y} r="27" fill="#d8b06a" stroke="#8f6a34" strokeWidth="4" />
            <circle cx={t.x - 5} cy={t.y - 6} r="11" fill="#f3dca4" />
          </g>
        ))}
      </>
    ),
    water: ['#b0567f', '#b0567f'],
    extra: (
      <g fill="#fff3b8" stroke={INK} strokeWidth="2.5">
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} className="sc-cra-bit" r="6" style={css({ '--d': `${-i * 0.5}s`, '--x': `${150 + ((i * 97) % 300)}px`, '--m': `${i % 2 ? 214 : 386}px` })} />
        ))}
      </g>
    ),
    parts: [
      { id: 'eventails', name: 'Les éventails', x: 300, y: 72, text: 'Deux petits bras couverts de longs poils. Il les agite dans l’eau pour attraper le plancton.' },
      { id: 'pinces', name: 'Les pinces', x: 118, y: 128, text: 'Grandes et plates, elles lui servent surtout à défendre sa place. Si on lui en arrache une, elle peut repousser !' },
      { id: 'yeux', name: 'Les yeux', x: 382, y: 190, text: 'Tout petits. Il compte plutôt sur les tentacules de l’anémone pour être en sécurité.' },
      { id: 'pattes', name: 'Les pattes', x: 520, y: 262, text: 'On n’en voit que trois paires. La dernière, minuscule, est repliée sous la carapace. C’est un cousin du bernard-l’ermite !' },
      { id: 'branchies', name: 'Les branchies', x: 204, y: 336, text: 'Cachées sous la carapace, elles prennent l’oxygène de l’eau.' },
      armour('Fine et lisse comme de la porcelaine. Il est fragile : on ne le touche pas.'),
    ],
    modes: [
      { id: 'peche', label: 'Il pêche', icon: Utensils, water: ['#b0567f', '#b0567f'], text: 'Un éventail, puis l’autre : il attrape le plancton qui passe et le porte à sa bouche. Pas besoin de quitter son anémone.' },
      walk('Il se glisse entre les tentacules de l’anémone, qui piquent les autres mais pas lui. Au moindre danger, il se cache dessous.', ['#b0567f', '#b0567f']),
      moult(['#b0567f', '#b0567f']),
    ],
  },
  'crabe-corail': {
    title: 'Le garde du corps du corail',
    shell: '#f2a07a',
    claw: '#f7b996',
    legs: 4,
    stalk: 4,
    marks: <path d="M214 250q34-26 72-28M386 250q-34-26-72-28" fill="none" stroke="#ffd9c4" strokeWidth="8" strokeLinecap="round" />,
    back: (
      <g fill="none" strokeLinecap="round">
        {['M-40 600Q20 420 0 300T60 60', 'M640 600Q580 420 604 300T540 60', 'M150 640Q170 520 90 440', 'M450 640Q430 520 510 440', 'M0 300L-80 180', 'M604 300L690 180'].map((d) => (
          <g key={d}>
            <path d={d} stroke="#8f5a78" strokeWidth="70" />
            <path d={d} stroke="#d58ab0" strokeWidth="58" />
            <path d={d} stroke="#fbe3ee" strokeWidth="7" strokeDasharray="0.1 26" />
          </g>
        ))}
      </g>
    ),
    water: DAY,
    extra: (
      <g className="sc-cra-star">
        <path d="M-70-420L-46-60Q-30-6 0 0 30-6 46-60L70-420z" fill="#7c6a94" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M-46-80l-34 14M-52-140l-36 10M-56-210l-36 8M46-80l34 14M52-140l36 10M56-210l36 8M-16-40l-10 34M16-40l10 34M0-90v34M-22-140v30M22-140v30" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M-46-80l-34 14M-52-140l-36 10M-56-210l-36 8M46-80l34 14M52-140l36 10M56-210l36 8M-16-40l-10 34M16-40l10 34M0-90v34M-22-140v30M22-140v30" stroke="#f08a4b" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
    parts: [
      { id: 'yeux', name: 'Les yeux', ...EYES, y: 160, text: 'Bien écartés, sur le bord de la carapace. Il guette ce qui s’approche de son corail.' },
      { id: 'pinces', name: 'Les pinces', x: 118, y: 128, text: 'Grandes pour sa taille. Il pince les intrus et les secoue jusqu’à ce qu’ils partent.' },
      { id: 'pattes', name: 'Les pattes', x: 520, y: 262, text: 'Leur bout a de petits poils, comme des peignes. Il s’en sert pour récolter le mucus du corail, son repas.' },
      { id: 'branchies', name: 'Les branchies', x: 204, y: 336, text: 'Cachées sous la carapace, elles prennent l’oxygène de l’eau.' },
      stomach,
      armour('Lisse et arrondie : il se glisse entre les branches sans rien abîmer.'),
    ],
    modes: [
      walk('Il vit souvent en couple et ne quitte presque jamais son corail. Le corail le nourrit et le loge, il le protège.'),
      moult(),
      { id: 'garde', label: 'Il défend', icon: Shield, water: DUSK, text: 'La couronne d’épines approche pour manger le corail. Le petit crabe lui pince les piquants : souvent, elle fait demi-tour !' },
    ],
  },
};

/* ---------- Langouste, vue de dessus ---------- */

const both = (node: ReactNode) => (
  <>
    {node}
    <g transform="matrix(1 0 0 -1 0 580)">{node}</g>
  </>
);

const lobster: Schema['draw'] = (mode, P) => (
  <g className={`sc-lan is-${mode}`}>
    <rect className="sc-lan-floor" x="-900" y="-900" width="2400" height="2400" fill="#b9a68c" />
    <path className="sc-lan-marks" d="M40 60h60M480 50h70M30 500h50M500 520h60M260 540h50M280 40h44M-60 300h40M660 300h40" stroke="#8a7a66" strokeWidth="9" strokeLinecap="round" pointerEvents="none" />
    <g className="sc-lan-body">
      {P({
        id: 'antennes',
        children: both(<g className="sc-lan-feel">{limb('M150 262Q90 210 60 120 50 70 70 20', 11, '#f2d9a8')}</g>),
      })}
      {P({
        id: 'pattes',
        children: both(
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} className="sc-lan-leg" style={css({ '--d': `${-(i % 2) * 0.4}s` })}>
                {limb(`M${196 + i * 26} 246L${168 + i * 34} 176L${140 + i * 42} ${128 + i * 6}`, 9, i % 2 ? '#7fb3a0' : '#f2f6ee')}
              </g>
            ))}
          </>,
        ),
      })}
      <g className="sc-lan-abdo">
        {P({
          id: 'eventail',
          children: (
            <g className="sc-lan-fan">
              {both(<><path d="M500 280Q540 226 588 214 598 250 566 280z" fill="#3f8f86" stroke={INK} strokeWidth="5" strokeLinejoin="round" /><path d="M524 262l44-34M536 272l42-24" stroke="#d6f0dc" strokeWidth="4" strokeLinecap="round" /></>)}
              <path d="M500 268H566Q592 290 566 312H500z" fill="#57a89c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            </g>
          ),
        })}
        <g className="sc-lan-eggs" fill="#f28a3c" stroke={INK} strokeWidth="2.5" pointerEvents="none">
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={352 + ((i * 13) % 11) * 12} cy={i % 2 ? 226 - ((i * 5) % 14) : 354 + ((i * 5) % 14)} r="9" />
          ))}
        </g>
        {P({
          id: 'queue',
          children: Array.from({ length: 6 }, (_, i) => {
            const h = 62 - i * 6;
            const x = 332 + i * 28;
            return (
              <g key={i}>
                <path d={`M${x} ${290 - h}Q${x + 22} ${288 - h} ${x + 36} ${294 - h}V${286 + h}Q${x + 22} ${292 + h} ${x} ${290 + h}z`} fill="#2f7f77" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
                <path d={`M${x + 26} ${302 - h}V${278 + h}`} stroke="#f2f6ee" strokeWidth="5" strokeLinecap="round" />
              </g>
            );
          }),
        })}
      </g>
      {P({
        id: 'carapace',
        children: (
          <>
            <path d="M136 290Q136 244 178 228 260 212 338 230V350Q260 368 178 352 136 336 136 290z" fill="#2f7f77" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M200 246q50-10 120-2M200 334q50 10 120 2M178 290h150" fill="none" stroke="#f2f6ee" strokeWidth="6" strokeLinecap="round" />
            {both([[196, 264], [222, 258], [250, 262], [278, 258], [306, 262], [210, 276], [240, 276], [270, 276]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x + 7} ${y - 6}L${x - 9} ${y}L${x + 7} ${y + 6}z`} fill="#ffe08a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />))}
            {both(<path d="M176 236L138 222 158 252z" fill="#ffe08a" stroke={INK} strokeWidth="4" strokeLinejoin="round" />)}
          </>
        ),
      })}
      {both(<><circle cx="146" cy="262" r="13" fill={INK} stroke="#fff" strokeWidth="3.5" /><circle cx="142" cy="258" r="3.5" fill="#fff" /></>)}
      {P({
        id: 'nez',
        children: both(<g className="sc-lan-sniff"><path d="M138 278L60 270" stroke="transparent" strokeWidth="26" />{limb('M138 280L92 274M92 274L34 256M92 274L36 282', 5, '#ff9f7a')}</g>),
      })}
    </g>
    <g className="sc-lan-hunter" fill="#0d4a63" pointerEvents="none">
      <path d="M-330-10q120-120 330-20 30 14 40 26l-70 14 62 22q-150 110-362-42z" />
      <circle cx="-50" cy="-30" r="9" fill="#fff" />
    </g>
  </g>
);

const LOBSTER: Schema = {
  title: 'La chevalière sans pinces',
  draw: lobster,
  parts: [
    { id: 'antennes', name: 'Les longues antennes', x: 112, y: 88, text: 'Couvertes de piquants, plus longues que son corps. Elle les pointe vers l’ennemi, comme des épées.' },
    { id: 'nez', name: 'Les petites antennes', x: 52, y: 330, text: 'Elles sentent les odeurs dans l’eau. C’est avec elles qu’elle trouve son repas dans le noir.' },
    { id: 'carapace', name: 'La carapace', x: 252, y: 306, text: 'Dure et hérissée d’épines pointées vers l’avant. Elle en change quand elle grandit, comme le crabe.' },
    { id: 'pattes', name: 'Les pattes', x: 338, y: 146, text: 'Dix pattes, et aucune grosse pince : c’est ce qui la distingue du homard.' },
    { id: 'queue', name: 'La queue', x: 416, y: 290, text: 'Des anneaux qui se plient, et un muscle très puissant à l’intérieur.' },
    { id: 'eventail', name: 'L’éventail', x: 570, y: 370, text: 'Cinq palettes au bout de la queue. Ouvertes, elles poussent l’eau comme une rame.' },
  ],
  modes: [
    { id: 'nuit', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Elle sort de sa grotte et marche sur le récif. Elle mange des coquillages, des oursins et des débris.' },
    { id: 'recule', label: 'Un danger\u00a0!', icon: ShieldAlert, water: DUSK, text: 'Clac ! Elle replie sa queue d’un coup et part en arrière, comme une flèche. Le jour, elle préfère rester au fond de sa grotte.' },
    { id: 'oeufs', label: 'Les œufs', icon: Egg, water: DAY, text: 'La femelle porte des milliers d’œufs sous sa queue. À La Réunion, il est interdit de la pêcher quand elle a des œufs, et la pêche à la langouste est interdite dans le lagon.' },
  ],
};

export const CRUSTACEANS: Record<string, Schema> = {
  langouste: LOBSTER,
  ...Object.fromEntries(Object.entries(CRABS).map(([id, look]) => [id, { title: look.title, parts: look.parts, modes: look.modes, draw: crab(look) }])),
};
