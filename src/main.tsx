import { StrictMode, Suspense, lazy, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import QuizGame from './quiz/QuizGame.tsx'
import { loadStoredQuestions } from './quiz/remoteQuestions.ts'

// Vercel réécrit toutes les URL vers "/" (sauf /api) : on aiguille ici selon le chemin.
//   /               → jeu « Les Gardiens du Lagon » (quiz + collection de cartes de la classe)
//   /projets        → ancien catalogue de vote des 5 idées
//   /presentation   → diaporama de l'atelier découverte (octobre 2026)
//   /suite          → diaporama de la suite du projet (décembre 2026, alias /presentation-2)
//   /admin          → back-office des questions (enseignants, équipe AME)
const Presentation = lazy(() => import('./presentation/Presentation.tsx'))
const PresentationSuite = lazy(() => import('./presentation/PresentationSuite.tsx'))
const Projets = lazy(() => import('./App.tsx'))
const Admin = lazy(() => import('./admin/Admin.tsx'))
const path = window.location.pathname.replace(/\/+$/, '')
const PAGES: Record<string, ComponentType | undefined> = {
  '/presentation': Presentation,
  '/suite': PresentationSuite,
  '/presentation-2': PresentationSuite,
  '/projets': Projets,
  '/admin': Admin,
}
const Page = PAGES[path]

if (!Page) loadStoredQuestions()

// Page rechargée pendant que l'encyclopédie était ouverte : ses étapes (encyclo/back.ts) n'existent plus, on les retire de l'historique.
const stale = (window.history.state as { en?: number } | null)?.en;
if (stale) window.history.go(-stale);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {Page ? (
      <Suspense fallback={null}>
        <Page />
      </Suspense>
    ) : (
      <QuizGame />
    )}
  </StrictMode>,
)
