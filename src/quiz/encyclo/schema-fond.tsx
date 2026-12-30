// Schémas de l'herbier et des trésors : hippocampe, holothurie, calmar de récif.
import type { CSSProperties } from 'react';
import { Baby, MessageCircle, Rocket, Scissors, Utensils, Wind } from 'lucide-react';
import type { PartBox, Schema } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const INK = '#06324a';
type Pt = [number, number];
const n1 = (v: number) => Math.round(v * 10) / 10;

const sand = <path d="M-700 506q350 20 700 4 150-14 300-2t300-4q350-16 700 0v56H-700z" fill="#f3e3bb" />;

/** Ruban effilé qui passe par tous les points (courbe de Catmull-Rom). */
const ribbon = (pts: Pt[], from: number, to: number) => {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  const line: Pt[] = [];
  for (let i = 1; i < p.length - 2; i++)
    for (let k = 0; k < 8; k++) {
      const t = k / 8;
      line.push([0, 1].map((c) => 0.5 * (2 * p[i][c] + (p[i + 1][c] - p[i - 1][c]) * t + (2 * p[i - 1][c] - 5 * p[i][c] + 4 * p[i + 1][c] - p[i + 2][c]) * t * t + (3 * p[i][c] - p[i - 1][c] - 3 * p[i + 1][c] + p[i + 2][c]) * t * t * t)) as Pt);
    }
  line.push(pts[pts.length - 1]);
  const side = (s: number) =>
    line.map(([x, y], i) => {
      const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const w = (from + (to - from) * (i / (line.length - 1))) * s;
      return `${n1(x - ((b[1] - a[1]) / l) * w)} ${n1(y + ((b[0] - a[0]) / l) * w)}`;
    });
  return `M${side(1).join('L')}L${side(-1).reverse().join('L')}z`;
};

/* ---------- Hippocampe ---------- */

const TAIL = ribbon([[322, 384], [330, 440], [306, 490], [262, 502], [236, 478], [250, 450], [276, 460]], 30, 5);
const BLADES: [number, number][] = [[60, 250], [104, 330], [470, 290], [520, 210], [560, 330]];

const seahorse: Schema['draw'] = (mode, P) => (
  <g className={`sc-hip is-${mode}`}>
    {sand}
    <g pointerEvents="none">
      {BLADES.map(([x, y], i) => (
        <path key={x} className="sc-hip-blade" d={`M${x} 512Q${x - 16} ${(y + 512) / 2} ${x + 6} ${y}Q${x + 14} ${(y + 512) / 2} ${x + 16} 512z`} fill={i % 2 ? '#4fae6b' : '#3f9a5c'} stroke={INK} strokeWidth="3" style={css({ '--d': `${-i * 0.6}s` })} />
      ))}
    </g>
    <g className="sc-hip-sway">
      <path d="M246 516Q240 440 252 392L262 392Q256 446 266 516z" fill="#4fae6b" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <g className="sc-hip-fish">
        {P({ id: 'dos', children: <g className="sc-hip-fin"><path d="M364 226Q430 210 446 262 436 306 366 306z" fill="#ffe08a" stroke={INK} strokeWidth="4" strokeLinejoin="round" /><path d="M368 242l64-8M370 260h70M370 278l62 8" stroke="#c98a1e" strokeWidth="4" strokeLinecap="round" /></g> })}
        {P({ id: 'queue', children: <path d={TAIL} fill="#f0b23c" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
        {P({
          id: 'plaques',
          children: (
            <>
              <path d="M222 118Q240 86 262 82L272 56 286 78 306 62 308 88Q356 112 368 184 384 250 370 318 360 372 346 402L294 404Q244 384 238 330 238 280 268 238 288 206 270 190 242 188 220 172z" fill="#f0b23c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path d="M282 214q46-4 90 0M262 246q56-6 116-2M250 280q60-6 126 0M320 316l50 2M326 350l38 4M322 382l30 4" fill="none" stroke="#b9781a" strokeWidth="6" strokeLinecap="round" />
            </>
          ),
        })}
        {P({
          id: 'poche',
          children: (
            <g className="sc-hip-pouch">
              <path d="M250 300Q300 294 318 330 322 376 296 402 244 392 234 340 236 312 250 300z" fill="#ffe9dc" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
              {[[262, 324], [284, 320], [302, 340], [258, 348], [280, 346], [298, 366], [272, 370], [288, 388]].map(([x, y]) => (
                <g key={`${x}-${y}`} className="sc-hip-egg">
                  <circle cx={x} cy={y} r="9" fill="#f28a5c" stroke={INK} strokeWidth="2.5" />
                  <circle cx={x - 2} cy={y - 2} r="2.6" fill={INK} />
                </g>
              ))}
            </g>
          ),
        })}
        {P({ id: 'museau', children: <path className="sc-hip-snout" d="M228 124Q180 130 138 128 126 128 124 140 126 154 140 156 184 156 226 170z" fill="#f7c763" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
        <path className="sc-hip-ear" d="M314 150Q344 140 350 168 338 188 312 176z" fill="#ffe08a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {P({
          id: 'yeux',
          children: (
            <>
              <circle cx="262" cy="134" r="20" fill="#fff" stroke={INK} strokeWidth="4" />
              <circle className="sc-hip-pupil" cx="262" cy="134" r="8.5" fill={INK} />
            </>
          ),
        })}
      </g>
    </g>
    <g className="sc-hip-prey" pointerEvents="none">
      <path d="M-14 0Q-4-12 12-4L20 0 12 5Q-4 11-14 0zM-10-3l-12-9M-10 3l-12 8" fill="#ff9f7a" stroke={INK} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </g>
    <g pointerEvents="none">
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} className="sc-hip-baby" style={css({ '--d': `${i * 0.35}s`, '--x': `${-70 - ((i * 47) % 140)}px`, '--y': `${-120 + ((i * 71) % 200)}px` })}>
          <path d="M-12-14L-3-12Q8-12 8 0 8 10 2 14 0 22 6 24" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
          <path d="M-12-14L-3-12Q8-12 8 0 8 10 2 14 0 22 6 24" fill="none" stroke="#f7c763" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      ))}
      <g className="sc-hip-current" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round">
        <path d="M40 90h110M10 220h90M430 120h110M420 400h100" />
      </g>
    </g>
  </g>
);

