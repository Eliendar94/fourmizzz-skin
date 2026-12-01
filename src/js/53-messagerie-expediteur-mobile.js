  // ---------- Messagerie : onglet « Envoyés » repéré (v1.85) ----------
  /* Sur téléphone, la colonne de l'expéditeur est masquée (src/css/mobile/messagerie.css), sauf dans l'onglet « Envoyés »
     où elle indique le destinataire. Le jeu change de dossier sans recharger la page : on note le dossier choisi
     quand le joueur clique sur un onglet (Reçus, Envoyés, Archives, ou un dossier du menu « Autres »).
     Simple lecture du clic, rien n'est envoyé ni cliqué à la place du joueur. */
  function suivreDossierMessagerie() {
    const m = document.getElementById('messagerie');
    if (!m) return;
    const html = document.documentElement;
    // page ouverte directement sur les messages envoyés (paramètre d'adresse), au cas où
    if (/[?&][^=&]*=envoy/i.test(location.search)) html.classList.add('fz-msg-envoyes');
    m.addEventListener('click', (e) => {
      const el = e.target.closest && e.target.closest('tr.tr_gestion a, tr.tr_gestion span, tr.tr_gestion div, .groupe_dossiers');
      if (!el || e.target.closest('input')) return;
      const txt = el.textContent.replace(/\s+/g, ' ').trim();
      // « Autres » ne fait qu'ouvrir la liste des dossiers : le dossier affiché n'a pas encore changé
      if (!txt || txt.length > 40 || /^autres$/i.test(txt)) return;
      html.classList.toggle('fz-msg-envoyes', /^envoy/i.test(txt));
    }, true);
  }
