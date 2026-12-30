// Schéma « poisson type » : un seul dessin et un seul texte, aux couleurs de chaque espèce.
// Réservé aux poissons ovales classiques. Murènes, poisson-pierre, chirurgiens : schema-particuliers.tsx.
// Textes à faire relire (Mme Pavion, Nicolas, puis RNMR) avant diffusion.
import type { CSSProperties, ReactNode } from 'react';
import { TriangleAlert, Waves, Wind } from 'lucide-react';
import type { Schema } from './schemas';

interface Look {
  body: string;
  fin: string;
  tail?: string;
  /** Motif, découpé à la forme du corps. */
  pattern?: ReactNode;
}

const WATER: [string, string] = ['#7fd6e6', '#1c93b0'];
const BODY = 'M66 276Q110 176 220 144 340 112 430 190 470 226 500 246V300Q470 322 430 356 340 432 220 402 110 372 66 276z';

/** Bande verticale légèrement courbe. */
const band = (x: number, w: number, color: string) => <path key={x} d={`M${x} 90q26 180 0 370`} fill="none" stroke={color} strokeWidth={w} />;

const LOOKS: Record<string, Look> = {
  'poisson-papillon': {
    body: '#f6f3ea',
    fin: '#f6bd27',
    pattern: (
      <>
        <path d="M330 90h190v370H400q40-190-70-370z" fill="#f6bd27" />
        <path d="M230 160l110 130M215 200l110 130M215 250l90 106M225 310l60 70" stroke="#8d8f8c" strokeWidth="5" />
        {band(140, 34, '#1d1d22')}
      </>
    ),
  },
  'demoiselle-a-trois-bandes': { body: '#f7f7f5', fin: '#26262c', tail: '#e9eef0', pattern: [band(134, 50, '#26262c'), band(268, 56, '#26262c'), band(420, 58, '#26262c')] },
  'demoiselle-bleue-verte': { body: '#7fdcd2', fin: '#58b9cf' },
  'demoiselle-noire-gregoire': { body: '#4a3d36', fin: '#332a26', pattern: band(330, 62, '#f0dcae') },
  'sergent-major': {
    body: '#d3dc62',
    fin: '#7fa9b5',
    pattern: (
      <>
        <path d="M60 320q220 60 450 0v140H60z" fill="#e8eef0" />
        {[206, 270, 334, 398, 458].map((x) => band(x, 26, '#2b3034'))}
      </>
    ),
  },
  'poisson-ange-empereur': {
    body: '#3565b5',
    fin: '#26407f',
    tail: '#f5b52c',
    pattern: (
      <>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M214 ${206 + i * 28}Q360 ${176 + i * 26} 510 ${168 + i * 24}`} fill="none" stroke="#f3d34c" strokeWidth="7" />
        ))}
        {band(142, 40, '#141d3d')}
      </>
    ),
  },
  'poisson-clown': {
    body: '#4a2c1d',
    fin: '#f2a01e',
    tail: '#f4f1ea',
    pattern: (
      <>
        <path d="M40 90h110q20 150 30 230 160 60 330 10v130H40z" fill="#f2a01e" />
        {[214, 366, 488].map((x) => band(x, 26, '#fff'))}
      </>
    ),
  },
  'poisson-soldat': { body: '#e2564e', fin: '#f08a7c', pattern: band(222, 16, '#7c2226') },
};

/** Filets d'eau de la respiration : ils entrent par la bouche et sortent par l'ouïe. */
const FLOW = [0, 1, 2, 3, 4, 5];

const draw = (look: Look): Schema['draw'] => (mode, P) => (
  <g className={`sc-type is-${mode}`}>
    <path d="M-700 510q350 20 700 4 150-14 300-2t300-4q350-16 700 0v52H-700z" fill="#f3e3bb" />
    <g className="sc-hunter" fill="#0d4a63">
      <path d="M1010 270q-120-120-330-20-30 14-40 26l70 14-62 22q150 110 362-42z" />
      <circle cx="730" cy="250" r="9" fill="#fff" />
    </g>
    <g className="sc-type-fish">
      {P({
        id: 'nageoires',
        children: (
          <>
            <path className="sc-tail" d="M490 246l88-66q-18 92 0 186l-88-66z" fill={look.tail ?? look.fin} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
            <path d="M196 158Q250 70 330 84 430 90 462 210L420 200z" fill={look.fin} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
            <path d="M330 398q50 74 104 52 26-30 24-110z" fill={look.fin} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
            <path d="M214 396q14 60 66 74 14-30-4-70z" fill={look.fin} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      <clipPath id="sc-type-clip">
        <path d={BODY} />
      </clipPath>
      <path d={BODY} fill={look.body} />
      <g clipPath="url(#sc-type-clip)">{look.pattern}</g>
      <path d={BODY} fill="none" stroke="#06324a" strokeWidth="4" />
      {P({
        id: 'ligne',
        children: (
          <>
            <path d="M242 206Q360 160 494 264" fill="none" stroke="transparent" strokeWidth="34" />
            <path d="M242 206Q360 160 494 264" fill="none" stroke="#06324a" strokeWidth="11" strokeLinecap="round" />
            <path className="sc-line" d="M242 206Q360 160 494 264" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 14" />
          </>
        ),
      })}
      {P({
        id: 'vessie',
        children: (
          <>
            <path d="M282 268q50-44 122-14 26 14 10 32-60 44-120 20-24-16-12-38z" fill="#eafaff" stroke="#06324a" strokeWidth="4" strokeDasharray="10 7" />
            <path d="M304 270q30-20 66-14" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          </>
        ),
      })}
      {P({
        id: 'branchies',
        children: (
          <>
            <path d="M190 224q62 50 10 124-34-60-10-124z" fill="#7a1f22" stroke="#06324a" strokeWidth="4" />
            <path d="M196 246q22 40 4 82M206 250q24 38 4 76M216 260q18 28 4 54" fill="none" stroke="#ff7d74" strokeWidth="6" strokeLinecap="round" />
            <path className="sc-gill" d="M190 224q34 60 10 124-44-60-10-124z" fill={look.body} fillOpacity="0.9" stroke="#06324a" strokeWidth="4" />
          </>
        ),
      })}
      {/* Deuxième zone « nageoires », dans son propre groupe : une clé React par parent. */}
      <g>{P({ id: 'nageoires', children: <path className="sc-fin" d="M236 330q60-22 92 18-34 34-84 12z" fill={look.fin} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" /> })}</g>
      {P({
        id: 'bouche',
        children: (
          <>
            <circle cx="80" cy="280" r="34" fill="transparent" />
            <path d="M62 272q24-8 42 6-18 8-36 6z" fill="#7a2f2a" stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
            <path className="sc-lip" d="M66 284q18 2 38-6-4 20-26 20-10-4-12-14z" fill={look.body} stroke="#06324a" strokeWidth="4" strokeLinejoin="round" />
          </>
        ),
      })}
      {P({
        id: 'oeil',
        children: (
          <>
            <circle cx="142" cy="236" r="23" fill="#fff" stroke="#06324a" strokeWidth="4" />
            <circle cx="140" cy="236" r="12" fill="#06324a" />
            <circle cx="135" cy="231" r="4" fill="#fff" />
          </>
        ),
      })}
    </g>
    <g className="sc-flow">
      {FLOW.map((i) => (
        <circle key={i} r="8" stroke="#06324a" strokeWidth="2.5" style={{ '--d': `${-i * 0.7}s`, '--y': `${((i * 7) % 5) * 5 - 10}px` } as CSSProperties} />
      ))}
    </g>
    <g className="sc-ripple" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round">
      {[0, 1, 2].map((i) => (
        <path key={i} d="M590 190q-34 80 0 160" style={{ '--d': `${i * 0.35}s` } as CSSProperties} />
      ))}
    </g>
  </g>
);

const typeFish = (look: Look): Schema => ({
  title: 'Dans le corps d’un poisson',
  draw: draw(look),
  parts: [
    { id: 'bouche', name: 'La bouche', x: 40, y: 326, text: 'Elle avale la nourriture. Elle fait aussi entrer l’eau dont il a besoin pour respirer.' },
    { id: 'oeil', name: 'L’œil', x: 118, y: 178, text: 'Il a un œil de chaque côté : il voit presque tout autour de lui. Il n’a pas de paupières.' },
    { id: 'branchies', name: 'Les branchies', x: 176, y: 374, text: 'Elles sont cachées sous un couvercle. Ces fines lamelles rouges prennent l’oxygène de l’eau : c’est ainsi qu’il respire.' },
    { id: 'ligne', name: 'La ligne latérale', x: 330, y: 150, text: 'Une rangée de tout petits capteurs le long du corps. Elle sent l’eau qui bouge, même dans le noir.' },
    { id: 'vessie', name: 'La vessie natatoire', x: 350, y: 280, text: 'Une poche remplie de gaz, comme un petit ballon. Elle l’aide à rester entre deux eaux sans couler ni remonter.' },
    { id: 'nageoires', name: 'Les nageoires', x: 536, y: 272, text: 'La queue le pousse. Celles du dos et du ventre le gardent droit. Celles de côté servent à tourner et à freiner.' },
  ],
  modes: [
    { id: 'nage', label: 'Il nage', icon: Waves, water: WATER, text: 'Il bat des nageoires pour se déplacer entre les coraux. Touche les numéros pour découvrir son corps.' },
    { id: 'respire', label: 'Il respire', icon: Wind, water: WATER, text: 'Suis les gouttes : l’eau entre par la bouche, passe sur les branchies, puis ressort sous le couvercle.' },
    { id: 'fuit', label: 'Un chasseur !', icon: TriangleAlert, water: ['#5fb9cc', '#14708a'], text: 'Un gros poisson arrive par-derrière et fait bouger l’eau. La ligne latérale le sent. Un coup de queue, et il file !' },
  ],
});

export const TYPE_FISH: Record<string, Schema> = Object.fromEntries(Object.entries(LOOKS).map(([id, look]) => [id, typeFish(look)]));
