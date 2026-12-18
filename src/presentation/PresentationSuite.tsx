import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, Minus, Plus, RotateCcw,
  Eye, EyeOff, MessageCircle, BookOpen, Gamepad2, Sparkles, School, Globe,
  FileText, QrCode, Coins, CheckCircle2, Volume2, ShieldCheck, Layers,
  Fish, Trash2, Grid2x2, Waves, Compass, Flag, HelpCircle, Users, Pencil
} from 'lucide-react';
import { LagoonEmblem } from '../quiz/icons';

const STAGE_W = 1600;
const STAGE_H = 900;
const VOTES_KEY = 'ame_suite_votes_v1';

type Votes = Record<string, number>;

const readVotes = (): Votes => {
  try {
    return JSON.parse(localStorage.getItem(VOTES_KEY) || '{}');
  } catch {
    return {};
  }
};

// Empêche les boutons de garder le focus (sinon Espace / Entrée les re-déclenche au lieu d'avancer).
const noFocus = (e: React.MouseEvent) => e.preventDefault();

/* ------------------------------------------------------------------ */
/* Briques visuelles (même gabarit 1600x900 que /presentation)         */
/* ------------------------------------------------------------------ */

const Kicker: React.FC<{ children: React.ReactNode; dark?: boolean; accent?: 'teal' | 'amber' | 'coral' }> = ({
  children,
  dark,
  accent = 'teal',
}) => {
  const style = dark
    ? accent === 'amber'
      ? 'bg-amber-400/15 text-amber-200 border border-amber-300/30'
      : accent === 'coral'
        ? 'bg-rose-400/15 text-rose-200 border border-rose-300/30'
        : 'bg-white/10 text-teal-200 border border-white/15'
    : accent === 'amber'
      ? 'bg-amber-100 text-amber-900'
      : accent === 'coral'
        ? 'bg-rose-100 text-rose-800'
        : 'bg-teal-100 text-teal-800';
  return (
    <div className={`self-start inline-flex items-center gap-3 px-5 py-2 rounded-full text-[22px] font-bold uppercase tracking-[0.12em] ${style}`}>
      {children}
    </div>
  );
};

