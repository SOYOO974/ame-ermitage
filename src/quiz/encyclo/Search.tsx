import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Delete, Eye, Keyboard, Search as SearchIcon, Star, X } from 'lucide-react';
import './search.css';
import { ARTICLES, infoOf, KIND_LABEL } from './articles';
import { search } from './find';
import { tap } from './tap';
import { ZONES, zoneOf } from './zones';

const IDEAS = ['Tortue', 'Requin', 'Dauphin', 'Oiseau', 'Crabe', 'Coquillage', 'Corail', 'Plante', 'Algue', 'Danger'];
const ROWS = ['azertyuiop', 'qsdfghjklm', 'wxcvbn'];

/** Tableau tactile ou tablette : clavier dessiné par le jeu. Le tableau de la classe n'en a pas toujours un, et une main d'élève doit l'atteindre.
    Au téléphone, celui du téléphone est meilleur ; sur ordinateur, le vrai clavier suffit. */
const wantsKeys = () => window.matchMedia('(any-pointer: coarse)').matches && Math.min(window.innerWidth, window.innerHeight) >= 600;

interface Props {
  mastered: string[];
  spotted: Set<string>;
  /** Une fiche est ouverte par-dessus : la recherche attend dessous, intacte. */
  covered: boolean;
  onOpen: (id: string) => void;
  onClose: () => void;
}

