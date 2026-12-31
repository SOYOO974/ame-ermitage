// Vie de nuit dans le lagon en 3D : qui dort, qui sort. Rien sur les autres espèces : on n'affirme que ce qui est vérifié.
// Mêmes informations que les fiches et les schémas. Cherché le 31/12/2026 : crabe fantôme, couronne d'épines (surtout active la nuit,
// parfois le jour quand elles sont nombreuses), repos nocturne des tortues vertes et imbriquées.
import type { ZoneId } from './zones';

const SLEEP = [
  'tortue-verte', 'tortue-imbriquee', 'baliste-picasso', 'poisson-perroquet', 'chirurgien-bagnard', 'chirurgien-voile', 'nason-licorne', 'poisson-papillon', 'poisson-ange-empereur', 'poisson-clown',
  'demoiselle-a-trois-bandes', 'demoiselle-bleue-verte', 'demoiselle-noire-gregoire', 'sergent-major', 'labre-nettoyeur', 'poisson-oiseau', 'girelle-paon', 'zourite',
];
/** Un seul mot, affiché sous le nom de l'espèce. */
const AWAKE: Record<string, string> = {
  'crabe-fantome': 'sort',
  'corail-dur-acropora': 'pêche',
  'corail-dur-cerveau': 'pêche',
  'corail-chou-fleur': 'pêche',
  'corail-champignon': 'pêche',
  'murene-etoilee': 'chasse',
  'murene-javanaise': 'chasse',
  'poisson-porc-epic': 'chasse',
  'poisson-soldat': 'sort',
  'requin-corail': 'chasse',
  langouste: 'sort',
  porcelaine: 'sort',
  cone: 'chasse',
  'oursin-crayon': 'sort',
  'dauphin-long-bec': 'chasse',
  'requin-marteau': 'chasse',
  'petrel-de-barau': 'rentre au nid',
  'puffin-tropical': 'rentre au nid',
  'acanthaster-couronne-epines': 'mange',
  'oursin-diademe': 'sort',
};
export const nightOf = (id: string): { word: string; sleeps: boolean } | null => (SLEEP.includes(id) ? { word: 'dort', sleeps: true } : AWAKE[id] ? { word: AWAKE[id], sleeps: false } : null);

export const NIGHT_TEXT: Record<ZoneId, string> = {
  jardin: 'Les crabes fantômes sortent. On reste sans lampe : la lumière trompe les oiseaux de mer.',
  herbier: 'La tortue verte se pose et dort.',
  corail: 'Le plancton brille. Des coraux sortent leurs tentacules pour le pêcher.',
  habitants: 'Les poissons du jour dorment. Les murènes partent chasser.',
  tresors: 'Langoustes, porcelaines et oursins sortent. Le zourite, lui, dort.',
  large: 'Le pétrel de Barau rentre au nid. Les lumières des villes peuvent le tromper.',
  alerte: 'La couronne d’épines mange surtout la nuit. L’oursin diadème sort brouter.',
};
