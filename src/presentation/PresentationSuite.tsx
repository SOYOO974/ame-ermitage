import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ChevronLeft, ChevronRight, Maximize, Minimize, Minus, Plus, RotateCcw,
  Eye, EyeOff, MessageCircle, BookOpen, Gamepad2, Sparkles, School, Globe,
  FileText, QrCode, Coins, Volume2, ShieldCheck, Layers,
  Fish, Trash2, Grid2x2, Waves, Compass, Flag, HelpCircle, Users, Printer, MapPin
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
/* Briques visuelles — proportions exactes de /presentation            */
/* ------------------------------------------------------------------ */

const Kicker: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div className={`self-start inline-flex items-center gap-3 px-5 py-2 rounded-full text-[22px] font-bold uppercase tracking-[0.12em] ${
    dark ? 'bg-white/10 text-teal-200 border border-white/15' : 'bg-teal-100 text-teal-800'
  }`}>
    {children}
  </div>
);

const SlideTitle: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <h2 className={`text-[68px] leading-[1.05] font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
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
  <div className="w-full h-full bg-[#fdfbf7] px-[110px] py-[80px] flex flex-col">{children}</div>
);

const DarkSlide: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`w-full h-full bg-gradient-to-br from-slate-900 via-teal-950 to-cyan-950 text-white px-[110px] py-[80px] flex flex-col relative overflow-hidden ${className}`}>
    <WaveDecor />
    <div className="relative flex flex-col h-full">{children}</div>
  </div>
);

const SplitSlide: React.FC<{
  left: React.ReactNode;
  kicker: string;
  title: string;
  pitch: string;
  highlightTitle: string;
  highlightText: string;
  question: string;
}> = ({ left, kicker, title, pitch, highlightTitle, highlightText, question }) => (
  <div className="w-full h-full bg-[#fdfbf7] flex">
    <div className="relative w-[720px] h-full shrink-0 overflow-hidden bg-slate-900">
      {left}
    </div>
    <div className="flex-1 px-[72px] py-[64px] flex flex-col">
      <Kicker>{kicker}</Kicker>
      <h2 className="text-[58px] leading-[1.06] font-extrabold tracking-tight text-slate-900 mt-5">{title}</h2>
      <p className="text-[31px] text-slate-700 mt-5 leading-snug font-medium">{pitch}</p>
      <div className="mt-7 bg-teal-50 border-2 border-teal-200 rounded-[28px] px-7 py-5">
        <div className="text-[21px] font-bold uppercase tracking-widest text-teal-700">{highlightTitle}</div>
        <div className="text-[28px] text-slate-800 mt-1.5 leading-snug">{highlightText}</div>
      </div>
      <div className="mt-auto flex items-start gap-5 bg-amber-100 border-2 border-amber-300 rounded-[28px] px-7 py-5">
        <MessageCircle className="w-11 h-11 text-amber-600 shrink-0 mt-1" strokeWidth={2.4} />
        <div>
          <div className="text-[21px] font-bold uppercase tracking-widest text-amber-700">Question à la classe</div>
          <div className="text-[30px] font-extrabold text-amber-950 leading-snug mt-1">{question}</div>
        </div>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Diapositives (1 idée claire par écran, textes courts, gros corps)   */
/* ------------------------------------------------------------------ */

const TitleSlide: React.FC = () => (
  <DarkSlide>
    <div className="flex items-center gap-16 h-full">
      <div className="flex-1 flex flex-col h-full justify-center">
        <LagoonEmblem className="w-[104px] h-[104px] text-amber-300 mb-7" />
        <Kicker dark>Aire Marine Éducative de l'Ermitage</Kicker>
        <h1 className="text-[112px] leading-[1] font-extrabold tracking-tight mt-7">
          Les Gardiens<br />du Lagon
        </h1>
        <p className="text-[40px] text-teal-100/90 mt-8 leading-snug max-w-[780px]">
          Notre jeu est en ligne… et c'est vous qui décidez de la suite !
        </p>
        <p className="text-[26px] text-teal-200/70 mt-auto">
          CM2 de Madame Pavion · École de l'Ermitage-les-Bains · gardiensdulagon.re
        </p>
      </div>

      {/* Éventail aéré de 3 vraies cartes de la classe */}
      <div className="relative w-[520px] h-[590px] shrink-0">
        <div className="absolute top-0 left-0 w-[250px] bg-white/10 border-2 border-white/25 rounded-[26px] p-3 -rotate-6 shadow-2xl">
          <img src="/images/pokemon-ia/coraly.webp" alt="Coraly" className="w-full h-[185px] object-cover rounded-[18px]" />
          <div className="text-center text-[22px] font-extrabold text-white mt-2">Coraly</div>
        </div>
        <div className="absolute top-6 right-0 w-[250px] bg-white/10 border-2 border-white/25 rounded-[26px] p-3 rotate-6 shadow-2xl">
          <img src="/images/pokemon-ia/narvalogon.webp" alt="Narvalogon" className="w-full h-[185px] object-cover rounded-[18px]" />
          <div className="text-center text-[22px] font-extrabold text-white mt-2">Narvalogon</div>
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[275px] bg-white/15 border-2 border-amber-300/80 rounded-[28px] p-3 shadow-2xl">
          <img src="/images/pokemon-ia/perrocrasaure.webp" alt="Le Pérrocrasaure" className="w-full h-[205px] object-cover rounded-[20px]" />
          <div className="text-center text-[24px] font-extrabold text-amber-200 mt-2">Le Pérrocrasaure</div>
        </div>
      </div>
    </div>
  </DarkSlide>
);

const ProgressSlide: React.FC = () => {
  const stats = [
    { Icon: Layers, color: 'bg-teal-500', value: '28', title: 'Cartes Pokémon', text: 'Dont 15 nouvelles aujourd’hui !' },
    { Icon: HelpCircle, color: 'bg-sky-500', value: '159', title: 'Questions', text: 'Dont 25 écrites par la classe.' },
    { Icon: Gamepad2, color: 'bg-amber-500', value: '3', title: 'Mini-jeux', text: 'Tortue, Course 3D et Ravine ouverts !' },
  ];
  return (
    <LightSlide>
      <Kicker>Ce que vous avez déjà fabriqué</Kicker>
      <div className="mt-6"><SlideTitle>Regardez le chemin parcouru !</SlideTitle></div>
      <div className="grid grid-cols-3 gap-8 mt-14">
        {stats.map(({ Icon, color, value, title, text }) => (
          <div key={title} className="bg-white border-2 border-slate-200 rounded-[32px] p-10 shadow-sm">
            <div className="flex items-center justify-between">
              <div className={`w-[96px] h-[96px] rounded-3xl ${color} flex items-center justify-center`}>
                <Icon className="w-12 h-12 text-white" strokeWidth={2.4} />
              </div>
              <div className="text-[84px] font-extrabold text-slate-900 leading-none tabular-nums">{value}</div>
            </div>
            <div className="text-[42px] font-extrabold text-slate-900 mt-8 leading-tight">{title}</div>
            <div className="text-[30px] text-slate-600 mt-3 leading-snug">{text}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-6 bg-slate-900 text-white rounded-[28px] px-10 py-7">
        <Users className="w-12 h-12 text-teal-300 shrink-0" />
        <div className="text-[32px] font-semibold">Tout est déjà en ligne sur gardiensdulagon.re !</div>
      </div>
    </LightSlide>
  );
};

// Diapo 3 : Annonce vacances du papa d'Inaya (2 révélations nettes et très lisibles)
const VACANCES_STEPS = 2;

const VacancesSlide: React.FC<{ step: number; onNext: () => void }> = ({ step, onNext }) => {
  useEffect(() => {
    if (step === 2) {
      confetti({ particleCount: 110, spread: 85, origin: { y: 0.55 }, colors: ['#fbd679', '#5fd9d2', '#f2674a', '#ffffff'] });
    }
  }, [step]);

  return (
    <div className="w-full h-full cursor-pointer" onClick={onNext}>
      <DarkSlide>
        <Kicker dark>Surprise des vacances</Kicker>
        <div className="mt-6"><SlideTitle dark>Le papa d'Inaya rejoint l'équipe !</SlideTitle></div>
        <p className="text-[32px] text-teal-100/85 mt-4 leading-snug">
          Pendant les vacances, il va coder deux nouveautés pour la rentrée :
        </p>

        <div className="grid grid-cols-2 gap-10 mt-10 flex-1">
          <div className={`rounded-[32px] border-2 p-10 flex flex-col transition-all duration-500 ${
            step >= 1 ? 'bg-white/[0.09] border-teal-300/60' : 'bg-white/[0.03] border-dashed border-white/20 items-center justify-center'
          }`}>
            {step >= 1 ? (
              <>
                <div className="flex items-center justify-between">
                  <div className="w-[88px] h-[88px] rounded-3xl bg-teal-400 text-slate-900 flex items-center justify-center">
                    <BookOpen className="w-12 h-12" strokeWidth={2.4} />
                  </div>
                  <span className="px-6 py-2.5 rounded-full bg-amber-400 text-slate-900 text-[28px] font-extrabold">+50 XP</span>
                </div>
                <div className="text-[46px] font-extrabold text-white mt-7 leading-tight">L'Encyclopédie</div>
                <div className="text-[30px] text-teal-100/90 mt-3 leading-snug">
                  Lis une fiche illustrée, réussis 3 questions et gagne des points d'XP !
                </div>
              </>
            ) : (
              <div className="text-[110px] font-extrabold text-white/15">?</div>
            )}
          </div>

          <div className={`rounded-[32px] border-2 p-10 flex flex-col transition-all duration-500 ${
            step >= 2 ? 'bg-amber-400/15 border-amber-300' : 'bg-white/[0.03] border-dashed border-white/20 items-center justify-center'
          }`}>
            {step >= 2 ? (
              <>
                <div className="flex items-center justify-between">
                  <div className="w-[88px] h-[88px] rounded-3xl bg-amber-400 text-slate-900 flex items-center justify-center">
                    <Sparkles className="w-12 h-12" strokeWidth={2.4} />
                  </div>
                  <span className="px-6 py-2.5 rounded-full bg-white/15 text-amber-200 text-[26px] font-bold">Top secret</span>
                </div>
                <div className="text-[46px] font-extrabold text-amber-200 mt-7 leading-tight">Un mini-jeu surprise</div>
                <div className="text-[30px] text-white/90 mt-3 leading-snug">
                  Préparé en secret pendant les vacances… à découvrir à la rentrée !
                </div>
              </>
            ) : (
              <div className="text-[110px] font-extrabold text-white/15">?</div>
            )}
          </div>
        </div>

        <div className="mt-7 text-[24px] text-teal-100/55">
          {step < VACANCES_STEPS ? 'Cliquez pour révéler la nouveauté suivante' : 'Merci au papa d’Inaya !'}
        </div>
      </DarkSlide>
    </div>
  );
};

const GrowQuizSlide: React.FC = () => (
  <SplitSlide
    left={
      <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
        <img src="/images/pokemon-ia/dauphinotaure.webp" alt="Dauphinotaure" className="w-full h-full object-cover" />
        <img src="/images/pokemon-ia/coraly.webp" alt="Coraly" className="w-full h-full object-cover" />
        <img src="/images/pokemon-ia/papiglace.webp" alt="Papiglace" className="w-full h-full object-cover" />
        <img src="/images/pokemon-ia/mecaflamme.webp" alt="Mécaflamme" className="w-full h-full object-cover" />
      </div>
    }
    kicker="Piste 1 · Toute l'année"
    title="Faire grandir le quiz"
    pitch="À chaque nouvelle leçon ou sortie sur la plage, on ajoute vos nouvelles questions et vos nouveaux dessins."
    highlightTitle="Dès aujourd'hui"
    highlightText="On complète les 7 prénoms qui manquent sur les cartes, et Candice valide le nom de son robot."
    question="Sur quel sujet aimeriez-vous écrire les prochaines questions ?"
  />
);

// Diapo 5 : Partager à toute l'école (révélation en 3 étapes très aérées)
const SCHOOL_ITEMS = [
  {
    Icon: Volume2,
    color: 'bg-amber-400 text-slate-900',
    title: 'Séparer en 2 modes',
    text: 'Mode Apprenti (CP–CE2, avec lecture à voix haute) et Mode Gardien (CM1–CM2).',
  },
  {
    Icon: ShieldCheck,
    color: 'bg-teal-400 text-slate-900',
    title: 'Faire relire par la Réserve Marine',
    text: 'Vérifier chaque fait scientifique avant de le partager aux plus petits.',
  },
  {
    Icon: FileText,
    color: 'bg-sky-400 text-slate-900',
    title: 'Distribuer un mot avec QR code',
    text: 'Pour que toutes les classes de l’Ermitage puissent aussi jouer à la maison.',
  },
];
const SCHOOL_STEPS = SCHOOL_ITEMS.length;

const ShareSchoolSlide: React.FC<{ step: number; onNext: () => void }> = ({ step, onNext }) => (
  <div className="w-full h-full cursor-pointer" onClick={onNext}>
    <DarkSlide>
      <Kicker dark>Piste 2 · Toute l'école</Kicker>
      <div className="mt-6"><SlideTitle dark>Partager avec les CP, CE1, CE2 et CM1 ?</SlideTitle></div>
      <p className="text-[32px] text-teal-100/85 mt-4 leading-snug">
        À votre avis, que faut-il préparer avant de leur donner le jeu ?
      </p>

      <div className="mt-10 space-y-6">
        {SCHOOL_ITEMS.map(({ Icon, color, title, text }, i) => {
          const shown = i < step;
          return (
            <div
              key={title}
              className={`rounded-[28px] border-2 px-9 py-6 flex items-center gap-8 transition-all duration-500 ${
                shown ? 'bg-white/[0.09] border-white/20' : 'bg-white/[0.03] border-dashed border-white/15'
              }`}
            >
              <div className={`w-[84px] h-[84px] rounded-2xl flex items-center justify-center shrink-0 ${
                shown ? color : 'bg-white/10 text-white/25'
              }`}>
                {shown ? <Icon className="w-11 h-11" strokeWidth={2.4} /> : <span className="text-[42px] font-extrabold">{i + 1}</span>}
              </div>
              {shown ? (
                <div>
                  <div className="text-[36px] font-extrabold text-white leading-tight">{title}</div>
                  <div className="text-[28px] text-teal-100/85 mt-1 leading-snug">{text}</div>
                </div>
              ) : (
                <div className="text-[32px] font-bold text-white/30">Indice {i + 1}… (cliquer pour révéler)</div>
              )}
            </div>
          );
        })}
      </div>
    </DarkSlide>
  </div>
);

const OtherSchoolsSlide: React.FC = () => (
  <SplitSlide
    left={
      <>
        <img src="/images/reef-check/poisson-clown.webp" alt="Poisson-clown du lagon" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute top-[64px] left-[64px] inline-flex items-center gap-4 px-7 py-4 rounded-[24px] bg-slate-900/85 text-white shadow-2xl">
          <School className="w-10 h-10 text-teal-300" strokeWidth={2.4} />
          <span className="text-[30px] font-extrabold">Accès par classe</span>
        </div>
      </>
    }
    kicker="Piste 3 · D'autres écoles"
    title="Inviter d'autres classes de l'île"
    pitch="Ouvrir le jeu à d’autres écoles de La Réunion grâce à un accès coopératif par classe."
    highlightTitle="Ce que chaque classe pourrait faire"
    highlightText="Ajouter ses propres questions sur sa plage et créer ses propres cartes Pokémon dans une interface dédiée."
    question="Aimeriez-vous découvrir les cartes Pokémon dessinées par d’autres écoles ?"
  />
);

const ShareToolsSlide: React.FC = () => {
  const tools = [
    {
      Icon: Globe,
      color: 'bg-teal-600',
      title: 'Une page « Le Projet »',
      text: 'Raconte l’histoire de votre classe et montre vos cartes — sans jamais afficher de visage ni de nom de famille.',
    },
    {
      Icon: Printer,
      color: 'bg-amber-500',
      title: 'Un flyer à distribuer',
      text: 'Une belle fiche illustrée avec QR code à partager aux autres enseignants et aux familles.',
    },
  ];
  return (
    <LightSlide>
      <Kicker>Pour se faire connaître</Kicker>
      <div className="mt-6"><SlideTitle>Deux outils à créer avant de partager</SlideTitle></div>
      <div className="grid grid-cols-2 gap-10 mt-12">
        {tools.map(({ Icon, color, title, text }) => (
          <div key={title} className="bg-white border-2 border-slate-200 rounded-[32px] p-10 shadow-sm">
            <div className={`w-[104px] h-[104px] rounded-3xl ${color} flex items-center justify-center`}>
              <Icon className="w-14 h-14 text-white" strokeWidth={2.3} />
            </div>
            <div className="text-[46px] font-extrabold text-slate-900 mt-8 leading-tight">{title}</div>
            <div className="text-[31px] text-slate-600 mt-4 leading-snug">{text}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-6 bg-amber-100 border-2 border-amber-300 rounded-[28px] px-9 py-6">
        <MessageCircle className="w-11 h-11 text-amber-600 shrink-0" strokeWidth={2.4} />
        <div className="text-[31px] font-extrabold text-amber-950">
          Si on a 30 secondes pour expliquer notre projet, que faut-il montrer en premier ?
        </div>
      </div>
    </LightSlide>
  );
};

const BeachQrSlide: React.FC = () => (
  <SplitSlide
    left={
      <>
        <img src="/images/reef-check/patate-a-durand.webp" alt="Patate à Durand sur la plage" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute top-[64px] left-[64px] inline-flex items-center gap-4 px-7 py-4 rounded-[24px] bg-teal-600 text-white shadow-2xl">
          <QrCode className="w-10 h-10" strokeWidth={2.4} />
          <span className="text-[30px] font-extrabold">QR code plage</span>
        </div>
      </>
    }
    kicker="Piste 4 · Sur la plage"
    title="Sensibiliser les touristes"
    pitch="Poser des panneaux avec QR codes près du Jardin de l’AME, juste devant Chez Go."
    highlightTitle="Pour les promeneurs"
    highlightText="Ils scannent avec leur téléphone, font le quiz sur le sable et apprennent à ne pas abîmer les coraux."
    question="Quel message court voulez-vous afficher à un touriste qui arrive sur la plage ?"
  />
);

const FundingSlide: React.FC = () => {
  const needs = [
    { Icon: Globe, color: 'bg-sky-500', title: 'Le site en ligne', text: 'Renouveler gardiensdulagon.re chaque année.' },
    { Icon: MapPin, color: 'bg-emerald-500', title: 'Sur le terrain', text: 'Imprimer les flyers et des panneaux durables.' },
    { Icon: Coins, color: 'bg-amber-500', title: 'Nouvelles idées', text: 'Financer cartes, 3D et matériel pour l’AME.' },
  ];
  return (
    <LightSlide>
      <Kicker>Piste 5 · Partenaires</Kicker>
      <div className="mt-6"><SlideTitle>Aller chercher des financements</SlideTitle></div>
      <div className="grid grid-cols-3 gap-8 mt-14">
        {needs.map(({ Icon, color, title, text }) => (
          <div key={title} className="bg-white border-2 border-slate-200 rounded-[32px] p-10 shadow-sm">
            <div className={`w-[104px] h-[104px] rounded-3xl ${color} flex items-center justify-center`}>
              <Icon className="w-14 h-14 text-white" strokeWidth={2.3} />
            </div>
            <div className="text-[42px] font-extrabold text-slate-900 mt-8 leading-tight">{title}</div>
            <div className="text-[30px] text-slate-600 mt-3 leading-snug">{text}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-6 bg-slate-900 text-white rounded-[28px] px-10 py-7">
        <Users className="w-12 h-12 text-teal-300 shrink-0" />
        <div className="text-[31px] font-semibold">
          À présenter à la Ville de Saint-Paul, la Réserve Marine, l’OFB ou des partenaires locaux.
        </div>
      </div>
    </LightSlide>
  );
};

const MiniGamesIdeasSlide: React.FC = () => {
  const ideas = [
    { Icon: Trash2, color: 'bg-rose-500', title: 'La Plage aux Mégots', text: 'Ramasser les déchets avant la pluie.' },
    { Icon: Grid2x2, color: 'bg-sky-500', title: 'Le Memory du Lagon', text: 'Nos 41 vraies photos à associer.' },
    { Icon: Fish, color: 'bg-emerald-500', title: 'La Chaîne Alimentaire', text: 'Manger, grandir et évoluer.' },
    { Icon: Waves, color: 'bg-indigo-500', title: 'La Raie et le Requin', text: 'Se cacher vite dans l’herbier.' },
    { Icon: Compass, color: 'bg-teal-500', title: 'La Murène Étoilée', text: 'Sortir de son trou au bon moment.' },
    { Icon: Flag, color: 'bg-amber-500', title: 'Un 3e circuit 3D', text: 'Le platier ou la plage sous les filaos.' },
  ];
  return (
    <DarkSlide>
      <Kicker dark>Piste 6 · Vos idées de mini-jeux</Kicker>
      <div className="mt-6"><SlideTitle dark>Quel prochain mini-jeu ?</SlideTitle></div>
      <div className="grid grid-cols-3 gap-6 mt-10">
        {ideas.map(({ Icon, color, title, text }) => (
          <div key={title} className="bg-white/[0.08] border border-white/15 rounded-[28px] p-7 flex flex-col">
            <div className="flex items-center gap-5">
              <div className={`w-[72px] h-[72px] rounded-2xl ${color} flex items-center justify-center shrink-0`}>
                <Icon className="w-9 h-9 text-white" strokeWidth={2.4} />
              </div>
              <div className="text-[30px] font-extrabold leading-tight">{title}</div>
            </div>
            <div className="text-[26px] text-teal-100/85 mt-4 leading-snug">{text}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto text-[32px] font-bold text-teal-200">
        Votre idée « Soigner les coraux » est déjà devenue La Crue de la Ravine !
      </div>
    </DarkSlide>
  );
};

/* ------------------------------------------------------------------ */
/* Vote en direct — calqué sur le VoteSlide de /presentation           */
/* ------------------------------------------------------------------ */

const NEXT_PRIORITIES = [
  { id: 'ecole', number: 1, title: 'Partager à toute l’école (2 modes + lecture vocale)' },
  { id: 'autres-ecoles', number: 2, title: 'Inviter d’autres écoles (accès par classe)' },
  { id: 'page-flyer', number: 3, title: 'Créer la page « Le Projet » et le flyer' },
  { id: 'qr-plage', number: 4, title: 'Poser des QR codes sur la plage' },
  { id: 'financements', number: 5, title: 'Aller demander des financements' },
  { id: 'mini-jeux', number: 6, title: 'Créer un nouveau mini-jeu ou un 3e circuit' },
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
          <Kicker dark>Le vote</Kicker>
          <div className="mt-5"><SlideTitle dark>Par quoi on commence ?</SlideTitle></div>
        </div>
        <div className="flex items-end gap-8 pb-2">
          {masked && !revealing && (
            <button onMouseDown={noFocus} onClick={onReveal} className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-[28px] font-extrabold">
              <Eye className="w-8 h-8" /> Révéler
            </button>
          )}
          {!masked && (
            <button onMouseDown={noFocus} onClick={onMask} className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-[22px] font-bold">
              <EyeOff className="w-6 h-6" /> Masquer
            </button>
          )}
          <div className="text-right">
            <div className="text-[64px] font-extrabold leading-none tabular-nums">{total}</div>
            <div className="text-[24px] text-teal-200/80 font-semibold">voix</div>
          </div>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        {NEXT_PRIORITIES.map(item => {
          const v = votes[item.id] || 0;
          const visible = isVisible(item.id);
          return (
            <div
              key={item.id}
              className={`flex items-center gap-5 border rounded-[24px] p-2.5 pr-5 transition-colors duration-500 ${
                visible && masked ? 'bg-amber-300/15 border-amber-300/60' : 'bg-white/[0.07] border-white/15'
              }`}
            >
              <div className="w-[54px] h-[54px] rounded-2xl bg-teal-500 text-[30px] font-extrabold flex items-center justify-center shrink-0">
                {item.number}
              </div>
              <div className="w-[670px] shrink-0 text-[28px] font-bold leading-tight">{item.title}</div>
              <div className="flex-1 h-[40px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-400 to-cyan-300 rounded-full transition-all duration-700" style={{ width: visible ? `${(v / max) * 100}%` : '0%' }} />
              </div>
              <div className="w-[74px] text-right text-[42px] font-extrabold tabular-nums">{visible ? v : '?'}</div>
              <button onMouseDown={noFocus} onClick={() => onRemove(item.id)} className="w-[52px] h-[52px] rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center" aria-label={`Retirer une voix à l'option ${item.number}`}>
                <Minus className="w-7 h-7" />
              </button>
              <button onMouseDown={noFocus} onClick={() => onAdd(item.id)} className="w-[60px] h-[60px] rounded-2xl bg-teal-400 hover:bg-teal-300 text-slate-900 flex items-center justify-center" aria-label={`Ajouter une voix à l'option ${item.number}`}>
                <Plus className="w-8 h-8" strokeWidth={3} />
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
      <LagoonEmblem className="w-[128px] h-[128px] text-amber-300" />
      <h2 className="text-[92px] leading-[1.03] font-extrabold tracking-tight mt-8">
        Merci, Gardiens du Lagon !
      </h2>
      <div className="mt-9 px-14 py-5 rounded-[30px] bg-white text-slate-900 text-[54px] font-extrabold tracking-tight shadow-2xl">
        gardiensdulagon.re
      </div>
      <p className="text-[32px] font-semibold text-teal-200 mt-10">
        Rendez-vous à la rentrée avec l’Encyclopédie et le mini-jeu surprise du papa d’Inaya !
      </p>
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
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.85 } });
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
        confetti({ particleCount: 180, spread: 110, origin: { y: 0.5 } });
      }, 600);
      return () => clearTimeout(t);
    }
    const delay = revealCount === 0 ? 400 : revealCount === revealOrder.length - 1 ? 2200 : 1200;
    const t = setTimeout(() => setRevealCount(c => c + 1), delay);
    return () => clearTimeout(t);
  }, [revealing, revealCount, revealOrder.length]);

  const resetVotes = useCallback(() => {
    if (window.confirm('Remettre tous les votes à zéro ?')) {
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
    { key: 'outils-partage', node: <ShareToolsSlide /> },
    { key: 'qr-plage', node: <BeachQrSlide /> },
    { key: 'financements', node: <FundingSlide /> },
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
