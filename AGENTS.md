# AGENTS.md — Les Gardiens du Lagon (AME de l'Ermitage)

> **Workspace** : `c:\Antigravity\projets-perso\projet-ame` | **Dépôt GitHub** : `SOYOO974/ame-ermitage` | **Prod** : `https://gardiensdulagon.re`  
> **Projet personnel éducatif** : Application web & mini-jeux pour l'Aire Marine Éducative (AME) de la classe de CM2 de Mme Pavion (École de l'Ermitage-les-Bains, Saint-Paul, La Réunion — OFB / RNMR).

---

## 1. Invariants Non-Négociables & Sécurité

1. **Base unique = Production (Neon + Vercel Blob)** : il n'y a **qu'une seule base** (`DATABASE_URL`, `BLOB_READ_WRITE_TOKEN`, `AUTH_SECRET` sur Vercel). Supprimer impérativement toute question, compte ou photo de test après chaque essai. Ne jamais afficher ni commiter `.env.local` ni les mots de passe gestionnaires (le mot de passe créé par `scripts/db.mjs admin` ne s'affiche que dans le terminal local).
2. **Confidentialité des dessins bruts d'élèves** : ne **jamais** lire ni commiter les photos brutes des élèves (`data/ecole/dessins-cartes-pokemon/`, `data/ecole/cartes-reef-check/`, archives `.zip`).
3. **Cartes Pokémon de la classe (Harmonie stricte)** : pour tout nouveau dessin transmis par la classe, suivre **à la lettre** `CONTEXT.md` §7 (même modèle Magnific Image-to-Image, même gabarit de prompt, même format de sortie `.webp` + `data/ecole/cartes-pokemon-eleves.json` + régénération via `node scripts/build-quiz-data.mjs`).
4. **Conception de mini-jeux** : appliquer systématiquement les règles de `CONTEXT.md` §10 sans attendre de rappel : respect des dessins d'élèves, un choix par écran, commandes tactiles au doigt glissé, message écologique porté par la mécanique, boucle de récompense, cartes de choix illustrées, et équilibre mesuré en simulation (joueur inactif + pilote automatique) avant livraison.
5. **Originalité & propriété intellectuelle** : univers, pistes, objets et personnages 100 % originaux (reprendre les mécaniques de genre, jamais les noms, circuits, objets, musiques ou UI d'un jeu existant).
6. **Déploiement prod (`main` via GitHub Action)** : le déploiement Vercel sur `main` passe exclusivement par `.github/workflows/publier.yml` (`npm ci && npm run build` puis `VERCEL_DEPLOY_HOOK` ; déploiement Git direct coupé dans `vercel.json` pour isoler l'équipe Vercel). Fonctions serverless dans `api/` au format Web `Request` (imports relatifs en `.js`, fichiers `_*.ts` privés).
7. **Niveaux de difficulté & séquence de diffusion (arbitrage Mme Pavion, 18/12/2026)** : pour les futurs niveaux du jeu, ne **jamais** afficher de noms de classes ni de cycles scolaires (`CP`, `CE1`, `CM2`, `Cycle 2/3`) — utiliser exclusivement **« Mode Apprenti »** et **« Mode Confirmé »**, avec lecture audio enregistrée par les voix des élèves (chantier reporté à un second temps). Diffusion hors CM2 selon l'ordre strict : **1. Revue RNMR** → **2. Autorisation Rectorat & Inspection** (autres classes de l'école) → **3. Autres écoles du réseau AME (RNMR)** → **4. Autres écoles de La Réunion**.

---

## 2. Synthèse du Projet

- **Routes principales** :
  - `/` : jeu **Les Gardiens du Lagon** (`src/quiz/`) — quiz à 3 mécaniques, collection des cartes Pokémon de la classe, mini-jeux débloqués (Mémo du Lagon, Tortue, Grande Course du Lagon 3D Three.js, La Crue de la Ravine 2D), sauvegarde `localStorage` (`ame_gardiens_lagon_v1`), Mode Démo Enseignant en pied de page.
  - `/admin` : back-office gestionnaires (questions, photos Vercel Blob, statistiques — connecté à Neon).
  - `/projets` : catalogue des 5 projets d'atelier + votes classe.
  - `/presentation` : diaporama 16/9 de l'atelier découverte CM2 (octobre 2026).
  - `/suite` (alias `/presentation-2`) : diaporama 16/9 interactif de bilan et de discussion sur la suite du projet (décembre 2026).
- **Domaine & Print** : `gardiensdulagon.re` (redirection 308 depuis `www.gardiensdulagon.re` pour unifier `localStorage`) et flyer cahier de texte généré via `python scripts/build-flyer.py` (`print/flyer-cahier.pdf`).

---

## 3. Stack & Commandes Clés

- **Stack** : React 19 + TypeScript + Vite 8 + Tailwind CSS 3 + Three.js + Oxlint + Vercel Serverless (`api/`) + Postgres **Neon** + **Vercel Blob**.
- **Commandes** :
  ```powershell
  npm run dev                          # Serveur local Vite
  npm run build                        # Vérification tsc -b + build prod Vite
  npm run lint                         # Lint Oxlint
  node scripts/build-quiz-data.mjs     # Régénérer src/quiz/data.generated.ts depuis data/ecole/*.json
  python scripts/build-flyer.py        # Régénérer print/flyer-cahier.pdf (QR code cahier)
  npx vercel env pull .env.local       # Récupérer les secrets Neon/Blob en local (ne jamais commiter)
  ```

---

## 4. Table de Routage Documentaire

| Fichier | Contenu de référence | Quand le lire |
| :--- | :--- | :--- |
| [`CONTEXT.md`](./CONTEXT.md) | Fiche AME, enjeux scientifiques RNMR, architecture Neon/Vercel, méthode cartes Pokémon (§7), pilotes 3D (§8), idées & règles mini-jeux (§9–§10), bilan classe & stratégie de diffusion (§11) | **Obligatoire** avant toute évolution de carte, mini-jeu, `/admin` ou contenu pédagogique |
| [`ROADMAP.md`](./ROADMAP.md) | Jalons livrés, prochains lots (nouvelles cartes, circuits par lots de 20 questions, validations RNMR) et pistes Lot 2+ | Planification d'une nouvelle session ou priorisation des évolutions |
| [`README.md`](./README.md) | Notes techniques du socle Vite + React + Oxlint | Configuration du bundler ou du linter |