const SlideTitle: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <h2 className={`text-[64px] leading-[1.06] font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
    {children}
  </h2>
);

const WaveDecor: React.FC = () => (
  <svg className="absolute bottom-0 left-0 w-full pointer-events-none" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden>
    <path d="M0 120 C 260 60 520 180 800 120 S 1340 60 1600 120 V220 H0 Z" fill="rgba(45,212,191,0.10)" />
    <path d="M0 160 C 300 110 560 210 860 160 S 1380 110 1600 160 V220 H0 Z" fill="rgba(45,212,191,0.14)" />
  </svg>
);

const LightSlide: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-full h-full bg-[#fdfbf7] px-[104px] py-[72px] flex flex-col">{children}</div>
);

const DarkSlide: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`w-full h-full bg-gradient-to-br from-slate-900 via-teal-950 to-cyan-950 text-white px-[104px] py-[72px] flex flex-col relative overflow-hidden ${className}`}>
    <WaveDecor />
    <div className="relative flex flex-col h-full">{children}</div>
  </div>
);

const ClassQuestion: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div className={`mt-auto flex items-center gap-5 rounded-[26px] px-7 py-5 border-2 ${
    dark
      ? 'bg-amber-400/15 border-amber-300/40 text-amber-50'
      : 'bg-amber-100 border-amber-300 text-amber-950'
  }`}>
    <MessageCircle className={`w-10 h-10 shrink-0 ${dark ? 'text-amber-300' : 'text-amber-600'}`} strokeWidth={2.4} />
    <div>
      <div className={`text-[19px] font-bold uppercase tracking-[0.14em] ${dark ? 'text-amber-300' : 'text-amber-700'}`}>
        On en discute ensemble
      </div>
      <div className="text-[29px] font-extrabold leading-snug mt-0.5">{children}</div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Diapositives                                                        */
/* ------------------------------------------------------------------ */

const TitleSlide: React.FC = () => {
  const showcase = [
    { src: '/images/pokemon-ia/perrocrasaure.webp', name: 'Le Pérrocrasaure', rotate: '-rotate-6' },
    { src: '/images/pokemon-ia/coraly.webp', name: 'Coraly', rotate: '-rotate-2' },
    { src: '/images/pokemon-ia/narvalogon.webp', name: 'Narvalogon', rotate: 'rotate-2' },
    { src: '/images/pokemon-ia/dauphinotaure.webp', name: 'Dauphinotaure', rotate: 'rotate-6' },
  ];
  return (
    <DarkSlide>
      <div className="flex items-center gap-12 h-full">
        <div className="flex-1 flex flex-col h-full justify-center">
          <div className="flex items-center gap-5 mb-6">
            <LagoonEmblem className="w-[88px] h-[88px] text-amber-300 shrink-0" />
            <Kicker dark>Aire Marine Éducative de l'Ermitage</Kicker>
          </div>
          <h1 className="text-[98px] leading-[1.02] font-extrabold tracking-tight">
            Les Gardiens<br />du Lagon
          </h1>
          <p className="text-[40px] font-bold text-teal-200 mt-6 leading-snug">
            Chapitre 2 : et maintenant, jusqu'où on emmène notre projet ?
          </p>
          <p className="text-[28px] text-teal-100/80 mt-5 max-w-[760px] leading-snug">
            On découvre les nouveautés, les surprises des vacances… et on décide ensemble de la suite !
          </p>
          <p className="text-[24px] text-teal-200/70 mt-auto">
            Classe de CM2 de Madame Pavion · École de l'Ermitage-les-Bains · gardiensdulagon.re
          </p>
        </div>

        <div className="w-[540px] shrink-0 grid grid-cols-2 gap-5">
          {showcase.map(c => (
            <div key={c.name} className={`bg-white/10 border-2 border-white/20 rounded-[26px] p-3 backdrop-blur-sm shadow-2xl ${c.rotate}`}>
              <img src={c.src} alt={c.name} className="w-full h-[200px] object-cover rounded-[18px]" />
              <div className="text-center text-[22px] font-extrabold text-amber-200 mt-2.5">{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    </DarkSlide>
  );
};

const ProgressSlide: React.FC = () => {
  const stats = [
    { value: '28', label: 'cartes Pokémon', sub: 'dont 15 nouvelles aujourd\'hui !', Icon: Layers, color: 'bg-teal-600' },
    { value: '159', label: 'questions de quiz', sub: 'dont 25 écrites par votre classe', Icon: HelpCircle, color: 'bg-sky-600' },
    { value: '3', label: 'mini-jeux ouverts', sub: 'Tortue, Course 3D et Ravine', Icon: Gamepad2, color: 'bg-amber-500' },
  ];
  const games = [
    { src: '/images/minigames/apercu-tortue.webp', title: 'La Traversée de la Tortue' },
    { src: '/images/minigames/apercu-course.webp', title: 'La Grande Course du Lagon' },
    { src: '/images/minigames/apercu-ravine.webp', title: 'La Crue de la Ravine' },
  ];
  return (
    <LightSlide>
      <Kicker>Ce que vous avez déjà accompli</Kicker>
      <div className="mt-5"><SlideTitle>Regardez tout ce qu'on a construit !</SlideTitle></div>

      <div className="grid grid-cols-3 gap-6 mt-8">
        {stats.map(({ value, label, sub, Icon, color }) => (
          <div key={label} className="bg-white border-2 border-slate-200 rounded-[28px] p-6 flex items-center gap-5 shadow-sm">
            <div className={`w-[78px] h-[78px] rounded-2xl ${color} text-white flex items-center justify-center shrink-0`}>
              <Icon className="w-10 h-10" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[54px] font-extrabold leading-none text-slate-900 tabular-nums">{value}</div>
              <div className="text-[26px] font-extrabold text-slate-800 mt-1 leading-tight">{label}</div>
              <div className="text-[20px] font-medium text-slate-500 mt-0.5">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mt-7">
        {games.map(g => (
          <div key={g.title} className="bg-white border-2 border-slate-200 rounded-[24px] overflow-hidden shadow-sm">
            <img src={g.src} alt={g.title} className="w-full h-[185px] object-cover" />
            <div className="px-5 py-3 text-[23px] font-extrabold text-slate-900 text-center">{g.title}</div>
          </div>
        ))}
      </div>

      <ClassQuestion>Qu'est-ce qui vous rend le plus fier dans l'application aujourd'hui ?</ClassQuestion>
    </LightSlide>
  );
};

// Diapo 3 : Annonce spéciale vacances (papa d'Inaya) en 2 étapes cliquables !
const VACANCES_STEPS = 2;

const VacancesSlide: React.FC<{ step: number; onNext: () => void }> = ({ step, onNext }) => {
  useEffect(() => {
    if (step === 2) {
      confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 }, colors: ['#fbd679', '#5fd9d2', '#f2674a', '#ffffff'] });
    }
  }, [step]);

  return (
    <div className="w-full h-full cursor-pointer" onClick={onNext}>
      <DarkSlide>
        <Kicker dark accent="amber">Bonne nouvelle pour les vacances</Kicker>
        <div className="mt-5">
          <SlideTitle dark>Le papa d'Inaya rejoint l'aventure !</SlideTitle>
        </div>
        <p className="text-[31px] text-teal-100/90 mt-4 max-w-[1250px] leading-snug">
          Pendant les vacances, le papa d'Inaya va lui aussi coder sur notre application pour préparer deux belles nouveautés pour la rentrée :
        </p>

        <div className="grid grid-cols-2 gap-8 mt-9 flex-1 items-stretch">
          {/* Carte 1 : Encyclopédie */}
          <div className={`rounded-[32px] border-2 p-8 flex flex-col transition-all duration-500 ${
            step >= 1
              ? 'bg-white/[0.09] border-teal-300/60 shadow-2xl'
              : 'bg-white/[0.03] border-dashed border-white/20 justify-center items-center'
          }`}>
            {step >= 1 ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-teal-400 text-slate-900 text-[22px] font-extrabold">
                    <BookOpen className="w-6 h-6" strokeWidth={2.4} /> Nouveauté 1
                  </div>
                  <span className="px-4 py-2 rounded-full bg-amber-400 text-slate-900 text-[24px] font-extrabold">+50 XP par fiche</span>
                </div>
                <h3 className="text-[44px] font-extrabold text-white mt-5 leading-tight">L'Encyclopédie du Lagon</h3>
                <p className="text-[26px] text-teal-100/90 mt-3 leading-snug">
                  Des fiches illustrées sur les poissons, les coraux, les tortues et les plantes. Tu lis la fiche, tu réussis 3 questions liées… et tu gagnes plein d'XP !
                </p>
                <div className="grid grid-cols-3 gap-3 mt-auto pt-5">
                  <img src="/images/reef-check/tortue-verte.webp" alt="Tortue verte" className="h-[110px] w-full object-cover rounded-2xl border border-white/20" />
                  <img src="/images/reef-check/poisson-clown.webp" alt="Poisson-clown" className="h-[110px] w-full object-cover rounded-2xl border border-white/20" />
                  <img src="/images/reef-check/corail-dur-acropora.webp" alt="Corail dur" className="h-[110px] w-full object-cover rounded-2xl border border-white/20" />
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-[100px] h-[100px] mx-auto rounded-3xl bg-white/10 flex items-center justify-center text-[56px] font-extrabold text-teal-300">1</div>
                <div className="text-[32px] font-bold text-white/60 mt-5">Cliquer pour révéler la 1re nouveauté</div>
              </div>
            )}
          </div>

          {/* Carte 2 : Mini-jeu surprise */}
          <div className={`rounded-[32px] border-2 p-8 flex flex-col transition-all duration-500 ${
            step >= 2
              ? 'bg-gradient-to-br from-amber-400/20 via-orange-500/15 to-rose-500/20 border-amber-300 shadow-2xl'
              : 'bg-white/[0.03] border-dashed border-white/20 justify-center items-center'
          }`}>
            {step >= 2 ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-amber-400 text-slate-900 text-[22px] font-extrabold">
                    <Sparkles className="w-6 h-6" strokeWidth={2.4} /> Nouveauté 2
                  </div>
                  <span className="px-4 py-2 rounded-full bg-white/15 text-amber-200 text-[22px] font-bold">Top secret</span>
                </div>
                <h3 className="text-[44px] font-extrabold text-amber-200 mt-5 leading-tight">Un mini-jeu surprise !</h3>
                <p className="text-[26px] text-white/90 mt-3 leading-snug">
                  En plus de la Tortue, de la Course et de la Ravine, le papa d'Inaya prépare un tout nouveau mini-jeu en secret pendant les vacances !
                </p>
                <div className="mt-auto pt-5 flex items-center gap-5 bg-slate-900/50 border border-amber-300/40 rounded-2xl px-6 py-4">
                  <div className="w-[74px] h-[74px] rounded-2xl bg-amber-400 text-slate-900 text-[48px] font-extrabold flex items-center justify-center shrink-0">?</div>
                  <div className="text-[24px] font-bold text-amber-100 leading-snug">
                    À votre avis, sur quel animal ou quelle mission du lagon pourrait porter ce mini-jeu ?
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-[100px] h-[100px] mx-auto rounded-3xl bg-white/10 flex items-center justify-center text-[56px] font-extrabold text-amber-300">2</div>
                <div className="text-[32px] font-bold text-white/60 mt-5">Cliquer pour révéler la surprise</div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 text-[22px] text-teal-200/60">
          {step < VACANCES_STEPS ? 'Cliquer ou appuyer sur flèche droite pour révéler la suite' : 'Merci au papa d\'Inaya !'}
        </div>
      </DarkSlide>
    </div>
  );
};

const GrowQuizSlide: React.FC = () => {
  const pillars = [
    {
      Icon: Pencil,
      color: 'bg-teal-600',
      title: 'Nouvelles questions après chaque sortie',
      text: 'Dès que vous apprenez quelque chose de nouveau sur la plage, les coraux, les oiseaux ou les plantes, on l\'ajoute au quiz !',
    },
    {
      Icon: Layers,
      color: 'bg-amber-500',
      title: 'Encore plus de cartes Pokémon',
      text: 'Chaque élève qui veut dessiner une nouvelle créature du lagon peut l\'ajouter à la collection (et bientôt tous les pilotes en 3D !).',
    },
    {
      Icon: CheckCircle2,
      color: 'bg-sky-600',
      title: 'Derniers petits détails à compléter',
      text: '7 nouvelles cartes n\'ont pas encore le prénom de leur auteur, et Candice peut choisir le nom définitif de son robot !',
    },
  ];
  return (
    <LightSlide>
      <Kicker>Piste 1 · Faire grandir le jeu ensemble</Kicker>
      <div className="mt-5"><SlideTitle>Un quiz qui grandit avec vos découvertes</SlideTitle></div>

      <div className="grid grid-cols-3 gap-7 mt-10">
        {pillars.map(({ Icon, color, title, text }) => (
          <div key={title} className="bg-white border-2 border-slate-200 rounded-[28px] p-8 flex flex-col shadow-sm">
            <div className={`w-[84px] h-[84px] rounded-2xl ${color} text-white flex items-center justify-center`}>
              <Icon className="w-11 h-11" strokeWidth={2.2} />
            </div>
            <h3 className="text-[32px] font-extrabold text-slate-900 mt-6 leading-tight">{title}</h3>
            <p className="text-[25px] text-slate-600 mt-3 leading-snug">{text}</p>
          </div>
        ))}
      </div>

      <ClassQuestion>Sur quel sujet aimeriez-vous écrire les prochaines questions après les vacances ?</ClassQuestion>
    </LightSlide>
  );
};

// Diapo 5 : Partager dans l'école (checklist interactive en 3 étapes !)
const SCHOOL_ITEMS = [
  {
    Icon: Volume2,
    color: 'bg-amber-400 text-slate-900',
    title: 'Séparer le jeu en 2 modes',
    text: 'Un mode Apprenti (CP–CE2) avec des questions simples, des photos et un bouton qui lit à voix haute, et un mode Gardien (CM1–CM2) avec tout le quiz !',
  },
  {
    Icon: ShieldCheck,
    color: 'bg-teal-400 text-slate-900',
    title: 'Vérifier chaque info scientifique',
    text: 'Faire relire nos textes et les faits de fin de partie par la Réserve Marine (RNMR) pour n\'apprendre que des choses 100 % exactes aux petits.',
  },
  {
    Icon: FileText,
    color: 'bg-sky-400 text-slate-900',
    title: 'Préparer un mot pour les autres classes',
    text: 'Expliquer aux autres élèves (et à leurs parents) comment jouer grâce au QR code à coller dans le cahier de texte.',
  },
];
const SCHOOL_STEPS = SCHOOL_ITEMS.length;

const ShareSchoolSlide: React.FC<{ step: number; onNext: () => void }> = ({ step, onNext }) => (
  <div className="w-full h-full cursor-pointer" onClick={onNext}>
    <DarkSlide>
      <Kicker dark>Piste 2 · Toute l'école de l'Ermitage</Kicker>
      <div className="mt-4"><SlideTitle dark>Partager le quiz avec toute l'école !</SlideTitle></div>
      <p className="text-[28px] text-teal-100/90 mt-2.5 leading-snug">
        Avant d'inviter les CP, CE1, CE2 et CM1 à jouer… à votre avis, que faut-il préparer ?
      </p>

      <div className="mt-5 space-y-3.5">
        {SCHOOL_ITEMS.map(({ Icon, color, title, text }, i) => {
          const shown = i < step;
          return (
            <div
              key={title}
              className={`rounded-[24px] border-2 px-7 py-4 flex items-center gap-6 transition-all duration-500 ${
                shown ? 'bg-white/[0.09] border-white/25' : 'bg-white/[0.03] border-dashed border-white/15'
              }`}
            >
              <div className={`w-[66px] h-[66px] rounded-2xl flex items-center justify-center shrink-0 ${
                shown ? color : 'bg-white/10 text-white/30'
              }`}>
                {shown ? <Icon className="w-9 h-9" strokeWidth={2.4} /> : <span className="text-[36px] font-extrabold">{i + 1}</span>}
              </div>
              {shown ? (
                <div>
                  <div className="text-[30px] font-extrabold text-white leading-tight">{title}</div>
                  <div className="text-[22px] text-teal-100/85 mt-1 leading-snug">{text}</div>
                </div>
              ) : (
                <div className="text-[26px] font-bold text-white/35">Idée n°{i + 1} à trouver ensemble… (cliquer pour révéler)</div>
              )}
            </div>
          );
        })}
      </div>

      <ClassQuestion dark>Pensez-vous qu'un élève de CP arrivera facilement à jouer ? Qu'est-ce qui pourrait l'aider ?</ClassQuestion>
    </DarkSlide>
  </div>
);

const OtherSchoolsSlide: React.FC = () => (
  <LightSlide>
    <Kicker>Piste 3 · Encore plus grand</Kicker>
    <div className="mt-5"><SlideTitle>Et si on invitait d'autres écoles de La Réunion ?</SlideTitle></div>

    <div className="grid grid-cols-2 gap-8 mt-9">
      <div className="bg-white border-2 border-teal-200 rounded-[30px] p-8 flex flex-col shadow-sm">
        <div className="inline-flex items-center gap-3 self-start px-4 py-2 rounded-full bg-teal-100 text-teal-800 text-[21px] font-bold">
          <School className="w-6 h-6" strokeWidth={2.2} /> Un espace par classe
        </div>
        <h3 className="text-[38px] font-extrabold text-slate-900 mt-5 leading-tight">Un jeu coopératif entre écoles</h3>
        <p className="text-[26px] text-slate-700 mt-3 leading-snug">
          Chaque classe partenaire (Saint-Gilles, Saint-Leu, Saint-Pierre…) aurait son propre accès pour :
        </p>
        <ul className="mt-4 space-y-2.5 text-[25px] font-semibold text-slate-800">
          <li className="flex items-center gap-3"><CheckCircle2 className="w-7 h-7 text-teal-600 shrink-0" /> Ajouter ses propres questions sur sa plage ou son lagon</li>
          <li className="flex items-center gap-3"><CheckCircle2 className="w-7 h-7 text-teal-600 shrink-0" /> Créer ses propres cartes Pokémon de classe</li>
          <li className="flex items-center gap-3"><CheckCircle2 className="w-7 h-7 text-teal-600 shrink-0" /> Retrouver ses cartes sur tablette et à la maison (code classe)</li>
        </ul>
      </div>

      <div className="bg-slate-900 text-white rounded-[30px] p-8 flex flex-col shadow-xl">
        <div className="inline-flex items-center gap-3 self-start px-4 py-2 rounded-full bg-white/10 text-amber-300 text-[21px] font-bold">
          <Globe className="w-6 h-6" strokeWidth={2.2} /> Pour se faire connaître
        </div>
        <h3 className="text-[38px] font-extrabold mt-5 leading-tight">2 outils à créer avant de partager</h3>
        <div className="mt-5 space-y-4 flex-1">
          <div className="bg-white/10 border border-white/15 rounded-2xl p-5">
            <div className="text-[26px] font-extrabold text-teal-300">1. Une page publique « Le Projet »</div>
            <div className="text-[22px] text-white/85 mt-1 leading-snug">
              Raconte l'histoire de votre classe, montre vos dessins devenus cartes et vos mini-jeux (sans jamais montrer de visage ni de nom de famille).
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl p-5">
            <div className="text-[26px] font-extrabold text-amber-300">2. Un flyer spécial écoles et familles</div>
            <div className="text-[22px] text-white/85 mt-1 leading-snug">
              Une belle fiche avec QR code à donner aux autres enseignants et directeurs d'école.
            </div>
          </div>
        </div>
      </div>
    </div>

    <ClassQuestion>Aimeriez-vous collectionner les cartes Pokémon dessinées par d'autres classes de l'île ?</ClassQuestion>
  </LightSlide>
);

const TouristsFundingSlide: React.FC = () => (
  <DarkSlide>
    <Kicker dark accent="coral">Pistes 4 & 5 · Sur la plage et auprès des partenaires</Kicker>
    <div className="mt-4">
      <h2 className="text-[56px] leading-[1.06] font-extrabold tracking-tight text-white">
        Sensibiliser les touristes et trouver des soutiens !
      </h2>
    </div>

    <div className="grid grid-cols-2 gap-7 mt-6">
      {/* QR codes sur la plage */}
      <div className="bg-white/[0.08] border-2 border-teal-300/35 rounded-[28px] p-6 flex flex-col">
        <div className="flex items-center gap-4">
          <div className="w-[64px] h-[64px] rounded-2xl bg-teal-400 text-slate-900 flex items-center justify-center shrink-0">
            <QrCode className="w-9 h-9" strokeWidth={2.4} />
          </div>
          <div>
            <div className="text-[18px] font-bold uppercase tracking-widest text-teal-300">Piste 4 · Sur la plage</div>
            <h3 className="text-[32px] font-extrabold leading-tight">Des QR codes pour les promeneurs</h3>
          </div>
        </div>
        <p className="text-[23px] text-teal-50/90 mt-3.5 leading-snug">
          Installer des panneaux près du Jardin de l'AME (devant Chez Go) : les touristes et les familles scannent, jouent au quiz et apprennent les bons gestes pour protéger les coraux !
        </p>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <img src="/images/reef-check/patate-a-durand.webp" alt="Patate à Durand" className="h-[118px] w-full object-cover rounded-2xl border border-white/20" />
          <img src="/images/reef-check/herbier-marin.webp" alt="Herbier marin" className="h-[118px] w-full object-cover rounded-2xl border border-white/20" />
        </div>
      </div>

      {/* Financements */}
      <div className="bg-white/[0.08] border-2 border-amber-300/35 rounded-[28px] p-6 flex flex-col">
        <div className="flex items-center gap-4">
          <div className="w-[64px] h-[64px] rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shrink-0">
            <Coins className="w-9 h-9" strokeWidth={2.4} />
          </div>
          <div>
            <div className="text-[18px] font-bold uppercase tracking-widest text-amber-300">Piste 5 · Partenaires</div>
            <h3 className="text-[32px] font-extrabold leading-tight">Demander des financements</h3>
          </div>
        </div>
        <p className="text-[23px] text-teal-50/90 mt-3.5 leading-snug">
          Présenter notre page publique à la Ville de Saint-Paul, la Réserve Marine, l'OFB ou des entreprises locales pour aider à financer :
        </p>
        <ul className="mt-3.5 space-y-2 text-[22px] font-semibold text-amber-100">
          <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-amber-300 shrink-0" /> L'adresse du site gardiensdulagon.re chaque année</li>
          <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-amber-300 shrink-0" /> L'impression des flyers et des panneaux de plage</li>
          <li className="flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-amber-300 shrink-0" /> De nouvelles cartes, modèles 3D et sorties pour l'AME</li>
        </ul>
      </div>
    </div>

    <ClassQuestion dark>Quel message court aimeriez-vous écrire sur le panneau pour un touriste qui arrive sur notre plage ?</ClassQuestion>
  </DarkSlide>
);

const MiniGamesIdeasSlide: React.FC = () => {
  const ideas = [
    {
      Icon: Trash2,
      color: 'bg-rose-500',
      title: 'La Plage aux Mégots',
      text: 'Ramasser les déchets sur le sable avant la pluie en comptant les litres d\'eau sauvés (1 mégot = 500 L d\'eau !).',
    },
    {
      Icon: Grid2x2,
      color: 'bg-sky-500',
      title: 'Le Memory du Lagon',
      text: 'Retrouver les paires avec nos 41 vraies photos de poissons, de coraux et de plantes du récif.',
    },
    {
      Icon: Fish,
      color: 'bg-emerald-500',
      title: 'La Chaîne Alimentaire',
      text: 'On mange, on grandit et on évolue d\'une espèce du lagon à une autre !',
    },
    {
      Icon: Waves,
      color: 'bg-indigo-500',
      title: 'La Raie et le Requin',
      text: 'Se cacher vite dans l\'herbier marin dès que les grands prédateurs approchent.',
    },
    {
      Icon: Compass,
      color: 'bg-teal-600',
      title: 'La Murène Étoilée',
      text: 'Sortir de son trou de corail au bon moment pour attraper les poissons (ou comme obstacle dans la Ravine !).',
    },
    {
      Icon: Flag,
      color: 'bg-amber-500',
      title: 'Un 3e circuit de course 3D',
      text: 'Nouveau tracé à choisir : « Le platier à marée basse » ou « La plage sous les filaos » !',
    },
  ];
  return (
    <LightSlide>
      <div className="flex items-center justify-between gap-4">
        <Kicker>Piste 6 · Vos idées de mini-jeux</Kicker>
        <span className="px-5 py-2 rounded-full bg-emerald-100 text-emerald-900 text-[20px] font-bold">
          Déjà réalisée : « Soigner les coraux » est devenue La Crue de la Ravine
        </span>
      </div>
      <div className="mt-4"><SlideTitle>Quel prochain mini-jeu voulez-vous inventer ?</SlideTitle></div>

      <div className="grid grid-cols-3 gap-6 mt-8">
        {ideas.map(({ Icon, color, title, text }) => (
          <div key={title} className="bg-white border-2 border-slate-200 rounded-[26px] p-6 flex flex-col shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`w-[64px] h-[64px] rounded-2xl ${color} text-white flex items-center justify-center shrink-0`}>
                <Icon className="w-8 h-8" strokeWidth={2.3} />
              </div>
              <h3 className="text-[28px] font-extrabold text-slate-900 leading-tight">{title}</h3>
            </div>
            <p className="text-[22px] text-slate-600 mt-3.5 leading-snug">{text}</p>
          </div>
        ))}
      </div>

      <ClassQuestion>Parmi vos idées ci-dessus, laquelle apprend le mieux à protéger le lagon tout en étant super amusante ?</ClassQuestion>
    </LightSlide>
  );
};

/* ------------------------------------------------------------------ */
/* Vote interactif sur les priorités de la suite                       */
/* ------------------------------------------------------------------ */

const NEXT_PRIORITIES = [
  { id: 'ecole', number: 1, title: 'Partager à toute l\'école (2 modes + lecture vocale)', color: 'bg-teal-500' },
  { id: 'autres-ecoles', number: 2, title: 'Inviter d\'autres écoles (accès coopératif par classe)', color: 'bg-sky-500' },
  { id: 'page-flyer', number: 3, title: 'Créer la page publique « Le Projet » et le flyer', color: 'bg-indigo-500' },
  { id: 'qr-plage', number: 4, title: 'Mettre des QR codes sur la plage pour les touristes', color: 'bg-emerald-500' },
  { id: 'financements', number: 5, title: 'Présenter le projet pour trouver des financements', color: 'bg-amber-500' },
  { id: 'mini-jeux', number: 6, title: 'Créer un nouveau mini-jeu ou un 3e circuit de course', color: 'bg-rose-500' },
];

interface VoteSlideProps {
  votes: Votes;
  isVisible: (id: string) => boolean;
  masked: boolean;
  revealing: boolean;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onReset: () => void;
  onReveal: () => void;
  onMask: () => void;
}

const VoteSuiteSlide: React.FC<VoteSlideProps> = ({
  votes,
  isVisible,
  masked,
  revealing,
  onAdd,
  onRemove,
  onReset,
  onReveal,
  onMask,
}) => {
  const total = Object.values(votes).reduce((s, v) => s + v, 0);
  const max = Math.max(1, ...NEXT_PRIORITIES.map(i => votes[i.id] || 0));
  return (
    <DarkSlide>
      <div className="flex items-end justify-between">
        <div>
          <Kicker dark accent="amber">Le Conseil des Gardiens</Kicker>
          <div className="mt-4"><SlideTitle dark>Par quoi on commence à la rentrée ?</SlideTitle></div>
        </div>
        <div className="flex items-end gap-7 pb-1">
          {masked && !revealing && (
            <button onMouseDown={noFocus} onClick={onReveal} className="inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-[26px] font-extrabold">
              <Eye className="w-7 h-7" /> Révéler
            </button>
          )}
          {!masked && (
            <button onMouseDown={noFocus} onClick={onMask} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-[22px] font-bold">
              <EyeOff className="w-6 h-6" /> Masquer
            </button>
          )}
          <div className="text-right">
            <div className="text-[60px] font-extrabold leading-none tabular-nums">{total}</div>
            <div className="text-[22px] text-teal-200/80 font-semibold">voix</div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {NEXT_PRIORITIES.map(item => {
          const v = votes[item.id] || 0;
          const visible = isVisible(item.id);
          return (
            <div
              key={item.id}
              className={`flex items-center gap-5 border rounded-[20px] px-4 py-2 transition-colors duration-500 ${
                visible && masked ? 'bg-amber-300/15 border-amber-300/60' : 'bg-white/[0.07] border-white/15'
              }`}
            >
              <div className={`w-[50px] h-[50px] rounded-2xl ${item.color} text-white text-[28px] font-extrabold flex items-center justify-center shrink-0`}>
                {item.number}
              </div>
              <div className="w-[690px] shrink-0 text-[25px] font-bold leading-tight">{item.title}</div>
              <div className="flex-1 h-[34px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-400 to-amber-300 rounded-full transition-all duration-700" style={{ width: visible ? `${(v / max) * 100}%` : '0%' }} />
              </div>
              <div className="w-[68px] text-right text-[36px] font-extrabold tabular-nums">{visible ? v : '?'}</div>
              <button onMouseDown={noFocus} onClick={() => onRemove(item.id)} className="w-[48px] h-[48px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center" aria-label={`Retirer une voix à l'option ${item.number}`}>
                <Minus className="w-6 h-6" />
              </button>
              <button onMouseDown={noFocus} onClick={() => onAdd(item.id)} className="w-[54px] h-[54px] rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-900 flex items-center justify-center" aria-label={`Ajouter une voix à l'option ${item.number}`}>
                <Plus className="w-7 h-7" strokeWidth={3} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-auto flex items-center justify-between text-[22px] text-teal-100/60">
        <span>Touches 1 à 6 : +1 voix · Maj + chiffre : −1 voix · R : révéler</span>
        <button onMouseDown={noFocus} onClick={onReset} className="inline-flex items-center gap-2 hover:text-white">
          <RotateCcw className="w-5 h-5" /> Remettre à zéro
        </button>
      </div>
    </DarkSlide>
  );
};

