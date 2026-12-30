# Guide de style

## Direction

Un comptoir vu de dessus : ardoise sombre, grains, cuivre patiné. Le site s'adresse à quelqu'un qui cherche un café près de chez lui, souvent sur son téléphone. Il doit donner envie, puis donner l'essentiel : la carte, les horaires, l'adresse.

1. **La matière d'abord.** Les photos portent la chaleur et la couleur. L'interface reste neutre autour d'elles.
2. **Un seul geste fort : le double cadre décalé.** Deux au maximum par page.
3. **Le rouille veut dire « agir ».** Il ne sert jamais de décoration.
4. **Des faits, pas des superlatifs.** Horaires et prix réels, aucun chiffre inventé.

### Ce qui vient de la référence, ce qui change

| Référence | Décision | Raison |
|---|---|---|
| Fond ardoise, boutons rouille, médaillon brun | Conservé, valeurs mesurées | C'est l'identité |
| Cadres décalés | Conservé, devient la signature | L'élément le plus singulier |
| Merriweather, Poppins et Playfair Display | Merriweather et Poppins | Deux empattements se concurrençaient |
| Boutons tantôt en Poppins, tantôt en Merriweather | Toujours Poppins | Une action garde la même apparence |
| Texte du récit touchant la tasse | Photo verticale dans sa propre colonne | Lisibilité |
| « 50+ / 30+ / 9K+ » | Informations pratiques | Utiles et vérifiables |
| Copyright très petit et espacé sur photo | Liens légaux en 14 px sur fond uni | Lisibilité |
| Ordinateur seulement | Mobile, focus, erreurs, menu | Absents de la maquette |

## Couleurs

Thème sombre unique : pas de version claire, donc pas de `prefers-color-scheme`. Les valeurs vivent dans [tokens.css](tokens.css).

| Classe | Valeur | Rôle |
|---|---|---|
| `surface` | `#1d1d1d` | Fond de page |
| `surface-field` | `#2a2a2a` | Champs, menu mobile |
| `surface-bar` | `#3a3837` | Bandeau des cartes produit |
| `surface-panel` | `#4e4e4e` | Panneau d'infos |
| `content` | `#ffffff` | Titres, texte |
| `content-muted` | `#cfcac6` | Texte secondaire |
| `accent` | `#993900` | Boutons |
| `accent-hover` / `accent-active` | `#b34700` / `#7d2f00` | Survol / pression |
| `highlight` | `#e8a872` | Lien survolé, page active, focus, badges |
| `emblem` | `#78440a` | Logo |
| `line` / `line-strong` | `#7b7b7b` / `#949494` | Séparateurs / champs, cadre arrière |
| `danger` / `success` | `#ffb0a3` / `#a9d8a5` | Messages de formulaire |

### Contrastes mesurés

WCAG AA demande 4,5:1 pour le texte courant et 3:1 pour un contour utile.

| Couple | Rapport |
|---|---|
| `content` sur `surface` | 16,9 |
| `content-muted` sur `surface` | 10,4 |
| `content` sur `surface-panel` | 8,3 |
| `content` sur `accent` | 7,1 |
| `content` sur `accent-hover` | 5,5 |
| `highlight` sur `surface` | 8,3 |
| `danger` / `success` sur `surface` | 9,6 / 10,5 |
| `line-strong` sur `surface-field` | 4,7 |
| **`accent` sur `surface`** | **2,4 : interdit pour du texte ou une icône** |

Pour un texte coloré sur fond sombre, utiliser `highlight`, jamais `accent`.

## Typographie

**Merriweather** (`font-serif`, par défaut) pour les titres et la lecture. **Poppins** (`font-ui`) pour ce qui se manipule : navigation, boutons, formulaires, mentions.

| Classe | Taille | Graisse | Usage |
|---|---|---|---|
| `text-display` | 38 à 64 px | 700 | `h1`, une fois par page. Exception : le chiffre de la feuille de calendrier |
| `text-title` | 30 à 44 px | 400 | `h2` |
| `text-heading` | 22 px | 400 | `h3`, titres du pied de page |
| `text-lead` | 18 px | 400 | Introduction, nom et prix d'une boisson |
| `text-body` | 16 px | 400 | Texte courant, boutons (600) |
| `text-small` | 14 px | 400 | Aides, mentions. Minimum absolu |

