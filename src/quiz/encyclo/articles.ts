// Encyclopédie du lagon : une fiche par sujet du quiz (même identifiant, même photo), plus les espèces de articles-plus.ts.
// Les faits viennent de data/ecole/cartes-reef-check.json et des explications du quiz. Les « gestes » sont rédigés
// pour l'encyclopédie. Ensemble à faire relire par la RNMR avant diffusion large.
// Ajouter une fiche : une entrée dans ARTICLES (avec 2 questions dont la réponse se lit sur la fiche) et sa place dans zones.ts.
import { SUBJECT_BY_ID } from '../questions';
import { EXTRA } from './articles-plus';

export type Tab = 'portrait' | 'role' | 'sante' | 'geste';
export type Kind = 'animal' | 'plante' | 'algue' | 'inerte';

export interface ArticleQuestion {
  /** Onglet de la fiche qui contient la réponse : on y renvoie l'élève s'il se trompe. */
  tab: Tab;
  prompt: string;
  answer: string;
  wrong: [string, string, string];
}

export interface Article {
  kind: Kind;
  size?: string;
  food?: string;
  portrait: string;
  role: string;
  /** Ce que sa présence dit de la santé du récif (Reef Check). Absent pour les plantes du jardin. */
  good?: string;
  bad?: string;
  gesture: string;
  /** Danger pour l'élève (piqûre, brûlure…) : affiché en rouge sur le portrait et sur le geste. */
  danger?: string;
  questions: [ArticleQuestion, ArticleQuestion];
}

export const KIND_LABEL: Record<Kind, string> = {
  animal: 'Un animal',
  plante: 'Une plante',
  algue: 'Une algue',
  inerte: 'Pas vivant',
};

// Liens entre fiches : [départ, verbe, arrivée]. Le lien inverse est calculé.
type Verb = 'mange' | 'abri' | 'vit' | 'retient' | 'gene' | 'abime' | 'devient' | 'remplace' | 'nettoie' | 'protege' | 'suit';
const VERBS: Record<Verb, [string, string]> = {
  mange: ['Mange', 'Nourrit'],
  abri: ['S’abrite dans', 'Sert d’abri à'],
  vit: ['Vit sur', 'Accueille'],
  retient: ['Retient', 'Retenu par'],
  gene: ['Gêne parfois', 'Gêné parfois par'],
  abime: ['Peut étouffer', 'Peut être étouffé par'],
  devient: ['Peut devenir', 'Avant, c’était'],
  remplace: ['Peut prendre la place de', 'Peut perdre sa place face à'],
  nettoie: ['Nettoie', 'Se fait nettoyer par'],
  protege: ['Protège', 'Protégé par'],
  suit: ['Suit parfois', 'Suivi parfois par'],
};
const LINKS: [string, Verb, string][] = [
  ['tortue-verte', 'mange', 'herbier-marin'],
  ['poisson-perroquet', 'mange', 'algues-sur-coraux-morts'],
  ['chirurgien-bagnard', 'mange', 'algues-sur-coraux-morts'],
  ['oursin-diademe', 'mange', 'algues-sur-coraux-morts'],
  ['demoiselle-noire-gregoire', 'mange', 'algues-sur-coraux-morts'],
  ['baliste-picasso', 'mange', 'oursin-diademe'],
  ['idole-des-maures', 'mange', 'eponge'],
  ['tortue-imbriquee', 'mange', 'eponge'],
  ['poisson-papillon', 'mange', 'corail-dur-acropora'],
  ['acanthaster-couronne-epines', 'mange', 'corail-dur-acropora'],
  ['demoiselle-a-trois-bandes', 'abri', 'corail-dur-acropora'],
  ['demoiselle-bleue-verte', 'abri', 'corail-dur-acropora'],
  ['merou-tapis', 'abri', 'corail-dur-acropora-tabulaire'],
  ['murene-etoilee', 'abri', 'corail-dur-porites'],
  ['holothurie-concombre-de-mer', 'vit', 'sable'],
  ['raie-fouet', 'vit', 'sable'],
  ['patate-a-durand', 'retient', 'sable'],
  ['liane-cochon', 'retient', 'sable'],
  ['pourpier-bord-de-mer', 'retient', 'sable'],
  ['veloutier-bord-de-mer', 'retient', 'sable'],
  ['herbier-marin', 'retient', 'sable'],
  ['filao', 'gene', 'veloutier-bord-de-mer'],
  ['filao', 'gene', 'pourpier-bord-de-mer'],
  ['vase', 'abime', 'corail-dur-porites'],
  ['vase', 'abime', 'corail-dur-acropora'],
  ['macroalgues-molles', 'abime', 'corail-dur-acropora'],
  ['corail-dur-acropora', 'devient', 'corail-recemment-mort'],
  ['corail-recemment-mort', 'devient', 'debris-coralliens'],
  ['corail-mou', 'remplace', 'corail-dur-acropora'],
  ['eponge', 'remplace', 'corail-dur-porites'],
  // Espèces ajoutées (articles-plus.ts)
  ['crabe-fantome', 'vit', 'sable'],
  ['heron-strie', 'mange', 'crabe-de-rocher'],
  ['synapte', 'vit', 'herbier-marin'],
  ['hippocampe', 'abri', 'herbier-marin'],
  ['oursin-blanc', 'mange', 'herbier-marin'],
  ['grande-nacre', 'vit', 'sable'],
  ['grondin-volant', 'vit', 'sable'],
  ['rouget-barbet', 'vit', 'sable'],
  ['poisson-lezard', 'vit', 'sable'],
  ['etoile-coussin', 'mange', 'corail-chou-fleur'],
  ['crabe-corail', 'protege', 'corail-chou-fleur'],
  ['poisson-clown', 'abri', 'anemone'],
  ['crabe-porcelaine', 'abri', 'anemone'],
  ['ver-sapin', 'vit', 'corail-dur-porites'],
  ['halimeda', 'devient', 'sable'],
  ['turbinaria', 'remplace', 'corail-dur-acropora'],
  ['nason-licorne', 'mange', 'turbinaria'],
  ['chirurgien-voile', 'mange', 'algues-sur-coraux-morts'],
  ['oursin-perforant', 'mange', 'algues-sur-coraux-morts'],
  ['oursin-crayon', 'mange', 'algues-sur-coraux-morts'],
  ['poisson-ange-empereur', 'mange', 'eponge'],
  ['nudibranche', 'mange', 'eponge'],
  ['lievre-de-mer', 'mange', 'macroalgues-molles'],
  ['poisson-porc-epic', 'mange', 'oursin-perforant'],
  ['langouste', 'mange', 'oursin-perforant'],
  ['triton', 'mange', 'acanthaster-couronne-epines'],
  ['murene-javanaise', 'mange', 'zourite'],
  ['labre-nettoyeur', 'nettoie', 'murene-javanaise'],
  ['labre-nettoyeur', 'nettoie', 'merou-tapis'],
  ['crevette-boxeuse', 'nettoie', 'murene-etoilee'],
  ['carangue-bleue', 'suit', 'rouget-barbet'],
  ['carangue-bleue', 'suit', 'murene-javanaise'],
  ['poisson-soldat', 'abri', 'corail-dur-acropora-tabulaire'],
  // Requins et grands voyageurs
  ['requin-corail', 'mange', 'zourite'],
  ['requin-corail', 'abri', 'corail-dur-acropora-tabulaire'],
  ['requin-pointes-noires', 'mange', 'chirurgien-bagnard'],
  ['requin-marteau', 'mange', 'raie-fouet'],
  ['requin-marteau', 'mange', 'calmar'],
  ['requin-tigre', 'mange', 'tortue-verte'],
  ['requin-bouledogue', 'mange', 'raie-aigle-tachetee'],
  ['coryphene', 'mange', 'poisson-volant'],
  ['voilier', 'mange', 'poisson-volant'],
  ['tortue-caouanne', 'mange', 'physalie'],
  ['labre-nettoyeur', 'nettoie', 'raie-manta'],
];

