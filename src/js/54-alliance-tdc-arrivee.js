  // ---------- Page Membres (alliance) : « TDC à l'arrivée » coupée en deux colonnes ----------
  /* v1.86 : la colonne « TDC à l'arrivée » vient d'un autre script (fmz-moderne, td.fmz-mem-arr). Son infobulle liste
     les mouvements de terrain à venir, un par ligne (en-tête « TDC arrivée », ajoutée en fin de ligne) :
       « TDC actuel : 239 051 »
       « 18:25 · Flood reçu de X [ … ] : −137 731 → 101 320 »
       « TDC à l’arrivée : 101 320 »
     On calcule l'heure à laquelle arriverait une attaque lancée maintenant (heure actuelle + temps de trajet de la ligne)
     et on range chaque mouvement dans « Avant mon arrivée » ou « Après mon arrivée ». La case d'origine est seulement
     cachée (l'autre script continue de la lire et de la remplir) ; recalcul chaque seconde avec fixMembers(). */
  const ARR_LIGNE = /^(\d{1,2}):(\d{2})\s*·\s*(.*?)\s*:\s*([+\-−])\s*([\d\s  ]+?)\s*→\s*([\d\s  ]+)\s*$/;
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

  // Contenu d'une colonne : TDC atteint (en grand), puis chaque mouvement « 18:25 −137 731 » en petit (détail complet en infobulle)
  function arrRemplir(td, valeur, ref, mvts, titre) {
    const sens = valeur > ref ? 'up' : valeur < ref ? 'down' : '';
    // mouvements identiques à la même minute (4 retours de chasse à 18:45…) regroupés : « 18:45 +18 201 ×4 »
    const groupes = [];
    mvts.forEach(m => {
      const g = groupes[groupes.length - 1];
      if (g && g.hh === m.hh && g.signe === m.signe && g.delta === m.delta) g.n++; else groupes.push({ ...m, n: 1 });
    });
    const html = (valeur == null ? '<span class="fz-arr-val">–</span>'
      : `<span class="fz-arr-val ${sens}">${arrFormat(valeur)}</span>`)
      + groupes.map(m => `<span class="fz-arr-mvt ${m.signe > 0 ? 'up' : 'down'}"><b>${m.hh}</b> ${m.signe > 0 ? '+' : '−'}${arrFormat(m.delta)}${m.n > 1 ? ` <i>×${m.n}</i>` : ''}</span>`).join('');
    if (td.innerHTML !== html) td.innerHTML = html;
    if (td.title !== titre) td.title = titre;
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
      av.className = 'fz-arr-col fz-arr-av'; av.innerHTML = 'Avant<br>mon arrivée';
      ap.className = 'fz-arr-col fz-arr-ap'; ap.innerHTML = 'Après<br>mon arrivée';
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
        const m = ARR_LIGNE.exec(l.trim());
        if (!m) return;
        const d = new Date(now); d.setHours(+m[1], +m[2], 0, 0);
        if (d < now - 30 * 60000) d.setDate(d.getDate() + 1); // heure déjà passée de plus de 30 min : c'est demain
        mvts.push({ d, hh: m[1].padStart(2, '0') + ':' + m[2], quoi: m[3], signe: m[4] === '+' ? 1 : -1, delta: arrNombre(m[5]), apres: arrNombre(m[6]), ligne: l.trim() });
      });
      if (actuel == null) actuel = arrNombre(src.textContent) || null;
      const trajet = arrTrajet(tr);
      if (trajet == null) { // pas de temps de trajet (ma propre ligne) : pas d'arrivée possible
        arrRemplir(av, null, 0, [], 'Pas de temps de trajet');
        arrRemplir(ap, null, 0, [], 'Pas de temps de trajet');
        return;
      }
      const arrivee = new Date(now.getTime() + trajet * 60000);
      const avant = mvts.filter(m => m.d <= arrivee), apres = mvts.filter(m => m.d > arrivee);
      const tdcArrivee = avant.length ? avant[avant.length - 1].apres : actuel;
      const tdcFin = apres.length ? apres[apres.length - 1].apres : tdcArrivee;
      const ent = `Arrivée d’une attaque lancée maintenant : ${arrHeure(arrivee)}`;
      arrRemplir(av, tdcArrivee, actuel, avant,
        `${ent}\nTDC actuel : ${arrFormat(actuel)}\n` + (avant.length ? avant.map(m => m.ligne).join('\n') : 'Aucun mouvement avant l’arrivée') + `\nTDC à mon arrivée : ${arrFormat(tdcArrivee)}`);
      arrRemplir(ap, apres.length ? tdcFin : null, tdcArrivee, apres,
        `${ent}\nTDC à mon arrivée : ${arrFormat(tdcArrivee)}\n` + (apres.length ? apres.map(m => m.ligne).join('\n') + `\nTDC final : ${arrFormat(tdcFin)}` : 'Aucun mouvement après l’arrivée'));
    });
  }