- Le contraste de graisse entre `display` (gras) et `title` (normal) vient de la référence : ne pas mettre les `h2` en gras.
- Lignes de 65 caractères au maximum (`max-w-[65ch]`).
- Casse de phrase partout : « Voir le menu », pas « Voir Le Menu » ni « VOIR LE MENU ».
- Pas de mot isolé en italique ou en couleur dans un titre, pas de surtitre.

## Mise en page

Contenu aligné à gauche dans une largeur de 1152 px. Seul le titre d'une collection est centré.

```
┌──────────────────────────────────────┐
│ (logo) nom       liens  [réserver]   │  hero, pleine largeur
│ Grand titre              ░░░░░░░░░░░ │
│ [action]                 ░░░░░░░░░░░ │
│ ▒ infos pratiques ▒       ░░░░░░░░░░ │
├──────────────────────────────────────┤
│ ┌─┌────────────────────────────┐     │
│ │ │ Récit                  tasse     │  double cadre
│ └─└────────────────────────────┘     │
│             Titre centré             │
│   [ grande carte ]  [ grande carte ] │
│   [ carte ]   [ carte ]   [ carte ]  │
├──────────────────────────────────────┤
│ horaires        logo           pages │
└──────────────────────────────────────┘
```

| Classe | Valeur | Usage |
|---|---|---|
| `px-gutter` | 20 à 64 px | Marge latérale de page |
| `py-section` | 72 à 128 px | Espace entre sections |
| `max-w-site` | 1152 px | Largeur du contenu |
| `h-header` | 96 px | Hauteur de l'en-tête |
| `*-frame` | 8 à 14 px | Décalage du double cadre |

Pour le reste, l'échelle standard de Tailwind (multiples de 4 px). Points de rupture standard : `sm` 640, `md` 768, `lg` 1024.

## Formes et profondeur

- Cadres : angles droits. Affiches d'événement : angles droits. Boutons et champs : `rounded-control` (6 px). Cartes produit : `rounded-card` (16 px).
- Aucune ombre. La profondeur vient des superpositions : cadre décalé, photo qui déborde, hero sous l'en-tête.

## Mouvement

Seulement en réponse à un geste : couleur au survol en 150 ms. Pas d'apparition au défilement. `prefers-reduced-motion` est pris en charge dans `tokens.css`.

## Images

- Lumière chaude et latérale, fond sombre, matières visibles : cuivre, bois, grès, mousse.
- Hero : photo horizontale, fond sombre, sujet au centre ou à droite. Le côté gauche se fond dans l'ardoise pour le texte.
- Articles : un seul plat ou une seule boisson, sujet centré pour supporter le carré (menu) et le 4:3 (accueil), sans marque visible.
- Équipe : jamais de portrait de banque d'images présenté comme une personne du café.
- Texte alternatif : décrire la boisson. `alt=""` pour une photo d'ambiance.

## Ton

Vouvoiement, phrases courtes, verbes concrets.

| Oui | Non |
|---|---|
| Voir le menu | En savoir plus |
| Du grain à la tasse | Une expérience d'exception |
| Nous moulons chaque dose à la commande | Un mélange parfait de passion et de savoir-faire |
| Saisissez une adresse e-mail complète | Oups ! Champ invalide |

Le bouton « Envoyer le message » aboutit à « Message envoyé » : le même mot du début à la fin. N'affirmer que ce qui est vrai (torréfaction, origine, fait main).

## Avant de valider une page

- [ ] Un seul `h1`, un seul bouton `primary` par section, deux cadres décalés au maximum
- [ ] Aucune couleur en dur, aucun texte en `accent` sur fond sombre
- [ ] Parcours complet au clavier, focus toujours visible
- [ ] Vérifiée à 390 px et à 1280 px, sans défilement horizontal
- [ ] Prix, horaires et affirmations confirmés
