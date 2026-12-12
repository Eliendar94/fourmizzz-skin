  // ---------- v1.80 : Reine sur téléphone — cartes « photo à gauche » et fiche de l'unité ----------
  // Même principe que Construction / Laboratoire (51-mobile-cartes.js), sous 61em seulement :
  //  • chaque unité devient une carte : grande photo à gauche (nom en vert si débloquée, en rouge sinon, vignette d'armée),
  //    à droite le formulaire de ponte d'origine (curseur, nombre, durée, nourriture, destination) et le bouton « Pondre »,
  //    ou, pour une unité verrouillée, ses prérequis (vert atteint, orange à atteindre). Statistiques, description et
  //    bouton « Info » sont masqués (ils restent dans la page).
  //  • toucher la carte ouvre la fiche : prérequis, ponte sur 24 h au TDP actuel, TDP+1 et TDP+2
  //    (TDP = Temps de ponte = Couveuse + Solarium + Technique de ponte ; formule du simulateur de ponte du jeu :
  //    temps par unité = temps de base × 0,9^TDP), statistiques sans / avec bonus (dont la vie au Dôme et en Loge),
  //    rendement par nourriture et armée (totale avec le Compte +, sinon garnisons lues sur la page Armée).
  //  • le bouton « Pondre » de la fiche relaie le clic du joueur vers le bouton de ponte d'origine (aucune action automatique).
  // Niveaux lus en GET (construction.php, laboratoire.php, Armee.php) et gardés une heure dans localStorage.fzNivSimu.
  // (déclarations de fonction : remontées dans la portée commune, appelée depuis onReady dans 42-demarrage.js)
  const FZ_ICO_CADENAS = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const fzDec = (v, n) => (n === undefined ? String(+(+v).toFixed(2)) : (+v).toFixed(n)).replace('.', ',');
  const fzNum = (t) => parseFloat(String(t || '').replace(/\s/g, '').replace(',', '.')) || 0;

  // Lecture d'une ligne d'unité du jeu
  function fzLireUnite(tr) {
    const nom = ((tr.querySelector('td.desciption_amelioration h2') || {}).textContent || '').trim();
    const type = ((tr.querySelector('input[name="typeUnite"]') || {}).value || '');
    const ouv = /^ouvri/i.test(nom), pondre = tr.querySelector('td.td_icone_ponte input[type=image], .icone_ponte input[type=image]');
    const tps = tr.querySelector('span[id^="cout_temps"]'), nour = tr.querySelector('span[id^="cout_nourriture"]');
    const nb = tr.querySelector('span[id^="cout_nombre"]');
    const init = tr.querySelector('span[id^="armee_initial"]'), armee = tr.querySelector('span[id^="cout_armee"]');
    const tabs = [...tr.querySelectorAll('td.icones_unite table.tab_stat')];
    const stats = (t) => t ? [t.querySelector('td.vie'), ...t.querySelectorAll('td.degat_defense')].map((x) => fzNum(x && x.textContent)) : null;
    const titre = (re) => { const x = tabs[1] && [...tabs[1].querySelectorAll('tr[title]')].map((r) => r.title).join(' ').match(re); return x ? +x[1] : null; };
    const desc = tr.querySelector('[id^="descriptionComplete"]');
    const req = desc ? [...desc.querySelectorAll('a.cliquable3')].map((a) => ({ txt: a.textContent.trim(), ok: !a.classList.contains('verificationNonOK') })) : [];
    const n = nb ? fzNum(nb.textContent) : 1;
    return {
      tr, nom, type, ouv, pondre, ok: !!pondre, req,
      // temps et nourriture affichés pour le nombre choisi : valeurs d'une unité tant que le nombre vaut 1
      t: tps && n === 1 ? fzNum(tps.textContent) : 0, nour: nour && n === 1 ? fzNum(nour.textContent) : 0,
      armee: init ? fzNum(init.textContent) : armee ? fzNum(armee.textContent) : null,
      compteplus: !!init,
      base: stats(tabs[0]), bonus: stats(tabs[1]),
      bouclier: titre(/bouclier\D*(\d+)/i), armes: titre(/armes\D*(\d+)/i)
    };
  }
  // v1.83 : case « Quantité » vide par défaut, avec un exemple grisé (ex. 100K, 100000) qui s'efface quand on écrit.
  // Ce que le joueur tape est recopié dans le champ « nombre » du jeu, qui recalcule lui-même durée et nourriture
  // (son gestionnaire keyup), sans rien envoyer. « 100K », « 0,1M », « 100 000 » sont convertis en nombre entier ;
  // case vidée = retour à 1 unité, comme à l'ouverture de la page.
  const fzQteTexte = (t) => {
    const s = String(t).replace(/\s/g, '').replace(',', '.'), m = s.match(/^(\d+(?:\.\d+)?)([kmg]?)$/i);
    return m ? String(Math.round(+m[1] * ({ k: 1e3, m: 1e6, g: 1e9 }[m[2].toLowerCase()] || 1))) : s.toLowerCase();
  };
  function fzCaseQte(tr, cls, apres) {
    const champ = tr.querySelector('input[id^="input_cout_nombre"]'); if (!champ) return null;
    const q = document.createElement('label'); q.className = cls;
    q.innerHTML = '<span>Quantité</span><input type="text" autocomplete="off" enterkeyhint="done" placeholder="ex. 100K, 100000">';
    // reprend ce que le joueur a déjà tapé dans l'autre case (carte ↔ fiche), sinon vide
    const inp = q.querySelector('input'), autre = tr.querySelector('.fz-carte-qte input');
    inp.value = autre ? autre.value : '';
    inp.addEventListener('input', () => {
      champ.value = inp.value.trim() ? fzQteTexte(inp.value) : '1';
      champ.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
      if (apres) apres(inp);
    });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } }); // Entrée ne lance pas la ponte
    return q;
  }
  // temps de la 1re unité affiché quand le nombre vaut 1 (relu une fois, avant que le joueur ne change le nombre)
  const fzUniteT = new WeakMap();

  // Niveaux nécessaires (Couveuse, Solarium, Dôme, Loge : construction.php ; Technique de ponte : laboratoire.php)
  // v2.18 : sans lecture en arrière-plan (FZ_SANS_LECTURE, variante standard), seulement ce qui a été noté quand le joueur
  // a ouvert ces pages (fzNivNoter, 51-mobile-cartes.js).
  const fzNivPages = {};
  function fzNivReine() {
    const o = fzNivLire(), frais = (k) => o[k] && Date.now() - o[k].t < 3600e3;
    if (FZ_SANS_LECTURE) return Promise.resolve(o);
    const pages = [];
    if (!['couveuse', 'solarium', 'dome', 'loge'].every(frais)) pages.push('/construction.php');
    if (!frais('ponte')) pages.push('/laboratoire.php');
    return Promise.all(pages.map((p) => fzNivPages[p] || (fzNivPages[p] = fetch(p, { credentials: 'same-origin' }).then((r) => r.text())
      .then((h) => { fzNivNoter(new DOMParser().parseFromString(h, 'text/html')); }).catch(() => null)))).then(() => fzNivLire());
  }
  // Garnisons de la page Armée : { g: { unite1: { 1: TdC, 2: Dôme, 3: Loge } }, dome, loge } (+ niveaux Dôme / Loge)
  function fzGarnisonsDe(d) {
    const g = {};
    d.querySelectorAll('[onclick*="remplirFormulaire"]').forEach((el) => {
      const m = el.getAttribute('onclick').match(/remplirFormulaire\((\d+)\s*,\s*'(unite\d+)'\s*,\s*(\d)/); if (!m) return;
      const u = g[m[2]] || (g[m[2]] = {}); u[m[3]] = (u[m[3]] || 0) + +m[1];
    });
    const niv = (re) => { const el = [...d.querySelectorAll('[title]')].find((x) => re.test(x.title)); const m = el && el.title.match(/niveau\s*(\d+)/i); return m ? +m[1] : null; };
    return { g, dome: niv(/^d[oô]me/i), loge: niv(/^loge/i) };
  }
  // v2.18 : noté quand le joueur ouvre lui-même la page Armée (localStorage.fzGarnisons, avec l'heure du relevé)
  function fzGarnisonsNoter() {
    if (!/armee\.php/i.test(location.pathname)) return;
    const o = fzGarnisonsDe(document); if (!document.querySelector('[onclick*="remplirFormulaire"]')) return;
    try { localStorage.fzGarnisons = JSON.stringify({ ...o, t: Date.now() }); } catch (e) { /* stockage plein */ }
  }
  // Page Armée lue en GET une fois par page (Futuriste) ; v2.18 : dernier relevé noté seulement (variante standard)
  let fzGarnisons = null;
  function fzLireGarnisons() {
    if (FZ_SANS_LECTURE) { try { return Promise.resolve(JSON.parse(localStorage.fzGarnisons || 'null')); } catch (e) { return Promise.resolve(null); } }
    if (!fzGarnisons) fzGarnisons = fetch('/Armee.php', { credentials: 'same-origin' }).then((r) => r.text())
      .then((h) => fzGarnisonsDe(new DOMParser().parseFromString(h, 'text/html'))).catch(() => null);
    return fzGarnisons;
  }

  // Cartes
  let fzReineInit = false;
  function cartesReine() {
    if (!fzReineInit) { fzReineInit = true; fzViewportEcran(); }
    document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
      if (!tr.querySelector('.photo_unite')) return;
      const u = fzLireUnite(tr), td = tr.querySelector('td.desciption_amelioration'); if (!td || !u.nom) return;
      if (!fzUniteT.has(tr) && u.t) fzUniteT.set(tr, { t: u.t, nour: u.nour });
      // v1.81 : la fiche s'ouvre aussi sur ordinateur (clic sur la case), où la mise en page d'origine est gardée
      if (!tr.dataset.fzFiche) {
        tr.dataset.fzFiche = '1';
        tr.addEventListener('click', (e) => {
          if (!FZ_FICHE_REINE_PC && !FZ_MQ_CARTES.matches) return; // v2.24 : standard, ordinateur → pas de fiche (FZ_FICHE_REINE_PC)
          if (!e.target.closest(FZ_FICHE_IGNORE) && !String(getSelection()).trim()) ficheUnite(tr);
        });
      }
      if (!FZ_MQ_CARTES.matches) return;
      tr.classList.add('fz-carte', 'fz-carte-unite', u.ok ? 'fz-u-ok' : 'fz-u-verrou');
      const photo = tr.querySelector('.photo_unite');
      const cel = photo.parentElement; // cadenas à côté de la photo (qui est grisée), pas dedans
      if (!u.ok && cel && !cel.querySelector(':scope > .fz-cadenas')) { const c = document.createElement('span'); c.className = 'fz-cadenas'; c.innerHTML = FZ_ICO_CADENAS; cel.appendChild(c); }
      let box = td.querySelector(':scope > .fz-carte-infos');
      if (!box) { box = document.createElement('div'); box.className = 'fz-carte-infos'; td.appendChild(box); }
      const r = fzUniteT.get(tr) || u; const ligne = (cls, html) => `<span class="fz-ci fz-ci-${cls}">${FZ_ICO[cls]}<span>${html}</span></span>`;
      let h = '';
      if (!u.ok) h += `<span class="fz-ci-req">${u.req.map((q) => `<span class="${q.ok ? 'fz-ok' : 'fz-ko'}"><i></i>${q.txt.replace(/</g, '&lt;')}</span>`).join('')}</span>`;
      if (!u.ok) h += ligne('temps', `${fzDec(r.t)} s <small>/ unité</small>`) + ligne('nour', `${fzDec(r.nour)} <small>/ unité</small>`); // débloquée : le formulaire du jeu les affiche
      if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
      const off = tr.querySelector('.fz-build-wrap.fz-off > .fz-build-btn'); if (off && !off.dataset.raison) off.dataset.raison = 'Prérequis manquants';
      // v1.83 : case de quantité toujours visible sur la carte (le jeu n'affiche qu'un « 1 » à toucher)
      const bn = u.ok && tr.querySelector('td.cout_ponte span[id^="bouton_cout_nombre"]');
      if (bn && !tr.querySelector('.fz-carte-qte')) { const q = fzCaseQte(tr, 'fz-carte-qte'); if (q) bn.parentElement.before(q); }
    });
  }

  // Fiche de l'unité
  function ficheUnite(tr) {
    const u = fzLireUnite(tr), f = ficheCadre(); if (!f) return;
    const r = fzUniteT.get(tr) || u;
    f.classList.remove('fz-fiche-labo'); f.classList.add('fz-fiche-reine');
    f.dataset.ligne = u.nom; clearInterval(fzFicheTimer);
    const photo = tr.querySelector('.photo_unite'), corps = f.querySelector('.fz-fiche-corps');
    corps.innerHTML = `<div class="fz-fiche-photo"></div>
      <div class="fz-fiche-titre"><h3 class="${u.ouv ? 'fz-ouv' : u.ok ? 'fz-ok' : 'fz-ko'}"></h3><p></p></div>
      <div class="fz-fiche-reqs"></div><div class="fz-fiche-ponte"></div><div class="fz-fiche-stats"></div><div class="fz-fiche-armee"></div>`;
    const ph = corps.querySelector('.fz-fiche-photo');
    ph.style.backgroundImage = photo ? getComputedStyle(photo).backgroundImage : 'none';
    if (!u.ok) ph.classList.add('fz-verrou');
    const badge = photo && photo.querySelector('.fz-army-badge'); if (badge) ph.appendChild(badge.cloneNode(true));
    if (!u.ok) { const c = document.createElement('span'); c.className = 'fz-cadenas'; c.innerHTML = FZ_ICO_CADENAS; ph.appendChild(c); }
    corps.querySelector('h3').textContent = u.nom;
    corps.querySelector('.fz-fiche-titre p').textContent = `${u.ok ? 'Débloquée' : 'Verrouillée : prérequis manquants'} · ${fzDec(r.t)} s et ${fzDec(r.nour)} nourriture par unité`;
    if (u.req.length) corps.querySelector('.fz-fiche-reqs').outerHTML = `<div class="fz-fiche-sec"><h4>Prérequis</h4><div class="fz-fiche-req">${u.req.map((q) =>
      `<span class="${q.ok ? 'fz-ok' : 'fz-ko'}"><i></i>${q.txt.replace(/</g, '&lt;')} · ${q.ok ? 'atteint' : 'à atteindre'}</span>`).join('')}</div></div>`;
    // rendement par nourriture, classé parmi les unités débloquées (stats avec bonus)
    const debloq = [...document.querySelectorAll('#centre tr.ligneAmelioration')].map((x) => { const z = x === tr ? u : fzLireUnite(x), m = fzUniteT.get(x); if (m) z.nour = m.nour; return z; }).filter((x) => x.ok && x.bonus && x.nour);
    const rendre = (niv, garn) => {
      // ---- ponte sur 24 h ----
      const tdp = ['couveuse', 'solarium', 'ponte'].every((k) => niv[k]) ? niv.couveuse.niv + niv.solarium.niv + niv.ponte.niv : null;
      let t = r.t;
      if (tdp !== null && t) { // temps de base (multiple de 10 s), le temps affiché étant arrondi au centième
        const c = Math.pow(0.9, tdp), b = Math.round(t / c / 10) * 10;
        if (b && Math.abs(b * c - t) <= 0.006) t = b * c;
      }
      let h = '<div class="fz-fiche-sec"><h4>Ponte sur 24 h</h4><table class="fz-fiche-niv"><tr><th>Temps de ponte</th><th>Unités</th><th>Nourriture</th></tr>';
      for (let k = 0; k <= 2; k++) {
        const n = t ? Math.floor(86400 / (t * Math.pow(0.9, k))) : 0;
        h += `<tr${k ? '' : ' class="fz-prochain"'}><td>TDP${k ? '+' + k : ''}${tdp !== null ? ` <small>(${tdp + k})</small>` : ''}</td><td${k ? ' class="fz-plus"' : ''}>${fzNb(n)}</td><td>${fzCourt(n * r.nour)}</td></tr>`;
      }
      h += `</table><p class="fz-fiche-note">${tdp !== null ? `TDP = Couveuse ${niv.couveuse.niv} + Solarium ${niv.solarium.niv} + Technique de ponte ${niv.ponte.niv} = ${tdp}.` : 'TDP = Couveuse + Solarium + Technique de ponte (niveaux en cours de lecture).'}
        Chaque niveau de plus : −10 % de temps par unité.</p></div>`;
      corps.querySelector('.fz-fiche-ponte').innerHTML = h;
      // ---- statistiques ----
      const dome = (garn && garn.dome) || (niv.dome && niv.dome.niv) || null, loge = (garn && garn.loge) || (niv.loge && niv.loge.niv) || null;
      if (u.base && u.bonus) {
        const [bv, ba, bd] = u.base, [xv, xa, xd] = u.bonus, bcl = u.bouclier !== null ? u.bouclier : Math.round((xv / bv - 1) * 10);
        const lieu = (p) => [bv * (1 + p), bv * (1 + 0.1 * bcl + p)];
        const lignes = [['Vie', bv, xv]];
        if (dome !== null) lignes.push([`Vie en Dôme <small>(Niv. ${dome})</small>`, ...lieu(0.10 + 0.05 * dome)]);
        if (loge !== null) lignes.push([`Vie en Loge <small>(Niv. ${loge})</small>`, ...lieu(0.30 + 0.15 * loge)]);
        lignes.push(['Attaque', ba, xa], ['Défense', bd, xd]);
        h = `<div class="fz-fiche-sec"><h4>Statistiques par unité</h4><table class="fz-fiche-niv fz-fiche-st"><tr><th></th><th>Sans bonus</th><th>Avec bonus</th></tr>
          ${lignes.map(([l, a, b], i) => `<tr${i && i < lignes.length - 2 ? ' class="fz-st-lieu"' : ''}><td>${l}</td><td>${fzDec(a, a % 1 ? 1 : 0)}</td><td class="fz-plus">${fzDec(b, b % 1 ? 1 : 0)}</td></tr>`).join('')}</table>
          <p class="fz-fiche-note">Avec bonus : Bouclier thoracique ${bcl} (vie)${u.armes !== null ? `, Armes ${u.armes} (attaque, défense)` : ''}.${dome !== null || loge !== null ? ` Au Dôme et en Loge, la vie gagne aussi ${[dome !== null ? `+${10 + 5 * dome} % (Dôme)` : '', loge !== null ? `+${30 + 15 * loge} % (Loge)` : ''].filter(Boolean).join(' et ')}.` : ''}</p>`;
        if (u.ok && debloq.length > 1) {
          const rang = (k) => 1 + [...debloq].sort((p, q) => q.bonus[k] / q.nour - p.bonus[k] / p.nour).findIndex((z) => z.nom === u.nom);
          h += `<div class="fz-fiche-rang"><span>Vie par nourriture : <b>${fzDec(xv / r.nour, 2)}</b> (${rang(0)}<sup>e</sup>/${debloq.length})</span><span>Attaque par nourriture : <b>${fzDec(xa / r.nour, 2)}</b> (${rang(1)}<sup>e</sup>/${debloq.length})</span></div>`;
        }
        corps.querySelector('.fz-fiche-stats').innerHTML = h + '</div>';
      }
      // ---- armée ----
      const g = (garn && garn.g && garn.g[u.type]) || null;
      const somme = g ? (g[1] || 0) + (g[2] || 0) + (g[3] || 0) : 0;
      const total = u.compteplus ? u.armee : garn ? somme : null;
      h = `<div class="fz-fiche-sec"><h4>${u.compteplus ? 'Armée totale (Compte +)' : 'Armée'}</h4>
        <div class="fz-fiche-gros"><b>${total === null ? '…' : fzNb(total)}</b><span>unité${total > 1 ? 's' : ''}${u.compteplus ? ' au total' : ''}</span></div>`;
      if (!u.ouv && garn) {
        const tuile = (cls, l, v) => `<div class="fz-${cls}"><small>${l}</small>${fzNb(v)}</div>`;
        const hors = u.compteplus ? Math.max(0, u.armee - somme) : 0;
        h += `<div class="fz-fiche-repart${u.compteplus ? ' fz-4' : ''}">${tuile('tdc', 'TdC', (g && g[1]) || 0)}${tuile('dome', 'Dôme', (g && g[2]) || 0)}${tuile('loge', 'Loge', (g && g[3]) || 0)}${u.compteplus ? tuile('ailleurs', 'Ailleurs', hors) : ''}</div>`;
      }
      if (!u.ouv && total && u.bonus) h += `<div class="fz-fiche-puiss"><div><small>Vie totale</small><b>${fzCourt(total * u.bonus[0])}</b></div><div><small>Attaque</small><b>${fzCourt(total * u.bonus[1])}</b></div><div><small>Défense</small><b>${fzCourt(total * u.bonus[2])}</b></div></div>`;
      corps.querySelector('.fz-fiche-armee').innerHTML = h + '</div>';
    };
    rendre(fzNivLire(), null);
    Promise.all([fzNivReine(), u.ouv ? null : fzLireGarnisons()]).then(([niv, garn]) => { if (f.dataset.ligne === u.nom) rendre(niv || {}, garn); });
    // pied : bouton relais du bouton de ponte d'origine, puis (v1.81) case de quantité (fzCaseQte)
    const pied = f.querySelector('.fz-fiche-pied');
    pied.innerHTML = '<div class="fz-build-wrap fz-ponte-wrap"></div><p></p>';
    const bw = pied.firstChild, info = pied.lastChild;
    const majInfo = () => {
      const du = tr.querySelector('span[id^="cout_temps"]'), no = tr.querySelector('span[id^="cout_nourriture"]'), de = tr.querySelector('span[id^="texte_destination"]');
      info.textContent = u.ok ? `Durée ${(du ? du.textContent : '').trim()} · nourriture ${(no ? no.textContent : '').trim()}${de ? ' · vers ' + de.textContent.trim() : ''}` : 'Débloquez les prérequis pour pondre cette unité';
    };
    if (u.pondre) {
      const a = document.createElement('a'); a.href = '#'; a.className = 'fz-build-btn fz-ponte'; a.textContent = 'Pondre';
      a.addEventListener('click', (e) => { e.preventDefault(); u.pondre.click(); }); // relais du clic du joueur vers le bouton du jeu
      bw.appendChild(a);
      // v1.83 : même case que sur la carte, vide par défaut avec un exemple grisé (plus de « 1 » à effacer)
      const q = fzCaseQte(tr, 'fz-fiche-qte', (inp) => { majInfo(); const c = tr.querySelector('.fz-carte-qte input'); if (c) c.value = inp.value; });
      if (q) bw.after(q);
    } else {
      const s = document.createElement('span'); s.className = 'fz-build-btn fz-disabled'; s.textContent = 'Prérequis manquants'; bw.classList.add('fz-off'); bw.appendChild(s);
    }
    majInfo(); fzFicheTimer = setInterval(majInfo, 1000);
    ficheMontrer(f);
  }
