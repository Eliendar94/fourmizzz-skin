# Fourmizzz — Skin perso (userscript)

Skin cosmétique pour le jeu Fourmizzz (`https://*.fourmizzz.fr/*`), installé via Tampermonkey / Violentmonkey.
Thème par défaut : **Futuriste** (space-opera, HUD néon). Le fichier livré est `dist/fourmizzz-skin.user.js`, produit par `node build.js`.

## Règles absolues

1. **Ne jamais déclencher d'action de jeu.** Le script ne fait que de l'affichage. Interdit : envoyer un formulaire
   (`submit()`, `requestSubmit()`), cliquer à la place du joueur (`.click()` hors d'un gestionnaire de clic du joueur),
   requête d'écriture (POST / PUT / DELETE), lancer une ponte, une construction, une recherche, un convoi, une attaque,
   une récolte… Autorisé : les boutons « proxy » qui relaient **le clic du joueur** vers le bouton d'origine du jeu
   (caché mais conservé dans son formulaire, mêmes vérifications), remplir un champ quand le joueur clique sur une valeur
   proposée (sans envoyer), et lire des pages en GET (ex. Diplomatie, profil, mis en cache 1 h).
   `tools/verifier.js` contient un garde-fou qui refuse `submit()`, `requestSubmit()`, POST et les `.click()` automatiques.
2. **Répondre en français** (messages, commentaires de code, messages de commit).
3. **Vérifier avant chaque livraison** : `node tools/verifier.js` doit afficher « Tout est bon. »
   (syntaxe des deux variantes, pas de base64 dans `src/`, garde-fou ci-dessus). Pour un changement visuel,
   ajouter `--rendu` (Playwright) et regarder les captures (`CAPTURES=dossier node tools/verifier.js --rendu`).
4. **Conserver toutes les fonctionnalités existantes.** Une refonte (réorganisation, allègement) ne doit rien changer au rendu :
   comparer avec la version précédente via `--ref <ancien.user.js> --rendu`.
5. Incrémenter `@version` dans `src/entete.js` à chaque livraison, et noter la version dans les commentaires (`/* v1.59 : … */`),
   comme le fait tout l'historique du code.

## Arborescence

```
src/entete.js        bloc ==UserScript== (nom, version, @match, @grant)
src/js/NN-nom.js     une fonction (ou un groupe de fonctions liées) par fichier, assemblés dans l'ordre des numéros
src/css/<page>/*.css le CSS, rangé par page (reine/, construction/, laboratoire/, ressources/, convois/, attaque/,
                     armee/, alliance/, chats/, messagerie/, membre/, classements/, carte/, statistiques/, compteplus/)
                     + commun/ (toutes pages), futuriste/ (thème Futuriste), compat/ (scripts tiers), reglages/ (panneau 🎨),
                     mobile/ (règles sous 61em seulement, ajoutées en dernier dans apply())
assets/              images en fichiers normaux (.jpg ; .webp pour les 2 images d'origine en WebP, dont une transparente)
build.js             assemblage → dist/
tools/verifier.js    vérifications ; tools/fixtures/ = pages de test minimales pour le rendu
```

- Les fragments `src/js/*.js` sont le **corps d'une seule fonction** `(function () { 'use strict'; … })();` ajoutée par `build.js` :
  ils partagent la même portée (pas de `import`/`export`). Un nouveau fichier prend le numéro qui le place au bon endroit.
- `__CSS__('reine/file-ponte.css', 'reine/armee-et-pontes.css')` est remplacé par un littéral `` `…` `` contenant ces fichiers
  bout à bout. **L'ordre des fichiers dans l'appel = l'ordre de la cascade CSS**, ne pas le changer à la légère.
  Le CSS d'une page peut donc être réparti en plusieurs fichiers de son dossier (ajouts successifs v0.86 → v1.58) :
  chercher dans tout `src/css/<page>/`. Ne pas écrire `${…}` dans un fichier .css : il est échappé, pas interprété.
  Le CSS qui dépend des réglages (couleur d'accent, icônes SVG) reste en JS (`neonIconCss`, `forumCss`…).
- `__ASSET__('unites/naine.jpg')` est remplacé par l'image : `data:` base64 (build par défaut) ou `GM_getResourceURL()`
  (build `--resources <URL>`). Jamais de base64 écrit à la main dans `src/`.
- L'ordre d'assemblage du CSS final est dans `apply()` (`src/js/40-application-theme.js`).

## Construction

```
node build.js                          # dist/fourmizzz-skin.user.js : autonome, images embarquées (~1,7 Mo)
npm run build:leger                    # dist/fourmizzz-skin.leger.user.js : images en @resource (~260 Ko)
node tools/verifier.js                 # vérifications (+ --ref fichier.user.js, + --rendu)
node build.js --brut                   # sans allègement (débogage)
```

Depuis la v1.62, le script livré est **allégé au build** (`minJs` / `minCss` dans `build.js`) : commentaires, indentation et
blancs inutiles retirés ; chaînes, gabarits et expressions régulières intacts, retours à la ligne du JS conservés. Les sources
restent commentées. Le rendu est comparé à trois largeurs (1200, 800, 390 px) : capture, DOM et styles calculés.

La variante légère charge les images depuis le dépôt public https://github.com/Eliendar94/fourmizzz-skin
(`raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/assets/`) : **pousser les images sur `main` avant de
distribuer un script qui les référence**, et garder le dépôt public (un dépôt privé rend les images illisibles pour le gestionnaire). Le gestionnaire de userscripts
télécharge les images une fois, à l'installation ; `?v=<empreinte>` force le re-téléchargement quand une image change.

**Installation / mises à jour** : `dist/fourmizzz-skin.leger.user.js` est versionné dans le dépôt (seul fichier de `dist/`
committé) et s'installe depuis https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-skin.leger.user.js ;
ses `@downloadURL` / `@updateURL` pointent dessus, Tampermonkey propose donc les mises à jour quand `@version` augmente.
Relancer `npm run build:leger` avant chaque commit (le vérificateur le contrôle). Ne pas faire copier-coller le script
au joueur : ses lignes très longues sont facilement tronquées (erreur « Unexpected end of input »).

## Variante standard (v1.89)

`dist/fourmizzz-skin.standard.user.js` (`npm run build:standard`, versionné comme le léger, installable depuis
https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-skin.standard.user.js) : l'ergonomie du skin
**sans le thème Futuriste**, aux couleurs du jeu (fond `#c9ad63`, panneaux `#d7c384`, liserés `#665832`, titres rouges `#c5130f`,
vert `#0d7405`, relevés dans design7.css), sans image ni police.
- Mêmes fragments `src/js/` que le Futuriste, **sauf** ceux listés dans `src/standard/exclus.txt` (thème seulement).
- `src/standard/js/NN-nom.js` remplace le fragment de même nom : `01` (cfg fixe), `02` (CSS), `40` (application, sans voile ni
  cache anti-flash), `42` (démarrage sans les appels au thème). **Ajouter tout nouvel appel d'ergonomie aux deux `42-demarrage.js`.**
  Fragments propres au standard : `55-couleurs-lisibles.js` (couleurs claires posées en ligne assombries pour le fond beige),
  `56-reine-panneaux.js` (Reine sur ordinateur : encarts Armée et Ponte sur 24 h à la place de la description et de la fiche).
  `57-messagerie-outils.js` (v2.14 : boutons de copie Discord / BBCode sous les rapports de combat, panneau ⚙ des réglages de la
  messagerie, enregistrés dans `localStorage.fzMessagerieReglages`, appliqués par des classes `html.fz-msg-…`).
- Page Alliance > Membres (v2.22) : **plus aucune modification** dans le standard (fragments 10, 37, 54 exclus, aucun CSS,
  `couleursLisibles()` l'ignore) ; elle est laissée au jeu et au script fmz-moderne. Le Futuriste garde les siennes.
  Seule exception (v2.23) : ma ligne en vert (`60-membres-ma-ligne.js`, classe `tr.fz-me`).
- CSS : `src/css/standard/` (variables `--fzs-…`). Le CSS que nomment les fragments communs y vaut `` ; la version mobile reprend
  la mise en page de `src/css/mobile/` puis `standard/mobile.css` en ramène les couleurs à celles du jeu.
- `__ASSET__` y vaut `''` (le code commun teste l'image avant de s'en servir). En-tête : `src/standard/entete.js`, avec la
  `@version` de `src/entete.js` (une seule version pour les deux scripts).
- `tools/verifier.js` la construit, vérifie syntaxe et garde-fou, et avec `--rendu` la lance sur les pages de test habillées
  de `tools/fixtures-standard/design7-extrait.css` (extrait du CSS du jeu).

## Script « Fourmizzz - Messagerie + » (v2.12)

`dist/fourmizzz-messagerie.user.js` (`npm run build:messagerie`, versionné, installable depuis
https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-messagerie.user.js) : la mise en forme de la
messagerie de la variante standard seule, à partager sans le skin complet (vignettes de type, rapports de combat et de chasse
colorés, floods, grands nombres abrégés, bilan, colonne de l'expéditeur masquée sur téléphone). Le simulateur de combat n'est
pas repris (choix du joueur). Ne fait rien hors de la messagerie ; cohabite avec le skin complet (pas de doublon).
- Fragments repris tels quels : liste dans `src/messagerie/fragments.txt` ; fragments propres dans `src/messagerie/js/`
  (`02-css.js`, `42-demarrage.js`). Le CSS des fragments repris y vaut `` : seul compte celui de `02-css.js`
  (`standard/palette-couleurs.css`, `messagerie/messagerie-plus.css`, `standard/messagerie.css`, `mobile/messagerie.css`).
- **Sa propre `@version`** (`src/messagerie/entete.js`) : l'augmenter quand l'un de ses fichiers change.
- `tools/verifier.js --rendu` contrôle que `#messagerie` y est rendue exactement comme par la variante standard (DOM, styles
  calculés, capture, aux trois largeurs) : une règle commune du standard qui touche la messagerie doit être reprise dans
  `messagerie/messagerie-plus.css`.

Les images de `assets/` doivent rester **identiques octet pour octet** aux originales : ne pas les faire transiter par un
outil ou un dossier qui réécrit les fichiers (le dossier partagé du projet Claude y ajoute des métadonnées C2PA, +5,7 Ko
par image). Le dépôt GitHub fait référence ; `--ref` détecte toute dérive.

## Style visuel

- **Bandeaux néon** : titres de page et de panneaux en bandeau lumineux centré, police Orbitron en capitales espacées,
  filets dégradés de part et d'autre (`.fz-band`, `.fz-band-title`, en-têtes `.boite_membre > h4`).
- **HUD** : panneaux en verre sombre (dégradé `rgba(14,30,52,.85)` → `rgba(8,14,28,.92)`), liseré accent,
  coins en équerre (`.fz-hero-c`), bannières illustrées en tête de page (`.fz-page-hero`), boîtes de gauche façon HUD,
  vignettes de niveau en bandeau collé au coin haut droit des photos.
- **Boutons métalliques** : `a.fz-build-btn` — dégradé vertical 3 tons (clair 0 % / franc 55 % / sombre 100 %),
  reflet balayant (`@keyframes fz-sweep`), lueur `drop-shadow` proportionnelle à `--fz-glow`, gris si désactivé.
- Icônes du jeu remplacées par des icônes néon SVG au trait (24×24), une couleur par usage, lueur `--fz-glow`.
- Toujours passer par les variables du thème : `--fz-bg`, `--fz-panel`, `--fz-panel2`, `--fz-border`, `--fz-text`,
  `--fz-accent`, `--fz-link`, `--fz-danger`, `--fz-radius`, `--fz-glow` (intensité néon réglable).
- Polices : Orbitron (titres, HUD) et Exo 2 (texte), chargées seulement pour les thèmes futuristes.

## Couleurs par page / par action

| Page / action | Couleur | Dégradé du bouton |
|---|---|---|
| Construction (bouton Construire, survol des bâtiments) | vert | `#34e07c → #14a454` |
| Laboratoire (bouton Rechercher, survol des recherches) | violet | `#b57cff → #8b3fe6 → #5f1fb0` |
| Reine — bouton Pondre, ouvrière | or / orange | `#ffd25a → #ff9f1c → #d96a00` |
| Reine — unités militaires | rouge | `#ff4d5e` |
| Reine — destination de ponte | TdC rouge `#ff4d5e`, Dôme orange `#ffb020`, Loge vert `#4ade80` | |
| Convois (Lancer le convoi), Message collectif (Envoyer) | bleu | `#5aa8ff → #2a6fe0 → #1747a8` |
| Attaque, simulateur de combat | rouge | `#ff6b78 → #d42a3a → #8e1220` |
| Floods (OptiFlood), simulateur de chasse | vert (style de base des boutons) | |
| Ressources (Récolter) | jaune-orangé | `#ffe066 → #ffb020` |
| Liens « Annuler » | croix rouge néon | |
| Classements | membres de mon alliance en vert, pactes bleu, guerres rouge, tags d'alliance orange `#e3a15f`, pseudos bleu `#5c9cff` | |
| Chats | mon alliance et alliés (pactes) en vert `#4ade80`, autres tags orange `#e3a15f` | |
| Temps de trajet (profil) | du vert (< 1 h) au rouge (> 10 h) | |

Thème unique depuis la v1.66 : **Futuriste** (`PRESETS`, `src/js/01-themes-config.js`, accent `#39d0ff`). Le panneau 🎨 ne règle plus
que l'intensité des néons (`glow`) et l'image de fond (`bgImg`) ; seuls ces deux réglages sont enregistrés et relus.

## Chargement sans flash

Depuis la v1.69, le contenu de la page reste transparent (`html.fz-voile`, `src/css/commun/voile-chargement.css`) jusqu'à la fin
de `onReady()` (+ 250 ms au plus pour les polices), puis fondu de 0,12 s ; levée forcée au bout de 2,5 s. La console (F12) indique à chaque page quand le script a démarré par rapport au premier affichage (`src/js/00-diagnostic-demarrage.js`).
Tampermonkey sur Chrome peut lancer le script **après** le premier affichage (mesuré chez l'utilisateur, même avec « UserScripts API Dynamic ») :
le voile n'y peut rien. D'où `extension-anti-flash/` : mini-extension Chrome (CSS seul, `document_start`) qui masque la page tant que
`<style id="fz-skin">` n'existe pas, sécurité 1,5 s. **Ne pas renommer l'id `fz-skin`** sans mettre à jour son CSS.
Depuis la v1.73 (extension 1.1) : le skin copie son CSS dans `localStorage.fzSkinCacheCss` (images data:/blob: retirées) ; `cache.js` de
l'extension le pose (`<style id="fz-skin-cache">`) avant le premier affichage, seul `#centre` attend alors le skin, qui retire la copie.
Fondu entre pages : `@view-transition{navigation:auto}` (extension + `voile-chargement.css`). Toute nouvelle
transformation faite au chargement doit rester dans `onReady()` pour être cachée par le voile.

## Compatibilité

Le skin cohabite avec des scripts tiers (fmz-moderne et son shadow DOM, cixy, OptiFlood, « Profil joueur », plan de ponte…) :
leurs éléments sont restylés, jamais supprimés ; le texte d'origine masqué reste dans la page pour qu'ils puissent le lire.

## Version mobile

Le jeu est lui-même responsive (design7.css) : sous **61em** (976 px) sa barre de menu passe à 48 px (icône au-dessus
du texte) et il cache les boîtes de gauche (`#menuBoite` à top:-1000px) ; sous **41em** (656 px) la barre n'est plus fixe et
les sous-menus prennent toute la largeur. Les règles mobiles du skin (`src/css/mobile/`) sont toutes dans
`@media screen and (max-width:61em)` (ou 41em) : **le rendu ordinateur ne doit pas bouger**. Le bouton des boîtes de gauche
(`#fz-boites-btn`, `src/js/43-mobile-boites-gauche.js`) n'est créé que sous 61em et bascule la classe
`html.fz-boites-ouvertes`. `tools/fixtures/Armee.php.html` reprend un extrait du CSS du jeu (menu, boîtes) pour tester les trois largeurs.
Pages déjà correctes sur téléphone : Reine, Ressources, Construction, Laboratoire, Alliance (membres), Armée.