export interface ArticleLink {
  label: string;
  to: string;
}
export function linksOf(id: string): ArticleLink[] {
  return LINKS.flatMap(([from, verb, to]) => {
    if (from === id) return [{ label: VERBS[verb][0], to }];
    if (to === id) return [{ label: VERBS[verb][1], to: from }];
    return [];
  });
}

const QUIZ_ARTICLES: Record<string, Article> = {
  // ---------- Le jardin de la plage ----------
  'raisin-bord-de-mer': {
    kind: 'plante',
    portrait: 'Un arbre aux grandes feuilles rondes et épaisses. Ses fruits poussent en grappes, comme du raisin, et deviennent violets en mûrissant.',
    role: 'Il supporte très bien le vent et le sel. Ses grandes feuilles font de l’ombre en haut de la plage.',
    gesture: 'Je profite de son ombre sans casser ses branches.',
    questions: [
      { tab: 'portrait', prompt: 'De quelle couleur deviennent ses fruits quand ils sont mûrs ?', answer: 'Violets', wrong: ['Blancs', 'Orange', 'Bleu clair'] },
      { tab: 'role', prompt: 'Qu’est-ce que cet arbre supporte très bien ?', answer: 'Le vent et le sel', wrong: ['La neige', 'Rester sous l’eau', 'Le noir complet'] },
    ],
  },
  'patate-a-durand': {
    kind: 'plante',
    portrait: 'Une plante qui rampe sur le sable. Ses feuilles ressemblent à un petit sabot et ses fleurs sont violettes ou roses.',
    role: 'C’est une pionnière : elle s’installe la première. Ses longues tiges retiennent le sable et protègent le rivage de l’érosion.',
    gesture: 'Je marche à côté d’elle, jamais dessus : ses tiges tiennent la plage.',
    questions: [
      { tab: 'portrait', prompt: 'À quoi ressemblent ses feuilles ?', answer: 'À un petit sabot', wrong: ['À une aiguille', 'À une étoile', 'À une plume'] },
      { tab: 'role', prompt: 'Pourquoi dit-on que c’est une plante « pionnière » ?', answer: 'Elle s’installe la première sur le sable', wrong: ['Elle fleurit seulement la nuit', 'Elle vit sous l’eau', 'Elle grimpe aux arbres'] },
    ],
  },
  porcher: {
    kind: 'plante',
    portrait: 'Un arbre aux feuilles en forme de cœur. Sa grande fleur est jaune avec un centre rouge foncé. Il est de la famille de l’hibiscus.',
    role: 'Il donne de l’ombre et abrite les petits animaux du bord de mer.',
    gesture: 'J’admire ses fleurs sans les cueillir.',
    questions: [
      { tab: 'portrait', prompt: 'Quelle est la forme de ses feuilles ?', answer: 'Un cœur', wrong: ['Un triangle', 'Une aiguille', 'Un carré'] },
      { tab: 'portrait', prompt: 'De quelle fleur le Porcher est-il un cousin ?', answer: 'L’hibiscus', wrong: ['La rose', 'La vanille', 'Le tournesol'] },
    ],
  },
  'liane-cochon': {
    kind: 'plante',
    portrait: 'Une plante rampante du bord de plage. Ses feuilles vont par trois et ses fleurs sont roses à violettes.',
    role: 'Elle couvre le sable et l’aide à rester en place. Elle résiste au sel, au vent et à la sécheresse.',
    gesture: 'Je reste sur les chemins pour ne pas écraser les plantes du haut de plage.',
    questions: [
      { tab: 'portrait', prompt: 'Comment sont rangées ses feuilles ?', answer: 'Par trois', wrong: ['Par deux', 'Par cinq', 'Toutes seules'] },
      { tab: 'role', prompt: 'Que fait-elle pour la plage ?', answer: 'Elle aide le sable à rester en place', wrong: ['Elle creuse des trous', 'Elle attire les vagues', 'Elle boit l’eau du lagon'] },
    ],
  },
  'veloutier-bord-de-mer': {
    kind: 'plante',
    portrait: 'Un arbuste aux petites fleurs blanches qui ont l’air coupées en deux. Ses fruits sont de petites boules blanches qui flottent sur la mer.',
    role: 'C’est un bouclier : il coupe le vent et retient le sable face à la houle. Il abrite aussi les petits animaux du littoral.',
    gesture: 'Je ne casse pas ses branches et je ne me fais pas de passage au travers.',
    questions: [
      { tab: 'portrait', prompt: 'Comment ses fruits voyagent-ils vers d’autres plages ?', answer: 'Ils flottent sur la mer', wrong: ['Ils roulent sur la route', 'Les tortues les portent', 'Ils ne bougent jamais'] },
      { tab: 'portrait', prompt: 'Qu’ont ses fleurs de spécial ?', answer: 'Elles ont l’air coupées en deux', wrong: ['Elles sont toutes noires', 'Elles brillent la nuit', 'Elles sont plus grandes que lui'] },
    ],
  },
  filao: {
    kind: 'plante',
    portrait: 'Un grand arbre venu d’Australie. Ce qu’on prend pour des aiguilles, ce sont de fins rameaux. Ses petits fruits sont durs et piquants.',
    role: 'Il donne une ombre précieuse derrière la plage de l’Ermitage. Mais son tapis de brindilles gêne parfois les plantes indigènes.',
    gesture: 'Je remporte tous mes déchets de pique-nique, même les plus petits.',
    questions: [
      { tab: 'portrait', prompt: 'De quel pays le Filao est-il venu ?', answer: 'D’Australie', wrong: ['De France', 'Du Canada', 'D’Égypte'] },
      { tab: 'role', prompt: 'Quel problème pose parfois le Filao ?', answer: 'Son tapis de brindilles gêne les plantes indigènes', wrong: ['Il attire les requins', 'Il salit l’eau du lagon', 'Il ne fait pas d’ombre'] },
    ],
  },
  'pourpier-bord-de-mer': {
    kind: 'plante',
    portrait: 'Une plante grasse qui rampe tout près de l’eau salée. Ses petites feuilles sont épaisses et ses fleurs roses ont la forme d’une étoile.',
    role: 'Elle garde de l’eau douce dans ses feuilles pour la sécheresse. Ses tiges s’enracinent et retiennent le sable.',
    gesture: 'Je pose ma serviette sur le sable nu, pas sur les plantes.',
    questions: [
      { tab: 'role', prompt: 'Que garde-t-elle dans ses feuilles épaisses ?', answer: 'De l’eau douce', wrong: ['Du sable', 'Du miel', 'Des graines de corail'] },
      { tab: 'portrait', prompt: 'Quelle est la forme de ses fleurs ?', answer: 'Une étoile', wrong: ['Un cœur', 'Une cloche', 'Une spirale'] },
    ],
  },
  'bernard-l-ermite': {
    kind: 'animal',
    size: '2 à 8 cm',
    food: 'Algues, débris de plantes et d’animaux',
    portrait: 'Un petit crustacé avec des pinces et des antennes. Son ventre est tout mou : il le cache dans une coquille vide.',
    role: 'C’est un nettoyeur : il mange les débris. En grandissant, il doit trouver une coquille plus grande et déménager.',
    good: 'Il trouve assez de coquilles vides pour se loger.',
    bad: 'Les promeneurs ont ramassé les coquillages : il n’a plus de maison.',
    gesture: 'Je laisse les coquillages vides sur la plage : c’est sa future maison.',
    questions: [
      { tab: 'portrait', prompt: 'Pourquoi se cache-t-il dans une coquille ?', answer: 'Son ventre est tout mou', wrong: ['Il a froid', 'Pour flotter', 'Pour faire du bruit'] },
      { tab: 'role', prompt: 'Que fait-il quand il grandit ?', answer: 'Il déménage dans une coquille plus grande', wrong: ['Il fabrique sa coquille', 'Il vit sans coquille', 'Il casse sa coquille pour l’agrandir'] },
    ],
  },

  // ---------- Le sable et l'herbier ----------
  'herbier-marin': {
    kind: 'plante',
    portrait: 'Une prairie sous la mer. Ce n’est pas une algue : c’est une vraie plante, avec des racines dans le sable et des fleurs.',
    role: 'Il nourrit la tortue verte, produit de l’oxygène et retient le sable. Les bébés poissons y mangent et s’y cachent.',
    good: 'La prairie est dense et bien verte : l’eau est de bonne qualité.',
    bad: 'L’herbier recule : pollution, sable qui le recouvre ou piétinement.',
    gesture: 'Je nage au-dessus, sans poser les pieds dedans.',
    questions: [
      { tab: 'portrait', prompt: 'Qu’est-ce qui prouve que l’herbier n’est pas une algue ?', answer: 'Il a des racines et des fleurs', wrong: ['Il est vert', 'Il vit dans l’eau', 'Il bouge avec les vagues'] },
      { tab: 'role', prompt: 'Qui vient s’y cacher ?', answer: 'Les bébés poissons', wrong: ['Les baleines', 'Les oiseaux', 'Les coraux'] },
    ],
  },
  'tortue-verte': {
    kind: 'animal',
    size: 'Jusqu’à 1,50 m',
    food: 'Algues, surtout rouges, et herbiers marins',
    portrait: 'Une grande tortue à la carapace ovale. Elle nage lentement et vit seule. Ses poumons sont dans son dos, juste sous la carapace.',
    role: 'Elle broute les algues et les herbiers. C’est la seule tortue marine qui vient pondre sur les plages de La Réunion.',
    good: 'Elle vient manger ici : les herbiers sont en bon état.',
    bad: 'Elle reste fragile : la pollution abîme les herbiers, et elle avale parfois du plastique.',
    gesture: 'Je la regarde de loin, sans la toucher ni la suivre.',
    questions: [
      { tab: 'portrait', prompt: 'Où sont les poumons de la tortue ?', answer: 'Dans son dos, sous la carapace', wrong: ['Dans ses pattes', 'Dans sa queue', 'Elle n’en a pas'] },
      { tab: 'sante', prompt: 'Une tortue verte vient manger ici. Qu’est-ce que ça veut dire ?', answer: 'Les herbiers sont en bon état', wrong: ['L’eau est polluée', 'Il n’y a plus de poissons', 'Le corail est mort'] },
    ],
  },
  sable: {
    kind: 'inerte',
    portrait: 'Des grains fins, blancs à beiges, que l’eau et les vagues déplacent. Une partie est fabriquée par les poissons perroquets.',
    role: 'Des animaux vivent enfouis dedans, et d’autres viennent s’y reposer.',
    good: 'Il est à sa place, dans les zones de sable du lagon.',
    bad: 'Il recouvre le récif et étouffe les coraux.',
    gesture: 'Dans le lagon, je pose les pieds sur le sable, jamais sur le corail.',
    questions: [
      { tab: 'portrait', prompt: 'Quel animal fabrique une partie du sable ?', answer: 'Le poisson perroquet', wrong: ['La tortue verte', 'La murène', 'Le poisson-clown'] },
      { tab: 'sante', prompt: 'Quand le sable devient-il un problème ?', answer: 'Quand il recouvre les coraux', wrong: ['Quand il est blanc', 'Quand il est chaud', 'Quand on marche dessus'] },
    ],
  },
  'holothurie-concombre-de-mer': {
    kind: 'animal',
    size: '20 à 40 cm',
    food: 'Les débris mélangés au sable',
    portrait: 'Un animal mou et allongé, posé au fond de l’eau. Il est noir, souvent saupoudré de sable blanc qui le protège du soleil.',
    role: 'C’est l’aspirateur du lagon : il avale le sable sale, digère les débris et rejette du sable propre.',
    good: 'Elle est là : le sable du lagon est nettoyé.',
    gesture: 'Je ne la ramasse pas et je ne la sors jamais de l’eau.',
    questions: [
      { tab: 'role', prompt: 'Quel est son surnom ?', answer: 'L’aspirateur du lagon', wrong: ['Le roi du récif', 'Le serpent des sables', 'Le jardinier'] },
      { tab: 'portrait', prompt: 'À quoi sert le sable blanc posé sur son dos ?', answer: 'À se protéger du soleil', wrong: ['À nager plus vite', 'À se réchauffer', 'À attirer les poissons'] },
    ],
  },
  'raie-fouet': {
    kind: 'animal',
    size: 'Jusqu’à 2 m',
    food: 'Coquillages et crustacés',
    portrait: 'Son corps plat ressemble à un tapis posé sur le sable. Sa queue, longue et fine comme un fouet, porte un aiguillon venimeux.',
    role: 'Elle cherche ses proies cachées dans le sable. Elle vit seule.',
    good: 'Elle se repose ici : les fonds de sable sont en bon état.',
    bad: 'Elle est vulnérable : elle a besoin de fonds de sable bien préservés.',
    gesture: 'Je l’admire sans la toucher : elle se sert de son aiguillon pour se défendre.',
    danger: 'Son aiguillon est venimeux. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.',
    questions: [
      { tab: 'portrait', prompt: 'Pourquoi l’appelle-t-on « raie fouet » ?', answer: 'Sa queue est longue et fine', wrong: ['Elle fait du bruit', 'Elle est très rapide', 'Elle a des rayures'] },
      { tab: 'role', prompt: 'Où cherche-t-elle ses proies ?', answer: 'Dans le sable', wrong: ['Dans les arbres', 'À la surface', 'Dans les grottes'] },
    ],
  },
  'raie-aigle-tachetee': {
    kind: 'animal',
    size: 'Jusqu’à 3 m',
    food: 'Coquillages',
    portrait: 'Une grande raie sombre à taches blanches. Elle bat des nageoires comme un oiseau : on dirait qu’elle vole sous l’eau.',
    role: 'Elle se nourrit de coquillages. Elle vit seule ou en petit groupe.',
    good: 'Elle est là : le lagon est calme et riche en nourriture.',
    bad: 'Elle fait partie des espèces menacées dans le monde.',
    gesture: 'Je reste immobile et je la laisse passer.',
    danger: 'Sa queue porte des aiguillons venimeux. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.',
    questions: [
      { tab: 'portrait', prompt: 'Comment se déplace-t-elle ?', answer: 'En battant des nageoires, comme des ailes', wrong: ['En rampant', 'En sautant', 'En roulant sur le sable'] },
      { tab: 'sante', prompt: 'De quel lagon a-t-elle besoin ?', answer: 'Un lagon calme et riche', wrong: ['Un lagon plein de vase', 'Un lagon sans coquillages', 'Un lagon très agité'] },
    ],
  },
  'baliste-picasso': {
    kind: 'animal',
    size: '15 à 25 cm',
    food: 'Oursins, petits crabes, coquillages et algues',
    portrait: 'Ses motifs jaunes, bleus et noirs font penser au tableau d’un peintre. Il peut bloquer l’épine de son dos pour se coincer dans un trou.',
    role: 'Il croque les oursins : grâce à lui, ils ne deviennent pas trop nombreux.',
    good: 'Il est là : le nombre d’oursins reste équilibré.',
    bad: 'S’il disparaît, les oursins peuvent devenir trop nombreux.',
    gesture: 'S’il grogne, je m’éloigne : je suis trop près de son nid.',
    questions: [
      { tab: 'portrait', prompt: 'Comment se coince-t-il dans un trou ?', answer: 'En bloquant une épine de son dos', wrong: ['En gonflant son ventre', 'En enroulant sa queue', 'En collant sa bouche'] },
      { tab: 'role', prompt: 'Quel animal empêche-t-il de devenir trop nombreux ?', answer: 'L’oursin', wrong: ['La tortue', 'La raie', 'Le poisson-clown'] },
    ],
  },
  vase: {
    kind: 'inerte',
    portrait: 'Une boue très fine et marron. Elle vient de la terre : la pluie et les ravines l’apportent dans le lagon.',
    role: 'Elle trouble l’eau et cache la lumière. En se déposant, elle peut étouffer les coraux.',
    bad: 'Il y en a sur le récif : de la terre est arrivée avec la pluie.',
    gesture: 'Planter des arbres et de l’herbe sur les berges : les racines retiennent la terre.',
    questions: [
      { tab: 'portrait', prompt: 'D’où vient la vase ?', answer: 'De la terre, avec la pluie', wrong: ['Du fond de l’océan', 'Des poissons', 'Du corail mou'] },
      { tab: 'geste', prompt: 'Comment empêcher la terre d’arriver dans le lagon ?', answer: 'En plantant des arbres et de l’herbe', wrong: ['En ajoutant du sable', 'En retirant les coraux', 'En lavant l’eau au savon'] },
    ],
  },

  // ---------- Le jardin de corail ----------
  'corail-dur-acropora': {
    kind: 'animal',
    portrait: 'Un corail en forme de branches. C’est un animal fixé au fond ! Il pousse vite, mais il est fragile et se casse facilement.',
    role: 'Il fait grandir le récif rapidement et abrite les petits poissons entre ses branches.',
    good: 'Il a de nombreuses branches colorées.',
    bad: 'Il blanchit : l’eau est trop chaude et il perd les micro-algues qui le nourrissent.',
    gesture: 'Je garde mes palmes et mes mains loin de lui : un seul coup le casse.',
    questions: [
      { tab: 'sante', prompt: 'Pourquoi devient-il blanc ?', answer: 'Il perd les micro-algues qui le nourrissent', wrong: ['Il vieillit', 'Il dort', 'Il se couvre de sable'] },
      { tab: 'role', prompt: 'Qui se cache entre ses branches ?', answer: 'De petits poissons', wrong: ['Des raies', 'Des dauphins', 'Des tortues adultes'] },
    ],
  },
  'corail-dur-acropora-tabulaire': {
    kind: 'animal',
    portrait: 'Un corail plat, en forme de table ou de plateau. Il est dur et fixé au fond.',
    role: 'Il fait de l’ombre sur le récif : poissons et petits animaux s’abritent dessous.',
    good: 'Sa forme est intacte et colorée.',
    bad: 'Il est cassé ou il a blanchi.',
    gesture: 'Je ne m’assois pas et je ne m’appuie pas dessus, même s’il ressemble à une table.',
    questions: [
      { tab: 'portrait', prompt: 'À quel objet ressemble-t-il ?', answer: 'À une table', wrong: ['À une chaise', 'À un ballon', 'À une échelle'] },
      { tab: 'role', prompt: 'Qu’offre-t-il aux poissons ?', answer: 'De l’ombre et un abri', wrong: ['Du sable propre', 'De l’eau chaude', 'Des coquilles vides'] },
    ],
  },
  'corail-dur-cerveau': {
    kind: 'animal',
    portrait: 'Un corail très solide. Les creux et les bosses de sa surface ressemblent à un cerveau.',
    role: 'On le trouve dans les récifs anciens et stables. Il abrite de petites espèces.',
    good: 'Il est bien formé et coloré.',
    bad: 'Il blanchit et se couvre d’algues.',
    gesture: 'Je le regarde sans le toucher : sa surface est vivante.',
    questions: [
      { tab: 'role', prompt: 'Dans quels récifs vit-il ?', answer: 'Les récifs anciens et stables', wrong: ['Les récifs tout neufs', 'Les ports', 'Les rivières'] },
      { tab: 'sante', prompt: 'Quel est le mauvais signe pour lui ?', answer: 'Il blanchit et se couvre d’algues', wrong: ['Il devient plus gros', 'Il se met à bouger', 'Il change de forme chaque jour'] },
    ],
  },
  'corail-dur-porites': {
    kind: 'animal',
    portrait: 'Un corail en grosses boules arrondies. Il est dur, immobile, et vit très longtemps.',
    role: 'Il construit le récif lentement, mais solidement. De nombreux poissons s’abritent autour de lui.',
    good: 'Il est coloré et vivant.',
    bad: 'Il blanchit.',
    gesture: 'Je ne monte pas dessus, même s’il a l’air d’un rocher.',
    questions: [
      { tab: 'portrait', prompt: 'Quelle est sa forme ?', answer: 'De grosses boules', wrong: ['De fines branches', 'Une table plate', 'Un long tube'] },
      { tab: 'role', prompt: 'Comment construit-il le récif ?', answer: 'Lentement mais solidement', wrong: ['En une seule nuit', 'Avec des algues', 'Il ne le construit pas'] },
    ],
  },
  'corail-mou': {
    kind: 'animal',
    portrait: 'Un corail souple, beige ou marron, en forme de doigts. Il bouge avec les vagues.',
    role: 'Il abrite de petits animaux, mais il ne construit pas le récif.',
    good: 'Il vit au milieu de coraux durs bien vivants.',
    bad: 'Il prend toute la place des coraux durs : le récif s’affaiblit.',
    gesture: 'Je ne le touche pas, même s’il a l’air doux.',
    questions: [
      { tab: 'role', prompt: 'Que ne sait-il pas faire ?', answer: 'Construire le récif', wrong: ['Abriter des animaux', 'Bouger avec les vagues', 'Vivre dans l’eau salée'] },
      { tab: 'portrait', prompt: 'Que fait-il quand une vague passe ?', answer: 'Il bouge avec elle', wrong: ['Il se casse', 'Il s’enterre', 'Il s’envole'] },
    ],
  },
  eponge: {
    kind: 'animal',
    portrait: 'L’éponge est un animal ! Elle est fixée au fond et ne bouge pas. Elle peut avoir la forme de tubes, de boules ou de masses.',
    role: 'Elle filtre l’eau du lagon et la rend plus propre. Elle abrite aussi de petits animaux.',
    good: 'Elle vit à côté de coraux vivants.',
    bad: 'Elle prend la place des coraux durs.',
    gesture: 'Je ne l’arrache pas du fond : c’est un être vivant.',
    questions: [
      { tab: 'role', prompt: 'Quel service rend-elle au lagon ?', answer: 'Elle filtre l’eau', wrong: ['Elle fabrique du sable', 'Elle chasse les requins', 'Elle réchauffe l’eau'] },
      { tab: 'portrait', prompt: 'Comment l’éponge se déplace-t-elle ?', answer: 'Elle ne se déplace pas', wrong: ['Elle nage', 'Elle rampe', 'Elle saute'] },
    ],
  },
  'eponge-dysidea': {
    kind: 'animal',
    portrait: 'Une éponge verte ou brune, un peu spongieuse. Sa forme irrégulière peut faire penser à un cerveau.',
    role: 'Elle filtre l’eau du lagon et sert d’abri à de petits animaux.',
    good: 'Il y en a un peu, à côté de coraux vivants.',
    bad: 'Il y en a beaucoup : l’eau est polluée.',
    gesture: 'Je ne verse rien de sale dans les ravines : tout finit dans le lagon.',
    questions: [
      { tab: 'sante', prompt: 'Que se passe-t-il quand l’eau est polluée ?', answer: 'Elle devient très abondante', wrong: ['Elle devient rouge', 'Elle s’envole', 'Elle rétrécit toujours'] },
      { tab: 'portrait', prompt: 'À quoi sa forme peut-elle faire penser ?', answer: 'À un cerveau', wrong: ['À une étoile', 'À une table', 'À un poisson'] },
    ],
  },
  benitier: {
    kind: 'animal',
    size: '15 à 35 cm',
    food: 'Plancton filtré dans l’eau, avec l’aide de micro-algues',
    portrait: 'Un grand coquillage à la coquille ondulée, installé dans le récif. Son manteau bleu, vert ou brun se voit quand il s’ouvre.',
    role: 'Il filtre l’eau. Des micro-algues vivent dans son corps et l’aident à se nourrir grâce à la lumière.',
    good: 'L’eau est claire et le récif est bien protégé du braconnage.',
    bad: 'Il disparaît quand l’eau se trouble ou quand on le ramasse.',
    gesture: 'Je ne fais pas d’ombre exprès et je ne mets jamais les doigts dedans.',
    questions: [
      { tab: 'role', prompt: 'Qui l’aide à se nourrir ?', answer: 'Des micro-algues', wrong: ['Des crabes', 'Des tortues', 'Des oiseaux'] },
      { tab: 'sante', prompt: 'De quelle eau a-t-il besoin ?', answer: 'Une eau claire', wrong: ['Une eau boueuse', 'Une eau glacée', 'Une eau douce'] },
    ],
  },

  // ---------- Les habitants du récif ----------
  'poisson-perroquet': {
    kind: 'animal',
    size: '30 cm à 1 m',
    food: 'Algues et corail',
    portrait: 'Un gros poisson très coloré. Sa bouche est un bec solide, comme celui d’un perroquet. Il vit souvent en groupe.',
    role: 'Il racle les algues et nettoie le récif. Il broie le corail et le rejette en sable blanc.',
    good: 'Il y en a beaucoup : le récif est bien nettoyé.',
    bad: 'Il n’y en a plus : les algues prennent toute la place.',
    gesture: 'Je respecte les zones où la pêche est interdite.',
    questions: [
      { tab: 'role', prompt: 'Que devient le corail qu’il broie ?', answer: 'Du sable blanc', wrong: ['Des algues', 'De la vase', 'Des coquillages'] },
      { tab: 'portrait', prompt: 'À quoi ressemble sa bouche ?', answer: 'À un bec', wrong: ['À une trompe', 'À une ventouse', 'À une pince'] },
    ],
  },
  'chirurgien-bagnard': {
    kind: 'animal',
    size: 'Environ 25 cm',
    food: 'Algues',
    portrait: 'Un poisson plat et clair, avec des rayures noires verticales et une nageoire jaune sur le dos. Il vit en groupe.',
    role: 'C’est un jardinier du récif : il broute les algues et les empêche d’envahir les coraux.',
    good: 'Un banc broute ici : les algues et le corail sont en équilibre.',
    bad: 'S’il disparaît, les algues poussent trop.',
    gesture: 'Je ne lui donne pas de pain : il a besoin de ses algues.',
    questions: [
      { tab: 'role', prompt: 'Quel est son métier dans le récif ?', answer: 'Jardinier', wrong: ['Facteur', 'Chasseur de requins', 'Fabricant de coquilles'] },
      { tab: 'portrait', prompt: 'Comment sont ses rayures ?', answer: 'Noires et verticales', wrong: ['Rouges et rondes', 'Bleues et couchées', 'Il n’en a pas'] },
    ],
  },
  'poisson-papillon': {
    kind: 'animal',
    size: 'Environ 20 cm',
    food: 'Polypes du corail et petits invertébrés',
    portrait: 'Un poisson jaune et blanc, plat comme une feuille, avec une bande noire sur l’œil. Il vit souvent en couple.',
    role: 'Il mange les minuscules animaux qui forment le corail.',
    good: 'Il est là : il reste des coraux bien vivants.',
    bad: 'Il s’en va quand le corail meurt.',
    gesture: 'Je protège le corail : c’est son garde-manger.',
    questions: [
      { tab: 'sante', prompt: 'Que nous apprend sa présence ?', answer: 'Il reste des coraux vivants', wrong: ['L’eau est boueuse', 'Il n’y a plus de corail', 'Il va pleuvoir'] },
      { tab: 'portrait', prompt: 'Qu’a-t-il sur l’œil ?', answer: 'Une bande noire', wrong: ['Une tache bleue', 'Une épine', 'Une étoile blanche'] },
    ],
  },
  'idole-des-maures': {
    kind: 'animal',
    size: '20 à 25 cm',
    food: 'Éponges, algues et petits invertébrés',
    portrait: 'Un poisson noir, blanc et jaune, au corps plat. Un long filament blanc flotte sur son dos.',
    role: 'Elle mange des éponges et des algues. Elle nage souvent en couple ou en petit groupe.',
    good: 'On la voit surtout dans les récifs en bonne santé.',
    gesture: 'Je la suis des yeux, sans la poursuivre à la nage.',
    questions: [
      { tab: 'portrait', prompt: 'Qu’est-ce qui flotte sur son dos ?', answer: 'Un long filament blanc', wrong: ['Une coquille', 'Une algue verte', 'Une pince'] },
      { tab: 'sante', prompt: 'Dans quels récifs la voit-on surtout ?', answer: 'Les récifs en bonne santé', wrong: ['Les récifs morts', 'Les récifs couverts de vase', 'Les récifs sans éponges'] },
    ],
  },
  'poisson-clown': {
    kind: 'animal',
    size: '10 à 15 cm',
    food: 'Plancton, petites proies et algues',
    portrait: 'Son dos est sombre, son ventre jaune-orangé, avec trois bandes blanches. Il vit seulement dans notre région de l’océan Indien.',
    role: 'Il vit au milieu des tentacules d’une anémone. Ils piquent les autres animaux : lui, il est à l’abri.',
    good: 'Il est là : son anémone est en bonne santé.',
    bad: 'Si la mer chauffe trop, l’anémone meurt et il perd sa maison.',
    gesture: 'Je ne touche ni le poisson ni son anémone.',
    questions: [
      { tab: 'role', prompt: 'Où vit-il ?', answer: 'Dans une anémone', wrong: ['Dans une coquille', 'Dans le sable', 'Dans une éponge'] },
      { tab: 'sante', prompt: 'Qu’est-ce qui menace sa maison ?', answer: 'La mer qui chauffe', wrong: ['Le vent', 'La nuit', 'Les étoiles de mer'] },
    ],
  },
  'demoiselle-a-trois-bandes': {
    kind: 'animal',
    size: '8 à 10 cm',
    food: 'Plancton, petits invertébrés et algues',
    portrait: 'Un petit poisson blanc avec trois bandes noires verticales. Elle vit en petit groupe et défend son territoire.',
    role: 'Elle habite dans les coraux branchus : c’est sa maison et sa cachette.',
    good: 'Elle est là : les coraux branchus sont vivants.',
    bad: 'Elle disparaît quand les coraux branchus meurent.',
    gesture: 'Je ne casse pas le corail branchu : toute une famille vit dedans.',
    questions: [
      { tab: 'role', prompt: 'Où habite-t-elle ?', answer: 'Dans les coraux branchus', wrong: ['Dans les herbiers', 'Dans une anémone', 'Sous le sable'] },
      { tab: 'portrait', prompt: 'Combien a-t-elle de bandes noires ?', answer: 'Trois', wrong: ['Une', 'Cinq', 'Dix'] },
    ],
  },
  'demoiselle-bleue-verte': {
    kind: 'animal',
    size: 'Environ 10 cm',
    food: 'Plancton',
    portrait: 'Un petit poisson bleu-vert brillant. Elle nage sans cesse, en grands bancs, au-dessus des coraux.',
    role: 'Elle attrape le plancton qui flotte dans l’eau et vit tout près des coraux.',
    good: 'Un grand banc nage ici : le récif est vivant et plein de recoins.',
    gesture: 'J’approche doucement : un banc effrayé dépense beaucoup d’énergie.',
    questions: [
      { tab: 'role', prompt: 'Que mange-t-elle ?', answer: 'Du plancton', wrong: ['Des oursins', 'Du sable', 'Des tortues'] },
      { tab: 'portrait', prompt: 'Comment vit-elle ?', answer: 'En grands bancs', wrong: ['Toute seule', 'Cachée dans le sable', 'Dans une coquille'] },
    ],
  },
  'murene-etoilee': {
    kind: 'animal',
    size: '60 à 80 cm',
    food: 'Crustacés, mollusques et petits poissons',
    portrait: 'C’est un poisson, même si son corps est long comme celui d’un serpent. Il est clair, couvert de taches sombres.',
    role: 'Elle se cache le jour dans un trou du récif et chasse surtout la nuit. Elle vit seule.',
    good: 'Elle est là : le récif est vivant et plein de cachettes.',
    gesture: 'Je ne mets jamais la main dans un trou du récif.',
    questions: [
      { tab: 'portrait', prompt: 'La murène est…', answer: 'Un poisson', wrong: ['Un serpent', 'Un ver', 'Une anémone'] },
      { tab: 'role', prompt: 'Quand chasse-t-elle surtout ?', answer: 'La nuit', wrong: ['À midi', 'Le matin', 'Elle ne chasse pas'] },
    ],
  },
  'merou-tapis': {
    kind: 'animal',
    size: 'Jusqu’à 1 m',
    food: 'Poissons et crustacés',
    portrait: 'Un gros poisson trapu, brun et tacheté. Il vit seul.',
    role: 'C’est un grand chasseur : il est tout en haut de la chaîne alimentaire du récif.',
    good: 'Il trouve assez de proies : la chaîne alimentaire est complète.',
    bad: 'Il est vulnérable. Sans lui, il manque un maillon à la chaîne.',
    gesture: 'En famille, je demande si le poisson acheté a été pêché dans le respect des règles.',
    questions: [
      { tab: 'role', prompt: 'Quelle est sa place dans la chaîne alimentaire ?', answer: 'Tout en haut', wrong: ['Tout en bas', 'Il n’en fait pas partie', 'Juste après les algues'] },
      { tab: 'sante', prompt: 'Que montre sa présence ?', answer: 'La chaîne alimentaire est complète', wrong: ['Le corail est mort', 'L’eau est trop froide', 'Il n’y a plus de proies'] },
    ],
  },
  'tortue-imbriquee': {
    kind: 'animal',
    size: 'Environ 90 cm',
    food: 'Surtout des éponges',
    portrait: 'Une tortue au bec crochu. Les plaques de sa carapace se chevauchent comme les tuiles d’un toit.',
    role: 'Elle mange des éponges sur le récif. Elle vit seule.',
    good: 'Elle est là : le récif est en très bonne santé.',
    bad: 'Elle est en danger critique : on l’a longtemps chassée pour ses écailles.',
    gesture: 'Je n’achète jamais d’objet en écaille de tortue.',
    questions: [
      { tab: 'portrait', prompt: 'À quoi ressemblent les plaques de sa carapace ?', answer: 'Aux tuiles d’un toit', wrong: ['À des étoiles', 'À des plumes', 'À des feuilles'] },
      { tab: 'sante', prompt: 'Pourquoi l’a-t-on longtemps chassée ?', answer: 'Pour ses écailles', wrong: ['Pour ses œufs en or', 'Parce qu’elle mord', 'Pour son bec'] },
    ],
  },

  // ---------- Les signaux d'alerte ----------
  'corail-recemment-mort': {
    kind: 'inerte',
    portrait: 'Un corail qui vivait encore il y a peu. Il est dur, blanc ou gris, sans aucune couleur.',
    role: 'Les algues peuvent s’installer dessus. Le récif devient plus fragile.',
    bad: 'Le récif vient de subir un choc : chaleur, pollution ou piétinement.',
    gesture: 'Je nage à plat, sans poser les pieds sur le récif.',
    questions: [
      { tab: 'sante', prompt: 'Qu’est-ce qui peut tuer un corail ?', answer: 'La chaleur, la pollution, le piétinement', wrong: ['Les bébés poissons', 'La lumière de la lune', 'Le sable propre'] },
      { tab: 'role', prompt: 'Qu’est-ce qui peut s’installer dessus ?', answer: 'Des algues', wrong: ['Des arbres', 'Des raies', 'Des coquilles'] },
    ],
  },
  'debris-coralliens': {
    kind: 'inerte',
    portrait: 'Des morceaux de corail cassés, blancs ou gris. Ils sont posés au fond et bougent avec les vagues.',
    role: 'Ils servent parfois d’abri pour un moment. Mais ils racontent surtout qu’un récif a été cassé.',
    bad: 'Il y en a partout : tempête, piétinement ou blanchissement.',
    gesture: 'En bateau, on s’attache à une bouée au lieu de jeter l’ancre sur le corail.',
    questions: [
      { tab: 'role', prompt: 'Que racontent ces morceaux ?', answer: 'Un récif a été cassé', wrong: ['Un récif vient de naître', 'Un poisson a pondu', 'La marée est haute'] },
      { tab: 'geste', prompt: 'À quoi attache-t-on un bateau pour protéger le corail ?', answer: 'À une bouée', wrong: ['À une branche de corail', 'À une tortue', 'À un rocher vivant'] },
    ],
  },
  'algues-sur-coraux-morts': {
    kind: 'algue',
    portrait: 'Des algues vertes, brunes ou rougeâtres. Elles poussent en tapis ou en filaments sur le corail mort.',
    role: 'Elles nourrissent des poissons herbivores. Elles occupent la place laissée libre par le corail.',
    good: 'Il y en a un peu : les poissons ont à manger.',
    bad: 'Elles prennent la place du corail dur.',
    gesture: 'Je protège les poissons et les oursins qui les broutent.',
    questions: [
      { tab: 'portrait', prompt: 'Sur quoi poussent-elles ?', answer: 'Sur du corail mort', wrong: ['Sur les tortues', 'Sur les arbres', 'Dans les coquilles'] },
      { tab: 'role', prompt: 'Qui s’en nourrit ?', answer: 'Des poissons herbivores', wrong: ['Les murènes', 'Les raies', 'Les mérous'] },
    ],
  },
  'macroalgues-molles': {
    kind: 'algue',
    portrait: 'De grandes algues molles, vert clair ou jaunâtres. On dirait des lames ondulées qui dansent avec les vagues.',
    role: 'Elles produisent de l’oxygène et nourrissent certains poissons. Mais elles poussent vite et prennent de la place.',
    good: 'Il y en a un peu seulement.',
    bad: 'Elles recouvrent tout : les eaux usées les nourrissent comme un engrais.',
    gesture: 'À la maison, je ne jette ni huile ni produit toxique dans l’évier.',
    questions: [
      { tab: 'sante', prompt: 'Qu’est-ce qui les fait pousser trop vite ?', answer: 'Les eaux usées, comme un engrais', wrong: ['Le bruit des bateaux', 'Les poissons', 'Le vent'] },
      { tab: 'role', prompt: 'Que produisent-elles d’utile ?', answer: 'De l’oxygène', wrong: ['Du sable', 'Des coquilles', 'De la lumière'] },
    ],
  },
  'demoiselle-noire-gregoire': {
    kind: 'animal',
    size: 'Environ 12 cm',
    food: 'Algues',
    portrait: 'Un petit poisson noir avec une bande blanche verticale. Il défend son territoire avec beaucoup de courage.',
    role: 'C’est un fermier : il cultive des algues sur le corail mort et chasse les visiteurs.',
    good: 'Il y en a quelques-uns : tout va bien.',
    bad: 'Ils sont très nombreux : le récif est abîmé.',
    gesture: 'S’il fonce vers moi, je m’éloigne : il protège son jardin.',
    questions: [
      { tab: 'role', prompt: 'Que cultive-t-il ?', answer: 'Des algues', wrong: ['Du corail', 'Des éponges', 'Des coquillages'] },
      { tab: 'sante', prompt: 'S’ils sont très nombreux, que faut-il comprendre ?', answer: 'Le récif est abîmé', wrong: ['Le récif est en pleine forme', 'L’eau est plus claire', 'Les tortues arrivent'] },
    ],
  },
  'acanthaster-couronne-epines': {
    kind: 'animal',
    size: '25 à 40 cm',
    food: 'Corail vivant',
    portrait: 'Une grande étoile de mer avec 10 à 20 bras, couverte de piquants venimeux.',
    role: 'Elle mange le corail vivant. Derrière elle, il ne reste qu’un squelette tout blanc.',
    good: 'Il y en a très peu : le corail a le temps de repousser.',
    bad: 'Elles sont nombreuses : elles détruisent vite le corail.',
    gesture: 'Je ne la touche jamais. Si j’en vois plusieurs, je préviens un adulte de la Réserve marine.',
    danger: 'Ses piquants sont venimeux : la piqûre fait très mal. En cas de piqûre : sortir de l’eau, prévenir un adulte et appeler le 15.',
    questions: [
      { tab: 'role', prompt: 'Que laisse-t-elle derrière elle ?', answer: 'Un squelette de corail tout blanc', wrong: ['Du sable propre', 'Des algues vertes', 'Une coquille vide'] },
      { tab: 'portrait', prompt: 'Combien de bras peut-elle avoir ?', answer: '10 à 20', wrong: ['Toujours 5', '2 ou 3', 'Plus de 100'] },
    ],
  },
  'oursin-diademe': {
    kind: 'animal',
    size: '15 à 30 cm avec les piquants',
    food: 'Algues raclées sur la roche et le corail mort',
    portrait: 'Une boule noire entourée de très longs piquants fins. Il se cache le jour et sort la nuit.',
    role: 'C’est une tondeuse : il broute les algues qui pourraient étouffer le corail.',
    good: 'Il y en a juste assez pour garder les algues courtes.',
    bad: 'Trop peu : les algues envahissent tout. Trop : il manque des poissons pour les manger.',
    gesture: 'Je regarde où je pose les pieds et je porte des chaussures d’eau.',
    danger: 'Ses piquants se cassent dans la peau et contiennent du venin. En cas de piqûre : sortir de l’eau et prévenir un adulte.',
    questions: [
      { tab: 'role', prompt: 'Pourquoi le compare-t-on à une tondeuse ?', answer: 'Il broute les algues', wrong: ['Il fait du bruit', 'Il a des roues', 'Il coupe le corail vivant'] },
      { tab: 'sante', prompt: 'Que se passe-t-il s’il y a trop peu d’oursins ?', answer: 'Les algues envahissent tout', wrong: ['Le sable disparaît', 'L’eau devient douce', 'Les coraux poussent plus vite'] },
    ],
  },
};

export const ARTICLES: Record<string, Article> = { ...QUIZ_ARTICLES, ...EXTRA };

/** Nom, nom scientifique, photo et crédit d'une fiche, qu'elle vienne du quiz ou des espèces ajoutées. */
export function infoOf(id: string): { name: string; scientific?: string | null; image: string; credit?: string; drawn?: boolean } {
  const extra = EXTRA[id];
  if (extra) return { name: extra.name, scientific: extra.scientific, image: `/images/reef-check/${id}.webp`, credit: extra.credit, drawn: extra.drawn };
  const subject = SUBJECT_BY_ID[id];
  return { name: subject.name, scientific: subject.scientific, image: subject.image! };
}
