# Extension « anti-flash » (Chrome)

Tampermonkey lance parfois le skin **après** le premier affichage de la page : le skin d'origine apparaît alors un instant.
Cette mini-extension (CSS et une balise <style>, aucune requête, aucune permission) est appliquée par Chrome avant tout affichage :
elle garde la page invisible sur fond sombre jusqu'à ce que le skin soit en place (au plus 1,5 s).

Depuis la v1.1 (skin v1.73), elle pose aussi une copie du CSS du skin gardée de la page précédente : fond, menu et boîtes
s'affichent tout de suite habillés, seul le contenu central attend le skin. Et elle ajoute un fondu enchaîné entre deux pages.
Mise à jour depuis la v1.0 : remplacer les fichiers du dossier, puis cliquer sur ↻ (Actualiser) sur la carte de l'extension
dans `chrome://extensions`.

Installation (une fois) :
1. Télécharger ce dossier `extension-anti-flash/` (ou le dépôt entier) sur l'ordinateur.
2. Ouvrir `chrome://extensions`, activer le **Mode développeur** (en haut à droite).
3. **Charger l'extension non empaquetée** → choisir le dossier `extension-anti-flash`.

À retirer si le skin est désinstallé (sinon chaque page attendrait 1,5 s avant de s'afficher).
