  // ---------- Page Membres (alliance) : « TDC à l'arrivée » coupée en deux colonnes ----------
  /* v1.86 : la colonne « TDC à l'arrivée » vient d'un autre script (fmz-moderne, td.fmz-mem-arr). Son infobulle liste
     les mouvements de terrain à venir, un par ligne (en-tête « TDC arrivée », ajoutée en fin de ligne) :
       « TDC actuel : 239 051 »
       « 18:25 · Flood reçu de X [ … ] : −137 731 → 101 320 »
       « TDC à l’arrivée : 101 320 »
     On calcule l'heure à laquelle arriverait une attaque lancée maintenant (heure actuelle + temps de trajet de la ligne)
     et on range chaque mouvement dans « Avant mon arrivée » ou « Après mon arrivée ». La case d'origine est seulement
     cachée (l'autre script continue de la lire et de la remplir) ; recalcul chaque seconde avec fixMembers(). */
  /* v1.88 : l'heure peut manquer ou être approximative (« ~07:12 », chasses), la variation inconnue (« ? ») et le total absent :
     ces lignes étaient ignorées (chasses manquantes chez certains joueurs). Le total manquant est recalculé de proche en proche. */
  const ARR_LIGNE = /^(?:(~)?\s*(\d{1,2}):(\d{2})\s*·\s*)?(.*\S)\s*:\s*(?:([+\-−])\s*([\d\s\u00a0\u202f]*\d)|\?)\s*(?:→\s*([\d\s\u00a0\u202f]*\d))?\s*$/;
  const arrNombre = s => +String(s).replace(/[^\d]/g, '');
  const arrFormat = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const arrHeure = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');

  // Temps de trajet de la ligne en minutes (« 8h10m », « 🕒 8 h 10 min », « 1j 2h »…), null si absent (ma propre ligne : « – »)
  function arrTrajet(tr) {
    // l'autre script range le trajet exact en secondes sur la ligne (data-fmz-sec) ; sinon on lit le texte de la case
    if (tr.dataset.fmzSec && isFinite(+tr.dataset.fmzSec)) return +tr.dataset.fmzSec / 60;
    const td = tr.querySelector('td[data-fmz-trip]') || tr.cells[10];
    if (!td) return null;
    let min = 0, vu = false;
    td.textContent.replace(/(\d+)\s*(j|h|min|m|s)(?![a-z])/g, (x, v, u) => { vu = true; min += +v * (u === 'j' ? 1440 : u === 'h' ? 60 : u === 's' ? 1 / 60 : 1); });
    return vu ? min : null;
  }

  function arrCase(tr, cls) {
    let td = tr.querySelector('td.' + cls);
    if (!td) { td = document.createElement('td'); td.className = 'fz-arr-col ' + cls; }
    return td;
  }

  // v1.86 : la case n'affiche que le TDC atteint ; le détail (« 18:25 −137 731 GameOver ») s'ouvre au clic du joueur
  // (une ligne par mouvement : plusieurs floods en case déformaient le tableau)
  const arrEsc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const arrPseudo = q => { if (/chasse/i.test(q)) return 'Chasse'; const m = /(?:reçu de|envoyé à|envoyée à|de|à|par)\s+([^\s[\]]+)/i.exec(q); return m ? m[1] : q; };
  function arrRemplir(td, valeur, ref, mvts, detail) {
    const sens = valeur > ref ? 'up' : valeur < ref ? 'down' : '';
    const html = valeur == null ? '<span class="fz-arr-val">–</span>' : `<span class="fz-arr-val ${sens}">${arrFormat(valeur)}</span>`;
    if (td.innerHTML !== html) td.innerHTML = html;
    // mouvements identiques à la même minute (4 retours de chasse à 18:45…) regroupés : « 18:45 +18 201 ×4 »
    const groupes = [];
    mvts.forEach(m => {
      const g = groupes[groupes.length - 1];
      if (g && g.hh === m.hh && g.signe === m.signe && g.delta === m.delta && g.quoi === m.quoi) { g.n++; g.apres = m.apres; } else groupes.push({ ...m, n: 1 });
    });
    td._fzArr = detail && { ...detail, groupes };
    td.classList.toggle('fz-arr-clic', !!detail);
    const titre = detail ? 'Cliquer pour le détail' : '';
    if (td.title !== titre) td.title = titre;
    if (!td.dataset.fzArrClic) { td.dataset.fzArrClic = '1'; td.addEventListener('click', arrPopup); }
  }

  function arrFermer() { const p = document.getElementById('fz-arr-pop'); if (p) p.remove(); }
  function arrPopup(ev) {
    const td = ev.currentTarget, d = td._fzArr, old = document.getElementById('fz-arr-pop');
    ev.stopPropagation();
    if (old) { const meme = old._td === td; old.remove(); if (meme) return; }
    if (!d) return;
    const pop = document.createElement('div');
    pop.id = 'fz-arr-pop'; pop._td = td;
    const ligne = (g, txt) => { const r = document.createElement('div'); r.className = 'fz-arr-l'; r.innerHTML = txt; return r; };
    pop.append(ligne(null, `<b class="fz-arr-t">${d.titre}</b>`));
    if (d.arrivee) pop.append(ligne(null, `<span class="fz-arr-h">Arrivée</span> ${d.arrivee} <span class="fz-arr-r">(trajet ${d.trajet})</span>`));
    pop.append(ligne(null, `<span class="fz-arr-h">${d.depart}</span> <span class="fz-arr-r">${arrFormat(d.ref)}</span>`));
    d.groupes.forEach(g => {
      const r = ligne(g, `<b>${g.hh}</b> <span class="${g.signe > 0 ? 'up' : g.signe < 0 ? 'down' : ''}">${g.delta == null ? '?' : (g.signe > 0 ? '+' : '−') + arrFormat(g.delta)}</span>${g.n > 1 ? ` <i>×${g.n}</i>` : ''} <span class="fz-arr-p">${arrEsc(arrPseudo(g.quoi))}</span><span class="fz-arr-r">→ ${arrFormat(g.apres)}</span>`);
      r.title = g.quoi; pop.append(r);
    });
    if (!d.groupes.length) pop.append(ligne(null, '<span class="fz-arr-r">Aucun mouvement</span>'));
    pop.append(ligne(null, `<span class="fz-arr-h">${d.fin}</span> <b>${arrFormat(d.valeur)}</b>`));
    pop.lastChild.classList.add('fz-arr-tot');
    document.body.append(pop);
    const r = td.getBoundingClientRect();
    pop.style.left = Math.max(4, Math.min(r.left + scrollX + r.width / 2 - pop.offsetWidth / 2, document.documentElement.clientWidth + scrollX - pop.offsetWidth - 4)) + 'px';
    pop.style.top = (r.bottom + scrollY + 4) + 'px';
    if (!arrPopup.ecoute) { // un clic ailleurs ou Échap ferme la fenêtre
      arrPopup.ecoute = true;
      document.addEventListener('click', e => { const p = document.getElementById('fz-arr-pop'); if (p && !p.contains(e.target)) p.remove(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') arrFermer(); });
    }
  }

  function splitTdcArrivee() {
    const t = document.getElementById('tabMembresAlliance');
    if (!t || !t.querySelector('td.fmz-mem-arr, td[data-fmz-trip]')) return;
    // En-tête : la colonne d'origine est remplacée par « Avant mon arrivée » / « Après mon arrivée »
    const head = t.rows[0];
    if (head && !head.querySelector('th.fz-arr-av')) {
      const src = [...head.cells].find(c => /arriv/i.test(c.textContent) && !c.classList.contains('fz-arr-col'));
      if (!src) return; // colonne « TDC arrivée » pas encore ajoutée par l'autre script : on réessaie à la seconde suivante
      const av = document.createElement('th'), ap = document.createElement('th');
      av.className = 'fz-arr-col fz-arr-av'; av.innerHTML = 'Avant<span class="fz-arr-long"><br>mon arrivée</span>';
      ap.className = 'fz-arr-col fz-arr-ap'; ap.innerHTML = 'Après<span class="fz-arr-long"><br>mon arrivée</span>';
      av.title = ap.title = 'Mouvements de terrain avant / après l’arrivée d’une attaque lancée maintenant (heure actuelle + temps de trajet)';
      src.classList.add('fz-arr-src'); src.after(av, ap);
    }
    const now = new Date();
    [...t.rows].forEach(tr => {
      // la case d'origine n'a la classe fmz-mem-arr que si le TDC bouge : sinon c'est la dernière case ajoutée par l'autre script
      let src = tr.querySelector('td.fmz-mem-arr');
      if (!src && head && head.querySelector('th.fz-arr-src') && tr.cells.length > 10 && tr.querySelector('td[data-fmz-trip]'))
        src = [...tr.cells].filter(c => !c.classList.contains('fz-arr-col')).pop();
      if (!src || src.tagName !== 'TD') return;
      src.classList.add('fz-arr-src');
      const av = arrCase(tr, 'fz-arr-av'), ap = arrCase(tr, 'fz-arr-ap');
      if (src.nextElementSibling !== av) src.after(av);
      if (av.nextElementSibling !== ap) av.after(ap);
      // Lecture de l'infobulle de l'autre script
      const lignes = (src.getAttribute('title') || '').split('\n');
      let actuel = null;
      const mvts = [];
      lignes.forEach(l => {
        const a = /TDC actuel\s*:\s*([\d\s  ]+)/i.exec(l);
        if (a) { actuel = arrNombre(a[1]); return; }
        if (/^TDC à l/i.test(l.trim())) return;
        const m = ARR_LIGNE.exec(l.trim());
        if (!m) return;
        let d = null, hh = '–';
        if (m[2]) {
          d = new Date(now); d.setHours(+m[2], +m[3], 0, 0);
          if (d < now - 30 * 60000) d.setDate(d.getDate() + 1); // heure déjà passée de plus de 30 min : c'est demain
          hh = (m[1] ? '~' : '') + m[2].padStart(2, '0') + ':' + m[3];
        }
        mvts.push({ d, hh, quoi: m[4], signe: m[5] === '+' ? 1 : m[5] ? -1 : 0, delta: m[6] ? arrNombre(m[6]) : null, apres: m[7] ? arrNombre(m[7]) : null, ligne: l.trim() });
      });
      if (actuel == null) actuel = arrNombre(src.textContent) || null;
      // total après chaque mouvement : celui de l'autre script, sinon le précédent ± la variation
      let cumul = actuel || 0;
      mvts.forEach(m => { cumul = m.apres != null ? m.apres : cumul + m.signe * (m.delta || 0); m.apres = cumul; });
      const trajet = arrTrajet(tr);
      /* v1.87 : pas de temps de trajet (ma propre ligne, position inconnue) : pas d'arrivée possible, les deux cases
         n'en font qu'une avec le TDC final et toutes les évolutions au clic */
      const fusion = trajet == null;
      if (av.colSpan !== (fusion ? 2 : 1)) av.colSpan = fusion ? 2 : 1;
      ap.classList.toggle('fz-arr-fus', fusion);
      if (fusion) {
        const fin = mvts.length ? mvts[mvts.length - 1].apres : actuel;
        arrRemplir(av, fin, actuel, mvts, mvts.length ? { titre: 'Toutes les évolutions', arrivee: null, depart: 'TDC actuel', ref: actuel, fin: 'TDC final', valeur: fin } : null);
        return;
      }
      const arrivee = new Date(now.getTime() + trajet * 60000);
      const avant = mvts.filter(m => !m.d || m.d <= arrivee), apres = mvts.filter(m => m.d && m.d > arrivee); // sans heure : compté avant
      // v1.88 : totaux refaits colonne par colonne (un mouvement sans heure, listé en dernier par l'autre script, compte avant
      // l'arrivée) ; une variation inconnue (« ? ») garde le total donné par l'autre script
      let c = actuel || 0;
      const cumuler = l => l.forEach(m => { c = m.delta == null ? (m.apres ?? c) : Math.max(0, c + m.signe * m.delta); m.apres = c; });
      cumuler(avant);
      const tdcArrivee = c;
      cumuler(apres);
      const tdcFin = c;
      const base = { arrivee: arrHeure(arrivee), trajet: Math.floor(trajet / 60) + 'h' + String(Math.round(trajet % 60)).padStart(2, '0') };
      arrRemplir(av, tdcArrivee, actuel, avant, { ...base, titre: 'Avant mon arrivée', depart: 'TDC actuel', ref: actuel, fin: 'TDC à mon arrivée', valeur: tdcArrivee });
      arrRemplir(ap, apres.length ? tdcFin : null, tdcArrivee, apres,
        apres.length ? { ...base, titre: 'Après mon arrivée', depart: 'TDC à mon arrivée', ref: tdcArrivee, fin: 'TDC final', valeur: tdcFin } : null);
    });
  }