const SEAHORSE: Schema = {
  title: 'Le poisson qui se tient debout',
  draw: seahorse,
  parts: [
    { id: 'museau', name: 'Le museau', x: 122, y: 96, text: 'Un tube, comme une paille. Il n’a pas de dents : il aspire ses proies d’un coup.' },
    { id: 'yeux', name: 'Les yeux', x: 224, y: 62, text: 'Chaque œil bouge tout seul, comme chez le caméléon. Il peut regarder devant et derrière en même temps !' },
    { id: 'dos', name: 'La nageoire du dos', x: 474, y: 232, text: 'C’est son moteur. Elle bat des dizaines de fois par seconde, mais il avance quand même très lentement.' },
    { id: 'plaques', name: 'L’armure', x: 398, y: 344, text: 'Il n’a pas d’écailles. Sous sa peau, des plaques dures forment des anneaux et le protègent.' },
    { id: 'poche', name: 'La poche du papa', x: 200, y: 344, text: 'La maman y dépose ses œufs. C’est le papa qui les porte et les nourrit, pendant deux à quatre semaines.' },
    { id: 'queue', name: 'La queue', x: 346, y: 498, text: 'Elle s’enroule autour des herbes, comme une main. Un poisson qui s’accroche, c’est rare !' },
  ],
  modes: [
    { id: 'aspire', label: 'Il mange', icon: Utensils, water: DAY, text: 'Il ne bouge pas, on dirait une plante. Une proie passe tout près… et hop, aspirée ! Il n’a pas d’estomac : il doit manger presque sans arrêt.' },
    { id: 'papa', label: 'Les bébés', icon: Baby, water: DAY, text: 'La poche s’ouvre et les petits sortent, déjà complets. Aussitôt nés, ils se débrouillent tout seuls.' },
    { id: 'courant', label: 'Le courant', icon: Wind, water: DUSK, text: 'Il nage mal : le courant pourrait l’emporter. Il s’accroche et se laisse bercer. Sans herbier, il n’a plus rien à quoi se tenir.' },
  ],
};

/* ---------- Holothurie ---------- */

const GUT = 'M118 330Q170 330 220 300T330 280 440 300 440 346 330 336 230 350 250 384 360 376 470 350 506 336';
const HOLO = 'M104 332Q104 268 180 246 300 214 430 240 516 262 520 330 512 396 430 414 300 432 180 414 106 396 104 332z';

