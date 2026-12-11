  // ---------- v1.89 : Reine sur ordinateur (variante standard) — informations dans le panneau de chaque unité ----------
  // À la place du texte de description (masqué, src/css/standard/reine.css) et de la fiche du Futuriste (plus ouverte sur
  // ordinateur), deux encarts sous le nom de l'unité, choisis par le joueur :
  //  • Armée : total (Compte + : armée totale ; sinon garnisons lues en GET sur la page Armée), répartition TdC / Dôme / Loge
  //    et puissance totale (vie, attaque, défense avec bonus) ;
  //  • Ponte sur 24 h : unités pondues et nourriture au TDP actuel, à TDP+1 et TDP+2 (même calcul que la fiche,
  //    src/js/52-mobile-reine.js : temps par unité = temps de base × 0,9^TDP) ;
  //  • v1.90, ouvrières seulement : Livraisons, capacité d'un convoi sans découvrir le TdC et avec 100 % des ouvrières
  //    (même calcul que la page Convois, src/js/15-convois-capacite.js ; v2.18 : voir fzsConvoi).
  // Les données viennent des fonctions de 51 / 52 (fzLireUnite, fzUniteT, fzNivReine, fzLireGarnisons). v2.18 : rien n'est lu
  // en arrière-plan (CGU) : Compte + → armée totale lue sur la page Reine ; sinon armée et répartition = troupes de la page
  // Armée, relevées quand le joueur l'ouvre. Rien n'est envoyé au jeu. Sur téléphone (cartes), rien n'est ajouté.
  // v1.90 : Livraisons des ouvrières (même calcul que la page Convois, 15-convois-capacite.js).
  // v2.18 (idée d'Eliendar) : plus besoin de la page Convois : nombre d'ouvrières lu sur la page Reine (ligne Ouvrière),
  // terrain de chasse dans la boîte d'infos (#boite_info_tdc, présente sur toutes les pages), niveau de l'Étable à pucerons
  // relevé quand le joueur ouvre la page Construction (fzNivNoter).
  function fzsConvoi(u, niv) {
    const e = document.querySelector('#boite_info_tdc .texte_ligne_boite_info') || document.getElementById('boite_info_tdc');
    const m = e && e.textContent.replace(/[\s\u00a0.]/g, '').match(/\d+/);
    let tot = u.armee;
    if (tot === null) { // sans total sur la page : ligne des ouvrières de la boîte d'infos
      const l = [...document.querySelectorAll('#tableau_boite_info .ligne_boite_info, #tableau_boite_info td')].find((x) => /ouvri/i.test(x.innerHTML));
      const n = l && l.textContent.replace(/[\s\u00a0.]/g, '').match(/\d+/); tot = n ? +n[0] : null;
    }
    return { tot, tdc: m ? +m[0] : null, bonus: niv.pucerons ? niv.pucerons.niv : null };
  }
  // Lien vers la page à ouvrir quand une donnée n'a pas encore été relevée (simple lien : c'est le joueur qui clique)
  const fzsOuvrir = (url, nom) => `<a class="fzs-ouvrir" href="${url}" title="Les chiffres sont relevés quand tu ouvres la page ${nom}">Ouvrir ${nom}</a>`;
  // v2.18 : nouvelle disposition (maquette d'Eliendar) — « Armée totale » en en-tête, sur la ligne du nom (calé à droite) ;
  // dessous, deux encarts de même taille pour toutes les unités, alignés d'une ligne à l'autre : à gauche la puissance totale
  // (Vie / Attaque / Défense, une par ligne) ou, pour les ouvrières, les Livraisons ; à droite la Ponte sur 24 h.
  function fzsPanneauHtml(tr, niv, garn) {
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
      // v2.19 : la répartition TdC / Dôme / Loge forme une 2e colonne, à droite de Vie / Attaque / Défense (nombres entiers)
      const v = (i) => total && u.bonus ? fzCourt(total * u.bonus[i]) : '…';
      const rep = [['TdC', 'tdc', 1], ['Dôme', 'dome', 2], ['Loge', 'loge', 3]];
      // v2.20 : deux colonnes de largeur fixe (la même sur toutes les unités, voir fzsAligner) : les valeurs tombent l'une
      // sous l'autre d'une unité à l'autre
      let c1 = '<table class="fzs-f1">', c2 = '';
      [['Vie', 0], ['Attaque', 1], ['Défense', 2]].forEach(([nom, i], k) => {
        c1 += `<tr><td>${nom}</td><td>${v(i)}</td></tr>`;
        if (garn) c2 += `<tr><td class="fzs-${rep[k][1]}">${rep[k][0]}</td><td>${fzNb((g && g[rep[k][2]]) || 0)}</td></tr>`;
      });
      c2 = garn ? `<table class="fzs-f2">${c2}</table>` : `<div class="fzs-f2 fzs-sans">${fzsOuvrir('/Armee.php', 'Armée')}<br>pour la répartition</div>`;
      h = `<div class="fzs-bloc fzs-gauche fzs-forces">${c1}</table>${c2}</div>`;
    } else {
      h = '<div class="fzs-bloc fzs-gauche fzs-livraison"><b class="fzs-titre">Livraisons</b>';
      const conv = fzsConvoi(u, niv);
      if (conv.tot !== null && conv.tdc !== null && conv.bonus !== null) {
        const cap = 10 * (1 + 0.05 * conv.bonus), dispo = Math.max(0, conv.tot - Math.min(conv.tot, conv.tdc));
        h += `<table><tr><td>Sans découvrir le TdC</td><td>${fzNb(Math.floor(dispo * cap))}</td></tr>
          <tr><td>Avec 100 % des ouvrières</td><td>${fzNb(Math.floor(conv.tot * cap))}</td></tr></table>
          <small title="${fzNb(conv.tot)} ouvrières, dont ${fzNb(Math.min(conv.tot, conv.tdc))} sur le terrain de chasse · Étable à pucerons niveau ${conv.bonus}">${fzNb(dispo)} libres · ${cap.toLocaleString('fr-FR')} par ouvrière</small>`;
      } else if (conv.bonus === null) h += fzsOuvrir('/construction.php', 'Construction');
      else h += '…';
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
  // v2.19 : panneaux à la largeur de leur contenu (nombres entiers, même très grands), mais identique sur toutes les unités :
  // la plus grande largeur de chaque sorte de panneau est posée sur le tableau (--fzs-l, --fzs-r) comme largeur minimale.
  function fzsAligner() {
    const t = document.querySelector('#centre table:has(> tbody > tr.ligneAmelioration .fzs-infos)'); if (!t) return;
    for (const [sel, v] of [['.fzs-forces > .fzs-f1', '--fzs-f1'], ['.fzs-forces > .fzs-f2', '--fzs-f2'], ['.fzs-infos > .fzs-gauche', '--fzs-l'], ['.fzs-infos > .fzs-ponte', '--fzs-r']]) {
      const w = Math.ceil(Math.max(0, ...[...t.querySelectorAll(sel)].map((e) => e.getBoundingClientRect().width)));
      if (w && t.style.getPropertyValue(v) !== w + 'px') t.style.setProperty(v, w + 'px');
    }
  }
  let fzsPanneauxDonnees = null; // [niveaux, garnisons] une fois lus
  function reinePanneaux() {
    if (FZ_MQ_CARTES.matches) return; // téléphone : cartes, pas d'encarts
    const lignes = [...document.querySelectorAll('#centre tr.ligneAmelioration')].filter((tr) => tr.querySelector('.photo_unite'));
    const [niv, garn] = fzsPanneauxDonnees || [fzNivLire(), null];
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
      const [ht, hb] = fzsPanneauHtml(tr, niv || {}, garn);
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
    fzsAligner();
    if (!fzsPanneauxDonnees && lignes.length) {
      fzsPanneauxDonnees = [fzNivLire(), null];
      Promise.all([fzNivReine(), fzLireGarnisons()]).then(([n, g]) => { fzsPanneauxDonnees = [n || {}, g]; reinePanneaux(); });
    }
  }
