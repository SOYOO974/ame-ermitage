// Schémas à toucher de l'encyclopédie : un dessin en coupe, des parties qui s'expliquent, trois situations qui l'animent.
// Dessins simplifiés, textes à faire relire (Mme Pavion, Nicolas, puis RNMR) avant diffusion.
// Poissons classiques : un dessin commun, dans schema-poisson.tsx.
// Poisson-pierre, murènes, chirurgiens : schema-particuliers.tsx. Poisson-lion, ballon, porc-épic, coffre : schema-defenses.tsx.
// Zourite, tortues, étoiles de mer : schema-invites.tsx. Cône, physalie, anémone, raies : schema-piquants.tsx.
// Dauphins, baleine à bosse, cachalot : schema-geants.tsx. Hippocampe, holothurie, calmar : schema-fond.tsx. Crabes, langouste : schema-crustaces.tsx.
// Triton, lambis, porcelaine : schema-coquillages.tsx. Crevette-mante, crevette boxeuse : schema-crevettes.tsx. Oiseaux : schema-oiseaux.tsx.
// Autres poissons : schema-poissons-plus.tsx. Autres coraux, éponges : schema-coraux.tsx. Plantes et algues : schema-plantes.tsx.
// Requins, raie manta, poissons du large : schema-large.tsx (même moteur que schema-poissons-plus.tsx).
// Petits animaux du fond, sable, vase, débris : schema-petits.tsx (outils communs dans schema-outils.tsx).
// Ajouter un schéma : une entrée dans SCHEMAS. Le cadre du dessin est toujours 600 × 560.
import type { CSSProperties, ReactNode } from 'react';
import { Moon, Sun, Thermometer, TriangleAlert, Utensils, Waves, type LucideIcon } from 'lucide-react';
import { CORALS } from './schema-coraux';
import { BIG_SHELLS } from './schema-coquillages';
import { BIRDS } from './schema-oiseaux';
import { MORE_FISH } from './schema-poissons-plus';
import { SHRIMPS } from './schema-crevettes';
import { CRUSTACEANS } from './schema-crustaces';
import { DEFENSE_FISH } from './schema-defenses';
import { SEABED } from './schema-fond';
import { GIANTS } from './schema-geants';
import { OFFSHORE } from './schema-large';
import { OTHER_ANIMALS } from './schema-invites';
import { SPECIAL_FISH } from './schema-particuliers';
import { STINGERS } from './schema-piquants';
import { SMALL_LIFE } from './schema-petits';
import { PLANTS } from './schema-plantes';
import { TYPE_FISH } from './schema-poisson';

export interface SchemaPart {
  id: string;
  name: string;
  text: string;
  /** Affiché en rouge : ce qui peut blesser. */
  danger?: string;
  /** Place du numéro sur le dessin. */
  x: number;
  y: number;
}
export interface SchemaMode {
  id: string;
  label: string;
  icon: LucideIcon;
  text: string;
  /** Couleurs de l'eau, du haut vers le bas. */
  water: [string, string];
}
/** Enveloppe d'une partie touchable du dessin. */
export type PartBox = (props: { id: string; children: ReactNode }) => ReactNode;
export interface Schema {
  title: string;
  parts: SchemaPart[];
  modes: [SchemaMode, SchemaMode, SchemaMode];
  draw: (mode: string, P: PartBox) => ReactNode;
}

const css = (vars: Record<string, string | number>) => vars as CSSProperties;
const DAY: [string, string] = ['#7fd6e6', '#1c93b0'];
const NIGHT: [string, string] = ['#0b2f52', '#041a30'];

/* ---------- Corail : un polype coupé en deux ---------- */

const TENTACLES = [-74, -50, -26, 26, 50, 74].map((a, i) => ({ a, x: 300 + [-84, -66, -42, 42, 66, 84][i], y: 236 + [8, 0, -4, -4, 0, 8][i] }));
/** Micro-algues logées dans la paroi du corps : à gauche et à droite de l'estomac. */
const ALGAE = Array.from({ length: 36 }, (_, i) => {
  const left = i % 2 === 0;
  const row = Math.floor(i / 2);
  const x = (left ? 222 : 352) + ((row * 17) % 27);
  return { x, y: 254 + row * 9.6, dx: (left ? -1 : 1) * (90 + ((i * 31) % 90)), dy: -90 - ((i * 47) % 150), d: ((i * 7) % 20) / 10 };
});

