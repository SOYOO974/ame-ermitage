// Boîte à outils des schémas ajoutés par familles : traits, décors, et mouvements réglables (classes sg-* dans schema.css).
import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { PartBox, Schema, SchemaMode, SchemaPart } from './schemas';

export type Water = [string, string];
export const DAY: Water = ['#7fd6e6', '#1c93b0'];
export const DUSK: Water = ['#5fb9cc', '#14708a'];
export const NIGHT: Water = ['#0b2f52', '#041a30'];
export const SKY: Water = ['#a9def0', '#e6f6fa'];
export const HOT: Water = ['#f2b48c', '#c46a55'];
export const MUD: Water = ['#b9a27a', '#7d6544'];
export const INK = '#06324a';

export const css = (vars: Record<string, string | number>) => vars as CSSProperties;
export const part = (id: string, name: string, x: number, y: number, text: string, danger?: string): SchemaPart => ({ id, name, x, y, text, danger });
export const mode = (id: string, label: string, icon: LucideIcon, water: Water, text: string): SchemaMode => ({ id, label, icon, water, text });

/** Sans zone à toucher. */
export const PLAIN: PartBox = ({ id, children }) => <g key={id}>{children}</g>;
/** N'ouvre que les parties décrites dans le schéma : les autres restent de simples dessins. */
export const only =
  (parts: SchemaPart[], P: PartBox): PartBox =>
  (box) =>
    parts.some((p) => p.id === box.id) ? P(box) : PLAIN(box);

/** Un trait épais cerné d'encre. */
export const limb = (d: string, w: number, color: string) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
/** Une forme pleine cernée d'encre. */
export const shape = (d: string, fill: string, w = 5) => <path d={d} fill={fill} stroke={INK} strokeWidth={w} strokeLinejoin="round" />;

/* ---------- Mouvements ---------- */

interface Move {
  children: ReactNode;
  /** Transformation d'arrivée. */
  m?: string;
  /** Durée, départ décalé, point fixe. */
  t?: number;
  d?: number;
  o?: string;
}
const vars = ({ m, t, d, o }: Omit<Move, 'children'>) => css({ ...(m && { '--m': m }), ...(t && { '--t': `${t}s` }), ...(d && { '--d': `${-d}s` }), ...(o && { '--o': o }) });
/** Va-et-vient continu. */
export const Alt = ({ children, ...v }: Move) => <g className="sg-alt" style={vars(v)}>{children}</g>;
/** Repos, geste, retour au repos. */
export const Act = ({ children, ...v }: Move) => <g className="sg-act" style={vars(v)}>{children}</g>;
/** Apparaît au moment du geste, ou disparaît à ce moment-là. */
export const Show = ({ children, ...v }: Move) => <g className="sg-show" style={vars(v)}>{children}</g>;
export const Hide = ({ children, ...v }: Move) => <g className="sg-hide" style={vars(v)}>{children}</g>;
/** Part de `m`, grandit jusqu'à sa place, puis recommence. */
export const Grow = ({ children, ...v }: Move) => <g className="sg-grow" style={vars(v)}>{children}</g>;
/** Traverse le dessin : départ, milieu, arrivée. */
export const Pass = ({ children, a, b, c, t = 7, d = 0 }: { children: ReactNode; a: string; b: string; c: string; t?: number; d?: number }) => (
  <g className="sg-pass" style={css({ '--a': a, '--b': b, '--c': c, '--t': `${t}s`, '--d': `${-d}s` })}>{children}</g>
);
const at = (x: number, y: number) => `translate(${x}px, ${y}px)`;
/** Un flot de petits points qui suivent le même chemin. */
export const Flow = ({ path, n = 8, r = 6, color = '#fff3b8', t = 5, spread = 20 }: { path: [number, number][]; n?: number; r?: number; color?: string; t?: number; spread?: number }) => (
  <g fill={color} stroke={INK} strokeWidth="2">
    {Array.from({ length: n }, (_, i) => {
      const s = (((i * 37) % 11) / 10 - 0.5) * 2 * spread;
      const [a, b, c] = path;
      return (
        <Pass key={i} a={at(a[0] + s, a[1] + s)} b={at(b[0] + s / 4, b[1] + s / 4)} c={at(c[0] + s, c[1] - s)} t={t} d={(i * t) / n}>
          <circle r={r} />
        </Pass>
      );
    })}
  </g>
);

/* ---------- Décors ---------- */

