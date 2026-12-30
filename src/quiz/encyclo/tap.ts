import type { MouseEvent, PointerEvent } from 'react';

// Appui au doigt pour grand écran tactile. Un « click » du navigateur ne part que du premier doigt posé : sur le tableau
// de la classe, une main appuyée ou un deuxième élève bloquerait tous les boutons. Ici chaque doigt compte.
const starts = new Map<number, { x: number; y: number; el: EventTarget }>();

/** Tremblement toléré pendant l'appui : proportionnel à l'écran, un doigt sur un mur glisse plus que sur une tablette. */
export const slop = () => Math.max(18, window.innerWidth * 0.013);

export function tap(run: () => void) {
  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.button === 0) starts.set(e.pointerId, { x: e.clientX, y: e.clientY, el: e.currentTarget });
    },
    onPointerCancel: (e: PointerEvent) => void starts.delete(e.pointerId),
    onPointerUp: (e: PointerEvent) => {
      const s = starts.get(e.pointerId);
      starts.delete(e.pointerId);
      if (!s || s.el !== e.currentTarget || Math.hypot(e.clientX - s.x, e.clientY - s.y) > slop()) return;
      run();
    },
    // Clavier et lecteurs d'écran. Le « click » qui suit un appui (traité ou annulé) est ignoré : il tomberait sur l'écran suivant.
    onClick: (e: MouseEvent) => {
      if (e.detail === 0) run();
    },
  };
}
