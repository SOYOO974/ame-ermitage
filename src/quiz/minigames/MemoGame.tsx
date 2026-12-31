import { useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import confetti from 'canvas-confetti';
import { ArrowLeft, RotateCcw, TriangleAlert, Volume2, VolumeX, X, ZoomIn } from 'lucide-react';
import './turtle.css';
import './memo.css';
import { LagoonEmblem, StarIcon } from '../icons';
import { POKEMON_CARDS } from '../data.generated';
import { ARTICLE_COUNT } from '../encyclo/zones';
import { useBack } from '../encyclo/back';
import { tap } from '../encyclo/tap';
import { deal, layout, levelKey, limits, starsFor, TUNE } from './memoDeck';
import { detailOf, findDetail } from './memoDetail';
import type { Face, MemoCard, Mode, Pair, Theme } from './memoDeck';

interface Props {
  /** Cartes gagnées : leur illustration peut se montrer, les autres restent une surprise. */
  unlocked: string[];
  /** Record en étoiles de chaque niveau. */
  levels: Record<string, number>;
  onFinish: (stars: number, level: string) => void;
  onClose: () => void;
}

// ---------- Partie ----------
interface Play {
  deck: MemoCard[];
  open: number[];
  found: string[];
  tries: number;
  streak: number;
  /** Dernier événement : déclenche le son, le message et la fermeture d'une paire ratée. */
  last: { kind: 'start' | 'flip' | 'match' | 'miss'; n: number; cards: number[] };
}
type Action = { type: 'deal'; deck: MemoCard[] } | { type: 'flip'; i: number } | { type: 'close' };

function reduce(s: Play, a: Action): Play {
  if (a.type === 'deal') return { deck: a.deck, open: [], found: [], tries: 0, streak: 0, last: { kind: 'start', n: s.last.n + 1, cards: [] } };
  if (a.type === 'close') return s.open.length === 2 ? { ...s, open: [] } : s;
  const card = s.deck[a.i];
  if (!card || s.found.includes(card.pair.id)) return s;
  // Une paire ratée est encore visible : toucher une carte la referme tout de suite (l'élève n'attend pas).
  const open = s.open.length === 2 ? [] : s.open;
  if (open.includes(a.i)) return s;
  const n = s.last.n + 1;
  if (!open.length) return { ...s, open: [a.i], last: { kind: 'flip', n, cards: [a.i] } };
  const cards = [open[0], a.i];
  const tries = s.tries + 1;
  if (s.deck[open[0]].pair.id === card.pair.id) return { ...s, open: [], tries, streak: s.streak + 1, found: [...s.found, card.pair.id], last: { kind: 'match', n, cards } };
  return { ...s, open: cards, tries, streak: 0, last: { kind: 'miss', n, cards } };
}
const NO_PLAY: Play = { deck: [], open: [], found: [], tries: 0, streak: 0, last: { kind: 'start', n: 0, cards: [] } };

// ---------- Sons ----------
/** Gamme pentatonique : la note monte à chaque paire trouvée d'affilée. */
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319];
function createSound() {
  let audio: AudioContext | null = null;
  const note = (freq: number, at: number, length: number, volume: number, type: OscillatorType = 'triangle') => {
    if (!audio) return;
    const t = audio.currentTime + at;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length);
  };
  return {
    wake: () => {
      try {
        audio ??= new AudioContext();
        void audio.resume();
      } catch {
        audio = null;
      }
    },
    flip: () => note(330, 0, 0.09, 0.08, 'sine'),
    match: (streak: number) => {
      const f = NOTES[Math.min(streak, NOTES.length) - 1];
      note(f, 0.18, 0.25, 0.16);
      note(f * 1.5, 0.28, 0.35, 0.13);
    },
    miss: () => note(196, 0.25, 0.22, 0.1, 'sine'),
    end: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.12, 0.4, 0.15)),
    destroy: () => void audio?.close(),
  };
}

/** Attend les images de la partie, sans bloquer plus de 3 secondes si le réseau est lent. */
function loadImages(deck: MemoCard[]): Promise<unknown> {
  const srcs = [...new Set(deck.flatMap((c) => (c.face.src ? [c.face.src] : [])))];
  const details = new Set(deck.flatMap((c) => (c.face.type === 'detail' ? [c.face.src!] : [])));
  const all = Promise.all(
    srcs.map((src) => {
      const img = new Image();
      img.src = src;
      return img
        .decode()
        .then(() => details.has(src) && findDetail(src, img))
        .catch(() => undefined);
    }),
  );
  return Promise.race([all, new Promise((r) => window.setTimeout(r, 3000))]);
}

