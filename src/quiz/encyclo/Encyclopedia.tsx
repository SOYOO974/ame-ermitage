import { lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Box, Check, ChevronLeft, ChevronRight, Eye, Fish, Gem, Hand, HeartPulse, Layers, LogOut, Maximize, Minimize, Search, Shell, Sprout, Star, TreePalm, TriangleAlert, Undo2, User, Waves, Wrench, X, type LucideIcon } from 'lucide-react';
import './encyclo.css';
import { XP_ARTICLE_MASTERED } from '../config';
import { TimerPill } from '../PlayTimer';
import { useBack } from './back';
import { ARTICLES, infoOf, KIND_LABEL, linksOf, type Tab } from './articles';
import { CarnetView, SightView } from './Carnet';
import { useCarnet, type Note, type PlaceId } from './notes';
import { Challenge } from './Challenge';
import { Loupe } from './Loupe';
import { Scene } from './Scene';
import { SchemaView } from './SchemaView';
import { SearchView } from './Search';
import { SCHEMAS } from './schemas';
import { slop, tap } from './tap';
import { ARTICLE_COUNT, firstPage, pageOf, PAGES, zoneOf, ZONES, type ZoneId } from './zones';

// La 3D ne se charge que si on l'ouvre.
const Lagoon = lazy(() => import('./Lagoon'));

const ZONE_ICON: Record<ZoneId, LucideIcon> = { jardin: TreePalm, herbier: Sprout, corail: Shell, habitants: Fish, tresors: Gem, large: Waves, alerte: TriangleAlert };
const mini = (id: string) => `/images/reef-check/mini/${id}.webp`;

const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'portrait', label: 'Portrait', icon: User },
  { id: 'role', label: 'Son rôle', icon: Wrench },
  { id: 'sante', label: 'Bon ou mauvais signe', icon: HeartPulse },
  { id: 'geste', label: 'Mon geste', icon: Hand },
];

interface Props {
  mastered: string[];
  remainingMs: number;
  /** Fiche maîtrisée : donne les XP. Renvoie true si une carte vient d'être gagnée. */
  onMastered: (id: string) => boolean;
  onClose: () => void;
}

