  // ---------- CSS de la variante standard (v1.89) ----------
  // Uniquement l'ergonomie, aux couleurs du jeu (palette de design7.css : fond #c9ad63, panneaux #d7c384, liserés #665832,
  // titres rouges #c5130f, vert #0d7405, bleu « paix » #0000ff). L'ordre des fichiers est l'ordre de la cascade.
  const STD_CSS = __CSS__('standard/palette-couleurs.css', 'standard/palette.css', 'standard/boite-info.css', 'standard/boutons-action.css', 'standard/reine.css', 'standard/construction.css',
    'standard/ressources.css', 'standard/armee.css', 'standard/convois.css', 'standard/alliance.css', 'standard/chats-classements.css',
    'standard/membre.css', 'standard/messagerie.css', 'standard/messagerie-outils.css', 'standard/liens-annuler.css', 'standard/defilement-curseur.css');
  // version mobile (règles sous 61em uniquement), ajoutée en dernier pour primer : mise en page commune au skin Futuriste
  // (cartes Construction / Laboratoire / Reine, bouton des boîtes de gauche, Info+…), puis ses couleurs ramenées à celles du jeu
  const STD_MOBILE_CSS = __CSS__('mobile/boites-gauche.css', 'mobile/pages.css', 'mobile/chantier.css', 'mobile/cartes-construction.css',
    'mobile/cartes-reine.css', 'mobile/messagerie.css', 'standard/mobile.css');
