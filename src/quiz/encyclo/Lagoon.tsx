import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Eye, Fish, Gem, Hand, Lightbulb, Map as MapIcon, Moon, Search, Shell, Sprout, Star, Sun, TreePalm, TriangleAlert, Waves, X, type LucideIcon } from 'lucide-react';
import './lagoon.css';
import { infoOf } from './articles';
import { createLagoon, type LagoonEngine } from './lagoonEngine';
import { useBack } from './back';
import { NIGHT_TEXT, nightOf } from './nuit';
import { slop, tap } from './tap';
import { ZONES, zoneOf, type ZoneId } from './zones';

const ICON: Record<ZoneId, LucideIcon> = { jardin: TreePalm, herbier: Sprout, corail: Shell, habitants: Fish, tresors: Gem, large: Waves, alerte: TriangleAlert };
const mini = (id: string) => `/images/reef-check/mini/${id}.webp`;
const EVERY = ZONES.flatMap((z) => z.articles);

interface Props {
  mastered: string[];
  spotted: Set<string>;
  /** Une fiche ou le carnet recouvre le lagon : le dessin s'arrête, la place reste. */
  paused: boolean;
  onOpen: (id: string) => void;
  onClose: () => void;
}

/** Jeu « Cherche » : une espèce à retrouver dans le lagon. Aucun XP : on apprend où elle vit. */
interface Hunt {
  id: string;
  hint: boolean;
  /** Dernière espèce touchée par erreur. */
  miss: string | null;
  found: boolean;
}

