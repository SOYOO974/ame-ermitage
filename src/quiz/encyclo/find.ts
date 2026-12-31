// Recherche dans l'encyclopédie : tout se passe sur l'appareil, rien n'est envoyé ni gardé.
// On ignore accents, majuscules, tirets et pluriels. Rien trouvé ? On tolère les fautes et l'écriture « comme on l'entend ».
import { ARTICLES, infoOf, KIND_LABEL } from './articles';
import { ZONES } from './zones';

const FISH = [
  'baliste-picasso', 'grondin-volant', 'rouget-barbet', 'hippocampe', 'chirurgien-bagnard', 'chirurgien-voile', 'nason-licorne', 'idole-des-maures', 'demoiselle-a-trois-bandes', 'demoiselle-bleue-verte', 'demoiselle-noire-gregoire',
  'murene-etoilee', 'murene-javanaise', 'merou-tapis', 'labre-nettoyeur', 'girelle-paon', 'sergent-major', 'platax', 'bichique', 'carangue-bleue', 'barracuda', 'coryphene',
];
const SHARKS = ['requin-corail', 'requin-pointes-noires', 'requin-baleine', 'requin-marteau', 'requin-tigre', 'requin-bouledogue'];
/** Mots courants qui ne sont pas dans le nom. Ils servent seulement à trouver : ils ne s'affichent jamais. */
const WORDS: [string, string[]][] = [
  ['poisson', [...FISH, ...SHARKS]],
  ['oiseau', ['heron-strie', 'paille-en-queue', 'petrel-de-barau', 'puffin-tropical', 'noddi-brun']],
  ['cétacé mammifère', ['baleine-a-bosse', 'cachalot', 'grand-dauphin', 'dauphin-long-bec', 'dauphin-tachete']],
  ['reptile', ['tortue-verte', 'tortue-imbriquee', 'tortue-caouanne']],
  ['coquillage', ['triton', 'lambi', 'porcelaine', 'cone', 'benitier', 'grande-nacre']],
  ['crustacé', ['crabe-fantome', 'crabe-de-rocher', 'crabe-porcelaine', 'crabe-corail', 'langouste', 'squille', 'crevette-boxeuse', 'bernard-l-ermite']],
  ['algue', ['halimeda', 'padine', 'caulerpe', 'turbinaria', 'macroalgues-molles']],
  ['étoile de mer', ['acanthaster-couronne-epines']],
  ['pieuvre ourite', ['zourite']],
  ['calamar seiche', ['calmar']],
  ['homard', ['langouste']],
  ['squille', ['squille']],
  ['cheval de mer', ['hippocampe']],
  ['méduse', ['physalie']],
  ['galère portugaise', ['physalie']],
  ['némo', ['poisson-clown']],
  ['rascasse', ['poisson-lion', 'poisson-pierre']],
  ['fugu', ['poisson-ballon']],
  ['rouget', ['rouget-barbet']],
  ['licorne', ['nason-licorne']],
  ['serpent', ['synapte', 'murene-etoilee']],
  ['phaéton', ['paille-en-queue']],
  ['mahi', ['coryphene']],
  ['arbre arbuste', ['filao', 'porcher', 'veloutier-bord-de-mer', 'raisin-bord-de-mer']],
  ['fleur', ['liane-cochon', 'patate-a-durand', 'pourpier-bord-de-mer']],
  ['escargot', ['porcelaine', 'cone', 'triton', 'lambi']],
  ['limace', ['lievre-de-mer']],
  ['huître', ['grande-nacre']],
  ['boue', ['vase']],
];

/** « Poisson-Lézard » → « poisson lezard ». */
const fold = (text: string) =>
  text
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const singular = (w: string) => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
const split = (text: string) => fold(text).split(' ').filter(Boolean).map(singular);
/** Comme on l'entend : « fisali » et « physalie » se rejoignent. */
const sound = (w: string) =>
  w
    .replace(/ph/g, 'f')
    .replace(/ch/g, '$')
    .replace(/qu?|c(?![eiy])/g, 'k')
    .replace(/c/g, 's')
    .replace(/eau|au/g, 'o')
    .replace(/ai|ei/g, 'e')
    .replace(/y/g, 'i')
    .replace(/z/g, 's')
    .replace(/h/g, '')
    .replace(/(.)\1+/g, '$1')
    .replace(/(.)e$/, '$1');

