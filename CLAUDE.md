# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Site de Coffee-Corner, un café de quartier : accueil, menu, à propos et réservation. Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. L'utilisateur, l'interface, les commentaires et la documentation sont en français.

## Commandes

```
npm run dev        # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build      # valide aussi le CSV du menu et ses photos
```

Il n'y a pas de framework de test : vérifier avec ces commandes et dans le navigateur, à 390, 768 et 1280 px. Sous PowerShell, utiliser `npm.cmd` et `npx.cmd` si l'exécution de scripts est bloquée.

## Données et rendu

**Menu.** `docs/design/menu-items.csv` est la source unique, bien qu'il soit dans `docs/`. `src/lib/menu.ts` le lit avec `readFileSync` et lève une erreur, donc bloque la compilation, si une ligne est invalide. Ajouter ou renommer un article demande trois choses :
1. la ligne du CSV (prix avec un point : `3.80`) ;
2. `public/images/menu/<slug>.jpg`, le slug étant le nom en minuscules, sans accents, avec des tirets ;
3. le texte alternatif dans `src/data/menu-images.ts`, avec le nom exact comme clé.

Une nouvelle catégorie demande aussi `public/images/categorie-<slug>.jpg` et une phrase dans `intros` (`src/lib/menu.ts`). Le badge « Populaire » place l'article sur l'accueil (5 au maximum).

**Horaires et événements.** `src/data/cafe.ts` contient les horaires, les fermetures et les événements récurrents. `openingHours` sert à valider les réservations et `displayHours` à l'affichage : modifier les deux ensemble.

**Dates.** Les dates circulent en chaînes `AAAA-MM-JJ`, à l'heure de Paris. Passer par `src/lib/dates.ts` plutôt que de manipuler `Date` directement.

**Cache Components est actif.** Une page est prérendue par défaut. Tout ce qui dépend de l'heure de la visite passe par `await io()` dans un `<Suspense>` (voir `src/components/sections/event-list.tsx`).

**Réservation.** Une seule `<dialog>` est montée dans `src/app/layout.tsx` ; chaque `ReservationButton` la retrouve par son `id` et peut préremplir la date et l'heure. L'action `src/app/actions/reserve.ts` valide puis enregistre par `src/lib/reservations.ts` dans `data/reservations.jsonl`. Ce fichier contient des données personnelles et est exclu de git. Un envoi valide pendant un test y ajoute une vraie ligne : retirer seulement les lignes de test. Ce stockage local est provisoire, à remplacer avant la mise en ligne.

## Système de design

Lire `docs/design/style-guide.md` et `docs/design/components.md` avant de toucher à l'interface.

- `docs/design/tokens.css` est importé par `src/app/globals.css` : c'est du code actif, pas seulement de la documentation. La palette par défaut de Tailwind y est supprimée ; `bg-zinc-900` ou `text-white` ne produisent rien.
- `globals.css` limite Tailwind à `src/` : une classe écrite ailleurs n'est pas générée.
- `components.md` reproduit le code des composants. Après une modification dans `src/`, recopier le bloc correspondant.
- `docs/design/preview/` est une capture ancienne, à ne pas prendre pour référence.
- L'agent `verif-design-agnt` contrôle la conformité : rapport seul en mode « revue », modification directe en mode « correction ».

## Contenu

Horaires, prix, descriptions et histoire des fondateurs sont inventés et restent à valider : ne pas les présenter comme des faits confirmés, ne pas en ajouter sans le signaler. Pour toute nouvelle photo, noter la source dans `docs/credits-photos.md`. Les éléments à fournir avant la mise en ligne sont listés dans `docs/design/README.md`.

## État du projet (30 décembre 2026)

Mettre cette section à jour à la fin de chaque étape importante.

**Terminé, en local seulement** : système de design, menu de 30 articles, pages accueil, menu, à propos et 404, réservation avec stockage local, section événements refaite en deux affiches (l'ancienne liste sur photo assombrie a été jugée laide et peu claire par l'utilisateur).

**Décisions de l'utilisateur**
- Formulaire : nom, e-mail, téléphone, nombre de personnes, date, heure.
- Réservations dans un fichier local pour commencer ; Neon ou Brevo envisagés ensuite, rien n'est choisi.
- Photos libres de droits, de Pexels ou de sites semblables.
- Dépôt git créé à la demande de l'utilisateur le 30 décembre 2026. Réécriture du `README.md` : réponse « pas encore », ne pas la faire sans demande.

**Reste à faire avant la mise en ligne**
1. Remplacer le stockage local des réservations et ajouter une protection anti-spam.
2. Créer les mentions légales et la politique de confidentialité, puis les lier dans le pied de page.
3. Obtenir de l'utilisateur : adresse (`address` dans `src/data/cafe.ts`), horaires, prix, allergènes, logo, véritable histoire.
4. Vérifier la licence des photos (`docs/credits-photos.md`) ; remplacer les moins fidèles (macchiato, wrap falafel).
5. Choisir l'hébergeur (Vercel ou Render évoqués).

**Questions ouvertes** : titres des affiches d'événement plus grands ou non ; effacer ou non la date préremplie quand la fenêtre de réservation est fermée sans envoi.