// ---------- Cartes ----------
/** Taille du texte réglée sur le mot le plus long : un nom d'espèce ne doit ni déborder ni être coupé. */
const nameSize = (name: string) => Math.min(17, 142 / Math.max(...name.split(/[\s-]/).map((w) => w.length)));

function FaceView({ face, pair }: { face: Face; pair: Pair }) {
  if (face.type === 'nom')
    return (
      <span className="mm-name" style={{ fontSize: `${nameSize(pair.name)}cqw` }}>
        {pair.name}
      </span>
    );
  if (face.type === 'photo' || face.type === 'illustration') return <img className="mm-photo" src={face.src} alt="" draggable={false} />;
  if (face.type === 'detail')
    return (
      <>
        <span className="mm-detail" style={detailOf(face.src!)} />
        <ZoomIn className="mm-lens" strokeWidth={2.4} />
      </>
    );
  // Dessin : toujours entier, jamais rogné. Le fond reprend le papier du dessin, flouté.
  return (
    <>
      <img className="mm-photo mm-paper" src={face.src} alt="" draggable={false} />
      <img className="mm-drawing" src={face.src} alt="" draggable={false} />
    </>
  );
}

function Board({ play, reveal, onFlip }: { play: Play; reveal: boolean; onFlip: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  const gap = Math.max(6, Math.round(Math.min(size.w, size.h) * 0.016));
  const grid = layout(play.deck.length, size.w, size.h, gap);
  return (
    <div ref={ref} className="mm-board">
      <div className="mm-grid" style={{ gap, gridTemplateColumns: `repeat(${grid.cols}, ${grid.w}px)`, gridAutoRows: `${grid.h}px` }}>
        {play.deck.map((card, i) => {
          const found = play.found.includes(card.pair.id);
          const open = reveal || found || play.open.includes(i);
          const missed = play.open.length === 2 && play.open.includes(i);
          return (
            <button
              key={card.key}
              type="button"
              className={`mm-card${open ? ' is-open' : ''}${found ? ' is-found' : ''}${missed ? ' is-missed' : ''}`}
              // Repère pour les essais automatiques, en développement seulement.
              data-pair={import.meta.env.DEV ? card.pair.id : undefined}
              aria-label={open ? `${card.pair.name}${found ? ', paire trouvée' : ''}` : `Carte ${i + 1}, cachée`}
              {...tap(() => onFlip(i))}
            >
              <span className="mm-inner">
                <span className="mm-back">
                  <LagoonEmblem className="mm-emblem" />
                </span>
                <span className="mm-front">
                  <FaceView face={card.face} pair={card.pair} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Stars({ count, className }: { count: number; className: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${count} étoile${count > 1 ? 's' : ''} sur 3`}>
      {[1, 2, 3].map((n) => (
        <StarIcon key={n} filled={n <= count} className={className} />
      ))}
    </span>
  );
}

// ---------- Choix ----------
const lastDrawing = POKEMON_CARDS[POKEMON_CARDS.length - 1];
const THEMES: { id: Theme; title: string; text: string; images: string[] }[] = [
  { id: 'dessins', title: 'Les dessins de la classe', text: `${POKEMON_CARDS.length} dessins d’élèves`, images: ['/images/pokemon-originaux/luffy.webp', lastDrawing.original] },
  { id: 'especes', title: 'Les espèces du lagon', text: `${ARTICLE_COUNT} photos de l’encyclopédie`, images: ['/images/reef-check/mini/tortue-verte.webp', '/images/reef-check/mini/poisson-clown.webp'] },
  { id: 'melange', title: 'Le grand mélange', text: 'Des dessins et des espèces', images: ['/images/pokemon-originaux/perrocrasaure.webp', '/images/reef-check/mini/poisson-perroquet.webp'] },
];
const MODES: { id: Mode; title: string; text: string }[] = [
  { id: 'apprenti', title: 'Mode Apprenti', text: 'Trouve deux cartes pareilles. Tu les vois toutes au début : regarde bien !' },
  { id: 'confirme', title: 'Mode Confirmé', text: 'Les deux cartes sont différentes. À toi de voir lesquelles vont ensemble.' },
];
const RULES: Record<Theme, string> = {
  dessins: 'Un dessin va avec son illustration de carte, ou avec un détail agrandi.',
  especes: 'Une photo va avec le nom de l’espèce.',
  melange: 'Une photo va avec son nom, un dessin avec sa carte ou un détail agrandi.',
};
const SIZE_NAME = ['Petit', 'Moyen', 'Grand'];

type Phase = 'setup' | 'loading' | 'peek' | 'play' | 'end';

export default function MemoGame({ unlocked, levels, onFinish, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>('setup');
  const [step, setStep] = useState(0);
  const [theme, setTheme] = useState<Theme>('melange');
  const [mode, setMode] = useState<Mode>('apprenti');
  const [pairs, setPairs] = useState(TUNE.sizes[0]);
  const [play, send] = useReducer(reduce, NO_PLAY);
  const [muted, setMuted] = useState(false);
  const [reading, setReading] = useState<Pair | null>(null);
  const [record, setRecord] = useState(false);
  const sound = useMemo(createSound, []);
  const latest = useRef({ onFinish, levels, muted });
  useEffect(() => {
    latest.current = { onFinish, levels, muted };
  });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      sound.destroy();
    };
  }, [sound]);

  const back = () => {
    if (phase !== 'setup') setPhase('setup');
    else if (step > 0) setStep(step - 1);
    else onClose();
  };
  useBack(phase === 'setup' ? step + 1 : 4, back);

  const start = (size: number) => {
    setPairs(size);
    setReading(null);
    sound.wake();
    send({ type: 'deal', deck: deal(theme, mode, size, unlocked) });
    setPhase('loading');
  };

  // Images prêtes, puis aperçu de départ (Apprenti), puis la partie.
  useEffect(() => {
    if (phase !== 'loading') return;
    let alive = true;
    void loadImages(play.deck).then(() => alive && setPhase(mode === 'apprenti' ? 'peek' : 'play'));
    return () => {
      alive = false;
    };
  }, [phase, play.deck, mode]);
  useEffect(() => {
    if (phase !== 'peek') return;
    const id = window.setTimeout(() => setPhase('play'), TUNE.peek[pairs]);
    return () => window.clearTimeout(id);
  }, [phase, pairs]);

  // Confirmé, paire ratée : on donne le nom des photos retournées. L'élève apprend, puis c'est sa mémoire qui joue.
  const missedNames = play.last.kind === 'miss' && mode === 'confirme' ? play.last.cards.map((i) => play.deck[i]).filter((c) => c.face.type === 'photo').map((c) => c.pair.name) : [];
  const slow = missedNames.length > 0;

  // Son et fermeture d'une paire ratée.
  useEffect(() => {
    const { kind } = play.last;
    if (kind === 'start') return;
    if (!latest.current.muted) {
      if (kind === 'match') sound.match(play.streak);
      else {
        sound.flip();
        if (kind === 'miss') sound.miss();
      }
    }
    if (kind !== 'miss') return;
    const id = window.setTimeout(() => send({ type: 'close' }), slow ? TUNE.missWithName : TUNE.miss);
    return () => window.clearTimeout(id);
    // Un événement = un numéro : le reste de l'état est celui de cet événement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play.last.n]);

  // Toutes les paires sont trouvées.
  const done = phase === 'play' && play.deck.length > 0 && play.found.length === pairs;
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => {
      const stars = starsFor(mode, pairs, play.tries);
      const level = levelKey(mode, pairs);
      setRecord(stars > (latest.current.levels[level] ?? 0));
      latest.current.onFinish(stars, level);
      setPhase('end');
      if (!latest.current.muted) sound.end();
      confetti({ particleCount: 120, spread: 100, startVelocity: 46, origin: { y: 0.6 }, colors: ['#fbd679', '#5fd9d2', '#f2674a', '#ffffff', '#63c777'], zIndex: 90, disableForReducedMotion: true });
    }, 1700);
    return () => window.clearTimeout(id);
  }, [done, mode, pairs, play.tries, sound]);

  const stars = starsFor(mode, pairs, play.tries);
  const goal = limits(mode, pairs);
  const lastPair = play.last.cards.length ? play.deck[play.last.cards[0]].pair : null;
  const foundPairs = useMemo(() => play.found.map((id) => play.deck.find((c) => c.pair.id === id)!.pair), [play.found, play.deck]);
  const iconBtn = 'flex h-11 w-11 items-center justify-center rounded-full bg-ocean-900/55 text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-ocean-900/80';

  const message = () => {
    if (phase === 'loading') return <p>Les cartes arrivent…</p>;
    if (phase === 'peek') return <p className="mm-big">Regarde bien, elles vont se cacher !</p>;
    if (play.last.kind === 'match' && lastPair)
      return (
        <div key={play.last.n} className="mm-pop">
          <p className="mm-big">{lastPair.name}</p>
          <p>{lastPair.note}</p>
        </div>
      );
    if (missedNames.length && play.open.length === 2)
      return (
        <p key={play.last.n} className="mm-pop">
          {missedNames.length > 1 ? 'Ces photos :' : 'Cette photo :'} <b>{missedNames.join(' et ')}</b>
        </p>
      );
    if (play.open.length === 1 && play.deck[play.open[0]].face.type === 'nom') return <p className="mm-big">Où est : {play.deck[play.open[0]].pair.name} ?</p>;
    if (play.tries === 0) return <p>{mode === 'apprenti' ? 'Touche deux cartes. Si elles sont pareilles, tu les gagnes.' : RULES[theme]}</p>;
    return <p>{stars > 1 ? `Encore ${stars} étoiles possibles : ${stars === 3 ? goal.three : goal.two} coups au plus.` : 'Prends ton temps et trouve toutes les paires.'}</p>;
  };

  return createPortal(
    <div className="tg-root mm-root" role="dialog" aria-modal="true" aria-label="Mini-jeu : Le Mémo du Lagon">
      {phase !== 'setup' && (
        <div className="mm-table" aria-hidden={phase === 'end'}>
          <div className="mm-score">
            <span>
              <b>
                {play.found.length}/{pairs}
              </b>{' '}
              paires
            </span>
            <span>
              <b>{play.tries}</b> coup{play.tries > 1 ? 's' : ''}
            </span>
            <Stars count={stars} className="h-6 w-6" />
          </div>
          <Board play={play} reveal={phase === 'peek'} onFlip={(i) => phase === 'play' && send({ type: 'flip', i })} />
          <div className="mm-message" aria-live="polite">
            {phase === 'play' && play.last.kind === 'match' && play.streak > 1 && <span className="mm-streak">{play.streak} d’affilée !</span>}
            {message()}
          </div>
        </div>
      )}

      <div className="absolute right-3 top-3 z-[3] flex gap-2 sm:right-4 sm:top-4">
        <button type="button" onClick={() => setMuted((m) => !m)} className={iconBtn} aria-label={muted ? 'Activer le son' : 'Couper le son'}>
          {muted ? <VolumeX className="h-5 w-5" strokeWidth={2} /> : <Volume2 className="h-5 w-5" strokeWidth={2} />}
        </button>
        <button type="button" onClick={onClose} className={iconBtn} aria-label="Quitter le mini-jeu">
          <X className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>

      {phase === 'setup' && (
        <div className="tg-overlay mm-overlay">
          <div key={step} className="tg-panel mm-panel rise-in">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-turq-600 sm:text-sm">Le Mémo du Lagon · {step + 1} sur 3</p>
            {step === 0 && (
              <>
                <h2 className="mm-title">Que veux-tu retrouver ?</h2>
                <div className="mm-choices">
                  {THEMES.map(({ id, title, text, images }) => (
                    <button
                      key={id}
                      type="button"
                      className="mm-choice"
                      {...tap(() => {
                        setTheme(id);
                        setStep(1);
                      })}
                    >
                      <span className="mm-fan" aria-hidden="true">
                        {images.map((src) => (
                          <img key={src} src={src} alt="" draggable={false} />
                        ))}
                      </span>
                      <span className="mm-choice-text">
                        <b>{title}</b>
                        <span>{text}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mm-foot">D’après une idée des élèves de la classe.</p>
              </>
            )}
            {step === 1 && (
              <>
                <h2 className="mm-title">Quel mode ?</h2>
                <div className="mm-choices is-two">
                  {MODES.map(({ id, title, text }) => {
                    const drawing = theme !== 'especes';
                    const src = drawing ? '/images/pokemon-originaux/luffy.webp' : '/images/reef-check/mini/poisson-clown.webp';
                    return (
                      <button
                        key={id}
                        type="button"
                        className="mm-choice"
                        {...tap(() => {
                          setMode(id);
                          setStep(2);
                        })}
                      >
                        <span className="mm-fan is-flat" aria-hidden="true">
                          <img src={src} alt="" draggable={false} />
                          {id === 'apprenti' ? (
                            <img src={src} alt="" draggable={false} />
                          ) : drawing ? (
                            <span className="mm-crop">
                              <img src={src} alt="" draggable={false} />
                            </span>
                          ) : (
                            <span className="mm-word">Poisson-clown</span>
                          )}
                        </span>
                        <span className="mm-choice-text">
                          <b>{title}</b>
                          <span>{text}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <h2 className="mm-title">Combien de cartes ?</h2>
                <div className="mm-choices">
                  {TUNE.sizes.map((size, i) => (
                    <button key={size} type="button" className="mm-choice" {...tap(() => start(size))}>
                      <span className="mm-mini" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${[4, 5, 6][i]}, 1fr)` }}>
                        {Array.from({ length: size * 2 }, (_, k) => (
                          <i key={k} />
                        ))}
                      </span>
                      <span className="mm-choice-text">
                        <b>{SIZE_NAME[i]}</b>
                        <span>
                          {size * 2} cartes · 3 étoiles en {limits(mode, size).three} coups
                        </span>
                        <Stars count={levels[levelKey(mode, size)] ?? 0} className="h-6 w-6" />
                      </span>
                    </button>
                  ))}
                </div>
                {mode === 'confirme' && <p className="mm-foot">{RULES[theme]}</p>}
              </>
            )}
            {step > 0 && (
              <button type="button" className="mm-back-btn" {...tap(() => setStep(step - 1))}>
                <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
                Retour
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'end' && (
        <div className="tg-overlay mm-overlay">
          <div className="tg-panel mm-panel mm-end rise-in">
            <div className="mm-end-score">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-turq-600 sm:text-sm">
              {MODES.find((m) => m.id === mode)!.title} · {pairs * 2} cartes
            </p>
            <h2 className="mm-title">{stars === 3 ? 'Quelle mémoire !' : 'Toutes les paires sont trouvées !'}</h2>
            <div className="mt-2 flex justify-center gap-2">
              {[1, 2, 3].map((n) => (
                <span key={n} className="tg-star" style={{ animationDelay: `${0.25 + n * 0.22}s` }}>
                  <StarIcon filled={n <= stars} className="h-11 w-11 sm:h-14 sm:w-14" />
                </span>
              ))}
            </div>
            <p className="mt-1 text-base font-semibold text-ocean-800 sm:text-lg">
              {play.tries} coups{record ? ' : nouveau record à ce niveau !' : ''}
              {stars < 3 && ` La prochaine fois, vise ${stars === 2 ? goal.three : goal.two} coups pour ${stars + 1} étoiles.`}
            </p>
            </div>
            <div className="mm-end-list">
            <div className="mm-gallery">
              {foundPairs.map((p) => (
                <button key={p.id} type="button" className={reading?.id === p.id ? 'is-on' : ''} aria-label={p.name} {...tap(() => setReading(p))}>
                  <img src={p.image} alt="" draggable={false} style={p.drawing ? { objectFit: 'contain' } : undefined} />
                </button>
              ))}
            </div>
            <div className="mm-reading" aria-live="polite">
              {reading ? (
                <>
                  <b>{reading.name}</b>
                  <span>{reading.note}</span>
                  {reading.danger && (
                    <span className="mm-danger">
                      <TriangleAlert className="h-5 w-5 flex-shrink-0" strokeWidth={2} />
                      {reading.danger}
                    </span>
                  )}
                </>
              ) : (
                <span>Touche une image pour savoir qui c’est.</span>
              )}
            </div>
            </div>
            <div className="mm-end-buttons mt-4 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={() => start(pairs)} className="inline-flex items-center gap-2 rounded-xl bg-corail-500 px-6 py-3 font-display text-xl font-semibold text-white shadow-lg transition hover:bg-corail-600">
                <RotateCcw className="h-5 w-5" strokeWidth={2} />
                Rejouer
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setPhase('setup');
                }}
                className="rounded-xl px-5 py-3 text-lg font-bold text-ocean-800 ring-1 ring-ocean-900/25 transition hover:bg-sable"
              >
                Changer de niveau
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}