const polyp: Schema['draw'] = (mode, P) => (
  <g className={`sc-polyp is-${mode}`}>
    <g className="sc-sun" stroke="#fff3b8" strokeWidth="12" strokeLinecap="round" opacity="0.75">
      <path d="M470 40l-50 86M530 60l-56 96M410 24l-40 70" />
    </g>
    {/* Voisins : le corail est une colonie */}
    {[70, 530].map((x) => (
      <g key={x} className="sc-body" opacity="0.6">
        <path d={`M${x - 38} 420v-66q0-26 38-26t38 26v66z`} />
        <path d={`M${x - 24} 334l-14-24M${x} 328v-28M${x + 24} 334l14-24`} fill="none" strokeWidth="11" strokeLinecap="round" className="sc-body-line" />
      </g>
    ))}
    {P({
      id: 'squelette',
      children: (
        <>
          <path d="M-700 420q350-40 700-8 90-26 150-8 20-60 40-62 16 0 18 40v60h184v-60q2-40 18-40 20 2 40 62 60-18 150 8 350-32 700 8v148H-700z" fill="#fbf6e9" stroke="#c9bda0" strokeWidth="4" />
          <path d="M40 470h50M130 500h60M240 476h44M330 510h60M430 474h50M520 512h46M60 532h40M280 540h50M470 538h40" stroke="#d9cdb0" strokeWidth="6" strokeLinecap="round" />
        </>
      ),
    })}
    {P({
      id: 'tentacules',
      children: TENTACLES.map((t, i) => (
        <g key={t.a} transform={`translate(${t.x} ${t.y})`}>
          <g className="sc-tentacle" style={css({ '--a': `${t.a}deg`, '--d': `${-i * 0.6}s` })}>
            <path d="M0 0q-9-50 0-126" className="sc-body-line" strokeWidth="21" strokeLinecap="round" fill="none" />
            <circle cx="0" cy="-128" r="13" className="sc-tip" />
            <g className="sc-algae-dot">
              <circle cx="-3" cy="-34" r="4.5" />
              <circle cx="-3" cy="-62" r="4.5" />
              <circle cx="-2" cy="-90" r="4.5" />
            </g>
          </g>
        </g>
      )),
    })}
    <path d="M212 440V262q0-34 60-34h56q60 0 60 34v178z" className="sc-body" />
    {P({
      id: 'estomac',
      children: <path d="M284 240q-4 34-22 56-10 14-10 60v52q0 16 16 16h64q16 0 16-16v-52q0-46-10-60-18-22-22-56z" fill="#f6b3a2" stroke="#d9806d" strokeWidth="4" />,
    })}
    {P({
      id: 'bouche',
      children: (
        <>
          <ellipse cx="300" cy="230" rx="44" ry="17" fill="#f08f7c" />
          <ellipse cx="300" cy="230" rx="25" ry="8" fill="#7a2f2a" />
        </>
      ),
    })}
    {P({
      id: 'algues',
      children: (
        <>
          <path d="M214 256h34v170h-34zM352 256h34v170h-34z" fill="transparent" />
          {ALGAE.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r="5.6" className="sc-algae" style={css({ '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, '--d': `${s.d}s` })} />
          ))}
        </>
      ),
    })}
    <g className="sc-night" fill="#ffd9a0">
      {[[96, 150, 0], [180, 70, 1.4], [440, 90, 2.6], [510, 180, 3.4], [330, 50, 0.7]].map(([x, y, d]) => (
        <g key={x} className="sc-plankton" style={css({ '--dx': `${300 - x}px`, '--dy': `${226 - y}px`, '--d': `${-d}s` })}>
          <ellipse cx={x} cy={y} rx="9" ry="6" />
          <path d={`M${x + 7} ${y}l11-6M${x + 7} ${y}l11 6`} stroke="#ffd9a0" strokeWidth="2.5" />
        </g>
      ))}
    </g>
    {/* Où se trouve ce polype sur le corail */}
    <g transform="translate(74 82)">
      <circle r="58" fill="#06415c" stroke="#fff" strokeWidth="5" />
      <path d="M0 48V8M0 24l-24-24v-22M0 12l24-20v-24M-24 0l-16-10M24-8l15-8M0 8v-46" stroke="#e39a55" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="24" cy="-32" r="10" fill="none" stroke="#fbd679" strokeWidth="5" />
    </g>
    <path d="M134 92q74 4 112 58" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="4 11" strokeLinecap="round" />
  </g>
);

/* ---------- Poisson-perroquet : l'usine à sable ---------- */

const parrot: Schema['draw'] = (mode, P) => (
  <g className={`sc-parrot is-${mode}`}>
    <path d="M-700 500q350 24 700 6 150-18 300-4t300-6q350-20 700 0v64H-700z" fill="#f3e3bb" />
    <g className="sc-rock">
      <path d="M-700 300q350-40 700 30 50-16 72 22 20 40 6 76t22 96H-700z" fill="#b9a68c" />
      <path d="M4 330q8-20 0-34M20 326q10-18 4-36M38 328q12-14 10-32M54 338q14-10 16-26M68 354q16-6 20-20" stroke="#3f9a5c" strokeWidth="8" strokeLinecap="round" fill="none" />
    </g>
    <g className="sc-fish">
      <path d="M478 262q50-60 96-70-22 66-22 96t22 98q-50-14-96-74z" fill="#e8698d" />
      <path d="M210 180q120-66 262 40l14 34-276-40z" fill="#e8698d" />
      <path d="M300 392q80 38 168-50l-24-20-150 40z" fill="#e8698d" />
      {P({
        id: 'ecailles',
        children: (
          <>
            <path d="M104 268q40-94 170-100 130-2 222 92 10 26 0 50-86 98-216 96-112-2-168-92z" fill="#1fa7a0" />
            <path d="M250 196q18 12 0 24M290 190q18 12 0 24M330 192q18 12 0 24M370 204q18 12 0 24M410 224q18 12 0 24M270 222q18 12 0 24M310 220q18 12 0 24M350 226q18 12 0 24M390 240q18 12 0 24M430 254q18 12 0 24" fill="none" stroke="#f7b7c9" strokeWidth="5" strokeLinecap="round" />
          </>
        ),
      })}
      {/* Fenêtre ouverte sur l'intérieur du corps */}
      <path d="M128 300q60-14 120-8 100 4 178 8 6 40-54 66-60 22-120 12-84-14-124-78z" fill="#ffe9dc" stroke="#0d7772" strokeWidth="4" />
      {P({
        id: 'intestin',
        children: (
          <path d="M228 326h112q34 0 34-14t-22-10h-70q-26 0-26 26t30 24h60q24 0 34 22l8 32" fill="none" stroke="#f0998a" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        ),
      })}
      {P({
        id: 'gorge',
        children: (
          <>
            <path d="M122 306q40 0 66 14" fill="none" stroke="#f0998a" strokeWidth="15" strokeLinecap="round" />
            <path d="M176 296h52v14l-9 8-9-8-9 8-9-8-9 8-7-8z" fill="#fff" stroke="#8a7a66" strokeWidth="3.5" className="sc-mill-up" />
            <path d="M176 350h52v-14l-9-8-9 8-9-8-9 8-9-8-7 8z" fill="#fff" stroke="#8a7a66" strokeWidth="3.5" className="sc-mill-down" />
          </>
        ),
      })}
      {P({
        id: 'bec',
        children: (
          <>
            <path d="M128 262q-44 0-52 36 24 8 50 0z" fill="#fdf7e6" stroke="#8a7a66" strokeWidth="4" />
            <path d="M80 304q24 6 48 0l6 30q-44 4-54-30z" fill="#fdf7e6" stroke="#8a7a66" strokeWidth="4" className="sc-jaw" />
          </>
        ),
      })}
      <circle cx="188" cy="238" r="18" fill="#fbd679" />
      <circle cx="188" cy="238" r="9" fill="#06324a" />
      {P({
        id: 'nageoires',
        children: <path d="M262 262q60-26 104 12-34 32-94 14z" fill="#f58fab" stroke="#c2476c" strokeWidth="4" className="sc-fin" />,
      })}
    </g>
    {P({
      id: 'sable',
      children: (
        <>
          <path d="M320 506q58-50 116-2z" fill="#fffaf0" stroke="#d9c9a0" strokeWidth="3" />
          <g className="sc-sand" fill="#fffaf0">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={376 + ((i * 13) % 26) - 10} cy="412" r="4.5" style={css({ '--d': `${i * 0.35}s` })} />
            ))}
          </g>
        </>
      ),
    })}
    <g className="sc-morsel">
      <path d="M-13-9l12-7 14 7 2 14-14 9-15-7z" fill="#e6d8bd" stroke="#8a7a66" strokeWidth="3" />
      <path d="M-6-14q-2-8 2-13M4-14q4-6 2-12" stroke="#3f9a5c" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </g>
    <g className="sc-cocoon">
      <ellipse cx="318" cy="290" rx="286" ry="164" fill="#d9f6ff" fillOpacity="0.17" stroke="#e8fbff" strokeOpacity="0.75" strokeWidth="5" />
      <path d="M110 204q60-54 150-62" stroke="#fff" strokeOpacity="0.7" strokeWidth="9" strokeLinecap="round" fill="none" />
    </g>
  </g>
);