const holoBody = (P: PartBox) => (
  <>
    {P({
      id: 'pieds',
      children: Array.from({ length: 11 }, (_, i) => (
        <g key={i} className="sc-hol-foot" style={css({ '--d': `${-i * 0.25}s` })}>
          <path d={`M${170 + i * 28} 404v${42 + (i % 2) * 8}`} stroke={INK} strokeWidth="15" strokeLinecap="round" />
          <path d={`M${170 + i * 28} 404v${42 + (i % 2) * 8}`} stroke="#c98a7a" strokeWidth="8" strokeLinecap="round" />
        </g>
      )),
    })}
    {P({
      id: 'peau',
      children: (
        <>
          <path d={HOLO} fill="#3a2f3a" stroke={INK} strokeWidth="5" />
          {Array.from({ length: 26 }, (_, i) => (
            <circle key={i} cx={150 + ((i * 0.7548777) % 1) * 330} cy={244 + ((i * 0.5698403) % 1) * 24 - Math.sin(((i * 0.7548777) % 1) * Math.PI) * 14 + 6} r={3 + (i % 3)} fill="#f3e3bb" />
          ))}
        </>
      ),
    })}
    <path d="M124 332Q126 288 196 272 300 250 426 270 496 286 500 332 492 380 424 396 300 412 196 396 128 380 124 332z" fill="#ffe9dc" stroke={INK} strokeWidth="3.5" />
    {P({
      id: 'intestin',
      children: (
        <>
          <path d={GUT} fill="none" stroke={INK} strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" />
          <path d={GUT} fill="none" stroke="#f0998a" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          <path className="sc-hol-grains" d={GUT} fill="none" stroke="#fff3d0" strokeWidth="9" strokeLinecap="round" strokeDasharray="0.1 22" />
        </>
      ),
    })}
    {P({
      id: 'arbres',
      children: (
        <g className="sc-hol-lungs">
          <path d="M504 326Q440 262 330 262M470 294l-6-22M440 280l-12-16M440 280l-22 12M400 268l-16-10M400 268l-20 14M362 263l-16-8M362 263l-18 10" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
          <path d="M504 326Q440 262 330 262M470 294l-6-22M440 280l-12-16M440 280l-22 12M400 268l-16-10M400 268l-20 14M362 263l-16-8M362 263l-18 10" fill="none" stroke="#7fc4e8" strokeWidth="7" strokeLinecap="round" />
        </g>
      ),
    })}
    {P({ id: 'derriere', children: (<><circle cx="516" cy="332" r="28" fill="transparent" /><ellipse className="sc-hol-back" cx="516" cy="332" rx="10" ry="16" fill="#120f1c" stroke="#c98a7a" strokeWidth="5" /></>) })}
    {P({
      id: 'tentacules',
      children: (
        <g className="sc-hol-mop">
          {[-62, -34, -8, 18, 44].map((a, i) => (
            <g key={a} transform={`rotate(${a} 112 336)`}>
              <path d="M112 336Q84 344 62 338M62 338l-14-10M62 338l-16 2M62 338l-12 12" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
              <path d="M112 336Q84 344 62 338M62 338l-14-10M62 338l-16 2M62 338l-12 12" fill="none" stroke={i % 2 ? '#e8b48f' : '#f4cfae'} strokeWidth="8" strokeLinecap="round" />
            </g>
          ))}
        </g>
      ),
    })}
  </>
);

const seaCucumber: Schema['draw'] = (mode, P) => (
  <g className={`sc-hol is-${mode}`}>
    <path d="M-700 442q350 16 700 2 150-10 300 0t300-4q350-12 700 0v122H-700z" fill="#f3e3bb" />
    <path d="M30 520h40M130 536h50M250 516h36M360 538h48M470 518h44M560 536h40" stroke="#d6c08c" strokeWidth="8" strokeLinecap="round" />
    {mode === 'deux' ? (
      <>
        <clipPath id="sc-hol-l"><path d="M-900-900H306L298 260 312 300 296 340 310 380 300 900H-900z" /></clipPath>
        <clipPath id="sc-hol-r"><path d="M1500-900H306L298 260 312 300 296 340 310 380 300 900H1500z" /></clipPath>
        <g className="sc-hol-left"><g clipPath="url(#sc-hol-l)">{holoBody(P)}</g></g>
        <g className="sc-hol-right"><g clipPath="url(#sc-hol-r)">{holoBody(P)}</g></g>
      </>
    ) : (
      holoBody(P)
    )}
    <g className="sc-hol-poo" pointerEvents="none">
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} className="sc-hol-ball" cx="548" cy={446 - i * 13} rx={22 - i * 3} ry="8" fill="#fffaf0" stroke="#cdb67e" strokeWidth="3" style={css({ '--d': `${i * 1.2}s` })} />
      ))}
    </g>
    <g className="sc-hol-water" pointerEvents="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} className="sc-hol-drop" r="9" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${-i * 0.35}s`, '--y': `${(i - 2) * 16}px` })} />
      ))}
    </g>
  </g>
);

