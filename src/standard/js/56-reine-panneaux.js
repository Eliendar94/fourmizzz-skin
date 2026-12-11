  // ---------- v1.89 : Reine sur ordinateur (variante standard) — informations dans le panneau de chaque unité ----------
  // À la place du texte de description (masqué, src/css/standard/reine.css) et de la fiche du Futuriste (plus ouverte sur
  // ordinateur), deux encarts sous le nom de l'unité, choisis par le joueur :
  //  • Armée : total (Compte + : armée totale ; sinon garnisons lues en GET sur la page Armée), répartition TdC / Dôme / Loge
  //    et puissance totale (vie, attaque, défense avec bonus) ;
  //  • Ponte sur 24 h : unités pondues et nourriture au TDP actuel, à TDP+1 et TDP+2 (même calcul que la fiche,
  //    src/js/52-mobile-reine.js : temps par unité = temps de base × 0,9^TDP) ;
  //  • v1.90, ouvrières seulement : Livraisons, capacité d'un convoi sans découvrir le TdC et avec 100 % des ouvrières
  //    (même calcul que la page Convois, src/js/15-convois-capacite.js ; données lues en GET sur commerce.php, gardées 10 min).
  // Les données viennent des fonctions de 51 / 52 (fzLireUnite, fzUniteT, fzNivReine, fzLireGarnisons). v2.18 : rien n'est lu
  // en arrière-plan (CGU) : Compte + → armée totale lue sur la page Reine ; sinon armée et répartition = troupes de la page
  // Armée, relevées quand le joueur l'ouvre. Rien n'est envoyé au jeu. Sur téléphone (cartes), rien n'est ajouté.
  // v1.90 : ouvrières, terrain de chasse et bonus de l'Étable à pucerons, lus sur la page Convois.
  // v2.18 : plus de lecture en arrière-plan (CGU) : noté quand le joueur ouvre lui-même la page Convois (localStorage.fzsConvoi).
  function fzsConvoiDe(d) {
    const v = (id) => { const e = d.getElementById(id); return e ? Math.floor(parseFloat(e.textContent)) || 0 : null; };
    let bonus = 0; for (const sc of d.querySelectorAll('script')) { const m = sc.textContent.match(/function\s+maj_input_convoi[\s\S]*?var\s+bonus\s*=\s*(\d+(?:\.\d+)?)/); if (m) { bonus = parseFloat(m[1]); break; } }
    const c = { t: Date.now(), tot: v('nb_ouvrieres'), tdc: v('quantite_tdc'), bonus };
    return c.tot === null ? null : c;
  }
  function fzsConvoiNoter() {
    if (!/commerce\.php/i.test(location.pathname)) return;
    const c = fzsConvoiDe(document);
    if (c) try { localStorage.fzsConvoi = JSON.stringify(c); } catch (e) { /* stockage plein */ }
  }
  function fzsLireConvoi() {
    try { return Promise.resolve(JSON.parse(localStorage.fzsConvoi || 'null')); } catch (e) { return Promise.resolve(null); }
  }
  // Lien vers la page à ouvrir quand une donnée n'a pas encore été relevée (simple lien : c'est le joueur qui clique)
  const fzsOuvrir = (url, nom) => `<a class="fzs-ouvrir" href="${url}" title="Les chiffres sont relevés quand tu ouvres la page ${nom}">Ouvrir ${nom}</a>`;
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
      ${u.compteplus && tr.querySelector('span[id^="cout_armee"]') ? '<div class="fzs-total fzs-cplus"></div>' : `<div class="fzs-total">${total === null ? fzsOuvrir('/Armee.php', 'Armée') : fzNb(total)}</div>`}`;
    tete += '</div>';
    // ---- encart de gauche : puissance totale, ou livraisons (ouvrières) ----
    let h;
    if (!u.ouv) {
      const v = (i) => total && u.bonus ? fzCourt(total * u.bonus[i]) : '…';
      h = `<div class="fzs-bloc fzs-gauche fzs-forces"><table><tr><td>Vie</td><td>${v(0)}</td></tr><tr><td>Attaque</td><td>${v(1)}</td></tr><tr><td>Défense</td><td>${v(2)}</td></tr></table>`;
      if (!garn) h += `<div class="fzs-repart"><span>${fzsOuvrir('/Armee.php', 'Armée')} pour la répartition</span></div>`;
      else h += `<div class="fzs-repart"><span class="fzs-tdc">TdC <b>${fzNb((g && g[1]) || 0)}</b></span><span class="fzs-dome">Dôme <b>${fzNb((g && g[2]) || 0)}</b></span><span class="fzs-loge">Loge <b>${fzNb((g && g[3]) || 0)}</b></span></div>`;
      h += '</div>';
    } else {
      h = '<div class="fzs-bloc fzs-gauche fzs-livraison"><b class="fzs-titre">Livraisons</b>';
      if (conv) {
        const cap = 10 * (1 + 0.05 * conv.bonus), dispo = Math.max(0, conv.tot - Math.min(conv.tot, conv.tdc));
        h += `<table><tr><td>Sans découvrir le TdC</td><td>${fzNb(Math.floor(dispo * cap))}</td></tr>
          <tr><td>Avec 100 % des ouvrières</td><td>${fzNb(Math.floor(conv.tot * cap))}</td></tr></table>
          <small title="${fzNb(conv.tot)} ouvrières, dont ${fzNb(Math.min(conv.tot, conv.tdc))} sur le terrain de chasse · Étable à pucerons niveau ${conv.bonus}">${fzNb(dispo)} libres · ${cap.toLocaleString('fr-FR')} par ouvrière</small>`;
      } else h += fzsOuvrir('/commerce.php', 'Convois');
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
  // v2.18 : vignette de l'image — sigle seul, et « +XX JSN en cours » quand l'unité est dans la file de ponte (somme des lignes
  // de la file affichée sur la page, sans minuterie). Le nombre passe par data-fzs-file (CSS ::before / ::after de reine.css) :
  // le contenu de la vignette reste celui de ponteArmyBadges (12-reine-armee.js), réécrit chaque seconde.
  function fzsBadgesFile() {
    const file = document.querySelector('#centre > h4 + table.tableau_leger'), n = {};
    if (file) [...file.rows].slice(1).forEach((tr) => {
      const m = ((tr.cells[0] || {}).textContent || '').replace(/[\s\u00a0]+/g, ' ').trim().match(/^([\d ]+)\s+(\D.*)$/); if (!m) return;
      const k = fzsNomCle(m[2]); n[k] = (n[k] || 0) + (+m[1].replace(/\D/g, '') || 0);
    });
    document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
      const h = tr.querySelector('h2'), b = tr.querySelector('.photo_unite .fz-army-badge'); if (!h || !b) return;
      const q = n[fzsNomCle(h.textContent)] || 0, v = q ? '+' + fmtKMGT(q) : '';
      if ((b.dataset.fzsFile || '') !== v) { if (v) b.dataset.fzsFile = v; else delete b.dataset.fzsFile; }
    });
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