export function SearchView({ mastered, spotted, covered, onOpen, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [keys, setKeys] = useState(wantsKeys);
  const [big] = useState(() => Math.min(window.innerWidth, window.innerHeight) >= 600);
  const field = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const found = useMemo(() => search(query), [query]);
  const asked = query.trim();
  const total = found.main.length + found.about.length;

  // Prêt à écrire dès l'ouverture. Le « click » qui suit l'appui sur le bouton retirerait le curseur : on le remet.
  useLayoutEffect(() => {
    const focus = () => field.current?.focus({ preventScroll: true });
    focus();
    window.addEventListener('click', focus, { once: true });
    const stop = window.setTimeout(() => window.removeEventListener('click', focus), 500);
    return () => {
      window.clearTimeout(stop);
      window.removeEventListener('click', focus);
    };
  }, []);

  useEffect(() => void results.current?.scrollTo(0, 0), [query]);

  // Clavier du téléphone ouvert : on se range dans la partie encore visible. Des marges, pas une hauteur : l'accueil ne doit jamais dépasser dessous.
  const [room, setRoom] = useState<{ top: number; under: number } | null>(null);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const fit = () => setRoom(view.scale === 1 && window.innerHeight - view.height > 80 ? { top: view.offsetTop, under: Math.max(0, window.innerHeight - view.height - view.offsetTop) } : null);
    fit();
    view.addEventListener('resize', fit);
    view.addEventListener('scroll', fit);
    return () => {
      view.removeEventListener('resize', fit);
      view.removeEventListener('scroll', fit);
    };
  }, []);

  /** Le clavier se range avant de partir. */
  const leave = () => {
    field.current?.blur();
    onClose();
  };

  const card = (id: string) => (
    <li key={id}>
      <button type="button" {...tap(() => {
        field.current?.blur();
        onOpen(id);
      })}>
        <img src={`/images/reef-check/mini/${id}.webp`} alt="" draggable={false} />
        <span>
          {infoOf(id).name}
          <small>
            {KIND_LABEL[ARTICLES[id].kind]} · {ZONES[zoneOf(id)].short}
          </small>
        </span>
        {spotted.has(id) && <Eye className="is-eye" role="img" aria-label="Vu en vrai" />}
        {mastered.includes(id) && <Star className="is-star" fill="currentColor" strokeWidth={0} role="img" aria-label="Fiche maîtrisée" />}
      </button>
    </li>
  );

  return (
    <div className={`se${room ? ' is-typing' : ''}`} role="dialog" aria-modal="true" aria-label="Rechercher dans l’encyclopédie" inert={covered} style={{ paddingTop: room?.top, paddingBottom: room?.under }}>
      <form
        className="se-field"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          field.current?.blur();
        }}
      >
        {/* Toujours visible, même quand le clavier du téléphone cache le bas de l'écran. */}
        <button type="button" className="en-btn is-icon" aria-label="Sortir de la recherche" {...tap(leave)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <label>
          <SearchIcon aria-hidden="true" />
          <span className="sr-only">Nom d’un animal, d’une plante ou d’une algue</span>
          <input
            ref={field}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onContextMenu={(e) => e.stopPropagation()}
            placeholder="Un animal, une plante…"
            inputMode={keys ? 'none' : 'search'}
            enterKeyHint="search"
            maxLength={40}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </label>
        {query && (
          <button type="button" className="en-btn is-icon" aria-label="Effacer le mot" {...tap(() => {
            setQuery('');
            // On n'ouvre pas le clavier de force : l'élève voulait peut-être seulement effacer.
            if (document.activeElement === field.current) requestAnimationFrame(() => field.current?.focus());
          })}>
            <X aria-hidden="true" />
          </button>
        )}
      </form>

      {/* Toucher à côté des fiches range le clavier du téléphone. */}
      <div ref={results} className="se-results" onClick={(e) => !(e.target as Element).closest('button') && field.current?.blur()}>
        <p className="se-say" aria-live="polite">
          {!asked && 'Écris un mot, ou touche une idée. Les accents ne comptent pas.'}
          {asked && !total && <>Aucune fiche pour « {asked} ». Essaie un mot plus court, ou touche une idée.</>}
          {found.close && <>Pas de fiche « {asked} ». Tu cherches peut-être :</>}
          {!found.close && found.main.length > 0 && `${found.main.length} ${found.main.length > 1 ? 'fiches' : 'fiche'}`}
          {!found.main.length && found.about.length > 0 && `Pas de fiche à ce nom, mais ${found.about.length > 1 ? `${found.about.length} fiches en parlent` : 'une fiche en parle'} :`}
        </p>
        {!total && (
          <div className="se-ideas">
            {IDEAS.map((idea) => (
              <button key={idea} type="button" {...tap(() => setQuery(idea))}>
                {idea}
              </button>
            ))}
          </div>
        )}
        {found.main.length > 0 && <ul className="ca-list">{found.main.map(card)}</ul>}
        {found.main.length > 0 && found.about.length > 0 && <p className="se-say">Ces fiches en parlent aussi :</p>}
        {found.about.length > 0 && <ul className="ca-list">{found.about.map(card)}</ul>}
      </div>

      {keys && (
        // Le curseur reste dans le champ quand on touche une lettre.
        <div className="se-keys" role="group" aria-label="Clavier" onMouseDown={(e) => e.preventDefault()}>
          {ROWS.map((row, i) => (
            <div key={row}>
              {[...row].map((letter) => (
                <button key={letter} type="button" {...tap(() => setQuery((q) => (q + letter).slice(0, 40)))}>
                  {letter.toUpperCase()}
                </button>
              ))}
              {i === 2 && (
                <>
                  <button type="button" className="is-space" {...tap(() => setQuery((q) => (q && !q.endsWith(' ') ? `${q} ` : q)))}>
                    espace
                  </button>
                  <button type="button" className="is-wide" aria-label="Effacer une lettre" {...tap(() => setQuery((q) => q.slice(0, -1)))}>
                    <Delete aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="en-bar">
        <button type="button" className="en-btn" {...tap(leave)}>
          <X aria-hidden="true" />
          <span>Fermer</span>
        </button>
        {big && (
          <button
            type="button"
            className="en-btn se-toggle"
            aria-pressed={keys}
            {...tap(() => {
              setKeys(!keys);
              field.current?.focus();
            })}
          >
            <Keyboard aria-hidden="true" />
            <span>{keys ? 'Cacher le clavier' : 'Clavier à l’écran'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