const CUCUMBER: Schema = {
  title: 'L’aspirateur du lagon',
  draw: seaCucumber,
  parts: [
    { id: 'tentacules', name: 'Les tentacules', x: 66, y: 262, text: 'Autour de la bouche, de petits bras collants ramassent le sable, un peu comme une serpillière.' },
    { id: 'peau', name: 'La peau', x: 210, y: 212, text: 'Elle devient molle ou dure quand elle le veut. Elle contient un produit qui peut irriter : je regarde sans toucher.' },
    { id: 'arbres', name: 'Les poumons à eau', x: 400, y: 206, text: 'Deux grands tubes, avec des branches comme un arbre. Ils prennent l’oxygène dans l’eau.' },
    { id: 'intestin', name: 'L’intestin', x: 176, y: 366, text: 'Un très long tuyau replié. Il garde les débris et les microbes, et laisse passer les grains de sable.' },
    { id: 'derriere', name: 'Le derrière', x: 566, y: 296, text: 'Il sert à deux choses : rejeter le sable propre… et respirer ! L’eau entre et ressort par là.' },
    { id: 'pieds', name: 'Les pieds-ventouses', x: 310, y: 482, text: 'De petits tubes remplis d’eau, comme ceux de l’oursin et de l’étoile de mer. Ce sont ses cousins !' },
  ],
  modes: [
    { id: 'mange', label: 'Elle nettoie', icon: Utensils, water: DAY, text: 'Suis les grains : le sable sale entre par la bouche, traverse l’intestin et ressort propre, en petit tas.' },
    { id: 'respire', label: 'Elle respire', icon: Wind, water: DAY, text: 'Elle ouvre son derrière, aspire de l’eau, la garde un moment, puis la recrache. Bizarre, mais très efficace !' },
    { id: 'deux', label: 'Une devient deux', icon: Scissors, water: DUSK, text: 'Cette espèce peut se couper en deux toute seule ! Chaque moitié refait ce qui lui manque. C’est elle qui décide : moi, je ne la coupe jamais.' },
  ],
};

/* ---------- Calmar de récif ---------- */

const SQUID_ARMS = [-20, -13, -7, 0, 7, 14, 20].map((dy) => ribbon([[176, 296 + dy], [130, 296 + dy * 1.7], [88, 292 + dy * 2.3], [58, 304 + dy * 2.5]], 11, 3));