/* ---------- Oursin diadème coupé en deux ---------- */

/** Piquants : angle depuis le haut. En bas, ils sont courts : l'oursin marche dessus. */
const SPINES = Array.from({ length: 31 }, (_, i) => {
  const a = -132 + i * 8.8;
  const r = (a * Math.PI) / 180;
  return { a, x: 300 + Math.sin(r) * 112, y: 330 - Math.cos(r) * 88, len: Math.abs(a) > 112 ? 76 : 150 + ((i * 37) % 34) };
});
const FEET = [-1, 1].flatMap((s) => [0, 1, 2].map((i) => ({ s, x: 300 + s * (62 + i * 17), y: 402 - i * 12, h: 62 + i * 12 })));

const urchin: Schema['draw'] = (mode, P) => (
  <g className={`sc-urchin is-${mode}`}>
    <g className="sc-shadow" fill="#031c2b">
      <path d="M150 40q80-52 190 0l54-30-14 40 14 40-54-30q-110 52-190-20z" />
    </g>
    <path d="M-700 478h2000v82H-700z" fill="#8f7d66" />
    <g className="sc-floor">
      {Array.from({ length: 52 }, (_, i) => i * 50 - 700).map((x) => (
        <path key={x} d={`M${x + 10} 482q-6-14 0-26M${x + 24} 482q6-12 2-30M${x + 36} 482q8-10 6-20`} stroke="#4fae6b" strokeWidth="6" strokeLinecap="round" fill="none" />
      ))}
    </g>
    {P({
      id: 'piquants',
      children: SPINES.map((s) => (
        <g key={s.a} transform={`translate(${s.x} ${s.y})`}>
          <path className="sc-spine" d={`M-4.5 0L0 ${-s.len}L4.5 0z`} style={css({ '--a': `${s.a}deg`, '--b': `${s.a * (Math.abs(s.a) > 112 ? 1 : 0.42)}deg` })} />
        </g>
      )),
    })}
    {P({
      id: 'pieds',
      children: FEET.map((f, i) => (
        <g key={i} className="sc-foot" style={css({ '--d': `${-i * 0.35}s` })}>
          <path d={`M${f.x} ${f.y}q${f.s * 20} ${f.h / 2} ${f.s * 6} ${f.h}`} fill="none" stroke="#ff9f7a" strokeWidth="8" strokeLinecap="round" />
          <ellipse cx={f.x + f.s * 6} cy={f.y + f.h + 2} rx="11" ry="5.5" fill="#ffc4a8" />
        </g>
      )),
    })}
    {P({
      id: 'coquille',
      children: <path fillRule="evenodd" d="M180 334q0-100 120-100t120 100q0 82-78 90h-84q-78-8-78-90zM198 334q0 66 66 72h72q66-6 66-72 0-82-102-82t-102 82z" fill="#54407a" stroke="#1f1633" strokeWidth="4" />,
    })}
    <path d="M198 334q0 66 66 72h72q66-6 66-72 0-82-102-82t-102 82z" fill="#ffeadb" />
    {P({
      id: 'intestin',
      children: <path d="M300 368C300 336 216 366 216 328S270 302 300 318 384 330 384 294 300 292 300 248" fill="none" stroke="#7fbf6a" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />,
    })}
    {P({
      id: 'derriere',
      children: (
        <>
          <ellipse cx="300" cy="232" rx="25" ry="15" fill="#2b1f45" />
          <ellipse cx="300" cy="226" rx="13" ry="7" fill="#ff8a3c" />
        </>
      ),
    })}
    {P({
      id: 'dents',
      children: (
        <g className="sc-lantern">
          <path d="M262 366q38-20 76 0l-18 48h-40z" fill="#f1e2c2" stroke="#8a7a66" strokeWidth="4" />
          <path d="M282 372l8 42M300 366v48M318 372l-8 42" stroke="#8a7a66" strokeWidth="3" />
          <path d="M280 414l8 26 8-26zM292 414l8 32 8-32zM304 414l8 26 8-26z" fill="#fff" stroke="#8a7a66" strokeWidth="3" strokeLinejoin="round" />
        </g>
      ),
    })}
    <g className="sc-hole" fill="#6f604e">
      <path className="sc-hole-l" d="M-700 560V170q350-60 690-20 70-10 92 60t10 130q-8 90 40 142l-10 78z" />
      <path className="sc-hole-r" d="M1300 560V150q-350-60-690-20-84 0-96 80t-4 130q10 90-42 142l10 78z" />
    </g>
  </g>
);