const ClosingSlide: React.FC = () => (
  <DarkSlide className="justify-center">
    <div className="flex flex-col items-center text-center h-full justify-center">
      <LagoonEmblem className="w-[120px] h-[120px] text-amber-300" />
      <div className="mt-6"><Kicker dark accent="amber">Rendez-vous à la rentrée</Kicker></div>
      <h2 className="text-[82px] leading-[1.04] font-extrabold tracking-tight mt-6 max-w-[1200px]">
        Bravo les Gardiens du Lagon !
      </h2>
      <p className="text-[34px] text-teal-100/90 mt-6 max-w-[1100px] leading-snug">
        Testez les 15 nouvelles cartes et les 2 mini-jeux débloqués dès aujourd'hui sur :
      </p>
      <div className="mt-7 px-12 py-5 rounded-[28px] bg-white text-slate-900 text-[52px] font-extrabold tracking-tight shadow-2xl">
        gardiensdulagon.re
      </div>
      <div className="mt-10 flex items-center gap-4 text-[26px] font-semibold text-teal-200">
        <Users className="w-8 h-8 text-amber-300 shrink-0" />
        <span>Pendant les vacances : l'Encyclopédie et le mini-jeu surprise du papa d'Inaya arrivent !</span>
      </div>
    </div>
  </DarkSlide>
);