/** Lettres à changer pour passer d'un mot à l'autre (deux lettres inversées comptent pour une). */
function gap(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

const SMALL = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd', 'a', 'au', 'aux', 'en', 'et', 'qui', 'que', 'qu', 'est', 'ce', 'c', 'il', 'elle', 'ou', 'dans', 'sur', 'son', 'sa', 'se', 'ses']);

interface Entry {
  id: string;
  name: string[];
  /** Synonymes, nom scientifique. */
  other: string[];
  /** Nature et escale. */
  place: string[];
  /** Texte de la fiche. */
  text: string[];
}
let index: Entry[] | null = null;
/** Construit à la première recherche. */
const entries = () =>
  (index ??= ZONES.flatMap((zone) =>
    zone.articles.map((id) => {
      const a = ARTICLES[id];
      const info = infoOf(id);
      return {
        id,
        name: split(info.name),
        other: [...split(WORDS.flatMap(([words, ids]) => (ids.includes(id) ? [words] : [])).join(' ')), ...split(info.scientific ?? ''), split(info.name).join(''), split(info.name).slice(1).join(''), ...(a.danger ? ['danger', 'dangereu', 'attention', 'pique', 'venin'] : [])],
        place: split(`${KIND_LABEL[a.kind].replace('Un animal', 'animal animaux')} ${zone.short} ${zone.title}`),
        text: split(`${a.food ? `mange ${a.food}` : ''} ${a.portrait} ${a.role}`),
      };
    }),
  ));

/** Note d'un mot tapé : 0 s'il n'est nulle part. */
function score(e: Entry, w: string): number {
  if (e.name[0] === w) return 100;
  if (e.name.includes(w)) return 92;
  if (e.name[0].startsWith(w)) return 88;
  if (e.name.some((n) => n.startsWith(w))) return 80;
  if (w.length < 2) return 0;
  if (e.other.some((n) => n.startsWith(w))) return 60;
  if (w.length < 3) return 0;
  if (e.place.some((n) => n.startsWith(w))) return 50;
  if (e.text.some((n) => (w.length < 5 ? n === w : n.startsWith(w)))) return 10;
  return 0;
}
function near(e: Entry, w: string): number {
  if (w.length < 4) return score(e, w);
  const heard = sound(w);
  let best = 0;
  for (const n of [...e.name, ...e.other]) {
    if (n.length < 3) continue;
    const real = sound(n);
    // Le mot entier, ou son début s'il est encore en train d'être écrit.
    let far = Math.min(gap(w, n), gap(w, n.slice(0, w.length)));
    if (heard.length > 3) far = Math.min(far, gap(heard, real), gap(heard, real.slice(0, heard.length)));
    const allowed = w.length > 6 ? 2 : 1;
    if (far <= allowed) best = Math.max(best, 40 - far * 10 - Math.min(5, Math.abs(n.length - w.length)) - (e.name.includes(n) ? 0 : 4));
  }
  return best;
}

export interface Found {
  /** Le nom ou un synonyme correspond. */
  main: string[];
  /** Le mot n'apparaît que dans le texte de la fiche. */
  about: string[];
  /** `main` a été trouvé en tolérant des fautes. */
  close: boolean;
}

export function search(query: string): Found {
  const all = split(query);
  const words = all.filter((w) => !SMALL.has(w));
  // « le » tout seul : on cherche quand même ce qui commence par ces lettres.
  const asked = words.length ? words : all.slice(0, 1);
  if (!asked.length) return { main: [], about: [], close: false };
  const rank = (rate: (e: Entry, w: string) => number) =>
    entries()
      .map((e) => ({ id: e.id, notes: asked.map((w) => rate(e, w)) }))
      .filter(({ notes }) => notes.every(Boolean))
      .map(({ id, notes }) => ({ id, low: Math.min(...notes), sum: notes.reduce((a, b) => a + b, 0) }))
      .sort((a, b) => b.sum - a.sum || infoOf(a.id).name.localeCompare(infoOf(b.id).name, 'fr'));
  const exact = rank(score);
  const main = exact.filter((r) => r.low > 10).map((r) => r.id);
  const about = exact.filter((r) => r.low === 10).map((r) => r.id);
  if (main.length) return { main, about, close: false };
  const guess = rank(near);
  return { main: guess.filter((r) => r.sum >= guess[0].sum - 8 * asked.length).slice(0, 24).map((r) => r.id), about, close: guess.length > 0 };
}
