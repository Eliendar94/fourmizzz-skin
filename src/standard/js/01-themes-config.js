  // ---------- Réglages (variante standard, v1.89) ----------
  // Apparence du jeu d'origine : aucun thème ni réglage enregistré. cfg garde seulement les clés lues par les
  // fragments communs (cfg.enabled, cfg.buildBtn…), toujours actives.
  // v2.18 : respect des CGU (choix d'Eliendar) — aucune page lue en arrière-plan pour la Reine : ses chiffres viennent des pages
  // que le joueur ouvre lui-même (Armée, Construction, Laboratoire, Convois), notés à leur passage (52-mobile-reine.js, 56).
  const FZ_SANS_LECTURE = true;
  // v2.24 : pas de fiche de l'unité au clic sur une ligne de la Reine sur ordinateur (elle y était invisible mais bloquait
  // le défilement de la page) ; sur téléphone, la fiche reste.
  const FZ_FICHE_REINE_PC = false;
  const cfg = { enabled: true, buildBtn: true, neonIcons: false, stationImg: false, accent: '#c5130f' };
