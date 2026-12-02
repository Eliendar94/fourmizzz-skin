  // ---------- CSS du skin ----------
  const SKIN_CSS = __CSS__('commun/socle.css', 'commun/formulaires-survols.css', 'commun/mise-en-page.css', 'laboratoire/scripts-tiers.css', 'compat/fmz-moderne.css', 'commun/infobulles.css', 'commun/boite-info-metal.css');

  const VOILE_CSS = __CSS__('commun/voile-chargement.css'); // v1.69 : pas de flash du skin d'origine au chargement

  const FUTUR_IMPORT = __CSS__('futuriste/polices.css');
  const FUTUR_CSS = __CSS__('futuriste/theme.css', 'futuriste/construction.css');
  // v1.60 : version mobile (règles sous 61em uniquement), ajoutée en dernier dans apply() pour primer
  // v1.65 : page d'accueil hors connexion (fourmizzz.fr)
  const ACCUEIL_CSS = __CSS__('accueil/accueil.css');
  const MOBILE_CSS = __CSS__('mobile/menu.css', 'mobile/boites-gauche.css', 'mobile/pages.css', 'mobile/chantier.css', 'mobile/cartes-construction.css', 'mobile/cartes-reine.css', 'mobile/messagerie.css', 'mobile/membres-tdc-arrivee.css');