export default function Encyclopedia({ mastered, remainingMs, onMastered, onClose }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const zone = PAGES[page].zone;
  /** Fiches ouvertes l'une depuis l'autre : « Revenir » remonte la piste. */
  const [trail, setTrail] = useState<string[]>([]);
  const openId = trail[trail.length - 1] ?? null;
  const [full, setFull] = useState(false);
  /** Carnet « Je l'ai vu ». Une fiche ouverte depuis le carnet le recouvre : la fermer y ramène. */
  const [carnetOpen, setCarnetOpen] = useState(false);
  const carnet = useCarnet();
  /** Recherche : reste en place sous la fiche ouverte, on y revient en la fermant. */
  const [searchOpen, setSearchOpen] = useState(false);
  const [lagoonOpen, setLagoonOpen] = useState(false);
  const closeLagoon = useCallback(() => setLagoonOpen(false), []);
  // Bouton « retour » du téléphone.
  useBack(1, onClose);
  useBack(lagoonOpen ? 1 : 0, closeLagoon);
  useBack(carnetOpen ? 1 : 0, () => setCarnetOpen(false));
  useBack(searchOpen ? 1 : 0, () => setSearchOpen(false));
  useBack(trail.length, () => {
    if (trail.length === 1) setPage(pageOf(trail[0]));
    setTrail((t) => t.slice(0, -1));
  });
  const spotted = new Set(carnet.notes.map((n) => n.id));

  // La page du jeu ne doit pas défiler derrière l'encyclopédie.
  useEffect(() => {
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    root.current?.focus();
    const onFull = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFull);
    return () => {
      page.style.overflow = before;
      document.removeEventListener('fullscreenchange', onFull);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openId) setTrail((t) => t.slice(0, -1));
        else {
          setCarnetOpen(false);
          setSearchOpen(false);
        }
      }
      if (openId || carnetOpen || lagoonOpen || searchOpen) return;
      if (e.key === 'ArrowRight') setPage((p) => Math.min(p + 1, PAGES.length - 1));
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(p - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId, carnetOpen, lagoonOpen, searchOpen]);

  // Glisser d'une page à l'autre : le décor suit le doigt (écrit directement dans le style, sans re-rendu).
  const drag = useRef<{ id: number; x: number; dx: number } | null>(null);
  const place = (dx: number, animate: boolean) => {
    if (!track.current) return;
    track.current.style.transition = animate ? '' : 'none';
    track.current.style.transform = `translate3d(calc(${(-page * 100) / PAGES.length}% + ${dx}px), 0, 0)`;
  };
  // Page voisine : le décor glisse. Plus loin (menu du bas) : on y arrive d'un coup, sans faire défiler tout le récif.
  const shown = useRef(0);
  useEffect(() => {
    place(0, Math.abs(page - shown.current) <= 1);
    shown.current = page;
  });
  const onDown = (e: PointerEvent) => {
    if (!drag.current && e.button === 0) drag.current = { id: e.pointerId, x: e.clientX, dx: 0 };
  };
  const onMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.dx) {
      if (Math.abs(dx) < slop()) return;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const edge = (page === 0 && dx > 0) || (page === PAGES.length - 1 && dx < 0);
    d.dx = edge ? dx * 0.25 : dx;
    place(d.dx, false);
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.dx) return;
    const step = Math.abs(d.dx) > window.innerWidth * 0.12 ? -Math.sign(d.dx) : 0;
    const next = Math.min(Math.max(page + step, 0), PAGES.length - 1);
    if (next === page) place(0, true);
    else setPage(next);
  };

  const canFull = typeof document !== 'undefined' && document.fullscreenEnabled;
  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else root.current?.requestFullscreen().catch(() => {});
  };

  const current = ZONES[zone];
  const count = mastered.length;

  return (
    <div ref={root} className="en" role="dialog" aria-modal="true" aria-label="Encyclopédie du lagon" tabIndex={-1} onContextMenu={(e) => e.preventDefault()}>
      <header className="en-head">
        <div className="en-title">
          <h2>{current.title}</h2>
          <p>{current.text}</p>
        </div>
        <span className="en-count" aria-label={`${count} fiches maîtrisées sur ${ARTICLE_COUNT}`}>
          <Star fill="currentColor" strokeWidth={0} aria-hidden="true" />
          {count}/{ARTICLE_COUNT}
        </span>
        <TimerPill remainingMs={remainingMs} />
        {canFull && (
          <button type="button" className="en-btn is-icon" aria-label={full ? 'Quitter le plein écran' : 'Plein écran'} {...tap(toggleFull)}>
            {full ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
          </button>
        )}
      </header>

      <div className="en-view" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <div ref={track} className="en-track" style={{ width: `${PAGES.length * 100}%` }}>
          {PAGES.map((p, pi) => (
            <section key={pi} className="en-zone" aria-hidden={pi !== page} inert={pi !== page}>
              {/* Seules la page affichée et ses voisines existent vraiment : décor et photos. */}
              {Math.abs(pi - page) <= 1 && (
                <>
                <Scene zone={ZONES[p.zone].id} />
                <div className={`en-grid n${p.articles.length}`}>
                  {p.articles.map((id, i) => {
                    const known = mastered.includes(id);
                    return (
                      <button key={id} type="button" className={`en-bubble${known ? ' is-known' : ''}`} style={{ animationDelay: `${-i * 0.9}s` }} {...tap(() => setTrail([id]))}>
                        <span className="en-bubble-photo">
                          <img src={mini(id)} alt="" draggable={false} />
                          {known && (
                            <i>
                              <Star fill="currentColor" strokeWidth={0} aria-hidden="true" />
                            </i>
                          )}
                          {spotted.has(id) && (
                            <i className="is-eye">
                              <Eye aria-hidden="true" />
                            </i>
                          )}
                        </span>
                        <span className="en-bubble-name">
                          {infoOf(id).name}
                          {known && <span className="sr-only"> (fiche maîtrisée)</span>}
                          {spotted.has(id) && <span className="sr-only"> (vu en vrai)</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
                </>
              )}
            </section>
          ))}
        </div>
        <div className="en-pager" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" aria-label="Page précédente" disabled={page === 0} {...tap(() => setPage((p) => Math.max(p - 1, 0)))}>
            <ChevronLeft strokeWidth={3} aria-hidden="true" />
          </button>
          <span className="en-dots" role="img" aria-label={`Page ${PAGES[page].part + 1} sur ${PAGES[page].parts}`}>
            {Array.from({ length: PAGES[page].parts }, (_, i) => (
              <i key={i} className={i === PAGES[page].part ? 'is-on' : ''} />
            ))}
          </span>
          <button type="button" aria-label="Page suivante" disabled={page === PAGES.length - 1} {...tap(() => setPage((p) => Math.min(p + 1, PAGES.length - 1)))}>
            <ChevronRight strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav className="en-nav" aria-label="Escales du lagon">
        <button type="button" className="en-find" aria-label="Chercher un animal ou une plante" {...tap(() => setSearchOpen(true))}>
          <Search aria-hidden="true" />
          <span>Chercher une espèce…</span>
        </button>
        <button type="button" className="en-nav-exit" {...tap(onClose)}>
          <LogOut aria-hidden="true" />
          <span>Quitter</span>
        </button>
        <button type="button" className="en-nav-carnet" {...tap(() => setCarnetOpen(true))}>
          <BookOpen aria-hidden="true" />
          <span>
            Carnet
            <small>{spotted.size} {spotted.size > 1 ? 'vus' : 'vu'}</small>
          </span>
        </button>
        <button type="button" className="en-nav-lagoon" {...tap(() => setLagoonOpen(true))}>
          <Box aria-hidden="true" />
          <span>
            Lagon 3D
            <small>explorer</small>
          </span>
        </button>
        {ZONES.map((z, i) => {
          const Icon = ZONE_ICON[z.id];
          const got = z.articles.filter((id) => mastered.includes(id)).length;
          return (
            <button key={z.id} type="button" className={i === zone ? 'is-on' : ''} aria-current={i === zone} {...tap(() => setPage(firstPage(i)))}>
              <Icon aria-hidden="true" />
              <span>
                {z.short}
                <small>
                  {got}/{z.articles.length}
                </small>
              </span>
            </button>
          );
        })}
      </nav>

      {lagoonOpen && (
        <Suspense fallback={<p className="en-loading">Le lagon arrive…</p>}>
          <Lagoon mastered={mastered} spotted={spotted} paused={!!openId || carnetOpen} onOpen={(id) => setTrail([id])} onClose={closeLagoon} />
        </Suspense>
      )}

      {searchOpen && <SearchView mastered={mastered} spotted={spotted} covered={!!openId} onOpen={(id) => setTrail([id])} onClose={() => setSearchOpen(false)} />}

      {carnetOpen && !openId && <CarnetView notes={carnet.notes} onOpen={(id) => setTrail([id])} onClose={() => setCarnetOpen(false)} />}

      {openId && (
        <Sheet
          key={openId}
          id={openId}
          mastered={mastered.includes(openId)}
          canGoBack={trail.length > 1}
          onMastered={() => onMastered(openId)}
          onBack={() => setTrail((t) => t.slice(0, -1))}
          onClose={() => {
            setPage(pageOf(openId));
            setTrail([]);
          }}
          onOpen={(id) => setTrail((t) => [...t, id])}
          onSwap={(id) => setTrail([id])}
          notes={carnet.notes}
          saved={carnet.saved}
          onSeen={(place) => carnet.add(openId, place)}
          onUnsee={carnet.remove}
          onCarnet={() => {
            setPage(pageOf(openId));
            setTrail([]);
            setSearchOpen(false);
            setCarnetOpen(true);
          }}
        />
      )}
    </div>
  );
}

interface SheetProps {
  id: string;
  mastered: boolean;
  canGoBack: boolean;
  onMastered: () => boolean;
  onBack: () => void;
  onClose: () => void;
  onOpen: (id: string) => void;
  onSwap: (id: string) => void;
  notes: Note[];
  saved: boolean;
  onSeen: (place: PlaceId) => void;
  onUnsee: (note: Note) => void;
  onCarnet: () => void;
}

function Sheet({ id, mastered, canGoBack, onMastered, onBack, onClose, onOpen, onSwap, notes, saved, onSeen, onUnsee, onCarnet }: SheetProps) {
  const article = ARTICLES[id];
  const info = infoOf(id);
  const [tab, setTab] = useState<Tab>('portrait');
  const schema = SCHEMAS[id];
  const [showSchema, setShowSchema] = useState(false);
  const [sighting, setSighting] = useState(false);
  const times = notes.filter((n) => n.id === id).length;
  const [quiz, setQuiz] = useState<'non' | 'oui' | 'relit'>('non');
  useBack(showSchema ? 1 : 0, () => setShowSchema(false));
  useBack(sighting ? 1 : 0, () => setSighting(false));
  useBack(quiz === 'oui' ? 1 : 0, () => setQuiz('non'));
  // Six liens au plus : tout tient à l'écran sans faire défiler.
  const links = linksOf(id).slice(0, 6);
  const tabs = TABS.filter((t) => t.id !== 'sante' || article.good || article.bad);
  const list = ZONES[zoneOf(id)].articles;
  const at = list.indexOf(id);
  const danger = article.danger && (
    <p className="en-sign is-danger">
      <TriangleAlert strokeWidth={2.4} aria-hidden="true" />
      <span>
        <b>Attention.</b> {article.danger}
      </span>
    </p>
  );

  return (
    <div className="en-sheet">
      <div className="en-sheet-photo has-schema">
        <Loupe src={info.image} alt={info.name} focus={info.focus} />
        <div className="en-photo-acts">
          {schema && (
            <button type="button" className="en-btn en-open-schema" {...tap(() => setShowSchema(true))}>
              <Layers aria-hidden="true" />
              <span>Comment ça marche ?</span>
            </button>
          )}
          <button type="button" className="en-btn en-seen" {...tap(() => setSighting(true))}>
            <Eye aria-hidden="true" />
            <span>Je l’ai vu</span>
            {times > 0 && <b aria-label={`noté ${times} fois`}>{times}</b>}
          </button>
        </div>
      </div>

      <div className="en-sheet-text">
        <div className="en-name">
          <h3>{info.name}</h3>
          {info.scientific && <em>{info.scientific}</em>}
        </div>
        <div className="en-tabs" role="tablist">
          {tabs.map(({ id: t, label, icon: Icon }) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} {...tap(() => setTab(t))}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <div className="en-panel" role="tabpanel" key={tab}>
          {tab === 'portrait' && (
            <>
              <ul className="en-facts">
                <li>
                  <b>C’est</b> {KIND_LABEL[article.kind].toLowerCase()}
                </li>
                {article.size && (
                  <li>
                    <b>Taille</b> {article.size}
                  </li>
                )}
                {article.food && (
                  <li>
                    <b>Mange</b> {article.food}
                  </li>
                )}
              </ul>
              {danger}
              <p>{article.portrait}</p>
              {info.credit && <small className="en-credit">Photo : {info.credit}, recadrée</small>}
            </>
          )}
          {tab === 'role' && <p>{article.role}</p>}
          {tab === 'sante' && (
            <>
              {article.good && (
                <p className="en-sign is-good">
                  <Check strokeWidth={3} aria-hidden="true" />
                  <span>
                    <b>Bon signe.</b> {article.good}
                  </span>
                </p>
              )}
              {article.bad && (
                <p className="en-sign is-bad">
                  <X strokeWidth={3} aria-hidden="true" />
                  <span>
                    <b>Mauvais signe.</b> {article.bad}
                  </span>
                </p>
              )}
            </>
          )}
          {tab === 'geste' && (
            <>
              <p className="en-sign is-act">
                <Hand strokeWidth={2.2} aria-hidden="true" />
                <span>{article.gesture}</span>
              </p>
              {danger}
            </>
          )}
          {tab === 'role' && links.length > 0 && (
            <div className="en-links">
              {links.map((l) => (
                <button key={l.label + l.to} type="button" {...tap(() => onOpen(l.to))}>
                  <img src={mini(l.to)} alt="" draggable={false} />
                  <span>
                    <small>{l.label}</small>
                    {infoOf(l.to).name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="en-bar">
        <button type="button" className="en-btn" {...tap(canGoBack ? onBack : onClose)}>
          {canGoBack ? <Undo2 aria-hidden="true" /> : <X aria-hidden="true" />}
          <span>{canGoBack ? 'Revenir' : 'Fermer'}</span>
        </button>
        <button type="button" className="en-btn is-icon" aria-label="Fiche précédente" {...tap(() => onSwap(list[(at - 1 + list.length) % list.length]))}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <button type="button" className="en-btn is-icon" aria-label="Fiche suivante" {...tap(() => onSwap(list[(at + 1) % list.length]))}>
          <ArrowRight aria-hidden="true" />
        </button>
        <button type="button" className={`en-btn is-main${mastered ? ' is-known' : ''}`} {...tap(() => setQuiz('oui'))}>
          <Star fill="currentColor" strokeWidth={0} aria-hidden="true" />
          <span>{quiz === 'relit' ? 'Reprendre le défi' : mastered ? 'Refaire le défi' : `Défi : +${XP_ARTICLE_MASTERED} XP`}</span>
        </button>
      </div>

      {schema && showSchema && <SchemaView schema={schema} name={info.name} onClose={() => setShowSchema(false)} />}

      {sighting && <SightView id={id} notes={notes} saved={saved} onAdd={onSeen} onRemove={onUnsee} onCarnet={onCarnet} onClose={() => setSighting(false)} />}

      {/* Le défi reste monté pendant la relecture : on reprend là où on s'était arrêté. */}
      {quiz !== 'non' && (
        <div className="en-quiz-wrap" hidden={quiz === 'relit'}>
          <Challenge
            id={id}
            mastered={mastered}
            onMastered={onMastered}
            onReread={(t) => {
              setTab(t);
              setQuiz('relit');
            }}
            onClose={() => setQuiz('non')}
          />
        </div>
      )}
    </div>
  );
}