export const SCHEMAS: Record<string, Schema> = {
  ...TYPE_FISH,
  ...SPECIAL_FISH,
  ...DEFENSE_FISH,
  ...OTHER_ANIMALS,
  ...STINGERS,
  ...GIANTS,
  ...SEABED,
  ...CRUSTACEANS,
  ...BIG_SHELLS,
  ...SHRIMPS,
  ...BIRDS,
  ...MORE_FISH,
  ...CORALS,
  ...PLANTS,
  ...SMALL_LIFE,
  ...OFFSHORE,
  'corail-dur-acropora': {
    title: 'Un corail, vu de tout près',
    draw: polyp,
    parts: [
      { id: 'tentacules', name: 'Les tentacules', x: 178, y: 196, text: 'De petits bras qui piquent. Ils attrapent des animaux minuscules et les amènent à la bouche.' },
      { id: 'bouche', name: 'La bouche', x: 300, y: 190, text: 'La nourriture entre par là. Les déchets ressortent par le même trou !' },
      { id: 'algues', name: 'Les micro-algues', x: 402, y: 316, text: 'Ces points bruns vivent dans le corps du corail. Avec la lumière, elles fabriquent du sucre et le partagent. Elles lui donnent aussi sa couleur.' },
      { id: 'estomac', name: 'L’estomac', x: 300, y: 356, text: 'Ici, le petit animal digère son repas. Cet animal s’appelle un polype.' },
      { id: 'squelette', name: 'Le squelette', x: 300, y: 496, text: 'Le polype fabrique du calcaire, dur comme la pierre. Des milliers de polypes réunis construisent le récif.' },
    ],
    modes: [
      { id: 'jour', label: 'Le jour', icon: Sun, water: DAY, text: 'Le soleil brille : les micro-algues fabriquent du sucre. C’est la plus grande partie du repas du corail.' },
      { id: 'nuit', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Les tentacules s’étirent : le corail chasse les animaux minuscules qui passent.' },
      { id: 'chaud', label: 'Eau trop chaude', icon: Thermometer, water: ['#f2b48c', '#c46a55'], text: 'Le corail perd ses micro-algues et devient blanc. Il est encore vivant, mais il a faim. Si l’eau refroidit vite, il peut guérir. Sinon, il meurt.' },
    ],
  },
  'poisson-perroquet': {
    title: 'L’usine à sable',
    draw: parrot,
    parts: [
      { id: 'bec', name: 'Le bec', x: 64, y: 262, text: 'Ses dents sont soudées et forment un bec. Il racle les algues sur la roche et le corail mort.' },
      { id: 'gorge', name: 'Les dents de la gorge', x: 202, y: 382, text: 'Il a d’autres dents au fond de la gorge ! Elles écrasent la roche comme un moulin.' },
      { id: 'intestin', name: 'L’intestin', x: 318, y: 326, text: 'Il digère les algues. La roche écrasée, elle, ne se digère pas : elle continue son chemin.' },
      { id: 'sable', name: 'Le sable', x: 424, y: 468, text: 'La roche en poudre ressort par-derrière. Une partie du sable blanc du lagon vient de là !' },
      { id: 'nageoires', name: 'Les nageoires de côté', x: 366, y: 252, text: 'Il nage en battant de ces nageoires, comme avec des rames. Sa queue sert pour aller vite.' },
      { id: 'ecailles', name: 'Les couleurs', x: 300, y: 146, text: 'Elles changent quand il grandit. Chez beaucoup de poissons-perroquets, une femelle peut devenir un mâle.' },
    ],
    modes: [
      { id: 'nage', label: 'Il nage', icon: Waves, water: DAY, text: 'Le jour, il se promène sur le récif et cherche des algues.' },
      { id: 'mange', label: 'Il mange', icon: Utensils, water: DAY, text: 'Suis le morceau de roche : le bec le croque, la gorge l’écrase, l’intestin garde les algues, et il ressort en sable.' },
      { id: 'dort', label: 'Il dort', icon: Moon, water: NIGHT, text: 'La nuit, certains s’enveloppent dans une bulle de bave pour se protéger. Ils dorment les yeux ouverts : ils n’ont pas de paupières.' },
    ],
  },
  'oursin-diademe': {
    title: 'Dans le ventre de l’oursin',
    draw: urchin,
    parts: [
      { id: 'piquants', name: 'Les piquants', x: 134, y: 178, text: 'Longs et creux, ils bougent dans tous les sens pour le défendre.', danger: 'Ils se cassent dans la peau et contiennent du venin. On ne touche pas !' },
      { id: 'derriere', name: 'Son derrière', x: 300, y: 184, text: 'Il est tout en haut, à l’opposé de la bouche ! Ses crottes sortent par le dessus.' },
      { id: 'coquille', name: 'La coquille', x: 436, y: 306, text: 'Elle est faite de plaques dures, comme un puzzle. Elle protège tout l’intérieur.' },
      { id: 'intestin', name: 'L’intestin', x: 226, y: 296, text: 'Un long tuyau qui fait le tour du corps et digère les algues.' },
      { id: 'dents', name: 'Les cinq dents', x: 300, y: 390, text: 'La bouche est dessous. Ses cinq dents se ferment comme une pince et raclent la roche.' },
      { id: 'pieds', name: 'Les pieds-ventouses', x: 406, y: 446, text: 'De petits tubes remplis d’eau, avec une ventouse au bout. Ils servent à s’accrocher et à avancer.' },
    ],
    modes: [
      { id: 'jour', label: 'Le jour', icon: Sun, water: DAY, text: 'Il se cache dans un trou du récif, à l’abri des poissons qui le mangent.' },
      { id: 'nuit', label: 'La nuit', icon: Moon, water: NIGHT, text: 'Il sort et avance en broutant les algues. Ce travail laisse de la place aux coraux.' },
      { id: 'ombre', label: 'Une ombre !', icon: TriangleAlert, water: ['#5fb9cc', '#14708a'], text: 'Il n’a pas de vrais yeux, mais sa peau sent la lumière. Quand une ombre passe, il pointe ses piquants vers elle.' },
    ],
  },
};