export const sandAt = (y: number, fill = '#f3e3bb') => <path d={`M-900 ${y}q450 20 900 2 150-14 300 0t300-2q450-18 900 2V1200H-900z`} fill={fill} pointerEvents="none" />;
export const rock = (d: string) => <path d={d} fill="#9c8c76" stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
export const weeds = (xs: number[], y = 506, color = '#4fae6b') => (
  <g stroke={color} strokeWidth="7" strokeLinecap="round" fill="none">
    {xs.map((x) => (
      <path key={x} d={`M${x} ${y}q-8-22 0-44M${x + 12} ${y}q8-20 4-52M${x + 24} ${y}q10-16 8-34`} />
    ))}
  </g>
);
export const sunRays = (
  <g stroke="#fff3b8" strokeWidth="13" strokeLinecap="round" opacity="0.8">
    <path d="M470 20l-46 82M536 44l-56 92M404 6l-36 66" />
  </g>
);
export const stars = (
  <g fill="#fff3b8">
    {[[40, 40], [130, 24], [260, 50], [410, 30], [540, 70], [570, 190], [30, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
  </g>
);
/** Petit poisson, tourné vers la gauche, posé sur l'origine. */
export const minnow = (color = '#dfeaf0', s = 1) => (
  <g transform={`scale(${s})`}>
    <path d="M-34 0Q-8-20 18 0L36-14V14L18 0Q-8 20-34 0z" fill={color} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
    <circle cx="-18" cy="-3" r="3.5" fill={INK} />
  </g>
);
/** Silhouette de gros poisson, tournée vers la gauche. */
export const bigFish = (color = '#0d4a63') => (
  <g fill={color}>
    <path d="M-160 0Q-60-110 90-30L170-90Q150 0 170 90L90 30Q-60 110-160 0z" />
    <circle cx="-96" cy="-14" r="10" fill="#fff" />
  </g>
);
export const urchinet = (
  <g>
    <path d={Array.from({ length: 18 }, (_, i) => `M0 0L${Math.round(46 * Math.cos(i * 0.349))} ${Math.round(46 * Math.sin(i * 0.349))}`).join('')} stroke="#2b1f45" strokeWidth="6" strokeLinecap="round" />
    <circle r="24" fill="#54407a" stroke={INK} strokeWidth="4" />
  </g>
);
export const crablet = (
  <g>
    <path d="M-18 4l-16 12M-16-2l-20 0M18 4l16 12M16-2l20 0M-12-10l-12-14M12-10l12-14" stroke={INK} strokeWidth="6" strokeLinecap="round" />
    <ellipse rx="20" ry="13" fill="#e8823c" stroke={INK} strokeWidth="4" />
    <circle cx="-6" cy="-4" r="3" fill={INK} />
    <circle cx="6" cy="-4" r="3" fill={INK} />
  </g>
);
export const wormlet = limb('M-30 0q8-14 16 0t16 0 16 0', 9, '#e58a6a');
/** Corail branchu, pied sur l'origine. */
export const bush = (color = '#d58ab0', s = 1) => (
  <g transform={`scale(${s})`}>
    {['M0 0V-70M0-40L-44-86V-130M0-54L40-100V-140M0-70L-6-150', 'M-44-100L-74-126M40-112L72-140'].map((d) => (
      <g key={d}>{limb(d, 20, color)}</g>
    ))}
  </g>
);

/** Loupe : un disque sombre cerné de blanc, contenu dessiné autour de l'origine (rayon 60 environ). */
export const loupe = (x: number, y: number, children: ReactNode, s = 1, fill = '#06415c') => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="68" fill={fill} stroke="#fff" strokeWidth="6" />
    {children}
  </g>
);
/** Trait pointillé entre un détail et sa loupe. */
export const link = (d: string) => <path d={d} fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="4 11" strokeLinecap="round" />;
/** Un polype, pied sur l'origine ; `open` : tentacules sortis. */
export const polyp = (color: string, open = true, n = 6) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const a = (-70 + (140 * i) / (n - 1)) * (Math.PI / 180);
      const l = open ? 34 : 9;
      return <g key={i}>{limb(`M${Math.round(Math.sin(a) * 14)} -22L${Math.round(Math.sin(a) * (14 + l))} ${Math.round(-22 - Math.cos(a) * l)}`, 5, color)}</g>;
    })}
    <path d="M-20 24Q-24-22 0-26 24-22 20 24z" fill={color} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    <ellipse cy="-22" rx="9" ry="4" fill="#7a2f2a" />
  </g>
);

export type Draw = Schema['draw'];
