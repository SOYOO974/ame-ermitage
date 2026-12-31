# ROADMAP.md — Les Gardiens du Lagon (AME de l'Ermitage)

> **Contexte & règles détaillées** : [`CONTEXT.md`](./CONTEXT.md) | **Directives & invariants** : [`AGENTS.md`](./AGENTS.md)

---

## 1. Prochaines Actions & Lot Engagé

### Jalons livrés
- [x] Atelier découverte CM2 (08/10/2026), diaporama `/presentation` et vote des élèves
- [x] Jeu **Les Gardiens du Lagon** (`/`) : quiz 3 mécaniques, collection cartes Pokémon de la classe (12 premières cartes + Coralya), mode démo enseignant et flyer QR code cahier (`gardiensdulagon.re`)
- [x] Mini-jeux jouables : Tortue, **La Grande Course du Lagon** (3D Three.js, 2 circuits, dérapage turbo, tactile tablette) et prototype **La Crue de la Ravine** (2D)
- [x] Back-office `/admin`, base Postgres **Neon**, photos **Vercel Blob** et déploiement sécurisé via GitHub Actions (`.github/workflows/publier.yml`)
- [x] Lot du 17/12/2026 : 15 nouvelles cartes Pokémon élèves (`#014` à `#028`, total 28 cartes), 3 nouveaux types (`Glace`, `Dragon`, `Insecte`), 14 nouvelles questions CM2 dans Neon (159 questions au total), courbe XP 28 cartes et déblocage de *La Grande Course du Lagon* et *La Crue de la Ravine*
- [x] **Modèles 3D `.glb` des 15 nouvelles cartes (`#014–#028`, 18/12/2026)** : 15 modèles générés via `tripo-p1`, optimisés WebP + Meshopt (113 à 182 Ko chacun, 5,21 Mo pour 28/28 pilotes) et orientés dans `pilotModels.ts` (*La Grande Course du Lagon*)
- [x] **Présentation de la nouvelle version à la classe (18/12/2026)** : forte motivation confirmée des CM2 et cadrage avec Mme Pavion sur la validation RNMR, la diffusion progressive et les futurs niveaux

