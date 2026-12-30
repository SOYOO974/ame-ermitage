// Escales de l'encyclopédie et leurs fiches. Fichier à part, sans les textes : la page d'accueil n'a besoin que du nombre de fiches.

export type ZoneId = 'jardin' | 'herbier' | 'corail' | 'habitants' | 'tresors' | 'large' | 'alerte';
export interface Zone {
  id: ZoneId;
  title: string;
  short: string;
  text: string;
  articles: string[];
}

/** Les escales, de la plage vers le récif puis le large. */
export const ZONES: Zone[] = [
  {
    id: 'jardin',
    title: 'La plage et son jardin',
    short: 'Plage',
    text: 'Les plantes retiennent le sable, et de drôles d’animaux y vivent.',
    articles: ['raisin-bord-de-mer', 'patate-a-durand', 'porcher', 'liane-cochon', 'veloutier-bord-de-mer', 'filao', 'pourpier-bord-de-mer', 'bernard-l-ermite', 'crabe-fantome', 'crabe-de-rocher', 'heron-strie'],
  },
  {
    id: 'herbier',
    title: 'Le sable et l’herbier',
    short: 'Herbier',
    text: 'Ici, l’eau est calme et peu profonde.',
    articles: ['herbier-marin', 'tortue-verte', 'sable', 'holothurie-concombre-de-mer', 'raie-fouet', 'raie-aigle-tachetee', 'baliste-picasso', 'vase', 'hippocampe', 'synapte', 'oursin-blanc', 'grondin-volant', 'rouget-barbet', 'poisson-lezard', 'etoile-coussin', 'grande-nacre'],
  },
  {
    id: 'corail',
    title: 'Le jardin de corail',
    short: 'Coraux',
    text: 'Les coraux sont des animaux. Les algues vivent au milieu d’eux.',
    articles: ['corail-dur-acropora', 'corail-dur-acropora-tabulaire', 'corail-dur-cerveau', 'corail-dur-porites', 'corail-mou', 'eponge', 'eponge-dysidea', 'benitier', 'corail-chou-fleur', 'corail-champignon', 'corail-de-feu', 'anemone', 'ver-sapin', 'halimeda', 'padine', 'caulerpe', 'turbinaria'],
  },
  {
    id: 'habitants',
    title: 'Les habitants du récif',
    short: 'Habitants',
    text: 'Chacun a son métier : jardinier, chasseur, nettoyeur…',
    articles: [
      'poisson-perroquet', 'chirurgien-bagnard', 'poisson-papillon', 'idole-des-maures', 'poisson-clown', 'demoiselle-a-trois-bandes', 'demoiselle-bleue-verte', 'murene-etoilee', 'merou-tapis', 'tortue-imbriquee',
      'chirurgien-voile', 'nason-licorne', 'poisson-ange-empereur', 'poisson-coffre', 'poisson-ballon', 'poisson-porc-epic', 'poisson-lion', 'poisson-pierre', 'labre-nettoyeur',
      'poisson-flute', 'poisson-trompette', 'poisson-oiseau', 'girelle-paon', 'sergent-major', 'poisson-soldat', 'platax', 'murene-javanaise', 'bichique', 'requin-corail', 'requin-pointes-noires',
    ],
  },
  {
    id: 'tresors',
    title: 'Les trésors cachés',
    short: 'Trésors',
    text: 'Dans les trous, sous les pierres : ouvre bien les yeux !',
    articles: ['zourite', 'calmar', 'langouste', 'squille', 'crevette-boxeuse', 'crabe-porcelaine', 'crabe-corail', 'nudibranche', 'lievre-de-mer', 'triton', 'lambi', 'porcelaine', 'cone', 'oursin-crayon', 'oursin-perforant', 'etoile-linckia', 'ophiure'],
  },
  {
    id: 'large',
    title: 'Le large et le ciel',
    short: 'Large',
    text: 'Au-delà du récif, l’océan des géants et des oiseaux de mer.',
    articles: [
      'baleine-a-bosse', 'cachalot', 'grand-dauphin', 'dauphin-long-bec', 'dauphin-tachete', 'paille-en-queue', 'petrel-de-barau', 'puffin-tropical',
      'requin-baleine', 'requin-marteau', 'requin-tigre', 'requin-bouledogue', 'raie-manta', 'tortue-caouanne', 'poisson-lune',
      'carangue-bleue', 'barracuda', 'coryphene', 'voilier', 'poisson-volant', 'physalie', 'noddi-brun',
    ],
  },
  {
    id: 'alerte',
    title: 'Les signaux d’alerte',
    short: 'Alerte',
    text: 'Quand ils sont trop nombreux, le récif demande de l’aide.',
    articles: ['corail-recemment-mort', 'debris-coralliens', 'algues-sur-coraux-morts', 'macroalgues-molles', 'demoiselle-noire-gregoire', 'acanthaster-couronne-epines', 'oursin-diademe'],
  },
];

export const ARTICLE_COUNT = ZONES.reduce((n, z) => n + z.articles.length, 0);
export const zoneOf = (id: string): number => ZONES.findIndex((z) => z.articles.includes(id));

/** Une page du récif : au plus 10 bulles, pour qu'elles restent grandes sous le doigt. */
export interface Page {
  zone: number;
  /** Rang de la page dans son escale. */
  part: number;
  parts: number;
  articles: string[];
}
const PER_PAGE = 10;
export const PAGES: Page[] = ZONES.flatMap(({ articles }, zone) => {
  const parts = Math.ceil(articles.length / PER_PAGE);
  return Array.from({ length: parts }, (_, part) => ({
    zone,
    part,
    parts,
    articles: articles.slice(Math.ceil((articles.length * part) / parts), Math.ceil((articles.length * (part + 1)) / parts)),
  }));
});
export const firstPage = (zone: number): number => PAGES.findIndex((p) => p.zone === zone);
export const pageOf = (id: string): number => PAGES.findIndex((p) => p.articles.includes(id));
