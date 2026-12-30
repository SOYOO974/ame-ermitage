import { useEffect, useState, type ReactNode } from 'react';
import { Check, TriangleAlert, Undo2 } from 'lucide-react';
import './schema.css';
import type { Schema } from './schemas';
import { tap } from './tap';

/** Schéma plein écran : on touche une partie (sur le dessin, son numéro ou son nom), ou on change la situation. */
export function SchemaView({ schema, name, onClose }: { schema: Schema; name: string; onClose: () => void }) {
  const [mode, setMode] = useState(schema.modes[0]);
  const [partId, setPartId] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const part = schema.parts.find((p) => p.id === partId);

  const pick = (id: string) => {
    setPartId(id);
    setSeen((s) => (s.includes(id) ? s : [...s, id]));
  };

  // Échap ferme le schéma avant la fiche : on passe avant l'écoute de l'encyclopédie.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const box = ({ id, children }: { id: string; children: ReactNode }) => (
    <g key={id} className={`sc-part${partId === id ? ' is-on' : ''}`} {...tap(() => pick(id))}>
      {children}
    </g>
  );

  return (
    <div className="en-schema" role="dialog" aria-modal="true" aria-label={`${name} : comment ça marche`}>
      <div className="en-schema-art" style={{ background: `linear-gradient(${mode.water[0]}, ${mode.water[1]})` }}>
        <svg className="en-scene" viewBox="0 0 600 560" preserveAspectRatio="xMidYMax meet" role="group" aria-label={schema.title}>
          {schema.draw(mode.id, box)}
          {schema.parts.map((p, i) => (
            <g
              key={p.id}
              className={`sc-spot${partId === p.id ? ' is-on' : ''}${seen.includes(p.id) ? ' is-seen' : ''}`}
              transform={`translate(${p.x} ${p.y})`}
              role="button"
              tabIndex={0}
              aria-label={p.name}
              aria-pressed={partId === p.id}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                pick(p.id);
              }}
              {...tap(() => pick(p.id))}
            >
              <circle r="36" fill="transparent" />
              <circle r="21" className="sc-spot-dot" />
              <text textAnchor="middle" dominantBaseline="central">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="en-schema-side">
        <h3>{schema.title}</h3>
        <div className="en-schema-say" aria-live="polite" key={part?.id ?? mode.id}>
          <h4>
            {part && <i>{schema.parts.indexOf(part) + 1}</i>}
            {part?.name ?? mode.label}
          </h4>
          <p>{part?.text ?? mode.text}</p>
          {part?.danger && (
            <p className="en-sign is-danger">
              <TriangleAlert strokeWidth={2.4} aria-hidden="true" />
              <span>
                <b>Attention.</b> {part.danger}
              </span>
            </p>
          )}
        </div>
        <div className="en-schema-parts">
          {schema.parts.map((p, i) => (
            <button key={p.id} type="button" className={partId === p.id ? 'is-on' : ''} aria-pressed={partId === p.id} {...tap(() => pick(p.id))}>
              <i>{seen.includes(p.id) ? <Check strokeWidth={3.5} aria-hidden="true" /> : i + 1}</i>
              {p.name}
            </button>
          ))}
        </div>
        <small className="en-schema-note">
          {seen.length < schema.parts.length ? `Touche les numéros : ${seen.length} sur ${schema.parts.length}.` : 'Bravo, tu as tout exploré !'} Dessin simplifié.
        </small>
      </div>

      <div className="en-schema-bar">
        <button type="button" className="en-btn" aria-label="Revenir à la fiche" {...tap(onClose)}>
          <Undo2 aria-hidden="true" />
          <span>Fiche</span>
        </button>
        <div className="en-schema-modes" role="group" aria-label="Changer la situation">
          {schema.modes.map((m) => (
            <button
              key={m.id}
              type="button"
              className={mode.id === m.id ? 'is-on' : ''}
              aria-pressed={mode.id === m.id}
              {...tap(() => {
                setMode(m);
                setPartId(null);
              })}
            >
              <m.icon aria-hidden="true" />
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