### Lot en cours & prochaines actions
- [ ] **1. Revue & validation par la Réserve Naturelle Marine (RNMR)** *(prochaine étape immédiate)* : faire relire le contenu scientifique du jeu (quiz, faits de fin de partie de *La Tortue*, *La Course* et *La Crue de la Ravine*, solutions écologiques avancées : résurgences/fosses septiques, traitement poussé des stations, pépinières de coraux résistants à la chaleur) et faire connaître le projet auprès de la RNMR
- [ ] **2. Demande au Rectorat et à l'Inspection** *(après validation RNMR)* : obtenir l'autorisation officielle pour partager le jeu avec les autres classes de l'école de l'Ermitage-les-Bains (puis flyer cahier adapté à l'école)
- [ ] **3. Partage aux autres écoles du dispositif AME (RNMR)** *(avant toute ouverture générale aux écoles de La Réunion)* : diffuser le jeu en priorité aux autres écoles accompagnées par la Réserve Marine dans le cadre d'une AME
- [ ] **Compléter le dernier prénom manquant** (*Sharko*, seule carte encore non signée — *Baleinator, Fleur Planteau, Nocturae, Papiglace, Bébitope* et *Mécatopes* complétées le 18/12/2026) et faire valider le nom *Mécaflamme* à Candice
- [ ] **Page publique `/projet`** : présentation de l'AME de l'Ermitage et de l'application pour la RNMR, les organismes partenaires et financeurs (zéro visage/nom de famille)
- [ ] **Nouveaux circuits par lots de 20 questions** (décision du 21/11/2026) : débloquer de nouveaux tracés dans `circuits.ts` à chaque nouveau lot de 20 questions rédigées par la classe (pistes : *Le platier à marée basse*, *La plage sous les filaos*)
- [ ] **Finalisation & QA aperçus vidéo** : vérifier les boucles d'aperçu (`apercu-<jeu>.webp` / `.mp4`) et les contrôles tactiles tablettes à chaque évolution de mini-jeu

---

## 2. Backlog & Idées Lot 2+

- [ ] **Deux niveaux (« Mode Apprenti » / « Mode Confirmé ») + voix enregistrées des élèves** *(arbitrage Mme Pavion du 18/12/2026, différé)* : créer deux niveaux sans jamais mentionner de classes ni de cycles scolaires, et faire enregistrer les voix des enfants pour la lecture audio des questions (chantier à planifier plus tard vu le temps d'enregistrement)
- [ ] **Ouverture élargie aux autres écoles de La Réunion** *(après validation du partage avec les écoles du réseau AME de la RNMR)*
- [ ] **Évolutions « La Crue de la Ravine »** : canicule marine à la vague 3 (blanchissement), carte piège « tuyau géant vers le large », niveau « le récif d'aujourd'hui » démarrant déjà abîmé
- [ ] **Évolutions « La Grande Course du Lagon » (uniquement sur demande)** : musique de fond, récompenses cosmétiques à débloquer (couleurs de bolide), investigation éventuelle du signalement clavier flèches sur ordinateur
- [ ] **Comptes légers élèves (`code classe + pseudo + PIN 4 chiffres`)** : sauvegarde multi-appareils dans Neon sans e-mail ni donnée personnelle + suivi par classe
- [x] **Mini-jeu « Le Mémo du Lagon » (31/12/2026, branche `encyclopedie`)** : paires de dessins de la classe et d'espèces de l'encyclopédie, 2 modes × 3 tailles, nouveautés ajoutées toutes seules. Reste : essai par des enfants, avis sur les seuils d'étoiles
- [x] **Recherche dans l'encyclopédie (31/12/2026, branche `encyclopedie`)** : par nom, mot courant ou contenu des 120 fiches, avec clavier à l'écran pour le tableau de la classe
- [x] **Lagon 3D de jour et de nuit, animaux 3D sur la Plage et à l'Alerte (31/12/2026, branche `encyclopedie`)** : qui dort, qui sort ; crabe fantôme, héron strié, couronne d'épines, oursins diadèmes, pétrel de Barau. Reste : fluidité sur l'écran de la classe
- [x] **Requin-baleine et raie manta en 3D (31/12/2026, branche `encyclopedie`)** : au Large, en relais avec la baleine et les dauphins. Reste : fluidité sur l'écran de la classe
- [x] **Requins et grands voyageurs (31/12/2026, branche `encyclopedie`)** : 12 fiches et schémas, 120 fiches au total. Reste : avis de Mme Pavion sur les requins, relecture RNMR
- [x] **Lagon en 3D (30/12/2026, branche `encyclopedie`)** : île, 7 escales à explorer, jeu « Chercher ». Reste : fluidité à mesurer sur les tablettes et l'écran de la classe
- [x] **Carnet « Je l'ai vu » (30/12/2026, branche `encyclopedie`)** : observations en vrai, notées sur un plan du lagon et gardées sur l'appareil, sans XP. Reste : essai sur le grand écran de la classe
- [x] **Encyclopédie V2 (30/12/2026, branche `encyclopedie`)** : 108 fiches, 67 espèces marines de La Réunion ajoutées avec photos libres et créditées. Reste : relecture RNMR
- [x] **Mode Encyclopédie, V1 (30/12/2026, branche `encyclopedie`)** : 41 fiches tactiles, loupe, liens entre espèces, défi de 3 questions (+50 XP). Reste : relecture RNMR des textes, essai sur le grand écran de la classe
- [ ] **Renouvellement annuel domaine `gardiensdulagon.re`** : anticiper le renouvellement avant novembre 2027 (QR codes imprimés dans les cahiers)
