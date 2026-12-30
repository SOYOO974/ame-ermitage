import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, Fish, Hand, HeartPulse, LogOut, Maximize, Minimize, Shell, Sprout, Star, TreePalm, TriangleAlert, Undo2, User, Wrench, X, type LucideIcon } from 'lucide-react';
import './encyclo.css';
import { XP_ARTICLE_MASTERED } from '../config';
import { SUBJECT_BY_ID } from '../questions';
import { TimerPill } from '../PlayTimer';
import { ARTICLE_COUNT, ARTICLES, KIND_LABEL, linksOf, zoneOf, ZONES, type Tab, type ZoneId } from './articles';
import { Challenge } from './Challenge';
import { Loupe } from './Loupe';
import { Scene } from './Scene';
import { slop, tap } from './tap';

const ZONE_ICON: Record<ZoneId, LucideIcon> = { jardin: TreePalm, herbier: Sprout, corail: Shell, habitants: Fish, alerte: TriangleAlert };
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
  const [zone, setZone] = useState(0);
  /** Fiches ouvertes l'une depuis l'autre : « Revenir » remonte la piste. */
  const [trail, setTrail] = useState<string[]>([]);
  const openId = trail[trail.length - 1] ?? null;
  const [full, setFull] = useState(false);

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
      if (e.key === 'Escape') setTrail((t) => (t.length ? t.slice(0, -1) : t));
      if (!openId && e.key === 'ArrowRight') setZone((z) => Math.min(z + 1, ZONES.length - 1));
      if (!openId && e.key === 'ArrowLeft') setZone((z) => Math.max(z - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId]);

  // Glisser d'une escale à l'autre : le décor suit le doigt (écrit directement dans le style, sans re-rendu).
  const drag = useRef<{ id: number; x: number; dx: number } | null>(null);
  const place = (dx: number, animate: boolean) => {
    if (!track.current) return;
    track.current.style.transition = animate ? '' : 'none';
    track.current.style.transform = `translate3d(calc(${(-zone * 100) / ZONES.length}% + ${dx}px), 0, 0)`;
  };
  useEffect(() => place(0, true));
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
    const edge = (zone === 0 && dx > 0) || (zone === ZONES.length - 1 && dx < 0);
    d.dx = edge ? dx * 0.25 : dx;
    place(d.dx, false);
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.dx) return;
    const step = Math.abs(d.dx) > window.innerWidth * 0.12 ? -Math.sign(d.dx) : 0;
    const next = Math.min(Math.max(zone + step, 0), ZONES.length - 1);
    if (next === zone) place(0, true);
    else setZone(next);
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
        <div ref={track} className="en-track" style={{ width: `${ZONES.length * 100}%` }}>
          {ZONES.map((z, zi) => (
            <section key={z.id} className="en-zone" aria-hidden={zi !== zone} inert={zi !== zone}>
              <Scene zone={z.id} />
              {/* Seules l'escale affichée et ses voisines chargent leurs photos. */}
              {Math.abs(zi - zone) <= 1 && (
                <div className={`en-grid n${z.articles.length}`}>
                  {z.articles.map((id, i) => {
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
                        </span>
                        <span className="en-bubble-name">
                          {SUBJECT_BY_ID[id].name}
                          {known && <span className="sr-only"> (fiche maîtrisée)</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      <nav className="en-nav" aria-label="Escales du lagon">
        <button type="button" className="en-nav-exit" {...tap(onClose)}>
          <LogOut aria-hidden="true" />
          <span>Quitter</span>
        </button>
        {ZONES.map((z, i) => {
          const Icon = ZONE_ICON[z.id];
          const got = z.articles.filter((id) => mastered.includes(id)).length;
          return (
            <button key={z.id} type="button" className={i === zone ? 'is-on' : ''} aria-current={i === zone} {...tap(() => setZone(i))}>
              <Icon aria-hidden="true" />
              <span>{z.short}</span>
              <small>
                {got}/{z.articles.length}
              </small>
            </button>
          );
        })}
      </nav>

      {openId && (
        <Sheet
          key={openId}
          id={openId}
          mastered={mastered.includes(openId)}
          canGoBack={trail.length > 1}
          onMastered={() => onMastered(openId)}
          onBack={() => setTrail((t) => t.slice(0, -1))}
          onClose={() => {
            setZone(zoneOf(openId));
            setTrail([]);
          }}
          onOpen={(id) => setTrail((t) => [...t, id])}
          onSwap={(id) => setTrail([id])}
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
}

function Sheet({ id, mastered, canGoBack, onMastered, onBack, onClose, onOpen, onSwap }: SheetProps) {
  const article = ARTICLES[id];
  const subject = SUBJECT_BY_ID[id];
  const [tab, setTab] = useState<Tab>('portrait');
  const [quiz, setQuiz] = useState<'non' | 'oui' | 'relit'>('non');
  const links = linksOf(id);
  const tabs = TABS.filter((t) => t.id !== 'sante' || article.good || article.bad);
  const list = ZONES[zoneOf(id)].articles;
  const at = list.indexOf(id);

  return (
    <div className="en-sheet">
      <div className="en-sheet-photo">
        <Loupe src={subject.image!} alt={subject.name} />
      </div>

      <div className="en-sheet-text">
        <div className="en-name">
          <h3>{subject.name}</h3>
          {subject.scientific && <em>{subject.scientific}</em>}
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
              <p>{article.portrait}</p>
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
            <p className="en-sign is-act">
              <Hand strokeWidth={2.2} aria-hidden="true" />
              <span>{article.gesture}</span>
            </p>
          )}
          {tab === 'role' && links.length > 0 && (
            <div className="en-links">
              {links.map((l) => (
                <button key={l.label + l.to} type="button" {...tap(() => onOpen(l.to))}>
                  <img src={mini(l.to)} alt="" draggable={false} />
                  <span>
                    <small>{l.label}</small>
                    {SUBJECT_BY_ID[l.to].name}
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
