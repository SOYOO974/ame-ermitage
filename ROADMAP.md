# ROADMAP.md — Les Gardiens du Lagon (AME de l'Ermitage)

> **Contexte & règles détaillées** : [`CONTEXT.md`](./CONTEXT.md) | **Directives & invariants** : [`AGENTS.md`](./AGENTS.md)

---

## 1. Prochaines Actions & Lot Engagé

### Jalons livrés
- [x] Atelier découverte CM2 (08/10/2026), diaporama `/presentation` et vote des élèves
- [x] Jeu **Les Gardiens du Lagon** (`/`) : quiz 3 mécaniques, collection cartes Pokémon de la classe (12 premières cartes + Coralya), mode démo enseignant et flyer QR code cahier (`gardiensdulagon.re`)
- [x] Mini-jeux jouables : Tortue, **La Grande Course du Lagon** (3D Three.js, 2 circuits, dérapage turbo, tactile tablette) et prototype **La Crue de la Ravine** (2D)
- [x] Back-office `/admin`, base Postgres **Neon**, photos **Vercel Blob** et déploiement sécurisé via GitHub Actions (`.github/workflows/publier.yml`)

### Lot en cours & prochaines actions
- [ ] **Intégration continue des nouvelles cartes élèves** : sublimer les nouveaux dessins transmis par la classe selon le protocole strict `CONTEXT.md` §7, modéliser les pilotes 3D (§8) et relancer `node scripts/build-quiz-data.mjs`
- [ ] **Nouveaux circuits par lots de 20 questions** (décision du 21/11/2026) : débloquer de nouveaux tracés dans `circuits.ts` à chaque nouveau lot de 20 questions rédigées par la classe (pistes : *Le platier à marée basse*, *La plage sous les filaos*)
- [ ] **Validation scientifique RNMR (La Crue de la Ravine)** : faire confirmer par la Réserve Naturelle Marine les solutions écologiques avancées avant intégration dans le jeu (résurgences/fosses septiques, traitement poussé des stations, pépinières de coraux résistants à la chaleur)
- [ ] **Finalisation & QA aperçus vidéo** : vérifier les boucles d'aperçu (`apercu-<jeu>.webp` / `.mp4`) et les contrôles tactiles tablettes à chaque évolution de mini-jeu

---

## 2. Backlog & Idées Lot 2+

- [ ] **Évolutions « La Crue de la Ravine »** : canicule marine à la vague 3 (blanchissement), carte piège « tuyau géant vers le large », niveau « le récif d'aujourd'hui » démarrant déjà abîmé
- [ ] **Évolutions « La Grande Course du Lagon » (uniquement sur demande)** : musique de fond, récompenses cosmétiques à débloquer (couleurs de bolide), investigation éventuelle du signalement clavier flèches sur ordinateur
- [ ] **Renouvellement annuel domaine `gardiensdulagon.re`** : anticiper le renouvellement avant novembre 2027 (QR codes imprimés dans les cahiers)
