// Bouton « retour » du téléphone (ou du navigateur) : il ferme ce qui est ouvert, une étape à la fois, au lieu de quitter le jeu.
// Une étape ouverte = une entrée dans l'historique, posée juste après l'appui : Chrome saute les entrées posées sans geste de l'élève.
// L'adresse de la page ne change pas.
import { useEffect, useRef } from 'react';

interface Layer {
  close: { current: () => void };
}
/** Étapes ouvertes, de la plus ancienne à la plus récente. */
const layers: Layer[] = [];
const depthOf = (state: unknown): number => (state as { en?: number } | null)?.en ?? 0;
/** Nombre d'entrées posées dans l'historique. */
let depth = typeof window === 'undefined' ? 0 : depthOf(window.history.state);
/** On vient de retirer nous-mêmes des entrées : le « popstate » à venir n'est pas un appui de l'élève. */
let ours = false;
let planned = false;

function settle() {
  planned = false;
  if (ours) return;
  while (depth < layers.length) window.history.pushState({ ...window.history.state, en: ++depth }, '');
  if (depth > layers.length) {
    // Fermé avec un bouton de l'écran : on retire les entrées devenues inutiles.
    ours = true;
    window.history.go(layers.length - depth);
  }
}
/** Une fois pour tous les changements du même affichage (fermer la fiche et ouvrir le carnet, par exemple). */
const plan = () => {
  if (planned) return;
  planned = true;
  queueMicrotask(settle);
};

if (typeof window !== 'undefined')
  window.addEventListener('popstate', (e) => {
    depth = depthOf(e.state);
    if (ours) {
      ours = false;
      plan();
      return;
    }
    const closing = layers.slice(depth).reverse();
    closing.forEach((layer) => layer.close.current());
    if (!closing.length) plan();
  });

/** `steps` : nombre d'étapes ouvertes ici (0 = fermé). `close` en ferme une. */
export function useBack(steps: number, close: () => void) {
  const latest = useRef(close);
  const mine = useRef<Layer[]>([]);
  useEffect(() => {
    latest.current = close;
  });
  useEffect(() => {
    const own = mine.current;
    while (own.length < steps) {
      const layer = { close: latest };
      own.push(layer);
      layers.push(layer);
    }
    while (own.length > steps) layers.splice(layers.indexOf(own.pop()!), 1);
    plan();
  }, [steps]);
  useEffect(() => {
    const own = mine.current;
    return () => {
      while (own.length) layers.splice(layers.indexOf(own.pop()!), 1);
      plan();
    };
  }, []);
}