export default function Lagoon({ mastered, spotted, paused, onOpen, onClose }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<LagoonEngine | null>(null);
  const [state, setState] = useState<'charge' | 'ok' | 'sans3d'>('charge');
  const [stop, setStop] = useState<ZoneId | null>(null);
  const [flying, setFlying] = useState(false);
  const [night, setNight] = useState(false);
  const [turned, setTurned] = useState(false);
  const [hunt, setHunt] = useState<Hunt | null>(null);
  const asked = useRef<string[]>([]);

  useEffect(() => {
    if (!canvas.current) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      engine.current = createLagoon(canvas.current, calm, () => setState('sans3d'));
      setState('ok');
    } catch {
      setState('sans3d');
    }
    return () => {
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);
  useEffect(() => engine.current?.pause(paused), [paused, state]);
  useEffect(() => engine.current?.night(night), [night, state]);

  const tag = (id: string) => (el: HTMLElement | null) => {
    const tags = engine.current?.tags;
    if (!tags) return;
    if (el) tags.set(id, el);
    else tags.delete(id);
  };

  const go = useCallback((next: ZoneId | null) => {
    if (!engine.current) return;
    setStop(next);
    setFlying(true);
    engine.current.go(next, () => setFlying(false));
  }, []);
  useBack(stop ? 1 : 0, () => go(null));

  useEffect(() => {
    if (paused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (stop) go(null);
        else onClose();
      }
      if (e.key === 'ArrowRight') engine.current?.turn(35);
      if (e.key === 'ArrowLeft') engine.current?.turn(-35);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paused, stop, go, onClose]);

  // Un doigt tourne la vue ; les autres doigts peuvent toucher les espèces pendant ce temps.
  const finger = useRef<{ id: number; x: number; y: number; on: boolean } | null>(null);
  const onDown = (e: PointerEvent) => {
    if (!finger.current && e.button === 0) finger.current = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
  };
  const onMove = (e: PointerEvent) => {
    const f = finger.current;
    if (!f || f.id !== e.pointerId) return;
    if (!f.on) {
      if (Math.hypot(e.clientX - f.x, e.clientY - f.y) < slop()) return;
      f.on = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      if (stop) setTurned(true);
    } else engine.current?.drag(e.clientX - f.x, e.clientY - f.y);
    f.x = e.clientX;
    f.y = e.clientY;
  };
  const onUp = (e: PointerEvent) => {
    const f = finger.current;
    if (f?.id !== e.pointerId) return;
    finger.current = null;
    engine.current?.release();
    // Appui simple dans le décor : un animal en 3D ouvre sa fiche.
    if (f.on || e.type !== 'pointerup' || !(e.target instanceof HTMLCanvasElement)) return;
    const box = e.target.getBoundingClientRect();
    const id = engine.current?.pick(e.clientX - box.left, e.clientY - box.top);
    if (id) touch(id);
  };

  const turn = (degrees: number) => {
    setTurned(true);
    engine.current?.turn(degrees);
  };

  const newHunt = () => {
    const left = EVERY.filter((id) => !asked.current.includes(id));
    const pool = left.length ? left : EVERY;
    const id = pool[Math.floor(Math.random() * pool.length)];
    asked.current = [...(left.length ? asked.current : []), id];
    setHunt({ id, hint: false, miss: null, found: false });
  };
  const touch = (id: string) => {
    if (!hunt || hunt.found) return onOpen(id);
    if (id === hunt.id) setHunt({ ...hunt, found: true, miss: null });
    else setHunt({ ...hunt, miss: id });
  };
  const home = hunt ? ZONES[zoneOf(hunt.id)] : null;
  /** Indice 1 : le nom de l'escale. Indice 2, une fois sur place : la vue se tourne vers l'espèce. */
  const help = () => {
    if (!hunt || !home) return;
    if (hunt.hint && stop === home.id) engine.current?.face(hunt.id);
    setHunt({ ...hunt, hint: true, miss: null });
  };

  const here = ZONES.find((z) => z.id === stop);
  const searching = !!hunt && !hunt.found;
  /** Fiches de l'escale notées « Je l'ai vu » dans le carnet. */
  const seenIn = (articles: string[]) => articles.filter((id) => spotted.has(id)).length;

  if (state === 'sans3d')
    return (
      <div className="la is-off" role="dialog" aria-modal="true" aria-label="Lagon en 3D">
        <div className="la-off">
          <h3>Pas de 3D sur cet appareil</h3>
          <p>Toutes les espèces sont aussi dans les pages de l’encyclopédie.</p>
          <button type="button" className="en-btn is-main" {...tap(onClose)}>
            <BookOpen aria-hidden="true" />
            <span>Revenir aux pages</span>
          </button>
        </div>
      </div>
    );

  return (
    <div className={`la${searching ? ' is-hunt' : ''}${night ? ' is-night' : ''}`} role="dialog" aria-modal="true" aria-label="Lagon en 3D" inert={paused}>
      <div className="la-view" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <canvas ref={canvas} className="la-canvas" aria-hidden="true" />
        {state === 'charge' && <p className="la-wait">Le lagon arrive…</p>}

        {state === 'ok' && !stop && !flying &&
          ZONES.map((z) => {
            const Icon = ICON[z.id];
            const seen = seenIn(z.articles);
            const total = z.articles.length;
            return (
              <button key={z.id} ref={tag(z.id)} type="button" className={`la-pin${seen === total ? ' is-full' : ''}`} {...tap(() => go(z.id))}>
                <Icon aria-hidden="true" />
                <span>{z.short}</span>
                <small className={seen ? 'is-some' : ''}>
                  <span aria-hidden="true">
                    {seen}/{total}
                  </span>
                  <span className="sr-only">
                    , {seen} sur {total} dans ton carnet
                  </span>
                </small>
              </button>
            );
          })}

        {here && !flying &&
          here.articles.map((id) => {
            const name = infoOf(id).name;
            const win = hunt?.found && hunt.id === id;
            const life = night ? nightOf(id) : null;
            return (
              <button key={id} ref={tag(id)} type="button" className={`la-bubble${win ? ' is-win' : ''}${mastered.includes(id) ? ' is-known' : ''}${life?.sleeps && !win ? ' is-asleep' : ''}`} {...tap(() => touch(id))}>
                <span className="la-photo">
                  <img src={mini(id)} alt="" draggable={false} />
                  {mastered.includes(id) && (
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
                {/* Pendant la recherche, les noms se cachent : on compare avec la photo. */}
                <span className={searching ? 'sr-only' : 'la-name'}>
                  {name}
                  {life && <small className={life.sleeps ? '' : 'is-awake'}> {life.word}</small>}
                </span>
              </button>
            );
          })}

        <div className="la-top">
          {!hunt && (
            <div className="la-say">
              <h3>{here ? here.title : 'Le lagon en 3D'}</h3>
              <p>{here ? (night ? NIGHT_TEXT[here.id] : here.text) : night ? 'Il fait nuit. Touche un endroit pour voir qui dort et qui sort.' : 'Touche un endroit pour y plonger. C’est une maquette, pas une vraie carte.'}</p>
              <p className="la-seen">
                <Eye aria-hidden="true" />
                {here ? `Dans ton carnet : ${seenIn(here.articles)} sur ${here.articles.length}` : `Dans ton carnet : ${seenIn(EVERY)} sur ${EVERY.length}`}
              </p>
            </div>
          )}
          {hunt && home && (
            <div className="la-say la-hunt" aria-live="polite">
              <img src={mini(hunt.id)} alt="" draggable={false} />
              <div>
                <h3>{hunt.found ? 'Trouvé !' : `Cherche : ${infoOf(hunt.id).name}`}</h3>
                <p>
                  {hunt.found
                    ? `${infoOf(hunt.id).name}. Sa place : ${home.title.toLowerCase()}.`
                    : hunt.miss
                      ? `Ici, c’est : ${infoOf(hunt.miss).name}. Cherche encore !`
                      : hunt.hint
                        ? `Indice : ${home.title.toLowerCase()}.`
                        : stop
                          ? 'Tourne la vue et touche la bonne photo.'
                          : 'Où peut-on trouver ça ? Choisis un endroit.'}
                </p>
              </div>
              <button type="button" className="en-btn is-icon" aria-label="Arrêter de chercher" {...tap(() => setHunt(null))}>
                <X aria-hidden="true" />
              </button>
            </div>
          )}
          {state === 'ok' && (
            <button type="button" className="la-sun" aria-label={night ? 'Passer au jour' : 'Passer à la nuit'} {...tap(() => setNight(!night))}>
              {night ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
              <span>{night ? 'Jour' : 'Nuit'}</span>
            </button>
          )}
        </div>
        {stop && !flying && !turned && (
          <p className="la-hint">
            <Hand aria-hidden="true" />
            Glisse ton doigt pour regarder autour de toi
          </p>
        )}
      </div>

      <div className={`en-bar${hunt?.found ? ' is-found' : ''}`}>
        {stop ? (
          <>
            <button type="button" className="en-btn" {...tap(() => go(null))}>
              <MapIcon aria-hidden="true" />
              <span>Remonter</span>
            </button>
            <button type="button" className="en-btn is-icon" aria-label="Tourner à gauche" {...tap(() => turn(-35))}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" className="en-btn is-icon" aria-label="Tourner à droite" {...tap(() => turn(35))}>
              <ArrowRight aria-hidden="true" />
            </button>
          </>
        ) : (
          <button type="button" className="en-btn" {...tap(onClose)}>
            <BookOpen aria-hidden="true" />
            <span>Pages</span>
          </button>
        )}
        {hunt?.found && (
          <button type="button" className="en-btn la-read" {...tap(() => onOpen(hunt.id))}>
            <BookOpen aria-hidden="true" />
            <span>Sa fiche</span>
          </button>
        )}
        {searching ? (
          <button type="button" className="en-btn is-main is-known" {...tap(help)}>
            <Lightbulb aria-hidden="true" />
            <span>{hunt.hint && stop === home?.id ? 'Montre-moi' : 'Indice'}</span>
          </button>
        ) : (
          <button type="button" className="en-btn is-main" disabled={state !== 'ok'} {...tap(newHunt)}>
            <Search aria-hidden="true" />
            <span>{hunt?.found ? 'Une autre' : stop ? 'Chercher' : 'Chercher une espèce'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
