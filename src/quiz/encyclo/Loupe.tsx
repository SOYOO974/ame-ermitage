import { useRef, useState, type PointerEvent } from 'react';
import { Search } from 'lucide-react';

const ZOOM = 2.6;
/** Toutes les photos du quiz font 1200 × 900. */
const RATIO = 1200 / 900;

interface Lens {
  x: number;
  y: number;
  /** Taille de la photo à l'écran au moment du geste. */
  w: number;
  h: number;
  touch: boolean;
}

/** Photo à explorer : une loupe apparaît sous chaque doigt posé (deux élèves peuvent regarder en même temps). */
export function Loupe({ src, alt, focus = 0.5 }: { src: string; alt: string; focus?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [lenses, setLenses] = useState<Record<number, Lens>>({});
  const [used, setUsed] = useState(false);

  const move = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    const lens = { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height, touch: e.pointerType !== 'mouse' };
    setLenses((l) => ({ ...l, [e.pointerId]: lens }));
  };
  const end = (e: PointerEvent) =>
    setLenses((l) => {
      const { [e.pointerId]: _gone, ...rest } = l;
      return rest;
    });

  return (
    <div
      ref={box}
      className="en-photo"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setUsed(true);
        move(e);
      }}
      onPointerMove={(e) => e.pointerId in lenses && move(e)}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
    >
      <img src={src} alt={alt} draggable={false} style={{ objectPosition: `${focus * 100}% 50%` }} />
      {!used && (
        <span className="en-hint">
          <Search strokeWidth={2.2} aria-hidden="true" />
          Pose ton doigt sur la photo
        </span>
      )}
      {Object.entries(lenses).map(([id, l]) => {
        const { w, h } = l;
        // Même cadrage que object-fit: cover, pour que la loupe grossisse exactement ce qui est sous le doigt.
        const fullW = Math.max(w, h * RATIO);
        const fullH = fullW / RATIO;
        const size = Math.min(w, h) * 0.52;
        const left = Math.min(Math.max(l.x - size / 2, 0), w - size);
        // Au doigt, la loupe se place au-dessus de la main ; tout en haut, elle passe à côté.
        const up = l.touch ? l.y - size * 1.12 : l.y - size / 2;
        const top = Math.min(Math.max(up, 0), h - size);
        const side = l.touch && up < 0 ? (l.x < w / 2 ? size * 0.75 : -size * 0.75) : 0;
        return (
          <span
            key={id}
            className="en-lens"
            style={{
              width: size,
              height: size,
              transform: `translate(${Math.min(Math.max(left + side, 0), w - size)}px, ${top}px)`,
              backgroundImage: `url(${src})`,
              backgroundSize: `${fullW * ZOOM}px ${fullH * ZOOM}px`,
              backgroundPosition: `${size / 2 - (l.x + (fullW - w) * focus) * ZOOM}px ${size / 2 - (l.y + (fullH - h) / 2) * ZOOM}px`,
            }}
          />
        );
      })}
    </div>
  );
}
