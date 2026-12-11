  // ---------- v1.79 : Construction / Laboratoire sur téléphone — cartes « photo à gauche » et fiche détaillée ----------
  // Sous 61em seulement (rien n'est créé sur ordinateur) :
  //  • chaque ligne tr.ligneAmelioration devient une carte (CSS mobile/cartes-construction.css) : grande photo à gauche
  //    avec le nom et le niveau, à droite un résumé (temps, coûts abrégés, attente avant d'avoir les ressources) et le
  //    bouton Construire / Rechercher d'origine (déplacé par enhanceBuildButtons). Le texte d'origine reste dans la page.
  //  • toucher la carte ouvre une fiche en portrait (#fz-fiche) : effets, requis, coûts et temps des 3 niveaux suivants,
  //    simulation du niveau d'Architecture (Salle d'analyse au Laboratoire) et bouton qui relaie le clic du joueur vers
  //    le lien d'origine du jeu (aucune action automatique).
  // Les niveaux +2 / +3 sont estimés : coûts ×2 par niveau, temps ×1,6 (bâtiments) ou ×1,7 (recherches) par niveau,
  // relevés sur les valeurs du jeu ; simulation : −10 % de temps par niveau d'Architecture / Salle d'analyse (×0,9).
  // Sur téléphone, la largeur de 550 px imposée par le jeu est remplacée par la largeur de l'écran (voir cartesMobiles).
  // Le niveau d'Architecture (lu au Laboratoire) et de la Salle d'analyse (lue en Construction) est gardé dans
  // localStorage.fzNivSimu ; s'il manque ou date de plus d'une heure, la page voisine est lue en GET.
  // (déclarations de fonction : remontées dans la portée commune, appelée depuis onReady dans 42-demarrage.js)
  const FZ_MQ_CARTES = window.matchMedia('screen and (max-width: 61em)');
  const FZ_LABO = /laboratoire/i.test(location.pathname);
  // clics qui gardent leur rôle (liens, boutons, champs, valeurs cliquables et curseur du jeu) : pas de fiche
  const FZ_FICHE_IGNORE = 'a, button, input, select, textarea, label, .cliquable3, .cliquable, .slider, .ui-slider, [onclick]';
  const FZ_ICO = {
    temps: '<svg viewBox="0 0 24 24"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/></svg>',
    mat: '<svg viewBox="0 0 24 24"><path d="M3 15l9-5 9 5-9 5z"/><path d="M3 10l9-5 9 5"/></svg>',
    nour: '<svg viewBox="0 0 24 24"><path d="M12 7c-4-3-8 0-8 5s3 9 6 9c1 0 1.5-.5 2-.5s1 .5 2 .5c3 0 6-4 6-9s-4-8-8-5z"/><path d="M12 7c0-2 1-4 3-4"/></svg>',
    ouv: '<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><ellipse cx="12" cy="12" rx="2.5" ry="3"/><ellipse cx="12" cy="18.5" rx="3" ry="3"/><path d="M9 11L4 8M15 11l5-3M9 13l-5 2M15 13l5 2"/></svg>',
    att: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    stock: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/></svg>' // v1.83 : entrepôt
  };
  const fzSec = (t) => { let s = 0; for (const m of String(t).matchAll(/(\d+)\s*([JjHhms])/g)) s += +m[1] * ({ j: 86400, h: 3600, m: 60, s: 1 })[m[2].toLowerCase()]; return s; };
  const fzDuree = (s, sec) => {
    s = Math.round(s); const j = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), r = s % 60, p = [];
    if (j) p.push(j + 'J'); if (h || j) p.push(h + 'H'); if (!j && (m || h || !r)) p.push(m + 'm'); if (!j && !h && (sec || !m)) p.push(r + 's');
    return p.join(' ');
  };
  const fzNb = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const fzCourt = (n) => n >= 1e9 ? (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace('.', ',') + ' G' : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.', ',') + ' M' : n >= 1e4 ? Math.round(n / 1e3) + ' k' : fzNb(n);
  const fzQuand = (s) => {
    const d = new Date(Date.now() + s * 1000), pad = (x) => String(x).padStart(2, '0');
    const jour = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const k = Math.round((jour(d) - jour(new Date())) / 864e5), hm = pad(d.getHours()) + 'h' + pad(d.getMinutes());
    return k === 0 ? "aujourd'hui " + hm : k === 1 ? 'demain ' + hm : 'le ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' à ' + hm;
  };

  // Lecture d'une ligne du jeu (bâtiment ou recherche)
  function fzLireLigne(tr) {
    const cout = tr.querySelector('td.cout_amelioration'), photo = tr.querySelector('.photo_batiment, .photo_recherche');
    const nv = ((tr.querySelector('span.niveau_amelioration') || {}).textContent || '').match(/niveau\s*(\d+)(?:\s*-+>\s*(\d+))?/i);
    const val = (cls) => {
      const el = cout && cout.querySelector('.' + cls); if (!el) return null;
      const n = +el.textContent.replace(/\D/g, '');
      return { n, rouge: el.classList.contains('rouge') || /c5130f|197,\s*19,\s*15/i.test(el.getAttribute('style') || '') };
    };
    const tps = cout && cout.querySelector('.temps');
    let att = '';
    const horloge = cout && cout.querySelector('img[src*="horloge."]'), ligneH = horloge && horloge.closest('tr');
    if (ligneH && ligneH.cells[1]) att = [...ligneH.cells[1].childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join(' ').split('→')[0].trim();
    const wrap = tr.querySelector('.fz-build-wrap'), lien = wrap && wrap.querySelector('a.fz-build-btn');
    const desc = tr.querySelector('[id^="descriptionComplete"]');
    const l = {
      tr, photo, nom: ((tr.querySelector('h2') || {}).textContent || '').trim(),
      niv: nv ? +nv[1] : 0, vers: nv && nv[2] ? +nv[2] : 0,
      t: tps ? fzSec(tps.textContent) : 0, mat: val('materiaux'), nour: val('nourriture'), ouv: val('ouvriere'),
      att: /\d/.test(att) ? att : '', lien, tip: wrap ? wrap.dataset.tip || '' : '',
      requisManquant: !!(desc && desc.querySelector('a.verificationNonOK')), desc
    };
    l.manque = !!l.att || [l.mat, l.nour, l.ouv].some((v) => v && v.rouge);
    l.raison = l.vers ? 'En cours' : l.lien ? '' : l.requisManquant ? 'Requis manquant' : l.manque || /insuffisant/i.test(l.tip) ? 'Ressources insuffisantes' : 'Indisponible';
    return l;
  }

  // Niveaux d'Architecture / de Salle d'analyse, pour la simulation
  const FZ_SIMU = FZ_LABO ? { cle: 'analyse', nom: "Salle d'analyse", page: '/construction.php', re: /salle d.analyse/i }
    : { cle: 'architecture', nom: 'Architecture', page: '/laboratoire.php', re: /^architecture$/i };
  // v1.80 : aussi les niveaux utiles à la page Reine (temps de ponte, bonus de vie du Dôme et de la Loge)
  const FZ_NIV_NOMS = [[/^architecture$/i, 'architecture'], [/salle d.analyse/i, 'analyse'], [/^couveuse/i, 'couveuse'], [/^solarium/i, 'solarium'],
    [/^technique de ponte/i, 'ponte'], [/^d[oô]me/i, 'dome'], [/^loge/i, 'loge'],
    [/^[ée]table [àa] pucerons/i, 'pucerons']]; // v2.18 : Étable à pucerons (capacité des convois, Reine du standard)
  const fzNivLire = () => { try { return JSON.parse(localStorage.getItem('fzNivSimu') || '{}'); } catch (e) { return {}; } };
  const fzNivNoter = (doc) => {
    const o = fzNivLire();
    doc.querySelectorAll('tr.ligneAmelioration').forEach((tr) => {
      const nom = ((tr.querySelector('h2') || {}).textContent || '').trim();
      const cle = (FZ_NIV_NOMS.find(([re]) => re.test(nom)) || [])[1]; if (!cle) return;
      const m = ((tr.querySelector('span.niveau_amelioration') || {}).textContent || '').match(/niveau\s*(\d+)(?:\s*-+>\s*(\d+))?/i);
      if (m) o[cle] = { niv: +m[1], vers: m[2] ? +m[2] : 0, t: Date.now() };
    });
    try { localStorage.setItem('fzNivSimu', JSON.stringify(o)); } catch (e) { /* stockage indisponible */ }
    return o;
  };
  let fzNivEnCours = null;
  const fzNivSimu = () => {
    const o = fzNivLire()[FZ_SIMU.cle];
    if (o && Date.now() - o.t < 3600e3) return Promise.resolve(o);
    if (FZ_SANS_LECTURE) return Promise.resolve(o || null); // v2.18 : standard, dernier relevé noté quand le joueur a ouvert la page
    if (!fzNivEnCours) fzNivEnCours = fetch(FZ_SIMU.page, { credentials: 'same-origin' }).then((r) => r.text())
      .then((h) => fzNivNoter(new DOMParser().parseFromString(h, 'text/html'))[FZ_SIMU.cle] || o || null).catch(() => o || null);
    return fzNivEnCours;
  };

  // Sur téléphone, le jeu impose <meta viewport width=550> : rendu à la vraie largeur de l'écran (pages à cartes seulement)
  function fzViewportEcran() {
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp && /width=\d/.test(vp.content)) vp.content = 'width=device-width, initial-scale=1';
  }
  // Cartes : classe + résumé (mis à jour à chaque passage, l'attente change)
  function cartesMobiles() {
    if (!fzCartesInit) {
      fzCartesInit = true; fzNivNoter(document);
      // Sur téléphone, le jeu impose <meta viewport width=550> : la page entière est réduite (~×0,7) et tout paraît petit.
      // Les cartes sont prévues pour la vraie largeur de l'écran : on rend au navigateur sa largeur naturelle sur ces deux pages.
      fzViewportEcran();
    }
    document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
      if (!tr.querySelector('.photo_batiment, .photo_recherche')) return;
      // v1.81 : la fiche s'ouvre aussi sur ordinateur (clic sur la case), où la mise en page d'origine est gardée
      if (!tr.dataset.fzFiche) {
        tr.dataset.fzFiche = '1';
        tr.addEventListener('click', (e) => { if (!e.target.closest(FZ_FICHE_IGNORE) && !String(getSelection()).trim()) ficheOuvrir(tr); });
      }
      if (!FZ_MQ_CARTES.matches) return;
      const l = fzLireLigne(tr), td = tr.querySelector('td.desciption_amelioration'); if (!td) return;
      tr.classList.add('fz-carte');
      let box = td.querySelector(':scope > .fz-carte-infos');
      if (!box) { box = document.createElement('div'); box.className = 'fz-carte-infos'; td.appendChild(box); }
      const ligne = (cls, html) => `<span class="fz-ci fz-ci-${cls}">${FZ_ICO[cls]}<span>${html}</span></span>`;
      const cout = (cls, v) => v && (v.n || cls !== 'ouv') ? ligne(cls, `<span${v.rouge ? ' class="fz-rouge"' : ''}>${fzCourt(v.n)}</span>`) : '';
      let h = (l.t ? ligne('temps', fzDuree(l.t)) : '') + cout('mat', l.mat) + cout('nour', l.nour) + cout('ouv', l.ouv);
      if (l.att && !l.vers) h += ligne('att', `dans ${l.att}`);
      // v1.83 : entrepôts de nourriture et de matériaux — capacité actuelle (lue dans la description, masquée sur la carte)
      const cap = /^entrep[oô]t de (nourriture|mat)/i.test(l.nom) && l.desc && l.desc.textContent.match(/capacit[ée] actuelle\s*:\s*([\d\s\u00a0.]+)/i);
      if (cap) h += ligne('stock', `<span class="fz-ci-cap-${/nourr/i.test(l.nom) ? 'nour' : 'mat'}">${fzCourt(+cap[1].replace(/\D/g, ''))}</span> <small>capacité</small>`);
      if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
      const off = tr.querySelector('.fz-build-wrap.fz-off > .fz-build-btn'); if (off && off.dataset.raison !== l.raison) off.dataset.raison = l.raison;
    });
  }
  let fzCartesInit = false;

  // v1.80 : cadre de la fiche (créé une fois), partagé avec la page Reine (52-mobile-reine.js)
  function ficheCadre() {
    const centre = document.getElementById('centre'); if (!centre) return null;
    let voile = document.getElementById('fz-fiche-voile'), f = document.getElementById('fz-fiche');
    if (!f) {
      voile = document.createElement('div'); voile.id = 'fz-fiche-voile';
      f = document.createElement('section'); f.id = 'fz-fiche'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true');
      f.innerHTML = '<div class="fz-fiche-poignee"></div><button type="button" class="fz-fiche-fermer" aria-label="Fermer">✕</button><div class="fz-fiche-corps"></div><div class="fz-fiche-pied"></div>';
      centre.append(voile, f);
      voile.addEventListener('click', () => ficheFermer());
      f.querySelector('.fz-fiche-fermer').addEventListener('click', () => ficheFermer());
      // glisser la poignée vers le bas pour fermer
      const p = f.querySelector('.fz-fiche-poignee'); let y0 = null;
      p.addEventListener('pointerdown', (e) => { y0 = e.clientY; f.style.transition = 'none'; p.setPointerCapture(e.pointerId); });
      p.addEventListener('pointermove', (e) => { if (y0 !== null) f.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
      const lacher = (e) => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; f.style.transition = ''; f.style.transform = ''; if (dy > 90) ficheFermer(); };
      p.addEventListener('pointerup', lacher); p.addEventListener('pointercancel', lacher);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && f.classList.contains('fz-ouvert')) ficheFermer(); });
      // bouton « retour » du téléphone : ferme la fiche au lieu de quitter la page
      window.addEventListener('popstate', () => { if (f.classList.contains('fz-ouvert')) ficheFermer(true); });
    }
    return f;
  }
  // v1.80 : montre la fiche (le bouton « retour » du téléphone la refermera)
  function ficheMontrer(f) {
    const voile = document.getElementById('fz-fiche-voile');
    f.querySelector('.fz-fiche-corps').scrollTop = 0;
    if (!f.classList.contains('fz-ouvert')) { try { history.pushState({ fzFiche: 1 }, ''); } catch (e) { /* historique indisponible */ } }
    requestAnimationFrame(() => { voile.classList.add('fz-ouvert'); f.classList.add('fz-ouvert'); document.documentElement.classList.add('fz-fiche-ouverte'); });
  }
  // Fiche détaillée (portrait), dans #centre pour reprendre les styles des boutons, vignettes et rubans
  let fzFicheTimer = 0;
  function ficheOuvrir(tr) {
    const l = fzLireLigne(tr), f = ficheCadre(); if (!f) return;
    f.classList.toggle('fz-fiche-labo', FZ_LABO); f.classList.remove('fz-fiche-reine');
    const base = l.vers || l.niv;
    const photo = l.photo ? getComputedStyle(l.photo).backgroundImage : 'none';
    const corps = f.querySelector('.fz-fiche-corps');
    corps.innerHTML = `<div class="fz-fiche-photo"></div>
      <div class="fz-fiche-titre"><h3></h3><p></p></div>
      <div class="fz-fiche-sec fz-fiche-effets"><h4>Effets</h4><ul></ul></div>
      <div class="fz-fiche-sec"><h4>Prochains niveaux</h4><table class="fz-fiche-niv"></table>
        <p class="fz-fiche-note">≈ estimé (coûts ×2 et temps ×${FZ_LABO ? '1,7' : '1,6'} par niveau). En vert : temps avec la simulation ci-dessous.</p></div>
      <div class="fz-fiche-sec"><h4>Simuler ${FZ_SIMU.nom}</h4>
        <div class="fz-fiche-simu"><button type="button" class="fz-fiche-pas fz-fiche-moins" aria-label="Un niveau de moins">−</button>
          <div class="fz-fiche-simu-val"><b>…</b><small></small></div>
          <button type="button" class="fz-fiche-pas fz-fiche-plus" aria-label="Un niveau de plus">+</button></div>
        <div class="fz-fiche-simu-res"></div></div>`;
    const ph = corps.querySelector('.fz-fiche-photo'); ph.style.backgroundImage = photo;
    const lv = tr.querySelector('.fz-lvls'); if (lv) ph.appendChild(lv.cloneNode(true));
    const fx = tr.querySelector('.fz-chantier-fx'), fl = tr.querySelector('.fz-chantier-file');
    if (fx) ph.appendChild(fx.cloneNode(true)); if (fl) ph.appendChild(fl.cloneNode(true));
    corps.querySelector('h3').textContent = l.nom;
    const sous = corps.querySelector('.fz-fiche-titre p');
    sous.innerHTML = l.vers ? `En cours vers le niveau <b>${l.vers}</b>` : `Niveau actuel <b>${l.niv}</b>`;
    // effets (lignes mises en forme par batimentsEffets) et requis
    const ul = corps.querySelector('.fz-fiche-effets ul');
    (l.desc ? [...l.desc.querySelectorAll('.fz-effet')] : []).forEach((e) => { const li = document.createElement('li'); li.className = 'fz-effet'; li.append(...[...e.childNodes].map((n) => n.cloneNode(true))); ul.appendChild(li); });
    const req = l.desc ? [...l.desc.querySelectorAll('a.cliquable3')] : [];
    if (req.length) { const li = document.createElement('li'); li.className = 'fz-fiche-requis'; li.append('Requis : '); req.forEach((a, i) => { const s = document.createElement('span'); s.className = a.classList.contains('verificationNonOK') ? 'fz-rouge' : 'fz-ok'; s.textContent = a.textContent.trim(); if (i) li.append(', '); li.append(s); }); ul.appendChild(li); }
    if (!ul.children.length) corps.querySelector('.fz-fiche-effets').remove();
    // pied : bouton relais du lien d'origine
    const pied = f.querySelector('.fz-fiche-pied');
    const label = FZ_LABO ? 'Rechercher' : 'Construire';
    pied.innerHTML = '<div class="fz-build-wrap"></div><p></p>';
    const bw = pied.firstChild;
    if (l.lien) {
      const a = document.createElement('a'); a.href = l.lien.getAttribute('href') || '#';
      a.className = 'fz-build-btn' + (FZ_LABO ? ' fz-research' : ''); a.textContent = `${label} · niveau ${base + 1}`;
      a.addEventListener('click', (e) => { e.preventDefault(); l.lien.click(); }); // relais du clic du joueur vers le lien du jeu
      if (FZ_LABO) bw.classList.add('fz-research-wrap'); bw.appendChild(a);
    } else {
      const s = document.createElement('span'); s.className = 'fz-build-btn fz-disabled'; s.textContent = l.raison; bw.classList.add('fz-off'); bw.appendChild(s);
    }
    pied.lastChild.textContent = l.vers ? 'Déjà dans la file de ' + (FZ_LABO ? 'recherche' : 'construction')
      : l.att ? `Ressources réunies dans ${l.att}, ${fzQuand(fzSec(l.att))}`
      : l.lien ? `Durée ${fzDuree(l.t, true)}, fin ${fzQuand(l.t)}`
      : l.requisManquant ? 'Un bâtiment ou une recherche requis manque'
      : l.manque || /insuffisant/i.test(l.tip) ? 'Ressources insuffisantes pour le moment' : 'Indisponible pour le moment (file pleine ?)';
    // niveaux suivants + simulation
    const fT = FZ_LABO ? 1.7 : 1.6, doubleOk = !(!FZ_LABO && /champignonni/i.test(l.nom));
    let ref = null, simu = null;
    const rendre = () => {
      const fac = ref === null ? 1 : Math.pow(0.9, simu - ref.niv);
      const cols = [['ouv', 'Ouv.'], ['nour', 'Nourr.'], ['mat', 'Matériaux']].filter(([k]) => l[k] && (k !== 'ouv' || l[k].n));
      let h = '<tr><th>Niveau</th>' + cols.map(([, t]) => `<th>${t}</th>`).join('') + '<th>Temps</th></tr>';
      for (let k = 1; k <= 3; k++) {
        const est = k > 1 ? '<i>≈</i>' : '', tk = l.t * Math.pow(fT, k - 1);
        h += `<tr${k === 1 ? ' class="fz-prochain"' : ''}><td>${base + k}</td>` + cols.map(([c]) => `<td>${k > 1 && !doubleOk ? '?' : fzCourt(l[c].n * Math.pow(2, k - 1)) + est}</td>`).join('')
          + `<td>${fzDuree(tk)}${est}${fac !== 1 ? `<span class="fz-fiche-sim">${fzDuree(tk * fac)}</span>` : ''}</td></tr>`;
      }
      corps.querySelector('.fz-fiche-niv').innerHTML = h;
      const v = corps.querySelector('.fz-fiche-simu-val'), res = corps.querySelector('.fz-fiche-simu-res');
      corps.querySelector('.fz-fiche-moins').disabled = ref === null || simu <= ref.niv;
      corps.querySelector('.fz-fiche-plus').disabled = ref === null || simu >= ref.niv + 10;
      if (ref === null) { v.querySelector('b').textContent = '?'; v.querySelector('small').textContent = 'niveau inconnu'; res.textContent = ''; return; }
      v.querySelector('b').textContent = 'Niv. ' + simu;
      v.querySelector('small').textContent = simu === ref.niv ? 'votre niveau actuel' : simu === ref.vers ? 'à la fin de la recherche en cours' : `+${simu - ref.niv} niveau${simu - ref.niv > 1 ? 'x' : ''}`;
      res.innerHTML = fac === 1 ? `<span>Niveau ${base + 1} : ${fzDuree(l.t, true)}</span><span>Touchez +</span>`
        : `<span>Niveau ${base + 1} : <b>${fzDuree(l.t * fac, true)}</b></span><span>gain <b>−${fzDuree(l.t * (1 - fac))}</b></span>`;
    };
    corps.querySelector('.fz-fiche-moins').addEventListener('click', () => { simu--; rendre(); });
    corps.querySelector('.fz-fiche-plus').addEventListener('click', () => { simu++; rendre(); });
    rendre();
    fzNivSimu().then((o) => { if (o && f.dataset.ligne === l.nom) { ref = o; simu = o.vers || o.niv; rendre(); } });
    f.dataset.ligne = l.nom;
    // le temps restant du chantier suit celui de la carte
    clearInterval(fzFicheTimer);
    fzFicheTimer = setInterval(() => { const a = tr.querySelector('.fz-chantier-etiq b'), b = ph.querySelector('.fz-chantier-etiq b'); if (a && b && a.textContent !== b.textContent) b.textContent = a.textContent; }, 1000);
    ficheMontrer(f);
  }
  function ficheFermer(parRetour) {
    const f = document.getElementById('fz-fiche'), v = document.getElementById('fz-fiche-voile'); if (!f || !f.classList.contains('fz-ouvert')) return;
    f.classList.remove('fz-ouvert'); if (v) v.classList.remove('fz-ouvert'); document.documentElement.classList.remove('fz-fiche-ouverte');
    clearInterval(fzFicheTimer);
    if (!parRetour && history.state && history.state.fzFiche) history.back();
  }
