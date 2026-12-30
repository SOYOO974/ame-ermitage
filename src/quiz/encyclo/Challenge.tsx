import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { BookOpen, Check, Gift, RotateCcw, X } from 'lucide-react';
import { XP_ARTICLE_MASTERED } from '../config';
import { articleBankQuestions, shuffle, SUBJECT_BY_ID } from '../questions';
import { ARTICLES, KIND_LABEL, type Tab } from './articles';
import { tap } from './tap';

interface Item {
  prompt: string;
  answer: string;
  options: string[];
  /** Onglet à relire en cas d'erreur. */
  tab?: Tab;
  /** Question du quiz de la classe : son explication s'affiche en cas d'erreur. */
  explanation?: string;
}

const KINDS = Object.values(KIND_LABEL);

/** 3 questions : deux dont la réponse est sur la fiche, une tirée du quiz de la classe (ou « animal, plante, algue… ? »). */
function draw(id: string): Item[] {
  const article = ARTICLES[id];
  const own = article.questions.map((q) => ({ prompt: q.prompt, answer: q.answer, tab: q.tab, options: shuffle([q.answer, ...q.wrong]) }));
  const kind: Item = { prompt: 'Dans le lagon, qu’est-ce que c’est ?', answer: KIND_LABEL[article.kind], tab: 'portrait', options: KINDS };
  const bank: Item[] = articleBankQuestions(id);
  const third = bank.length && Math.random() < 0.6 ? shuffle(bank)[0] : kind;
  return shuffle([...own, third]);
}

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  id: string;
  mastered: boolean;
  /** Appelé une seule fois, quand les 3 questions sont réussies. Renvoie true si une carte vient d'être gagnée. */
  onMastered: () => boolean;
  onReread: (tab: Tab) => void;
  onClose: () => void;
}

export function Challenge({ id, mastered, onMastered, onReread, onClose }: Props) {
  const [already] = useState(mastered);
  const items = useMemo(() => draw(id), [id]);
  // File des questions : une erreur renvoie la question à la fin, jusqu'à ce que les trois soient réussies.
  const [queue, setQueue] = useState<number[]>(() => items.map((_, i) => i));
  const [order, setOrder] = useState(items);
  const [picked, setPicked] = useState<string | null>(null);
  const [cardWon, setCardWon] = useState(false);
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const current = order[queue[0]];
  const found = items.length - queue.length;
  const right = picked !== null && picked === current?.answer;

  const advance = (ok: boolean) => {
    const [head, ...rest] = queue;
    setPicked(null);
    if (!ok) {
      setOrder((o) => o.map((it, i) => (i === head && it.options !== KINDS ? { ...it, options: shuffle(it.options) } : it)));
      setQueue([...rest, head]);
      return;
    }
    setQueue(rest);
    if (rest.length) return;
    setDone(true);
    if (!already) setCardWon(onMastered());
    confetti({ particleCount: 90, spread: 100, startVelocity: 42, origin: { y: 0.65 }, colors: ['#fbd679', '#5fd9d2', '#ffffff', '#f2674a'], scalar: 1.3 });
  };

  const choose = (option: string) => {
    if (picked !== null) return;
    setPicked(option);
    if (option === current.answer) timer.current = window.setTimeout(() => advance(true), 1300);
  };

  if (done)
    return (
      <div className="en-quiz is-done">
        <div className="en-win">
          <span className="en-stamp">
            <Check strokeWidth={3} aria-hidden="true" />
          </span>
          <h3>Fiche maîtrisée !</h3>
          <p className="en-win-xp">{already ? 'Tu la connais toujours par cœur.' : `+${XP_ARTICLE_MASTERED} XP`}</p>
          {cardWon && (
            <p className="en-win-card">
              <Gift aria-hidden="true" /> Carte mystère gagnée ! Elle s’ouvrira à la sortie de l’encyclopédie.
            </p>
          )}
          <button type="button" className="en-btn is-main" {...tap(onClose)}>
            Continuer
          </button>
        </div>
      </div>
    );

  return (
    <div className="en-quiz">
      <div className="en-quiz-top">
        <button type="button" className="en-btn" {...tap(onClose)}>
          <X aria-hidden="true" /> Arrêter
        </button>
        <span className="en-steps" role="img" aria-label={`${found} question${found > 1 ? 's' : ''} réussie${found > 1 ? 's' : ''} sur ${items.length}`}>
          {items.map((_, i) => (
            <i key={i} className={i < found ? 'is-on' : ''} />
          ))}
        </span>
      </div>
      <p className="en-quiz-prompt">
        <small>
          <img src={`/images/reef-check/mini/${id}.webp`} alt="" draggable={false} />
          {SUBJECT_BY_ID[id].name}
        </small>
        {current.prompt.replace(/ ([?!:;…])/g, '\u00a0$1')}
      </p>
      <p className="en-quiz-say" aria-live="polite">
        {picked === null ? 'Touche la bonne réponse' : right ? 'Bravo !' : `La bonne réponse était : ${current.answer}`}
      </p>
      <div className={`en-options${current.options.length === 2 ? ' is-two' : ''}`}>
        {current.options.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-disabled={picked !== null}
            className={`en-option${picked === null ? '' : o === current.answer ? ' is-right' : o === picked ? ' is-wrong' : ' is-off'}`}
            {...tap(() => choose(o))}
          >
            <b>{LETTERS[i]}</b>
            <span>{o}</span>
          </button>
        ))}
      </div>
      <div className="en-quiz-foot">
        {picked !== null && !right && (
          <>
            {current.explanation && <p>{current.explanation}</p>}
            {current.tab && (
              <button type="button" className="en-btn" {...tap(() => { const t = current.tab!; advance(false); onReread(t); })}>
                <BookOpen aria-hidden="true" /> Relire la fiche
              </button>
            )}
            <button type="button" className="en-btn is-main" {...tap(() => advance(false))}>
              <RotateCcw aria-hidden="true" /> Continuer
            </button>
          </>
        )}
      </div>
    </div>
  );
}
