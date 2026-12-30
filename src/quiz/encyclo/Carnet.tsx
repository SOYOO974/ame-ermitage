import { useEffect, useState } from 'react';
import { BookOpen, Check, Eye, MapPin, Trash2, TriangleAlert, Undo2, X } from 'lucide-react';
import './carnet.css';
import { ARTICLES, infoOf } from './articles';
import { dayLabel, placeName, PLACES, sameNote, type Note, type PlaceId } from './notes';
import { tap } from './tap';
import { ARTICLE_COUNT } from './zones';

const mini = (id: string) => `/images/reef-check/mini/${id}.webp`;

/** Plan du lagon vu de la plage : six bandes à toucher, le large en haut, la plage en bas (à hauteur d'enfant). */
function LagoonMap({ picked, faces, onPick }: { picked: PlaceId | null; faces: (place: PlaceId) => string[]; onPick: (place: PlaceId) => void }) {
  return (
    <div className="ca-map" role="group" aria-label="Plan du lagon">
      <svg className="en-scene" viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h600v110H0z" fill="#bfe6f3" />
        <circle cx="520" cy="46" r="26" fill="#fbd679" />
        <path d="M330 40q14-14 28 0q14-14 28 0M400 72q10-10 20 0q10-10 20 0" fill="none" stroke="#06324a" strokeWidth="4" strokeLinecap="round" />
        <path d="M0 100h600v120H0z" fill="#0d5f80" />
        <path d="M0 140q50-12 100 0t100 0 100 0 100 0 100 0 100 0M0 176q50-12 100 0t100 0 100 0 100 0 100 0 100 0" fill="none" stroke="#2f86a6" strokeWidth="5" />
        <path d="M0 205q75-14 150 0t150 0 150 0 150 0v110H0z" fill="#2795b0" />
        <path d="M0 226q25-22 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0v24q-25 22-50 0t-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0z" fill="#fff" />
        <path d="M0 272q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#fff" strokeWidth="6" opacity="0.6" />
        <path d="M0 298q150-14 300 0t300 0v110H0z" fill="#1fa9b8" />
        {[330, 392, 452, 512, 566].map((x, i) => (
          <path key={x} transform={`translate(${x} ${388 - (i % 2) * 22})`} d="M0 0v-44M0-18l-18-20M0-24l18-18" fill="none" stroke={['#f2806a', '#f5b83d', '#d98bd0'][i % 3]} strokeWidth="9" strokeLinecap="round" />
        ))}
        <path d="M0 400q150-14 300 0t300 0v110H0z" fill="#7fdcd6" />
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${318 + i * 13} 492q${i % 2 ? 7 : -7}-18 ${i % 3 ? 4 : -5}-${34 + ((i * 7) % 16)}`} fill="none" stroke="#2f8a4c" strokeWidth="5" strokeLinecap="round" />
        ))}
        <path d="M0 500q150-16 300 0t300 0v100H0z" fill="#f0dcae" />
        <path d="M0 503q150-16 300 0t300 0" fill="none" stroke="#fff" strokeWidth="7" />
        <path d="M430 600q4-52 50-52t52 52zM520 600q2-34 36-34t40 34z" fill="#6b6a66" />
      </svg>
      {PLACES.map((p) => {
        const here = faces(p.id);
        return (
          <button key={p.id} type="button" className={`ca-place${picked === p.id ? ' is-on' : ''}`} aria-pressed={picked === p.id} {...tap(() => onPick(p.id))}>
            <span className="ca-place-name">
              {picked === p.id ? <Check strokeWidth={3} aria-hidden="true" /> : <MapPin aria-hidden="true" />}
              {p.name}
            </span>
            {here.length > 0 && (
              <span className="ca-faces">
                {here.slice(0, 3).map((id) => (
                  <img key={id} src={mini(id)} alt="" draggable={false} />
                ))}
                {here.length > 3 && <b>+{here.length - 3}</b>}
                <span className="sr-only">
                  {here.length} {here.length > 1 ? 'découvertes' : 'découverte'}
                </span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface SightProps {
  id: string;
  notes: Note[];
  saved: boolean;
  onAdd: (place: PlaceId) => void;
  onRemove: (note: Note) => void;
  onCarnet: () => void;
  onClose: () => void;
}

/** « Où l'as-tu vu ? » : on touche l'endroit, puis on note. Les notes déjà prises s'effacent en deux appuis. */
export function SightView({ id, notes, saved, onAdd, onRemove, onCarnet, onClose }: SightProps) {
  const [place, setPlace] = useState<PlaceId | null>(null);
  const [done, setDone] = useState(false);
  const [erasing, setErasing] = useState<Note | null>(null);
  const info = infoOf(id);
  const { danger } = ARTICLES[id];
  const mine = notes.filter((n) => n.id === id).reverse();
  const spot = PLACES.find((p) => p.id === place);

  // Échap ferme le plan avant la fiche : on passe avant l'écoute de l'encyclopédie.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return (
    <div className="ca" role="dialog" aria-modal="true" aria-label={`${info.name} : je l’ai vu`}>
      <LagoonMap
        picked={place}
        faces={(p) => (p === place || mine.some((n) => n.place === p) ? [id] : [])}
        onPick={(p) => {
          setPlace(p);
          setDone(false);
        }}
      />
      <div className="ca-side">
        <div className="ca-who">
          <img src={mini(id)} alt="" draggable={false} />
          <h3>{done ? 'C’est noté !' : 'Où l’as-tu vu ?'}</h3>
        </div>
        <div className="ca-say" aria-live="polite">
          {!spot && <p>Touche l’endroit sur le plan. Pas sûr que ce soit bien « {info.name} » ? Compare d’abord avec la photo.</p>}
          {spot && (
            <p>
              <b>{spot.name}.</b> {spot.tip}
            </p>
          )}
          {done && !saved && <p>Cet appareil ne garde pas le carnet : il s’effacera en fermant la page.</p>}
        </div>
        {danger && (
          <p className="en-sign is-danger">
            <TriangleAlert strokeWidth={2.4} aria-hidden="true" />
            <span>
              <b>Attention.</b> {danger}
            </span>
          </p>
        )}
        {mine.length > 0 && (
          <ul className="ca-mine" aria-label="Déjà noté">
            {mine.map((n) => {
              const sure = !!erasing && sameNote(erasing, n);
              return (
                <li key={n.place + n.day}>
                  <span>
                    {placeName(n.place)}
                    <small>{dayLabel(n.day)}</small>
                  </span>
                  <button
                    type="button"
                    className={sure ? 'is-sure' : ''}
                    aria-label={sure ? undefined : `Effacer : ${placeName(n.place)}, ${dayLabel(n.day)}`}
                    {...tap(() => {
                      if (!sure) return setErasing(n);
                      setErasing(null);
                      setDone(false);
                      onRemove(n);
                    })}
                  >
                    <Trash2 aria-hidden="true" />
                    {sure && 'Effacer ?'}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div className="en-bar">
        <button type="button" className="en-btn" aria-label="Revenir à la fiche" {...tap(onClose)}>
          <Undo2 aria-hidden="true" />
          <span>Fiche</span>
        </button>
        {done ? (
          <button type="button" className="en-btn is-main is-known" {...tap(onCarnet)}>
            <BookOpen aria-hidden="true" />
            <span>Voir mon carnet</span>
          </button>
        ) : (
          <button
            type="button"
            className="en-btn is-main"
            disabled={!place}
            {...tap(() => {
              if (!place) return;
              onAdd(place);
              setErasing(null);
              setDone(true);
            })}
          >
            <Eye aria-hidden="true" />
            <span>Noter dans mon carnet</span>
          </button>
        )}
      </div>
    </div>
  );
}

/** Le carnet : le plan avec les découvertes à leur place, et la liste. Toucher un endroit filtre la liste. */
export function CarnetView({ notes, onOpen, onClose }: { notes: Note[]; onOpen: (id: string) => void; onClose: () => void }) {
  const [place, setPlace] = useState<PlaceId | null>(null);
  const recent = [...notes].reverse();
  const idsAt = (p: PlaceId | null) => [...new Set(recent.filter((n) => !p || n.place === p).map((n) => n.id))];
  const total = idsAt(null).length;
  const list = idsAt(place);

  return (
    <div className="ca" role="dialog" aria-modal="true" aria-label="Mon carnet du lagon">
      <LagoonMap picked={place} faces={idsAt} onPick={(p) => setPlace((now) => (now === p ? null : p))} />
      <div className="ca-side">
        <div>
          <h3>Mon carnet du lagon</h3>
          <p className="ca-total">
            {total} {total > 1 ? 'découvertes' : 'découverte'} sur {ARTICLE_COUNT}
            {place && <> · {placeName(place)} : {list.length}</>}
          </p>
        </div>
        {total === 0 && (
          <p className="ca-empty">Ton carnet est vide. Quand tu vois un animal ou une plante en vrai, ouvre sa fiche et touche « Je l’ai vu ».</p>
        )}
        {total > 0 && list.length === 0 && <p className="ca-empty">Rien de noté à cet endroit pour l’instant.</p>}
        <ul className="ca-list">
          {list.map((id) => {
            const seen = recent.filter((n) => n.id === id && (!place || n.place === place));
            return (
              <li key={id}>
                <button type="button" {...tap(() => onOpen(id))}>
                  <img src={mini(id)} alt="" draggable={false} />
                  <span>
                    {infoOf(id).name}
                    <small>
                      {placeName(seen[0].place)}, {dayLabel(seen[0].day)}
                      {seen.length > 1 && ` (noté ${seen.length} fois)`}
                    </small>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <small className="ca-note">Ce carnet reste sur cet appareil. On regarde, on ne touche pas, on n’emporte rien.</small>
      </div>
      <div className="en-bar">
        <button type="button" className="en-btn" {...tap(onClose)}>
          <X aria-hidden="true" />
          <span>Fermer</span>
        </button>
        {place && (
          <button type="button" className="en-btn is-main is-known" {...tap(() => setPlace(null))}>
            <BookOpen aria-hidden="true" />
            <span>Tout voir</span>
          </button>
        )}
      </div>
    </div>
  );
}
