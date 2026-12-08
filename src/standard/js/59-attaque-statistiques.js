  // ---------- v2.11 : page d'attaque (variante standard) — panneau « Statistiques de l'attaque » ----------
  // Sous le tableau des troupes (#tabChoixArmee) : pour chaque unité dont le nombre saisi est > 0, nombre envoyé, vie,
  // dégâts en attaque et en défense (statistiques avec bonus Bouclier / Armes), puis le total. Recalculé dès qu'un nombre
  // change (saisie du joueur ou flèches « › » du jeu, relues toutes les 0,7 s).
  // Les statistiques par unité viennent de la page Reine (lue en GET, gardée 1 h) via fzLireUnite (52-mobile-reine.js).
  // Rien n'est envoyé au jeu, aucun champ n'est modifié.
  const fzsNomCle = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').replace(/s\b/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  let fzsStatsP = null;
  function fzsLireStatsUnites() {
    if (fzsStatsP) return fzsStatsP;
    try { const c = JSON.parse(localStorage.fzsStatsUnites || 'null'); if (c && Date.now() - c.t < 3600e3) return (fzsStatsP = Promise.resolve(c)); } catch (e) { /* cache illisible */ }
    fzsStatsP = fetch('/Reine.php', { credentials: 'same-origin' }).then((r) => r.text()).then((h) => {
      const d = new DOMParser().parseFromString(h, 'text/html'), c = { t: Date.now(), u: {} };
      d.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
        if (!tr.querySelector('.photo_unite')) return;
        const u = fzLireUnite(tr), s = u.bonus || u.base; if (!u.nom || !s) return;
        c.u[fzsNomCle(u.nom)] = { nom: u.nom, s, bonus: !!u.bonus };
      });
      if (Object.keys(c.u).length) { try { localStorage.fzsStatsUnites = JSON.stringify(c); } catch (e) { /* stockage plein */ } }
      return c;
    }).catch(() => null);
    return fzsStatsP;
  }
  const fzsFmt = (n) => n < 1e6 ? fzNb(n) : fzCourt(n); // valeur exacte sous le million, abrégée au-delà (12 M, 1,5 G)
  let fzsStats = null;
  function attaqueStatistiques() {
    const t = document.getElementById('tabChoixArmee'); if (!t) return;
    if (!fzsStats) { fzsLireStatsUnites().then((c) => { fzsStats = c || { u: {} }; attaqueStatistiques(); }); fzsStats = { attente: true, u: {} }; }
    const lignes = [];
    [...t.rows].slice(1).forEach((tr) => {
      const inp = tr.querySelector('input[type="text"], input[type="tel"], input:not([type])'); if (!inp || !tr.cells[0]) return;
      const n = fzNum(inp.value); if (!(n > 0)) return;
      const nom = tr.cells[0].textContent.replace(/\s+/g, ' ').trim(), st = fzsStats.u[fzsNomCle(nom)];
      lignes.push({ nom, n, s: st ? st.s : null, coul: tr.cells[0].style.color || '' });
    });
    let box = document.getElementById('fzs-stats-attaque');
    if (!box) { box = document.createElement('table'); box.id = 'fzs-stats-attaque'; t.after(box); }
    const tot = [0, 0, 0]; let inconnu = false;
    let h = `<caption>Statistiques de l'attaque</caption><thead><tr><th>Unités</th><th>Nombre</th><th>Vie</th><th>Dégâts en attaque</th><th>Dégâts en défense</th></tr></thead><tbody>`;
    if (!lignes.length) h += '<tr><td colspan="5" class="fzs-vide">Aucune unité sélectionnée</td></tr>';
    lignes.forEach((l) => {
      const v = l.s ? l.s.map((x, i) => { const r = x * l.n; tot[i] += r; return fzsFmt(r); }) : [fzsStats.attente ? '…' : '?', '', ''];
      if (!l.s && !fzsStats.attente) inconnu = true;
      h += `<tr><td class="fzs-nom fz-unit"${l.coul ? ` style="color:${l.coul}"` : ''}>${l.nom}</td><td>${fzNb(l.n)}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td></tr>`;
    });
    h += '</tbody>';
    if (lignes.length) h += `<tfoot><tr><th>Total</th><td>${fzNb(lignes.reduce((a, l) => a + l.n, 0))}</td><td>${fzsFmt(tot[0])}</td><td>${fzsFmt(tot[1])}</td><td>${fzsFmt(tot[2])}</td></tr>${inconnu ? '<tr><td colspan="5" class="fzs-vide">? : statistiques introuvables sur la page Reine, unité non comptée</td></tr>' : ''}</tfoot>`;
    if (box.dataset.html !== h) { box.innerHTML = h; box.dataset.html = h; }
  }
