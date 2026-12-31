// Mode Confirmé : détail agrandi d'un dessin. Le jeu cherche lui-même la zone la plus dessinée, pour ne pas tomber sur du
// papier vide : rien à régler à la main quand un nouveau dessin arrive.

/** Côté de la fenêtre, en part du petit côté du dessin. */
const WINDOW = 0.62;
const GRID = 56;

export interface Detail {
  backgroundImage: string;
  backgroundSize: string;
  backgroundPosition: string;
}
const cache = new Map<string, Detail>();
export const detailOf = (src: string): Detail => cache.get(src) ?? { backgroundImage: `url("${src}")`, backgroundSize: '200%', backgroundPosition: '50% 50%' };

/** À appeler une fois l'image chargée, avant de montrer les cartes. */
export function findDetail(src: string, img: HTMLImageElement) {
  if (cache.has(src) || !img.naturalWidth) return;
  const scale = GRID / Math.min(img.naturalWidth, img.naturalHeight);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);
  // Couleur du papier : la plus fréquente, par paquets de 32.
  const bins = new Map<number, number>();
  for (let i = 0; i < data.length; i += 4) {
    const key = ((data[i] >> 5) << 6) | ((data[i + 1] >> 5) << 3) | (data[i + 2] >> 5);
    bins.set(key, (bins.get(key) ?? 0) + 1);
  }
  const top = [...bins].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
  const paper = [((top >> 6) & 7) * 32 + 16, ((top >> 3) & 7) * 32 + 16, (top & 7) * 32 + 16];
  // Dessin très allongé (la murène) : toute la hauteur, sinon on ne voit qu'un bout de trait.
  const long = Math.max(w, h) / Math.min(w, h) > 2.5;
  const side = Math.round(GRID * (long ? 1 : WINDOW));
  let best = { score: -1, x: 0, y: 0 };
  for (let y = 0; y <= h - side; y += 2)
    for (let x = 0; x <= w - side; x += 2) {
      let ink = 0;
      for (let v = y; v < y + side; v += 2)
        for (let u = x; u < x + side; u += 2) {
          const i = (v * w + u) * 4;
          // Plafond bas : un trait de crayon compte presque autant qu'un aplat au feutre.
          ink += Math.min(45, Math.abs(data[i] - paper[0]) + Math.abs(data[i + 1] - paper[1]) + Math.abs(data[i + 2] - paper[2]));
        }
      // Les bords portent souvent du texte ou la table : à encre égale, le milieu gagne.
      const away = Math.hypot((x + side / 2) / w - 0.5, (y + side / 2) / h - 0.5);
      const score = ink * (1 - (long ? 0.6 : 1.2) * away);
      if (score > best.score) best = { score, x, y };
    }
  cache.set(src, {
    backgroundImage: `url("${src}")`,
    backgroundSize: `${(100 * w) / side}% ${(100 * h) / side}%`,
    backgroundPosition: `${w > side ? (100 * best.x) / (w - side) : 50}% ${h > side ? (100 * best.y) / (h - side) : 50}%`,
  });
}
