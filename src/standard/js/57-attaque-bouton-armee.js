  // ---------- v2.01 : page d'attaque (variante standard) — bouton rond « ▼ » de l'en-tête Armée ----------
  // Le jeu affiche une petite image GIF (cercle et triangle) qui paraît pixelisée : elle est remplacée à l'affichage par un
  // dessin vectoriel (cercle et triangle nets), centré dans sa cellule. L'image d'origine et son gestionnaire de clic
  // restent les mêmes (seul son rendu change, via la propriété CSS content) : le clic du joueur fait toujours la même chose.
  const FZS_BTN_ARMEE = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22">'
    + '<circle cx="12" cy="12" r="10.2" fill="#e4d091" stroke="#3a2c00" stroke-width="1.6"/><path d="M7.2 9.4h9.6L12 16.4z" fill="#3a2c00" stroke="#3a2c00" stroke-width="1" stroke-linejoin="round"/></svg>');
  function attaqueBoutonArmee() {
    const t = document.getElementById('tabChoixArmee'); if (!t || !t.rows[0]) return;
    const th = [...t.rows[0].cells].find((c) => /arm[ée]e/i.test(c.textContent) && c.querySelector('img')); if (!th) return;
    const img = th.querySelector('img'); if (!img || img.classList.contains('fzs-btn-armee')) return;
    img.classList.add('fzs-btn-armee');
    img.style.setProperty('content', `url("${FZS_BTN_ARMEE}")`, 'important');
    th.classList.add('fzs-th-armee');
  }
