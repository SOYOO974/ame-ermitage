// Carnet « Je l'ai vu » : ce que l'élève a observé en vrai, avec l'endroit touché sur le plan du lagon et le jour.
// Tout reste sur l'appareil : aucun envoi, aucun nom, aucun GPS, aucune photo. Aucun XP non plus, pour que personne
// n'ait intérêt à inventer. Clé à part : « Recommencer une partie » n'efface pas des observations réelles.
import { useState } from 'react';
import { zoneOf } from './zones';

const CARNET_KEY = 'ame_gardiens_lagon_carnet_v1';
/** Garde-fou sur la taille : les plus anciennes notes partent les premières. */
const MAX_NOTES = 600;

export type PlaceId = 'ciel' | 'large' | 'barriere' | 'corail' | 'sable' | 'plage';
/** Du large (en haut du plan) vers la plage (en bas). */
export const PLACES: { id: PlaceId; name: string; tip: string }[] = [
  { id: 'ciel', name: 'Dans le ciel', tip: 'Regarde les oiseaux de loin, sans faire de bruit.' },
  { id: 'large', name: 'Au large', tip: 'On l’observe depuis la plage ou un bateau. On n’y va pas à la nage.' },
  { id: 'barriere', name: 'Sur la barrière', tip: 'Les vagues y cassent fort : on la regarde de loin, on n’y va pas.' },
  { id: 'corail', name: 'Dans les coraux', tip: 'On flotte au-dessus, sans se mettre debout et sans toucher.' },
  { id: 'sable', name: 'Sable et herbier', tip: 'On avance doucement, sans marcher sur les herbes.' },
  { id: 'plage', name: 'Plage et rochers', tip: 'On regarde sans déranger, et on laisse les animaux sur place.' },
];
export const placeName = (id: PlaceId): string => PLACES.find((p) => p.id === id)?.name ?? '';

export interface Note {
  /** Identifiant de la fiche. */
  id: string;
  place: PlaceId;
  /** Jour de l'observation, AAAA-MM-JJ, à l'heure de l'appareil. */
  day: string;
}

const today = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const dayLabel = (day: string): string => {
  if (day === today()) return 'aujourd’hui';
  const [y, m, d] = day.split('-').map(Number);
  return `le ${d === 1 ? '1er' : d} ${new Date(y, m - 1, d).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`;
};
export const sameNote = (a: Note, b: Note): boolean => a.id === b.id && a.place === b.place && a.day === b.day;

const isNote = (n: unknown): n is Note => {
  if (!n || typeof n !== 'object') return false;
  const { id, place, day } = n as Note;
  return typeof id === 'string' && zoneOf(id) >= 0 && PLACES.some((p) => p.id === place) && /^\d{4}-\d{2}-\d{2}$/.test(day);
};

function load(): Note[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(CARNET_KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(isNote) : [];
  } catch {
    return [];
  }
}

function store(notes: Note[]): boolean {
  try {
    localStorage.setItem(CARNET_KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}

/** Notes du carnet, de la plus ancienne à la plus récente. `saved` est faux si l'appareil refuse d'enregistrer. */
export function useCarnet() {
  const [notes, setNotes] = useState<Note[]>(load);
  const [saved, setSaved] = useState(true);
  const commit = (next: Note[]) => {
    setNotes(next);
    setSaved(store(next));
  };

  /** Même fiche, même endroit, même jour : une seule note. */
  const add = (id: string, place: PlaceId) => {
    const note = { id, place, day: today() };
    commit([...notes.filter((n) => !sameNote(n, note)), note].slice(-MAX_NOTES));
  };
  const remove = (note: Note) => commit(notes.filter((n) => !sameNote(n, note)));

  return { notes, saved, add, remove };
}