const squid: Schema['draw'] = (mode, P) => (
  <g className={`sc-cal is-${mode}`}>
    {sand}
    <g className="sc-cal-body">
      <g className="sc-cal-fin">
        <path d="M250 208Q300 134 420 150 540 190 592 296 540 402 420 442 300 458 250 384z" fill="#f5cdb8" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M300 172l14 30M360 156l10 34M420 162l4 34M478 192l-6 30M300 420l14-30M360 436l10-34M420 430l4-34M478 400l-6-30" stroke="#d99a80" strokeWidth="5" strokeLinecap="round" />
      </g>
      {P({ id: 'siphon', children: <path className="sc-cal-pipe" d="M262 372Q226 372 190 396 180 410 192 420 232 424 280 396z" fill="#f0a98c" stroke={INK} strokeWidth="5" strokeLinejoin="round" /> })}
      {P({
        id: 'tentacules',
        children: (
          <>
            {SQUID_ARMS.map((d) => (
              <path key={d} d={d} fill="#e9967a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            ))}
            {[-1, 1].map((s) => (
              <g key={s} className="sc-cal-whip">
                <path d={`M170 ${296 + s * 5}Q110 ${296 + s * 9} 58 ${296 + s * 8}`} fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
                <path d={`M170 ${296 + s * 5}Q110 ${296 + s * 9} 58 ${296 + s * 8}`} fill="none" stroke="#ffd0bd" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="46" cy={296 + s * 9} rx="19" ry="8" fill="#ffd0bd" stroke={INK} strokeWidth="3.5" />
              </g>
            ))}
          </>
        ),
      })}
      <path d="M164 296Q166 244 226 238L262 232V362L226 356Q166 348 164 296z" fill="#e9967a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path className="sc-cal-skin" d="M246 210Q400 176 566 296 400 416 246 382 262 296 246 210z" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      {Array.from({ length: 40 }, (_, i) => ({ x: 262 + ((i * 0.7548777) % 1) * 250, y: ((i * 0.5698403) % 1) * 2 - 1 })).map((s, i) => {
        const h = 84 * (1 - ((s.x - 262) / 320) ** 2);
        const y = 296 + s.y * h;
        return Math.abs(y - 296) > 44 || s.x > 470 ? <circle key={i} className="sc-cal-dot" cx={s.x} cy={y} r={4 + (i % 3)} style={css({ '--d': `${(s.x - 262) / 200}s` })} pointerEvents="none" /> : null;
      })}
      <path d="M272 296Q276 250 330 246 420 250 474 296 420 342 330 346 276 342 272 296z" fill="#ffe9dc" stroke={INK} strokeWidth="4" />
      {P({ id: 'plume', children: (<><path d="M288 262Q400 256 540 294" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M288 262Q400 256 540 294" fill="none" stroke="#bfe6f2" strokeWidth="7" strokeLinecap="round" /></>) })}
      {P({
        id: 'coeurs',
        children: [[336, 292, 13, 0], [372, 284, 10, 0.2], [372, 312, 10, 0.4]].map(([x, y, r, d]) => (
          <circle key={`${x}-${y}`} className="sc-cal-heart" cx={x} cy={y} r={r} fill="#4f86d9" stroke={INK} strokeWidth="3.5" style={css({ '--d': `${d}s` })} />
        )),
      })}
      {P({ id: 'encre', children: <path d="M284 318Q296 302 318 318 330 332 312 338 288 338 284 318z" fill="#1a1626" stroke={INK} strokeWidth="3.5" /> })}
      {P({
        id: 'yeux',
        children: (
          <>
            <circle cx="214" cy="290" r="26" fill="#fff" stroke={INK} strokeWidth="5" />
            <path d="M200 286q14 14 28 0 2 18-14 20-16-2-14-20z" fill={INK} />
            <circle cx="208" cy="282" r="4" fill="#9adbe8" />
          </>
        ),
      })}
    </g>
    <g className="sc-cal-jet" pointerEvents="none">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} className="sc-cal-drop" r="9" fill="#d8f7ff" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${i * 0.12}s`, '--y': `${((i * 13) % 40) - 16}px` })} />
      ))}
    </g>
    <g className="sc-cal-prey" pointerEvents="none">
      <path d="M-20 4Q-10-16 14-8 24-2 18 8L26 16M-20 4L-34-6M-20 4L-36 8M-6 8l-4 10M4 9v10" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-20 4Q-10-16 14-8 24-2 18 8L26 16M-20 4L-34-6M-20 4L-36 8M-6 8l-4 10M4 9v10" fill="none" stroke="#ffb199" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

const SQUID: Schema = {
  title: 'La fusée à dix bras',
  draw: squid,
  parts: [
    { id: 'tentacules', name: 'Les bras', x: 84, y: 214, text: 'Huit bras, et deux longs tentacules qui se détendent comme des élastiques pour attraper les proies.' },
    { id: 'yeux', name: 'Les yeux', x: 204, y: 206, text: 'Ils sont immenses. Il voit très bien, même quand il y a peu de lumière.' },
    { id: 'siphon', name: 'Le siphon', x: 170, y: 456, text: 'Un tuyau qui crache l’eau. Il peut le tourner pour choisir sa direction.' },
    { id: 'coeurs', name: 'Les trois cœurs', x: 418, y: 300, text: 'Un pour le corps, deux pour les branchies. Et son sang est bleu !' },
    { id: 'plume', name: 'La plume', x: 520, y: 252, text: 'Une lame souple et transparente, cachée dans son dos. C’est tout ce qui reste de la coquille de ses ancêtres.' },
    { id: 'encre', name: 'La poche d’encre', x: 302, y: 372, text: 'En cas de danger, il crache un nuage noir et file. Le chasseur attaque l’encre, pas lui.' },
  ],
  modes: [
    { id: 'fusee', label: 'Il fonce', icon: Rocket, water: DAY, text: 'Il se remplit d’eau, puis la crache d’un coup par le siphon : le voilà parti en arrière ! Pour flotter sur place, ses nageoires suffisent.' },
    { id: 'attrape', label: 'Il chasse', icon: Utensils, water: DUSK, text: 'Il approche sans bruit. Clac ! Les deux tentacules partent, attrapent la crevette et la ramènent vers la bouche.' },
    { id: 'parle', label: 'Il parle', icon: MessageCircle, water: DAY, text: 'Sa peau est pleine de petites poches de couleur qui s’ouvrent et se ferment. Il s’en sert pour parler aux autres calmars et pour se cacher.' },
  ],
};

export const SEABED: Record<string, Schema> = { hippocampe: SEAHORSE, 'holothurie-concombre-de-mer': CUCUMBER, calmar: SQUID };
