// « Le Mémo du Lagon » : choix des paires et règles. Les paires viennent des deux listes du jeu, sans liste à part :
// - POKEMON_CARDS (dessins des élèves), régénérée par scripts/build-quiz-data.mjs ;
// - ZONES et ARTICLES (espèces de l'encyclopédie).
// Un dessin ou une fiche ajoutés là apparaissent donc tout seuls ici, et en premier (voir `pick`).
import { signature } from '../cards';
import { POKEMON_CARDS } from '../data.generated';
import { ARTICLES, infoOf } from '../encyclo/articles';
import { ZONES } from '../encyclo/zones';

export type Theme = 'dessins' | 'especes' | 'melange';
export type Mode = 'apprenti' | 'confirme';

/** Réglages de difficulté, tous ici. Étoiles : nombre de coups permis par paire (mesuré avec quatre joueurs simulés). */
export const TUNE = {
  sizes: [6, 10, 15],
  /** Mode Apprenti : toutes les cartes se montrent au départ (ms). */
  peek: { 6: 3500, 10: 5000, 15: 6500 } as Record<number, number>,
  stars: { apprenti: { three: 1.7, two: 2.5 }, confirme: { three: 1.9, two: 2.7 } },
  /** Temps d'affichage d'une paire ratée (ms), plus long quand un nom est à lire. Toucher une autre carte l'abrège. */
  miss: 1200,
  missWithName: 2600,
};

export const levelKey = (mode: Mode, pairs: number) => `${mode}-${pairs}`;
/** Coups permis pour garder 3 et 2 étoiles. */
export const limits = (mode: Mode, pairs: number) => ({ three: Math.round(pairs * TUNE.stars[mode].three), two: Math.round(pairs * TUNE.stars[mode].two) });
export function starsFor(mode: Mode, pairs: number, tries: number): number {
  const { three, two } = limits(mode, pairs);
  return tries <= three ? 3 : tries <= two ? 2 : 1;
}

export interface Face {
  type: 'dessin' | 'illustration' | 'photo' | 'nom';
  src?: string;
  focus?: number;
}
export interface Pair {
  id: string;
  name: string;
  /** Une phrase à lire quand la paire est trouvée : auteur du dessin, ou ce qu'il faut remarquer chez l'espèce. */
  note: string;
  danger?: string;
  image: string;
  /** Version améliorée d'un dessin d'élève (celle de sa carte). */
  art?: string;
  faces: [Face, Face];
}
export interface MemoCard {
  key: string;
  pair: Pair;
  face: Face;
}

const SEEN_KEY = 'ame_memo_vus_v1';

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Déjà tirés sur cet appareil, du plus ancien au plus récent. */
function loadSeen(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

// Apprenti : pas deux « Dauphin… » ou deux « Corail… » dans la même partie, leurs photos se ressemblent trop.
const family = (name: string) => {
  const first = name.toLowerCase().split(/[\s-]/)[0];
  return first === 'poisson' || first === 'grand' ? name : first;
};

/** Jamais vus d'abord (donc les nouveautés), puis ceux qu'on n'a pas vus depuis longtemps, avec un peu de hasard. */
function pick(pool: string[], count: number, seen: string[], familyOf?: (id: string) => string): string[] {
  const rank = new Map(seen.map((id, i) => [id, i]));
  const fresh = shuffle(pool.filter((id) => !rank.has(id)));
  const old = pool.filter((id) => rank.has(id)).sort((a, b) => rank.get(a)! - rank.get(b)!);
  const line = [...fresh, ...shuffle(old.slice(0, count + 4)), ...old.slice(count + 4)];
  if (!familyOf) return line.slice(0, count);
  const chosen: string[] = [];
  const used = new Set<string>();
  for (const id of line) {
    if (chosen.length === count) break;
    if (used.has(familyOf(id))) continue;
    used.add(familyOf(id));
    chosen.push(id);
  }
  return [...chosen, ...line.filter((id) => !chosen.includes(id))].slice(0, count);
}

/** Nom court, sans la précision entre parenthèses. */
const shortName = (name: string) => name.replace(/\s*\(.*\)/, '');
const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];

/** `improved` : en Apprenti, montrer la version améliorée plutôt que le dessin. */
function drawingPair(id: string, mode: Mode, improved: boolean): Pair {
  const card = POKEMON_CARDS.find((c) => c.id === id)!;
  const drawing: Face = { type: 'dessin', src: card.original };
  const art: Face = { type: 'illustration', src: card.art };
  // Confirmé : le dessin va avec sa version améliorée. Apprenti : deux fois la même image.
  // Les 28 illustrations se montrent, même celles des cartes pas encore gagnées (choix de Nicolas, 31/12/2026).
  const same = improved ? art : drawing;
  return { id: `dessin:${id}`, name: card.name, note: signature(card), image: card.original, art: card.art, faces: mode === 'confirme' ? [drawing, art] : [same, same] };
}

function speciesPair(id: string, mode: Mode): Pair {
  const info = infoOf(id);
  const image = `/images/reef-check/mini/${id}.webp`;
  const photo: Face = { type: 'photo', src: image };
  return { id: `espece:${id}`, name: shortName(info.name), note: firstSentence(ARTICLES[id].portrait), danger: ARTICLES[id].danger, image, faces: [photo, mode === 'apprenti' ? photo : { type: 'nom' }] };
}

const SPECIES = ZONES.flatMap((z) => z.articles).filter((id) => ARTICLES[id]);
const DRAWINGS = POKEMON_CARDS.map((c) => c.id);

/** Tire une partie et note ce qui vient d'être tiré. */
export function deal(theme: Theme, mode: Mode, pairs: number): MemoCard[] {
  const seen = loadSeen();
  const seenOf = (prefix: string) => seen.filter((x) => x.startsWith(prefix)).map((x) => x.slice(prefix.length));
  const wanted = theme === 'especes' ? 0 : theme === 'dessins' ? pairs : Math.ceil(pairs / 2);
  const drawings = pick(DRAWINGS, wanted, seenOf('dessin:'));
  const species = pick(SPECIES, pairs - drawings.length, seenOf('espece:'), mode === 'apprenti' ? (id) => family(infoOf(id).name) : undefined);
  const list = [...drawings.map((id, i) => drawingPair(id, mode, i % 2 === 0)), ...species.map((id) => speciesPair(id, mode))];
  const now = list.map((p) => p.id);
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen.filter((id) => !now.includes(id)), ...now]));
  } catch {
    // stockage indisponible : le tirage reste au hasard
  }
  return shuffle(list.flatMap((pair) => pair.faces.map((face, i) => ({ key: `${pair.id}:${i}`, pair, face }))));
}

/** Colonnes et taille des cartes qui remplissent au mieux la place disponible, sans rangée incomplète. */
export function layout(count: number, width: number, height: number, gap: number): { cols: number; w: number; h: number } {
  let best = { cols: 1, w: 0, h: 0 };
  for (let cols = 2; cols <= count / 2; cols++) {
    if (count % cols) continue;
    const rows = count / cols;
    const cellW = (width - gap * (cols - 1)) / cols;
    const cellH = (height - gap * (rows - 1)) / rows;
    const w = Math.floor(Math.min(cellW, cellH));
    const h = Math.floor(Math.min(cellH, w * 1.25));
    if (w * h > best.w * best.h) best = { cols, w, h };
  }
  return best;
}
