  // ---------- v1.89 : Reine sur ordinateur (variante standard) — informations dans le panneau de chaque unité ----------
  // À la place du texte de description (masqué, src/css/standard/reine.css) et de la fiche du Futuriste (plus ouverte sur
  // ordinateur), deux encarts sous le nom de l'unité, choisis par le joueur :
  //  • Armée : total (Compte + : armée totale ; sinon garnisons lues en GET sur la page Armée), répartition TdC / Dôme / Loge
  //    et puissance totale (vie, attaque, défense avec bonus) ;
  //  • Ponte sur 24 h : unités pondues et nourriture au TDP actuel, à TDP+1 et TDP+2 (même calcul que la fiche,
  //    src/js/52-mobile-reine.js : temps par unité = temps de base × 0,9^TDP) ;
  //  • v1.90, ouvrières seulement : Livraisons, capacité d'un convoi sans découvrir le TdC et avec 100 % des ouvrières
  //    (même calcul que la page Convois, src/js/15-convois-capacite.js ; données lues en GET sur commerce.php, gardées 10 min).
  // Les données viennent des fonctions de 51 / 52 (fzLireUnite, fzUniteT, fzNivReine, fzLireGarnisons : lectures en GET,
  // gardées une heure). Rien n'est envoyé au jeu. Sur téléphone (cartes), rien n'est ajouté.
  // v1.90 : ouvrières, terrain de chasse et bonus de l'Étable à pucerons, lus sur la page Convois (GET, cache 10 min)
  let fzsConvoiP = null;
  function fzsLireConvoi() {
    if (fzsConvoiP) return fzsConvoiP;
    try { const c = JSON.parse(localStorage.fzsConvoi || 'null'); if (c && Date.now() - c.t < 600e3) return (fzsConvoiP = Promise.resolve(c)); } catch (e) { /* cache illisible */ }
    fzsConvoiP = fetch('/commerce.php', { credentials: 'same-origin' }).then((r) => r.text()).then((h) => {
      const d = new DOMParser().parseFromString(h, 'text/html');
      const v = (id) => { const e = d.getElementById(id); return e ? Math.floor(parseFloat(e.textContent)) || 0 : null; };
      let bonus = 0; for (const sc of d.querySelectorAll('script')) { const m = sc.textContent.match(/function\s+maj_input_convoi[\s\S]*?var\s+bonus\s*=\s*(\d+(?:\.\d+)?)/); if (m) { bonus = parseFloat(m[1]); break; } }
      const c = { t: Date.now(), tot: v('nb_ouvrieres'), tdc: v('quantite_tdc'), bonus };
      if (c.tot === null) return null;
      try { localStorage.fzsConvoi = JSON.stringify(c); } catch (e) { /* stockage plein */ }
      return c;
    }).catch(() => null);
    return fzsConvoiP;
  }
  // v2.18 : nouvelle disposition (maquette d'Eliendar) — « Armée totale » en en-tête, sur la ligne du nom (calé à droite) ;
  // dessous, deux encarts de même taille pour toutes les unités, alignés d'une ligne à l'autre : à gauche la puissance totale
  // (Vie / Attaque / Défense, une par ligne) ou, pour les ouvrières, les Livraisons ; à droite la Ponte sur 24 h.
  function fzsPanneauHtml(tr, niv, garn, conv) {
    const u = fzLireUnite(tr), r = fzUniteT.get(tr) || { t: u.t, nour: u.nour };
    // ---- en-tête : armée ----
    const g = (garn && garn.g && garn.g[u.type]) || null;
    const somme = g ? (g[1] || 0) + (g[2] || 0) + (g[3] || 0) : 0;
    const total = u.compteplus ? u.armee : garn ? somme : null;
    let tete = `<b class="fzs-titre">${u.compteplus ? 'Armée totale' : 'Armée'}</b><div class="fzs-ligne">
      ${u.compteplus && tr.querySelector('span[id^="cout_armee"]') ? '<div class="fzs-total fzs-cplus"></div>' : `<div class="fzs-total">${total === null ? '…' : fzNb(total)}</div>`}`;
    tete += '</div>';
    // ---- encart de gauche : puissance totale, ou livraisons (ouvrières) ----
    let h;
    if (!u.ouv) {
      const v = (i) => total && u.bonus ? fzCourt(total * u.bonus[i]) : '…';
      h = `<div class="fzs-bloc fzs-gauche fzs-forces"><table><tr><td>Vie</td><td>${v(0)}</td></tr><tr><td>Attaque</td><td>${v(1)}</td></tr><tr><td>Défense</td><td>${v(2)}</td></tr></table>`;
      if (garn) h += `<div class="fzs-repart"><span class="fzs-tdc">TdC <b>${fzNb((g && g[1]) || 0)}</b></span><span class="fzs-dome">Dôme <b>${fzNb((g && g[2]) || 0)}</b></span><span class="fzs-loge">Loge <b>${fzNb((g && g[3]) || 0)}</b></span></div>`;
      h += '</div>';
    } else {
      h = '<div class="fzs-bloc fzs-gauche fzs-livraison"><b class="fzs-titre">Livraisons</b>';
      if (conv) {
        const cap = 10 * (1 + 0.05 * conv.bonus), dispo = Math.max(0, conv.tot - Math.min(conv.tot, conv.tdc));
        h += `<table><tr><td>Sans découvrir le TdC</td><td>${fzNb(Math.floor(dispo * cap))}</td></tr>
          <tr><td>Avec 100 % des ouvrières</td><td>${fzNb(Math.floor(conv.tot * cap))}</td></tr></table>
          <small title="${fzNb(conv.tot)} ouvrières, dont ${fzNb(Math.min(conv.tot, conv.tdc))} sur le terrain de chasse · Étable à pucerons niveau ${conv.bonus}">${fzNb(dispo)} libres · ${cap.toLocaleString('fr-FR')} par ouvrière</small>`;
      } else h += '<div class="fzs-total">…</div>';
      h += '</div>';
    }
    // ---- encart de droite : ponte sur 24 h ----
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
    return [tete, h];
  }
  let fzsPanneauxDonnees = null; // [niveaux, garnisons, convois] une fois lus
  function reinePanneaux() {
    if (FZ_MQ_CARTES.matches) return; // téléphone : cartes, pas d'encarts
    const lignes = [...document.querySelectorAll('#centre tr.ligneAmelioration')].filter((tr) => tr.querySelector('.photo_unite'));
    const [niv, garn, conv] = fzsPanneauxDonnees || [fzNivLire(), null, null];
    lignes.forEach((tr) => {
      const td = tr.querySelector('td.desciption_amelioration'), h2 = td && td.querySelector('h2'); if (!h2) return;
      // en-tête « Armée » : flottant à droite, placé juste avant le nom pour être sur sa ligne (le nom n'est pas déplacé)
      let tete = td.querySelector(':scope > .fzs-tete');
      if (!tete) { tete = document.createElement('div'); tete.className = 'fzs-tete'; h2.before(tete); }
      let box = td.querySelector(':scope > .fzs-infos');
      if (!box) {
        box = document.createElement('div'); box.className = 'fzs-infos';
        const ref = td.querySelector(':scope > input[id^="input_cout_armee"]') || td.querySelector(':scope > span[id^="cout_armee"]') || h2;
        ref.after(box);
      }
      const [ht, hb] = fzsPanneauHtml(tr, niv || {}, garn, conv);
      if (tete.dataset.html !== ht) {
        tete.querySelectorAll('.fzs-cplus > *').forEach((el) => tete.after(el)); // les éléments du jeu ne doivent pas disparaître avec l'ancien contenu
        tete.innerHTML = ht; tete.dataset.html = ht;
      }
      if (box.dataset.html !== hb) { box.innerHTML = hb; box.dataset.html = hb; }
      // v1.90 : Compte + — le total cliquable du jeu (span « cout_armeeN » + son champ : le joueur y tape l'armée voulue, le jeu
      // en déduit le nombre à pondre) est déplacé dans l'en-tête Armée ; ce sont les éléments d'origine, gestionnaires du jeu compris.
      const cplus = tete.querySelector('.fzs-cplus');
      if (cplus) td.querySelectorAll('span[id^="cout_armee"], input[id^="input_cout_armee"]').forEach((el) => { if (el.parentElement !== cplus) cplus.appendChild(el); });
    });
    if (!fzsPanneauxDonnees && lignes.length) {
      fzsPanneauxDonnees = [fzNivLire(), null, null];
      Promise.all([fzNivReine(), fzLireGarnisons(), fzsLireConvoi()]).then(([n, g, c]) => { fzsPanneauxDonnees = [n || {}, g, c]; reinePanneaux(); });
    }
  }
