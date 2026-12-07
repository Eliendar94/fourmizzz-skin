  // ---------- v1.89 : Reine sur ordinateur (variante standard) — informations dans le panneau de chaque unité ----------
  // À la place du texte de description (masqué, src/css/standard/reine.css) et de la fiche du Futuriste (plus ouverte sur
  // ordinateur), deux encarts sous le nom de l'unité, choisis par le joueur :
  //  • Armée : total (Compte + : armée totale ; sinon garnisons lues en GET sur la page Armée), répartition TdC / Dôme / Loge
  //    et puissance totale (vie, attaque, défense avec bonus) ;
  //  • Ponte sur 24 h : unités pondues et nourriture au TDP actuel, à TDP+1 et TDP+2 (même calcul que la fiche,
  //    src/js/52-mobile-reine.js : temps par unité = temps de base × 0,9^TDP).
  // Les données viennent des fonctions de 51 / 52 (fzLireUnite, fzUniteT, fzNivReine, fzLireGarnisons : lectures en GET,
  // gardées une heure). Rien n'est envoyé au jeu. Sur téléphone (cartes), rien n'est ajouté.
  function fzsPanneauHtml(tr, niv, garn) {
    const u = fzLireUnite(tr), r = fzUniteT.get(tr) || { t: u.t, nour: u.nour };
    // ---- armée ----
    const g = (garn && garn.g && garn.g[u.type]) || null;
    const somme = g ? (g[1] || 0) + (g[2] || 0) + (g[3] || 0) : 0;
    const total = u.compteplus ? u.armee : garn ? somme : null;
    let h = `<div class="fzs-bloc fzs-armee"><b class="fzs-titre">${u.compteplus ? 'Armée totale' : 'Armée'}</b>
      <div class="fzs-total">${total === null ? '…' : fzNb(total)}</div>`;
    if (!u.ouv && garn) h += `<div class="fzs-repart"><span class="fzs-tdc">TdC <b>${fzNb((g && g[1]) || 0)}</b></span><span class="fzs-dome">Dôme <b>${fzNb((g && g[2]) || 0)}</b></span><span class="fzs-loge">Loge <b>${fzNb((g && g[3]) || 0)}</b></span></div>`;
    if (!u.ouv && total && u.bonus) h += `<div class="fzs-puiss">Vie <b>${fzCourt(total * u.bonus[0])}</b> · Attaque <b>${fzCourt(total * u.bonus[1])}</b> · Défense <b>${fzCourt(total * u.bonus[2])}</b></div>`;
    h += '</div>';
    // ---- ponte sur 24 h ----
    const tdp = ['couveuse', 'solarium', 'ponte'].every((k) => niv[k]) ? niv.couveuse.niv + niv.solarium.niv + niv.ponte.niv : null;
    let t = r.t;
    if (tdp !== null && t) { // temps de base (multiple de 10 s), le temps affiché étant arrondi au centième
      const c = Math.pow(0.9, tdp), b = Math.round(t / c / 10) * 10;
      if (b && Math.abs(b * c - t) <= 0.006) t = b * c;
    }
    if (t) {
      h += `<div class="fzs-bloc fzs-ponte"><b class="fzs-titre">Ponte sur 24 h</b><table><tr><th></th><th>Unités</th><th>Nourriture</th></tr>`;
      for (let k = 0; k <= 2; k++) {
        const n = Math.floor(86400 / (t * Math.pow(0.9, k)));
        h += `<tr${k ? '' : ' class="fzs-actuel"'}><td>TDP${k ? ' +' + k : ''}${tdp !== null ? ` <small>(${tdp + k})</small>` : ''}</td><td>${fzNb(n)}</td><td>${fzCourt(n * r.nour)}</td></tr>`;
      }
      h += '</table></div>';
    }
    return h;
  }
  let fzsPanneauxDonnees = null; // [niveaux, garnisons] une fois lus
  function reinePanneaux() {
    if (FZ_MQ_CARTES.matches) return; // téléphone : cartes, pas d'encarts
    const lignes = [...document.querySelectorAll('#centre tr.ligneAmelioration')].filter((tr) => tr.querySelector('.photo_unite'));
    const [niv, garn] = fzsPanneauxDonnees || [fzNivLire(), null];
    lignes.forEach((tr) => {
      const td = tr.querySelector('td.desciption_amelioration'); if (!td || !td.querySelector('h2')) return;
      let box = td.querySelector(':scope > .fzs-infos');
      if (!box) {
        box = document.createElement('div'); box.className = 'fzs-infos';
        const ref = td.querySelector(':scope > input[id^="input_cout_armee"]') || td.querySelector(':scope > span[id^="cout_armee"]') || td.querySelector('h2');
        ref.after(box);
      }
      const html = fzsPanneauHtml(tr, niv || {}, garn);
      if (box.dataset.html !== html) { box.innerHTML = html; box.dataset.html = html; }
    });
    if (!fzsPanneauxDonnees && lignes.length) {
      fzsPanneauxDonnees = [fzNivLire(), null];
      Promise.all([fzNivReine(), fzLireGarnisons()]).then(([n, g]) => { fzsPanneauxDonnees = [n || {}, g]; reinePanneaux(); });
    }
  }
