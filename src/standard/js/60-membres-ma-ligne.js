  // ---------- v2.23 : page Membres (alliance), ma ligne en vert ----------
  // Depuis la v2.22 la page Membres est laissée au jeu et au script fmz-moderne ; seul ce surlignage est gardé (choix du joueur).
  // Le tableau est trié / reconstruit par l'autre script : la ligne est re-marquée régulièrement.
  function membresMaLigne() {
    const t = document.getElementById('tabMembresAlliance'); const p = document.getElementById('pseudo');
    if (!t || !p) return; const me = p.textContent.trim().toLowerCase(); if (!me) return;
    [...t.rows].forEach(r => r.classList.toggle('fz-me', [...r.querySelectorAll('a')].some(a => a.textContent.trim().toLowerCase() === me)));
  }
