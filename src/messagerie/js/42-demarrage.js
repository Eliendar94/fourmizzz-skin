  // ---------- Démarrage du script « Messagerie + » (v2.12) ----------
  // Même appel que src/standard/js/42-demarrage.js pour la messagerie ; rien sur les autres pages (le simulateur de combat
  // n'est pas repris, à la demande du joueur). Si le skin complet est installé aussi, chaque transformation repère ce qui
  // est déjà fait (classes fz-…) : pas de doublon.
  const onReady = () => {
    const messagerie = document.getElementById('messagerie');
    if (!messagerie) return;
    const style = document.createElement('style');
    style.id = 'fz-messagerie';
    style.textContent = MSG_CSS;
    (document.head || document.documentElement).appendChild(style);
    suivreDossierMessagerie(); tagMessages(); setInterval(tagMessages, 1500); colorCombatReports();
    new MutationObserver(colorCombatReports).observe(messagerie, { childList: true, subtree: true });
    messagerieOutils(); // v1.2 : copie des rapports de combat, réglages
    couleursLisibles(); couleursLisiblesSuivre();
  };
  const demarrer = () => onReady();
