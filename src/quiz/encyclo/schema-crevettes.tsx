// Schémas de la crevette-mante (vue de côté, tête à gauche) et de la crevette boxeuse (vue de dessus, tête en haut).
import type { CSSProperties, ReactNode } from 'react';
import { Egg, Eye, Heart, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import type { PartBox, Schema } from './schemas';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const DUSK: [string, string] = ['#5fb9cc', '#14708a'];
const INK = '#06324a';

/** Un trait épais cerné d'encre : pattes, bras, antennes. */
const limb = (d: string, w: number, color: string) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/* ---------- Crevette-mante ---------- */

const mantis: Schema['draw'] = (mode, P) => (
  <g className={`sc-man is-${mode}`}>
    <path d="M-700 470q350 20 700 4 150-14 300-2t300-4q350-16 700 0v400H-700z" fill="#f3e3bb" pointerEvents="none" />
    <path d="M40 520h40M150 500h30M260 528h44M380 502h36M480 526h40" stroke="#d6c08c" strokeWidth="8" strokeLinecap="round" pointerEvents="none" />
    <g className="sc-man-snail" pointerEvents="none">
      <path d="M4 470Q-14 420 22 392 62 380 82 416 90 450 72 472z" fill="#d79a57" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M70 440Q66 408 38 412 20 424 30 442 46 450 50 434" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    </g>
    <g className="sc-man-shards" fill="#d79a57" stroke={INK} strokeWidth="4" strokeLinejoin="round" pointerEvents="none">
      {[['M20 440l22-14 8 22z', -60, -70], ['M44 430l24-6-4 24z', 20, -110], ['M16 460l24-8 4 18z', -90, 0], ['M50 456l26-6 0 20z', 30, -40]].map(([d, x, y]) => (
        <path key={d} d={d as string} style={css({ '--dx': `${x}px`, '--dy': `${y}px` })} />
      ))}
    </g>
    <g className="sc-man-bubble" pointerEvents="none">
      <circle cx="84" cy="430" r="26" fill="#fff" fillOpacity="0.75" stroke="#fff" strokeWidth="5" />
      <path d="M84 382v-24M118 396l18-18M50 396l-18-18M132 430h24" stroke="#fbd679" strokeWidth="9" strokeLinecap="round" />
    </g>
    <g className="sc-man-body">
      {P({
        id: 'antennes',
        children: (
          <>
            <g className="sc-man-feel">
              {limb('M178 262Q120 236 76 170', 6, '#f2b34a')}
              {limb('M178 268Q110 254 48 218', 6, '#f2b34a')}
            </g>
            <path d="M186 276Q130 270 104 300 126 326 184 306z" fill="#f28a3c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M172 290q-24-6-46 8" fill="none" stroke="#ffe0b0" strokeWidth="4" strokeLinecap="round" />
          </>
        ),
      })}
      <g pointerEvents="none">
        {[260, 296, 332].map((x, i) => (
          <g key={x} className="sc-man-walk" style={css({ '--d': `${-i * 0.3}s` })}>{limb(`M${x} 336L${x - 10} 400 ${x - 22} 466`, 9, '#d9453a')}</g>
        ))}
      </g>
      {P({
        id: 'branchies',
        children: [366, 400, 434, 468].map((x, i) => (
          <g key={x} className="sc-man-paddle" style={css({ transformOrigin: `${x}px 340px`, '--d': `${-i * 0.18}s` })}>
            <path d={`M${x - 14} 334Q${x - 20} 380 ${x - 4} 412 ${x + 18} 400 ${x + 14} 334z`} fill="#f59ab0" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
            <path d={`M${x - 8} 356l16-6M${x - 8} 372l17-6M${x - 6} 388l15-6`} stroke="#b9475f" strokeWidth="4" strokeLinecap="round" />
          </g>
        )),
      })}
      {P({
        id: 'queue',
        children: (
          <>
            <path d="M508 318Q548 356 592 366 604 338 566 304z" fill="#d9453a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M548 344l34 14M556 326l36 14" stroke="#ffd0b8" strokeWidth="4" strokeLinecap="round" />
            <path d="M500 250Q552 244 582 268L596 278 584 288 598 300 582 306 588 322Q548 340 500 332z" fill="#2f8fb0" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
            <path d="M516 270q26-4 48 8M516 292q26-2 48 8M516 312q22 2 42 2" fill="none" stroke="#bfe6f2" strokeWidth="5" strokeLinecap="round" />
          </>
        ),
      })}
      <g pointerEvents="none">
        {Array.from({ length: 6 }, (_, i) => {
          const x = 306 + i * 34;
          return <path key={i} d={`M${x} 236Q${x + 24} 230 ${x + 42} 240V336Q${x + 24} 350 ${x} 344z`} fill={i % 2 ? '#4f9a62' : '#5fae6e'} stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
        })}
        <path d="M340 246v90M374 246v90M408 246v90M442 248v86M476 250v82" stroke="#f28a3c" strokeWidth="4" strokeLinecap="round" />
        <path d="M178 262Q196 224 262 226 306 226 314 240V340Q262 356 206 336 176 312 178 262z" fill="#4f9a62" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {[[232, 252, 9], [262, 246, 7], [288, 262, 9], [292, 300, 7], [276, 322, 6]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#f6f0dc" stroke="#2f5f3c" strokeWidth="4" />)}
      </g>
      {P({
        id: 'yeux',
        children: [['M206 236Q196 212 176 196', 168, 182, 0], ['M236 230Q238 204 240 186', 242, 168, -2.1]].map(([d, x, y, t]) => (
          <g key={d}>
            {limb(d as string, 13, '#7fc4d8')}
            <g className="sc-man-eye" style={css({ transformOrigin: `${x}px ${y}px`, '--d': `${t}s` })}>
              <ellipse cx={x} cy={y} rx="22" ry="28" fill="#b7a3d8" stroke={INK} strokeWidth="5" />
              <path d={`M${(x as number) - 21} ${(y as number) - 4}h42M${(x as number) - 21} ${(y as number) + 5}h42`} stroke={INK} strokeWidth="4" />
              <circle cx={(x as number) - 9} cy={(y as number) - 14} r="4.5" fill={INK} />
              <circle cx={(x as number) - 9} cy={(y as number) + 15} r="4.5" fill={INK} />
            </g>
          </g>
        )),
      })}
      <g className="sc-man-eggs" pointerEvents="none">
        {Array.from({ length: 30 }, (_, i) => {
          const r = 9 * Math.sqrt(i);
          return <circle key={i} cx={128 + Math.cos(i * 2.4) * r} cy={410 + Math.sin(i * 2.4) * r * 0.8} r="9" fill="#f0708a" stroke={INK} strokeWidth="2.5" />;
        })}
        {limb('M206 326Q176 350 162 392', 7, '#f28a3c')}
        {limb('M216 334Q196 384 168 418', 7, '#f28a3c')}
      </g>
      {/* Le bras frappeur : gros segment avec le ressort, puis massue repliée dessous. */}
      <g className="sc-man-arm">
        <g className="sc-man-club">
          {P({
            id: 'massue',
            children: (
              <>
                <path d="M164 366Q182 392 238 394 258 392 256 376 246 362 186 350z" fill="#f28a3c" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
                <path d="M226 366Q262 356 274 380 276 408 248 412 222 408 218 388z" fill="#d9453a" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
                <path d="M238 376q12-6 20 4" fill="none" stroke="#ffd0b8" strokeWidth="6" strokeLinecap="round" />
              </>
            ),
          })}
        </g>
        {P({
          id: 'ressort',
          children: (
            <>
              <path d="M262 304Q276 330 250 346 206 362 166 372 148 370 148 354 158 330 206 310 240 296 262 304z" fill="#3f8f86" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
              <path className="sc-man-spring" d="M170 348l12-12 10 16 12-20 12 16 12-20 12 14" fill="none" stroke="#fbd679" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ),
        })}
      </g>
    </g>
  </g>
);

const MANTIS: Schema = {
  title: 'La championne du coup de poing',
  draw: mantis,
  parts: [
    { id: 'yeux', name: 'Les yeux', x: 292, y: 146, text: 'Nos yeux ont trois sortes de capteurs pour les couleurs. Les siens en ont au moins douze ! Ils voient même les ultraviolets.' },
    { id: 'antennes', name: 'Les antennes', x: 72, y: 288, text: 'Elles sentent les odeurs dans l’eau. Les deux palettes orange l’aident à se diriger quand elle nage.' },
    { id: 'ressort', name: 'Le ressort', x: 112, y: 342, text: 'Ici, une pièce dure se plie comme un ressort et se bloque. Quand elle se débloque, toute la force part d’un coup.' },
    {
      id: 'massue',
      name: 'La massue',
      x: 218,
      y: 432,
      text: 'Repliée sous le bras, elle est très dure. Elle peut frapper à la vitesse d’une voiture, jusqu’à 80 km/h !',
      danger: 'Elle peut blesser un doigt. On ne met jamais la main dans un trou du récif.',
    },
    { id: 'branchies', name: 'Les pattes qui respirent', x: 418, y: 444, text: 'Elles battent sous son ventre pour nager. Elles portent aussi ses branchies, qui prennent l’oxygène de l’eau.' },
    { id: 'queue', name: 'La queue', x: 556, y: 222, text: 'Épaisse et bordée de pointes. Elle s’en sert comme d’un bouclier quand une autre crevette-mante l’attaque.' },
  ],
  modes: [
    { id: 'frappe', label: 'Elle frappe', icon: Zap, water: DAY, text: 'Paf ! Le coup est si rapide qu’une bulle se forme dans l’eau. En éclatant, la bulle frappe une deuxième fois. La coquille se casse.' },
    { id: 'regarde', label: 'Elle regarde', icon: Eye, water: DUSK, text: 'Chaque œil bouge de son côté. Elle surveille l’entrée de son terrier et repère ses proies.' },
    { id: 'oeufs', label: 'Les œufs', icon: Egg, water: DAY, text: 'La femelle porte ses œufs devant elle, avec ses petites pattes. Elle les tourne et les nettoie, bien à l’abri dans son terrier.' },
  ],
};

/* ---------- Crevette boxeuse ---------- */

const PLAIN: PartBox = ({ id, children }) => <g key={id}>{children}</g>;
const flip = (s: number) => (s ? 'translate(600 0) scale(-1 1)' : undefined);
/** Un bras rayé rouge et blanc. */
const striped = (d: string, w: number) => (
  <>
    {limb(d, w, '#fff')}
    <path d={d} fill="none" stroke="#d3302f" strokeWidth={w} strokeDasharray="22 26" strokeDashoffset="-14" strokeLinejoin="round" />
  </>
);
const bigClaw = (
  <>
    {striped('M262 288L176 280 132 196', 17)}
    <path d="M112 200Q92 142 116 92 126 68 136 84L138 132 150 92Q162 76 168 94 176 150 154 198 134 214 112 200z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M108 160Q132 172 164 158L160 184Q134 196 112 186z" fill="#d3302f" />
    <path d="M108 118L104 140 138 142 138 126zM144 118L142 142 168 138 169 118z" fill="#d3302f" />
  </>
);

const boxer = (P: PartBox, children?: ReactNode) => (
  <>
    {P({
      id: 'antennes',
      children: [0, 1].map((s) => (
        <g key={s} transform={flip(s)}>
          <g className="sc-box2-feel" style={css({ '--d': `${-s * 0.9}s` })}>
            {limb('M288 206Q250 110 180 40 110-20 20-30', 5, '#fff')}
            {limb('M284 210Q200 150 90 236 30 290-10 380', 5, '#fff')}
          </g>
        </g>
      )),
    })}
    {P({
      id: 'pattes',
      children: [0, 1].map((s) => (
        <g key={s} transform={flip(s)}>
          {limb('M268 316L196 340 150 430', 7, '#fff')}
          {limb('M272 330L214 376 188 470', 7, '#fff')}
        </g>
      )),
    })}
    {P({
      id: 'pinces',
      children: [0, 1].map((s) => (
        <g key={s} transform={flip(s)}>
          <g className={`sc-box2-arm${s ? ' is-lost' : ''}`} style={css({ '--d': `${-s * 1.2}s` })}>{bigClaw}</g>
        </g>
      )),
    })}
    {children}
    {P({
      id: 'petites',
      children: [0, 1].map((s) => (
        <g key={s} transform={flip(s)}>
          <g className="sc-box2-pick" style={css({ '--d': `${-s * 0.35}s` })}>
            {limb('M284 236L248 196 262 146', 7, '#fff')}
            <path d="M256 150l0-22M268 148l6-20" stroke={INK} strokeWidth="11" strokeLinecap="round" />
            <path d="M256 150l0-22M268 148l6-20" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )),
    })}
    {P({
      id: 'queue',
      children: (
        <>
          <path d="M282 462Q244 480 232 522 258 534 288 500zM318 462Q356 480 368 522 342 534 312 500z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M282 456H318L322 516Q300 540 278 516z" fill="#d3302f" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        </>
      ),
    })}
    {P({
      id: 'rayures',
      children: (
        <>
          {Array.from({ length: 5 }, (_, i) => {
            const w = 36 - i * 3.5;
            const y = 338 + i * 25;
            return <path key={i} d={`M${300 - w} ${y}Q300 ${y - 10} ${300 + w} ${y}L${300 + w - 3} ${y + 28}Q300 ${y + 38} ${300 - w + 3} ${y + 28}z`} fill={i % 2 ? '#fff' : '#d3302f'} stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
          })}
          <path d="M300 178Q312 206 334 222 348 272 338 336 300 354 262 336 252 272 266 222 288 206 300 178z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M260 246Q300 262 340 246L344 282Q300 298 256 282z" fill="#d3302f" />
          <path d="M260 316Q300 330 340 316L338 336Q300 352 262 336z" fill="#d3302f" />
          <path d="M280 228l-6-12M320 228l6-12M276 300l-8-10M324 300l8-10M300 236v-12M300 306v-12M288 384l-4-10M312 384l4-10M290 434l-4-10M310 434l4-10" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        </>
      ),
    })}
    {[270, 330].map((x) => (
      <g key={x} pointerEvents="none">
        <circle cx={x} cy="214" r="11" fill={INK} stroke="#fff" strokeWidth="3.5" />
        <circle cx={x - 3} cy="210" r="3" fill="#fff" />
      </g>
    ))}
  </>
);

const boxerDraw: Schema['draw'] = (mode, P) => (
  <g className={`sc-box2 is-${mode}`}>
    <rect x="-900" y="-900" width="2400" height="2400" fill="#8f7d66" opacity="0.55" pointerEvents="none" />
    <path d="M-900-900H-60Q-10 100 30 260T-20 620V1500H-900zM1500-900H660Q610 100 570 260T620 620V1500H1500z" fill="#6f604e" pointerEvents="none" />
    <g className="sc-box2-mate" pointerEvents="none">{boxer(PLAIN)}</g>
    <g className="sc-box2-body">
      {boxer(
        P,
        <g className="sc-box2-bud" pointerEvents="none">
          <g transform="translate(338 288) scale(0.42) translate(-338 -288)">
            <g transform="translate(600 0) scale(-1 1)">{bigClaw}</g>
          </g>
        </g>,
      )}
    </g>
    <g className="sc-box2-fish" pointerEvents="none">
      <g transform="translate(58 26) scale(0.8)">
      <path d="M392 74Q440 36 470 30 456 74 470 122 436 112 392 84z" fill="#f2b632" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M176 82Q214 22 300 24 372 30 400 78 366 132 296 134 212 134 176 82z" fill="#fbd679" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M250 32Q262 78 246 126M296 26Q310 78 296 132" fill="none" stroke="#3f7fb0" strokeWidth="12" />
      <circle cx="214" cy="70" r="11" fill={INK} stroke="#fff" strokeWidth="4" />
      {[[262, 116, 0], [330, 118, 1.6], [280, 104, 3.2]].map(([x, y, d]) => (
        <circle key={x} className="sc-box2-bug" cx={x} cy={y} r="8" fill="#6b4a12" stroke={INK} strokeWidth="2.5" style={css({ '--d': `${d}s`, '--x': `${300 - x}px`, '--y': `${206 - y}px` })} />
      ))}
      </g>
    </g>
  </g>
);

const BOXER: Schema = {
  title: 'La nettoyeuse aux longs bras',
  draw: boxerDraw,
  parts: [
    { id: 'antennes', name: 'Les antennes', x: 62, y: 262, text: 'Blanches et plus longues que son corps. Elle les agite pour dire aux poissons : « Ici, on nettoie ! »' },
    { id: 'pinces', name: 'Les grandes pinces', x: 136, y: 234, text: 'Levées comme des gants de boxe. Elles servent surtout à défendre son coin contre les autres crevettes.' },
    { id: 'petites', name: 'Les petites pinces', x: 216, y: 176, text: 'Elle a trois paires de pinces ! Les deux petites paires, fines comme des pinces à épiler, font le nettoyage. On en voit une ici.' },
    { id: 'rayures', name: 'Les rayures', x: 300, y: 284, text: 'Rouges et blanches, elles se voient de loin. De petites pointes couvrent aussi son corps.' },
    { id: 'pattes', name: 'Les pattes', x: 438, y: 408, text: 'Fines et presque transparentes. Elle marche sur la roche, souvent la tête en bas, au plafond de sa grotte.' },
    { id: 'queue', name: 'La queue', x: 300, y: 512, text: 'Un éventail. Elle le replie d’un coup sec pour filer en arrière.' },
  ],
  modes: [
    { id: 'nettoie', label: 'Elle nettoie', icon: Sparkles, water: DAY, text: 'Un poisson s’arrête et se laisse faire. Elle enlève ses parasites et sa peau abîmée, puis les mange. Tout le monde y gagne !' },
    { id: 'couple', label: 'À deux', icon: Heart, water: DUSK, text: 'Elle vit souvent en couple, au même endroit, pendant des mois. La femelle est en général un peu plus grande que le mâle.' },
    { id: 'pince', label: 'Un danger\u00a0!', icon: ShieldAlert, water: DUSK, text: 'Si on l’attrape par une pince, elle la lâche et se sauve. Une nouvelle pince repousse ensuite, d’abord toute petite.' },
  ],
};

export const SHRIMPS: Record<string, Schema> = { squille: MANTIS, 'crevette-boxeuse': BOXER };