/* ------------------------------------------------------------------ */
/* Lecteur de diapositives                                             */
/* ------------------------------------------------------------------ */

const slideFromHash = (count: number) => {
  const n = parseInt(window.location.hash.replace('#', ''), 10);
  return Number.isFinite(n) && n >= 1 && n <= count ? n - 1 : 0;
};

export const PresentationSuite: React.FC = () => {
  const [votes, setVotes] = useState<Votes>(readVotes);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const addVote = useCallback((id: string) => {
    setVotes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    confetti({ particleCount: 25, spread: 45, origin: { y: 0.85 } });
  }, []);

  const removeVote = useCallback((id: string) => {
    setVotes(prev => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  }, []);

  const [masked, setMasked] = useState(true);
  const [revealOrder, setRevealOrder] = useState<string[]>([]);
  const [revealCount, setRevealCount] = useState(0);
  const revealing = masked && revealOrder.length > 0;

  const isVisible = useCallback(
    (id: string) => !masked || revealOrder.slice(0, revealCount).includes(id),
    [masked, revealOrder, revealCount],
  );

  const reveal = useCallback(() => {
    if (!masked || revealOrder.length > 0) return;
    const order = [...NEXT_PRIORITIES]
      .sort((a, b) => (votes[a.id] || 0) - (votes[b.id] || 0))
      .map(i => i.id);
    setRevealCount(0);
    setRevealOrder(order);
  }, [masked, revealOrder.length, votes]);

  const mask = useCallback(() => {
    setMasked(true);
    setRevealOrder([]);
    setRevealCount(0);
  }, []);

  useEffect(() => {
    if (!revealing) return;
    if (revealCount >= revealOrder.length) {
      const t = setTimeout(() => {
        setMasked(false);
        setRevealOrder([]);
        confetti({ particleCount: 160, spread: 105, origin: { y: 0.5 } });
      }, 500);
      return () => clearTimeout(t);
    }
    const delay = revealCount === 0 ? 350 : revealCount === revealOrder.length - 1 ? 2000 : 1100;
    const t = setTimeout(() => setRevealCount(c => c + 1), delay);
    return () => clearTimeout(t);
  }, [revealing, revealCount, revealOrder.length]);

  const resetVotes = useCallback(() => {
    if (window.confirm('Remettre tous les votes de la suite à zéro ?')) {
      setVotes({});
      mask();
    }
  }, [mask]);

  const [step, setStep] = useState(0);

  const slides: { key: string; node: React.ReactNode; steps?: number }[] = [
    { key: 'titre', node: <TitleSlide /> },
    { key: 'bilan', node: <ProgressSlide /> },
    { key: 'vacances-inaya', node: <VacancesSlide step={step} onNext={() => setStep(st => Math.min(st + 1, VACANCES_STEPS))} />, steps: VACANCES_STEPS },
    { key: 'nourrir-quiz', node: <GrowQuizSlide /> },
    { key: 'partage-ecole', node: <ShareSchoolSlide step={step} onNext={() => setStep(st => Math.min(st + 1, SCHOOL_STEPS))} />, steps: SCHOOL_STEPS },
    { key: 'autres-ecoles', node: <OtherSchoolsSlide /> },
    { key: 'plage-financements', node: <TouristsFundingSlide /> },
    { key: 'mini-jeux', node: <MiniGamesIdeasSlide /> },
    {
      key: 'vote-suite',
      node: (
        <VoteSuiteSlide
          votes={votes}
          isVisible={isVisible}
          masked={masked}
          revealing={revealing}
          onAdd={addVote}
          onRemove={removeVote}
          onReset={resetVotes}
          onReveal={reveal}
          onMask={mask}
        />
      ),
    },
    { key: 'fin', node: <ClosingSlide /> },
  ];

  const count = slides.length;
  const voteIndex = slides.findIndex(s => s.key === 'vote-suite');
  const [index, setIndex] = useState(() => slideFromHash(count));

  const go = useCallback((target: number) => {
    setIndex(Math.max(0, Math.min(count - 1, target)));
    setStep(0);
  }, [count]);

  const next = () => {
    if (step < (slides[index].steps ?? 0)) setStep(step + 1);
    else go(index + 1);
  };
  const prev = () => {
    if (step > 0) setStep(step - 1);
    else go(index - 1);
  };

  useEffect(() => {
    document.title = 'Les Gardiens du Lagon · Et maintenant, la suite !';
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
    } catch { /* stockage indisponible */ }
  }, [votes]);

  useEffect(() => {
    history.replaceState(null, '', `#${index + 1}`);
  }, [index]);

  useLayoutEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.target as HTMLElement).closest?.('input, textarea')) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        go(0);
      } else if (e.key === 'End') {
        go(count - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (index === voteIndex && (e.key === 'r' || e.key === 'R')) {
        reveal();
      } else if (index === voteIndex && /^Digit[1-6]$/.test(e.code)) {
        const item = NEXT_PRIORITIES[Number(e.code.slice(5)) - 1];
        if (item) (e.shiftKey ? removeVote : addVote)(item.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="fixed inset-0 bg-black overflow-hidden select-none font-['Plus_Jakarta_Sans',ui-sans-serif,system-ui,sans-serif] group">
      <div
        className="absolute top-1/2 left-1/2 overflow-hidden"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        <div key={slides[index].key} className="w-full h-full animate-[slideIn_350ms_ease-out]">
          {slides[index].node}
        </div>
        <div className="absolute bottom-0 left-0 h-[8px] bg-teal-400 transition-all duration-300" style={{ width: `${((index + 1) / count) * 100}%` }} />
      </div>

      {/* Contrôles discrets au survol */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onMouseDown={noFocus} onClick={prev} disabled={index === 0 && step === 0} className="p-2 rounded-lg bg-white/90 text-slate-900 disabled:opacity-40" aria-label="Diapositive précédente">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="px-3 py-1.5 rounded-lg bg-white/90 text-slate-900 text-sm font-bold tabular-nums">{index + 1} / {count}</span>
        <button onMouseDown={noFocus} onClick={next} disabled={index === count - 1} className="p-2 rounded-lg bg-white/90 text-slate-900 disabled:opacity-40" aria-label="Diapositive suivante">
          <ChevronRight className="w-5 h-5" />
        </button>
        <button onMouseDown={noFocus} onClick={toggleFullscreen} className="p-2 rounded-lg bg-white/90 text-slate-900" aria-label="Plein écran (touche F)">
          {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default PresentationSuite;
