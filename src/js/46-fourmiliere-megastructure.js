  // ---------- v1.68 : page « Ma Fourmilière » (fourmiliere.php) transformée en mégastructure spatiale ----------
  // La page du jeu empile, dans un div 760×750 : #fourmiliere (décor fond.png + canvas des créatures, animé par
  // script/fourmiliere.js), puis une image transparente porteuse de <map name="vueFourmiliere"> (13 <area>) dont le survol
  // rend visible la bulle table#messageN. Le skin prend la main sur la scène, sans rien supprimer :
  //   1. le décor, le canvas, l'image à <map> et les bulles du jeu sont masqués (CSS) mais restent dans la page ;
  //   2. décor : image de la mégastructure (1200×896), dessinée par le joueur ;
  //   3. calque animé (canvas) : petits vaisseaux-drones qui circulent dans leur module, plus nombreux quand le palier
  //      des bâtiments monte (paliers 1 à 6 transmis par le jeu dans fourmiliereNiveaux), et vaisseaux qui partent du
  //      port spatial et y reviennent pour chaque mouvement en cours (chasses, attaques, convois de la boîte Compte +) ;
  //   4. calque des zones (SVG) : contour néon et aperçu du panneau HUD au survol (souris) ; un clic (ou un appui)
  //      épingle le panneau (croix pour le fermer, lien › vers la page du module, plusieurs ouverts sans se recouvrir ;
  //      sur petit écran ils s'empilent sous la scène). Données : bulles du jeu (bâtiments), boîte d'infos et boîte
  //      Compte + (stocks, mouvements), et pages lues en GET (laboratoire, construction, Ressources, Armée, Convois).
  // Les zones viennent du calque du joueur (un contour de couleur par module), converti en polygones (pixels de l'image).
  // (déclaration de fonction : remontée dans la portée commune, appelée depuis onReady dans 42-demarrage.js)
  function fourmiliereMegastructure() {
    const jeu = document.getElementById('fourmiliere');
    const scene = jeu && jeu.parentElement;
    if (!scene || scene.classList.contains('fz-fourmi')) return;
    scene.classList.add('fz-fourmi');

    const W = 1200, H = 896, NS = 'http://www.w3.org/2000/svg';
    const DECOR = __ASSET__('fourmiliere/megastructure.jpg');
    // bulles du jeu (table#messageN) → clé du palier dans fourmiliereNiveaux
    const NIV = { 1: 'nivEtablePuceron', 2: 'nivEtableCochenille', 3: 'nivChampignonniere', 4: 'nivCombat', 5: 'nivCaserne', 6: 'nivCouveuse',
      7: 'nivSolarium', 8: 'nivLaboratoire', 9: 'nivEntrepotNourriture', 10: 'nivEntrepotMateriaux', 11: '', 12: 'nivLoge', 13: 'nivAnalyse' };
    // Zones (ordre = ordre d'empilement : le central « troupes » d'abord, le Dôme par-dessus). id = contenu du panneau (RENDU),
    // page = lien du panneau, bat = bulles du jeu (nombre de drones d'après leur palier), drones = nombre fixe.
    const ZONES = [
      { id: 'troupes', titre: 'Troupes', c: '#c8d3e0', page: 'Armee.php', drones: 5,
        poly: [355,314,348,398,355,421,375,443,403,456,419,452,476,470,532,501,584,520,592,527,602,523,648,522,698,513,745,486,782,473,793,465,800,451,824,420,834,394,835,365,812,315,793,290,763,265,720,249,666,223,660,225,660,233,665,245,688,275,689,294,680,315,669,330,649,345,630,352,591,353,545,344,537,340,515,318,499,298,496,274,507,249,524,227,524,224,518,221,497,220,400,264,368,293] },
      { id: 'nourriture', titre: 'Entrepôt de nourriture', c: '#4ade80', page: 'construction.php', bat: [9],
        poly: [450,212,433,186,401,154,362,129,329,115,311,111,285,111,238,117,214,124,189,135,162,155,113,207,88,266,84,300,84,347,88,351,176,348,232,351,315,349,323,338,333,314,357,284,389,258,407,252,442,230,449,221] },
      { id: 'ponte', titre: 'Amélioration du temps de ponte', c: '#ff5a6a', page: 'construction.php', bat: [7, 6],
        poly: [395,123,398,132,434,171,453,187,475,212,485,216,499,216,510,211,527,210,554,203,615,200,669,208,693,215,711,215,787,133,784,120,771,95,748,72,718,60,677,56,643,46,526,50,519,44,515,49,485,51,426,80] },
      { id: 'militaire', titre: 'Quartier militaire', c: '#ff8a3d', page: 'construction.php', bat: [5, 4],
        poly: [722,232,724,237,730,233,771,249,807,271,852,323,859,325,880,325,915,316,964,312,980,308,1007,309,1065,301,1095,301,1099,291,1100,254,1084,210,1070,185,1045,165,991,132,935,112,854,110,832,116,778,146,757,164,743,188,727,227] },
      { id: 'etables', titre: 'Étables', c: '#39b8ff', page: 'construction.php', bat: [1, 2],
        poly: [854,347,852,352,856,358,846,407,804,470,805,485,863,536,945,573,977,594,1007,603,1038,605,1058,592,1080,569,1122,502,1125,366,1113,336,1107,330,1089,322,1051,313,980,309] },
      { id: 'materiaux', titre: 'Entrepôt de matériaux', c: '#f9a8d4', page: 'construction.php', bat: [10],
        poly: [910,594,888,575,869,565,848,541,790,510,785,503,776,504,742,520,682,540,618,545,614,553,613,588,617,609,616,648,622,672,626,728,639,762,645,768,686,768,728,759,731,756,731,742,724,722,724,698,736,682,766,660,828,641,887,608,909,604] },
      { id: 'port', titre: 'Port spatial', c: '#8fd8ff', page: 'Armee.php', drones: 3,
        poly: [1151,709,1135,695,1088,675,1037,627,985,607,964,594,953,593,911,608,836,649,816,656,786,661,760,675,735,700,731,711,731,725,738,759,771,807,793,828,869,886,877,890,889,890,910,885,928,875,965,862,1002,853,1055,829,1101,799,1133,769,1152,729] },
      { id: 'recherche', titre: 'Pôle de recherche', c: '#ffd84a', page: 'laboratoire.php', bat: [8, 13],
        poly: [181,640,193,659,210,674,241,688,276,699,300,714,346,733,414,753,458,754,530,770,555,771,566,763,574,734,576,683,582,659,578,613,581,549,572,537,517,506,466,484,442,477,396,473,378,480,347,484,315,502,290,512,269,529,267,535,220,581,196,615,188,634] },
      { id: 'champignonniere', titre: 'Champignonnière', c: '#f2f5fa', page: 'Ressources.php', bat: [3],
        poly: [296,355,289,352,118,355,94,368,78,384,78,404,83,415,81,471,95,526,110,557,136,585,146,590,172,591,200,582,224,567,250,538,282,519,290,511,350,482,360,472,362,459,319,381] },
      { id: 'dome', titre: 'Dôme et Loge impériale', c: '#c77dff', page: 'construction.php', bat: [11, 12],
        poly: [511,273,509,293,513,314,525,327,543,336,583,337,602,343,632,344,652,336,667,324,678,305,678,288,672,262,659,238,635,222,604,213,581,213,559,222,522,255] },
    ];
    const dans = (p, x, y) => { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d; } return d; };
    // hasard reproductible : mêmes départs à chaque chargement
    let graine = 1795;
    const hasard = () => { graine = (graine * 16807) % 2147483647; return (graine - 1) / 2147483646; };
    ZONES.forEach(z => {
      z.p = []; for (let i = 0; i < z.poly.length; i += 2) z.p.push([z.poly[i], z.poly[i + 1]]);
      const xs = z.p.map(q => q[0]), ys = z.p.map(q => q[1]);
      z.box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      z.ctr = [(z.box[0] + z.box[2]) / 2, (z.box[1] + z.box[3]) / 2];
      for (let n = 0; n < 300 && !dans(z.p, z.ctr[0], z.ctr[1]); n++) z.ctr = [z.box[0] + hasard() * (z.box[2] - z.box[0]), z.box[1] + hasard() * (z.box[3] - z.box[1])];
    });
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const fmt = (v) => Math.floor(v).toLocaleString('fr-FR');

    // paliers transmis par le jeu dans un <script> en ligne (window du jeu inaccessible depuis le userscript : on lit le texte)
    const niveaux = {};
    const src = [...document.scripts].map(s => s.textContent).find(t => /fourmiliereNiveaux/.test(t)) || '';
    (src.match(/\{[^}]*\}/) || [''])[0].replace(/(\w+)\s*:\s*(\d+)/g, (m, cle, v) => { niveaux[cle] = +v; });
    const palier = (n) => Math.max(1, Math.min(6, niveaux[NIV[n]] || 1));

    // --- données des panneaux ---
    const num = (s) => parseInt(String(s || '').replace(/[^\d]/g, ''), 10) || 0;
    // bâtiment : lu dans la bulle du jeu (nom, niveau, effet) ; photo « station » si l'option est active
    const batiment = (n) => {
      const b = document.getElementById('message' + n); if (!b) return null;
      const h = b.querySelector('h2'), txt = b.textContent.replace(/\s+/g, ' ');
      const img = b.querySelector('img.photo');
      return { nom: h ? h.textContent.trim() : '', niv: (txt.match(/niveau\s+(\d+)/i) || [])[1] || '',
        effet: ((txt.match(/Effet\s*:?\s*(.+)$/i) || [])[1] || '').trim(),
        photo: (cfg.stationImg && CUSTOM_IMG['photo' + (n - 1)]) || (img && img.getAttribute('src')) || '' };
    };
    // pages lues en GET (comme Diplomatie / profil), gardées en mémoire de session pour ne pas les relire à chaque ouverture
    const lirePage = (url, duree) => {
      const cle = 'fzFourmi:' + location.host + ':' + url;
      try { const c = JSON.parse(sessionStorage.getItem(cle) || 'null'); if (c && Date.now() - c.t < duree) return Promise.resolve(new DOMParser().parseFromString(c.h, 'text/html')); } catch (e) {}
      return fetch(url, { credentials: 'same-origin' }).then(r => r.text()).then(h => {
        try { sessionStorage.setItem(cle, JSON.stringify({ t: Date.now(), h })); } catch (e) {}
        return new DOMParser().parseFromString(h, 'text/html');
      });
    };
    // Chargeurs : chacun lit une page une seule fois par affichage (la promesse est gardée) ; D[nom] = résultat ou {} si échec.
    const D = {}, enCours = {};
    const CHARGEURS = {
      // recherches : nom, niveau, photo, effet chiffré (« Vie des unités accrue de 10% par niveau » → +10 % × niveau)
      labo: () => lirePage('laboratoire.php', 3600e3).then(d => {
        const r = {};
        d.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
          const h = tr.querySelector('h2'), n = tr.querySelector('.niveau_amelioration'), ph = tr.querySelector('.photo_recherche');
          if (!h) return;
          const niv = n ? num(n.textContent) : 0, txt = tr.textContent.replace(/\s+/g, ' ');
          const m = txt.match(/Effet\s*:\s*(.+?)\s+(?:accrue?s?|réduite?s?|augmentée?s?)\s+de\s+(\d+(?:[.,]\d+)?)\s*%\s*par niveau/i);
          r[h.textContent.trim().toLowerCase()] = { nom: h.textContent.trim(), niv, photo: ph && cfg.stationImg ? RECHERCHE_IMG[ph.id] || '' : '',
            effet: m ? `${m[1]} ${/réduit/i.test(txt) ? '−' : '+'}${fmt(parseFloat(m[2].replace(',', '.')) * niv)} %` : '' };
        });
        return r;
      }),
      // bâtiments : capacité / production actuelle et au niveau suivant (descriptions de construction.php)
      constr: () => lirePage('construction.php', 600e3).then(d => {
        const r = {};
        d.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
          const h = tr.querySelector('h2'); if (!h) return;
          const txt = tr.textContent.replace(/\s+/g, ' ');
          const a = txt.match(/(Capacité|Production) actuelle\s*:\s*([\d\s  ]+)/i), s = txt.match(/(?:Capacité|Production) au niveau (\d+)\s*:\s*([\d\s  ]+)/i);
          r[h.textContent.trim().toLowerCase()] = { actuel: a ? num(a[2]) : null, nivSuiv: s ? +s[1] : null, suivant: s ? num(s[2]) : null };
        });
        return r;
      }),
      // production par jour (Ressources.php) : récolte = ouvrières affectées × 48 (calcul du jeu), champignonnière, consommation
      ress: () => lirePage('Ressources.php', 600e3).then(d => {
        const p = d.getElementById('nbNourriture'), par = p && p.closest('p');
        const val = (id) => { const e = d.getElementById(id); return e ? num(e.value || e.getAttribute('value')) : 0; };
        const r = { recN: val('RecolteNourriture') * 48, recM: val('RecolteMateriaux') * 48, champi: 0, conso: 0 };
        if (par) {
          let last = null;
          for (const n of par.childNodes) {
            if (n.nodeType === 1 && n.tagName === 'STRONG') last = n;
            else if (n.nodeType === 3 && last && !last.id) { if (/champignonni/i.test(n.textContent)) r.champi = num(last.textContent); }
          }
          const t = par.textContent.replace(/\s+/g, ' '), m = t.match(/consomme\s+([\d\s  ]+)/i); if (m) r.conso = num(m[1]);
        }
        // v1.68 : « Votre entrepôt de … sera plein dans X (le …) » / « … est plein » (mêmes phrases que la page Ressources)
        const txt = d.body ? d.body.textContent.replace(/\s+/g, ' ') : '';
        r.plein = {};
        [['nourriture', 'nourriture'], ['materiaux', 'mat.riaux']].forEach(([k, re]) => {
          const m = txt.match(new RegExp('entrep.t de ' + re + ' sera plein dans ([^(]+?)\\s*\\((le [^)]+)\\)', 'i'));
          r.plein[k] = m ? { dans: m[1].trim(), le: m[2].trim() } : new RegExp('entrep.t de ' + re + ' est plein', 'i').test(txt) ? { dans: '' } : null;
        });
        return r;
      }),
      // armée (Armee.php) : quantités (span « remplirFormulaire(n,'uniteX',lieu,…) ») et statistiques par lieu
      armee: () => lirePage('Armee.php', 600e3).then(d => {
        const t = d.querySelector('#centre table.simulateur'); const r = { unites: [], vie: null };
        if (!t) return r;
        const head = [...t.rows].find(x => /Unités/.test(x.textContent));
        const ht = head ? head.textContent.replace(/\s+/g, ' ') : '';
        r.nivDome = +((ht.match(/Dôme\s*\((\d+)\)/i) || [])[1] || 0); r.nivLoge = +((ht.match(/Loge\s*\((\d+)\)/i) || [])[1] || 0);
        [...t.rows].forEach(tr => {
          const sp = [...tr.querySelectorAll('span[onclick*="remplirFormulaire"]')]; if (!sp.length) return;
          const nomEl = tr.cells[0].querySelector('.pas_sur_telephone') || tr.cells[0];
          r.unites.push({ nom: nomEl.textContent.replace(/\s+/g, ' ').trim(), n: sp.reduce((s, x) => s + num((x.getAttribute('onclick').match(/\((\d+)/) || [])[1]), 0) });
        });
        // lignes de statistiques : chaque cellule de lieu = « total = base + bonus (+ bonus du lieu) » dans son détail
        const stat = (re) => [...t.rows].find(x => x.cells[0] && re.test(x.cells[0].textContent));
        const parts = (tr) => tr ? [...tr.cells].slice(1).map(c => { const s = c.textContent.replace(/\s+/g, ' '); const eq = s.split('='); return (eq[1] || eq[0]).split('+').map(num); }) : [];
        const somme = (tr) => parts(tr).reduce((s, p) => s + p.reduce((a, b) => a + b, 0), 0);
        const vie = stat(/^\s*Vie/i), lg = vie ? vie.textContent : '';
        if (vie) {
          const pv = parts(vie), base = pv.reduce((s, p) => s + (p[0] || 0), 0), bouc = pv.reduce((s, p) => s + (p[1] || 0), 0);
          r.vie = { base, bouc, nivBouc: +((lg.match(/Bouclier\s*\((\d+)\)/i) || [])[1] || 0) };
        }
        r.att = somme(stat(/Dégats en Attaque/i)); r.def = somme(stat(/Dégats en Défense/i));
        const co = stat(/Consommation/i); r.conso = co ? [...co.cells].slice(1).reduce((s, c) => s + num(c.textContent), 0) : 0;
        r.nivArme = +(((stat(/Dégats en Attaque/i) || { textContent: '' }).textContent.match(/Arme\s*\((\d+)\)/i) || [])[1] || 0);
        return r;
      }),
      /* v1.70 : avec le Compte +, la page Reine affiche l'armée totale du joueur, unités en déplacement comprises
         (span « cout_armeeN » après le nom de l'unité, vide quand il n'y en a aucune) ; les ouvrières n'y sont pas comptées */
      reine: () => lirePage('Reine.php', 600e3).then(d => {
        const r = { unites: [] };
        d.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
          const h = tr.querySelector('h2'); if (!h) return;
          const nom = h.textContent.replace(/\s+/g, ' ').trim(); if (/^ouvri/i.test(nom)) return;
          const q = h.nextElementSibling; if (!q || !/^span$/i.test(q.tagName)) return;
          /* v1.74 : caractéristiques de l'unité affichées sur la ligne (éléments .vie / .degat_…) : Vie, Attaque, Défense de base,
             puis les mêmes avec les bonus de Bouclier et d'Armes (ex. JSN 8 / 3 / 2 puis 15.2 / 6.6 / 4.4) */
          const cs = [...tr.querySelectorAll('[class*="vie"],[class*="degat"]')].filter(e => !e.children.length && /^\s*\d+(?:[.,]\d+)?\s*$/.test(e.textContent))
            .map(e => parseFloat(e.textContent.replace(',', '.')));
          r.unites.push({ nom, n: num(q.textContent), base: cs.length >= 3 ? cs.slice(0, 3) : null, bonus: cs.length >= 6 ? cs.slice(3, 6) : null });
        });
        return r;
      }),
      // convois (commerce.php) : ouvrières, terrain de chasse, bonus de l'étable à pucerons (même calcul que la page Convois)
      // v1.74 : relue toutes les 2 min (au lieu de 10) pour voir arriver les nouveaux convois
      convois: () => lirePage('commerce.php', 120e3).then(cm => {
        const v = (id) => { const e = cm.getElementById(id); return e ? Math.floor(parseFloat(e.textContent)) || 0 : 0; };
        let bonus = 0; for (const sc of cm.querySelectorAll('script')) { const m = sc.textContent.match(/function\s+maj_input_convoi[\s\S]*?var\s+bonus\s*=\s*(\d+(?:\.\d+)?)/); if (m) { bonus = parseFloat(m[1]); break; } }
        const tot = v('nb_ouvrieres'), tdc = v('quantite_tdc');
        /* v1.74 : convois en route vers le joueur. L'affichage du Compte + est cassé côté jeu ; la page Convois les liste :
           <span class="gras">- Vous allez recevoir 0<img pomme> et 2 592 000 <img bois> de <a>Habanero</a> dans 36m 17s</span> - <small><em>Retour le 28 nov. à16h45</em></small>
           (« Retour le » = heure d'arrivée). L'heure est convertie en date pour un compte à rebours qui reste juste malgré la mise en cache. */
        const MOIS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
        const quand = (t) => {
          const m = t.match(/(\d{1,2})\s+([a-zéû]+)\.?\s*à\s*(\d{1,2})h(\d{2})/i); if (!m) return null;
          const mo = MOIS.findIndex(x => m[2].toLowerCase().startsWith(x.slice(0, 3))); if (mo < 0) return null;
          const n = new Date(), d = new Date(n.getFullYear(), mo, +m[1], +m[3], +m[4]);
          if (d - n > 180 * 864e5) d.setFullYear(d.getFullYear() - 1); else if (n - d > 180 * 864e5) d.setFullYear(d.getFullYear() + 1);
          return d.getTime();
        };
        const arrivees = [...cm.querySelectorAll('#centre span')].filter(sp => /allez recevoir/i.test(sp.textContent)).map(sp => {
          const imgs = [...sp.querySelectorAll('img')], av = (img) => { let t = ''; for (let n = img && img.previousSibling; n && n.nodeType === 3; n = n.previousSibling) t = n.textContent + t; return num(t.split(/recevoir|et/i).pop()); };
          let nx = sp.nextSibling; while (nx && !(nx.nodeType === 1 && /^(small|em)$/i.test(nx.tagName))) nx = nx.nextSibling;
          const de = sp.querySelector('a'), dans = (sp.textContent.match(/dans\s+(.+?)\s*$/) || [])[1] || '';
          return { de: de ? de.textContent.trim() : '?', nour: av(imgs.find(i => /pomme|nourri/i.test(i.src + i.alt))), mat: av(imgs.find(i => /bois|mat/i.test(i.src + i.alt))),
            quand: nx ? quand(nx.textContent) : null, heure: nx ? (nx.textContent.match(/(\d{1,2})h(\d{2})/) || [''])[0] : '', dans };
        });
        return { tot, tdc: Math.min(tot, tdc), dispo: Math.max(0, tot - Math.min(tot, tdc)), cap: 10 * (1 + 0.05 * bonus), bonus, arrivees };
      }),
    };
    // v1.70 : Compte + actif = sa boîte porte les lignes de suivi (ponte, construction, chasse, attaque, convoi…)
    const comptePlus = !!document.querySelector('#boiteComptePlus tr[id^="ligne_"]');
    const charger = (nom) => enCours[nom] || (enCours[nom] = CHARGEURS[nom]().then(x => { D[nom] = x; }, () => { D[nom] = {}; }));
    // mouvements : lignes chasse / attaque / convoi de la boîte Compte + (texte, compte à rebours du jeu, détail de l'infobulle)
    const MOUV = [['chasse', 'Chasses', '#4ade80'], ['attaque', 'Attaques', '#ff4d5e'], ['convoi', 'Convois', '#5aa8ff']];
    const mouvements = () => MOUV.map(([cle, titre, c]) => {
      const tr = document.getElementById('ligne_' + cle); if (!tr) return null;
      const lib = tr.cells[1] ? tr.cells[1].textContent.replace(/\s+/g, ' ').trim() : '';
      const nb = /^aucun/i.test(lib) ? 0 : parseInt((lib.match(/\d+/) || ['1'])[0], 10);
      const tps = tr.querySelector('[id^="temps_"]');
      let det = [];
      const sc = [...tr.querySelectorAll('script')].map(s => s.textContent).join('\n').match(/content\s*:\s*"((?:\\.|[^"\\])*)"/);
      if (sc) { try { const t = new DOMParser().parseFromString(JSON.parse('"' + sc[1] + '"'), 'text/html'); det = [...t.querySelectorAll('tr')].map(r => [...r.cells].map(x => x.textContent.trim())); } catch (e) {} }
      return { cle, titre, c, lib, nb, tps: tps ? tps.textContent.trim() : '', det };
    });
    // stock et remplissage des entrepôts : boîte d'infos du jeu (à gauche), mise à jour en direct
    const SEUIL = 90;
    const stock = (k) => {
      const j = document.querySelector('#tableau_boite_info .jauge_' + k), td = j && j.closest('td');
      const t = td && td.querySelector('.texte_ligne_boite_info');
      const m = td && (td.getAttribute('title') || '').match(/(\d+(?:[.,]\d+)?)\s*%/);
      const pct = j && j.style.width ? parseFloat(j.style.width) : m ? parseFloat(m[1].replace(',', '.')) : null;
      return { qte: t ? num(t.textContent) : null, pct: pct == null ? null : Math.max(0, Math.min(100, pct)) };
    };

    // --- structure : scène (taille affichée) > étage 1200×896 réduit par zoom CSS (décor, drones, zones) ; panneaux à part ---
    const etage = document.createElement('div'); etage.className = 'fz-fourmi-etage';
    const decor = document.createElement('div'); decor.className = 'fz-fourmi-decor'; decor.style.backgroundImage = `url("${DECOR}")`;
    const cv = document.createElement('canvas'); cv.className = 'fz-fourmi-anim';
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'fz-fourmi-zones'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    etage.append(decor, cv, svg); scene.append(etage);
    let k = 1;
    const ajuster = () => {
      // v1.68 : largeur mesurée sur la scène elle-même (100 % de son conteneur) : la scène ne force plus la largeur de la page.
      // Avant, elle reprenait la largeur de #centre, élargie sur téléphone par le cadre de 760 px du jeu : la page restait
      // plus large que l'écran et le fond d'écran laissait une bande noire à droite.
      scene.style.setProperty('width', 'calc(100% - 8px)', 'important'); scene.style.setProperty('max-width', W + 'px', 'important');
      k = Math.min(1, scene.clientWidth / W);
      etage.style.zoom = k.toFixed(4);
      scene.style.setProperty('width', Math.floor(W * k) + 'px', 'important');
      scene.style.setProperty('height', Math.floor(H * k) + 'px', 'important');
    };
    ajuster(); window.addEventListener('resize', ajuster);

    // --- calque animé : vaisseaux-drones ---
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext('2d');
    const drones = [];
    /* v1.75 : un modèle de vaisseau par usage (choisis par le joueur parmi les propositions) :
       D « fourmi-chasseur » pour les drones qui circulent dans les modules, R « Reine » (fourmi-chasseur couronnée, dorée, unique,
       dans le module Dôme / Loge), B « navette delta » pour les chasses (vert) et les attaques (rouge), E « cargo à conteneurs »
       pour les convois (bleu). */
    ZONES.forEach(z => {
      const nb = z.drones || Math.max(...z.bat.map(n => NIV[n] ? palier(n) : 2));
      for (let i = 0; i < nb; i++) {
        let x = z.ctr[0], y = z.ctr[1];
        for (let j = 0; j < 80; j++) { const xx = z.box[0] + hasard() * (z.box[2] - z.box[0]), yy = z.box[1] + hasard() * (z.box[3] - z.box[1]); if (dans(z.p, xx, yy)) { x = xx; y = yy; break; } }
        drones.push({ z, m: 'D', c: z.c, x, y, a: hasard() * Math.PI * 2, v: .7 + hasard() * .6, t: 1, k: hasard() * 10, trace: [] });
      }
    });
    const zDome = ZONES.find(z => z.id === 'dome');
    if (zDome) drones.push({ z: zDome, m: 'R', c: '#ffd25a', x: zDome.ctr[0], y: zDome.ctr[1], a: hasard() * Math.PI * 2, v: .45, t: 1.3, k: 3, trace: [] });
    // halo lumineux (dégradé radial) : réacteurs, feux de position, aura de la Reine
    const halo = (x, y, r, c, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    // dessins (nez vers +x, ~20 px à l'échelle 1) ; al = opacité du vaisseau
    const MODELE = {
      // B : navette delta (v1.74) : ailes en delta, cockpit vitré, deux réacteurs qui pulsent, feux de position rouge / vert
      B: (d, al) => {
        const k = d.k || 0, p = .7 + .3 * Math.sin(image * .3 + k);
        halo(-8, -3, 6 * p, d.c, .9 * al); halo(-8, 3, 6 * p, d.c, .9 * al);
        ctx.globalAlpha = al; ctx.fillStyle = '#1c2a3e'; ctx.strokeStyle = d.c; ctx.lineWidth = .9;
        ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-2, -9); ctx.lineTo(-7, -9); ctx.lineTo(-5, -3); ctx.lineTo(-8, -3); ctx.lineTo(-8, 3); ctx.lineTo(-5, 3); ctx.lineTo(-7, 9); ctx.lineTo(-2, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d9e6f5'; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(0, -2.6); ctx.lineTo(-6, -2); ctx.lineTo(-6, 2); ctx.lineTo(0, 2.6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = d.c; ctx.globalAlpha = .9 * al; ctx.beginPath(); ctx.ellipse(4, 0, 2.6, 1.4, 0, 0, Math.PI * 2); ctx.fill();
        if (Math.floor(image / 12 + k) % 3 === 0) { halo(-6, -9, 3.5, '#ff4d5e', al); halo(-6, 9, 3.5, '#4ade80', al); }
      },
      // D : fourmi-chasseur : abdomen, thorax, tête, antennes, ailes qui battent, réacteur à l'arrière
      D: (d, al, reine) => {
        const c = d.c, corps = reine ? '#4a3510' : '#20314a', aile = reine ? 'rgba(255,220,130,' : 'rgba(200,230,255,';
        halo(-11, 0, 6, c, .9 * al);
        const b = Math.sin(image * .55 + (d.k || 0)) * .5;
        ctx.globalAlpha = al; ctx.fillStyle = aile + '.28)'; ctx.strokeStyle = aile + '.6)'; ctx.lineWidth = .7;
        [-1, 1].forEach(s => { ctx.save(); ctx.rotate(s * (.9 + b)); ctx.beginPath(); ctx.ellipse(-5, 0, 7.5, 2.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); });
        ctx.strokeStyle = c; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.moveTo(8, -1); ctx.quadraticCurveTo(12, -4, 14, -6); ctx.moveTo(8, 1); ctx.quadraticCurveTo(12, 4, 14, 6); ctx.stroke();
        ctx.fillStyle = corps; ctx.strokeStyle = c; ctx.lineWidth = .9;
        ctx.beginPath(); ctx.ellipse(-7, 0, 5, 3.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 0, 3.2, 2.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(6, 0, 2.8, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(7.4, -1.2, .9, 0, Math.PI * 2); ctx.arc(7.4, 1.2, .9, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = .7 * al; ctx.fillRect(-10, -.5, 6, 1);
      },
      // R : la Reine : fourmi-chasseur dorée, aura qui respire et couronne à cinq pointes posée sur la tête
      R: (d, al) => {
        halo(0, 0, 16 + 2 * Math.sin(image * .08), 'rgba(255,210,90,.55)', al);
        MODELE.D(d, al, true);
        ctx.globalAlpha = al; ctx.fillStyle = '#ffd25a'; ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = .5;
        ctx.save(); ctx.translate(6.2, 0);
        ctx.beginPath(); ctx.moveTo(-1.6, -3.2); ctx.lineTo(1.2, -3.2); ctx.lineTo(3.6, -4.2); ctx.lineTo(2.2, -1.6); ctx.lineTo(4.2, 0); ctx.lineTo(2.2, 1.6); ctx.lineTo(3.6, 4.2); ctx.lineTo(1.2, 3.2); ctx.lineTo(-1.6, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ff4d5e'; ctx.beginPath(); ctx.arc(.4, 0, .9, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      },
      // E : cargo (cabine) ; ses conteneurs sont dessinés à part, le long de sa trace (remorques)
      E: (d, al) => {
        halo(-6, 0, 6, d.c, .9 * al);
        ctx.globalAlpha = al; ctx.fillStyle = '#d9e6f5'; ctx.strokeStyle = d.c; ctx.lineWidth = .9;
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(3, -4); ctx.lineTo(-4, -4); ctx.lineTo(-4, 4); ctx.lineTo(3, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = d.c; ctx.fillRect(1, -1.5, 3, 3);
      },
    };
    // conteneurs du cargo : trois, espacés de 8,5 unités de trajet en remontant la trace (ils suivent les virages)
    const remorques = (d, al) => {
      const pts = []; let acc = 0, cible = 8.5 * d.t;
      for (let j = d.trace.length - 1; j > 0 && pts.length < 3; j--) {
        acc += Math.hypot(d.trace[j][0] - d.trace[j - 1][0], d.trace[j][1] - d.trace[j - 1][1]);
        if (acc >= cible) { pts.push([d.trace[j - 1], d.trace[j]]); cible += 8.5 * d.t; }
      }
      for (let i = pts.length; i >= 1; i--) {
        const [q, p] = pts[i - 1];
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(p[1] - q[1], p[0] - q[0])); ctx.scale(d.t, d.t);
        ctx.globalAlpha = al; ctx.fillStyle = i % 2 ? '#2c4462' : '#3a2f52'; ctx.strokeStyle = d.c; ctx.lineWidth = .8;
        ctx.fillRect(-4, -3.2, 7, 6.4); ctx.strokeRect(-4, -3.2, 7, 6.4);
        ctx.globalAlpha = .6 * al; ctx.beginPath(); ctx.moveTo(-2, -3.2); ctx.lineTo(-2, 3.2); ctx.moveTo(1, -3.2); ctx.lineTo(1, 3.2); ctx.stroke();
        ctx.restore();
      }
    };
    const vaisseau = (d) => {
      const al = d.alpha == null ? 1 : d.alpha;
      if (d.m === 'E') remorques(d, al);
      else for (let i = Math.max(1, d.trace.length - 14); i < d.trace.length; i++) {
        ctx.globalAlpha = (i - d.trace.length + 14) / 14 * .5 * al; ctx.strokeStyle = d.c; ctx.lineWidth = 1.6 * d.t;
        ctx.beginPath(); ctx.moveTo(d.trace[i - 1][0], d.trace[i - 1][1]); ctx.lineTo(d.trace[i][0], d.trace[i][1]); ctx.stroke();
      }
      ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.a); ctx.scale(d.t * .85, d.t * .85);
      MODELE[d.m](d, al);
      ctx.restore(); ctx.globalAlpha = 1;
    };
    const avancer = (d) => {
      d.a += (hasard() - .5) * .25;
      let nx = d.x + Math.cos(d.a) * d.v, ny = d.y + Math.sin(d.a) * d.v, n = 0;
      while (!dans(d.z.p, nx, ny) && n++ < 4) { d.a += Math.PI * (.8 + hasard() * .4); nx = d.x + Math.cos(d.a) * d.v; ny = d.y + Math.sin(d.a) * d.v; }
      if (dans(d.z.p, nx, ny)) { d.x = nx; d.y = ny; } else { d.x = d.z.ctr[0]; d.y = d.z.ctr[1]; d.trace = []; }
      d.trace.push([d.x, d.y]); if (d.trace.length > 10) d.trace.shift();
    };
    /* v1.75 : mouvements en cours = vaisseaux à sens unique entre le port spatial et le coin bas droit de l'espace
       (5 au plus par type) : chasses et attaques partent du port ; convois envoyés partent du port, convois reçus
       (page Convois) arrivent du coin. Un trajet dure 6 s, puis le vaisseau repart 4 s plus tard. */
    const port = ZONES.find(z => z.id === 'port');
    const vols = [];
    const COIN = [1172, 872], CYCLE = 300, TRAJET = 180;
    const ajouterVols = (cle, m, c, nb, sens, i) => {
      for (let j = 0; j < Math.min(5, nb); j++) vols.push({ cle, m, c, sens, rang: j, k: j * 1.7 + i, t: m === 'E' ? 1.4 : 1.5, x: port.ctr[0], y: port.ctr[1], a: 0, alpha: 0,
        phase: -(cle === 'attaque' ? j * 22 : j * 70 + i * 45) - 1, trace: [] });
    };
    mouvements().forEach((mv, i) => {
      if (!mv || !mv.nb) return;
      if (mv.cle === 'convoi') ajouterVols('convoi', 'E', '#5aa8ff', mv.nb, 'sortie', i);
      else ajouterVols(mv.cle, 'B', mv.cle === 'chasse' ? '#4ade80' : '#ff4d5e', mv.nb, 'sortie', i);
    });
    // convois reçus : page Convois lue en GET (mise en cache 2 min), en arrière-plan
    charger('convois').then(() => { const n = ((D.convois && D.convois.arrivees) || []).filter(a => a.quand == null || a.quand > Date.now()).length; if (n) ajouterVols('recu', 'E', '#5aa8ff', n, 'entree', 3); });
    const voler = (v) => {
      v.phase++;
      if (v.phase < 0) return;
      const p = v.phase % CYCLE;
      if (p === 0) { // départ : formation en éventail autour de la ligne port ↔ coin
        const ecart = ((v.rang % 2 ? 1 : -1) * Math.ceil(v.rang / 2)) * 14;
        const [a, b] = v.sens === 'entree' ? [COIN, port.ctr] : [port.ctr, COIN];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
        v.x = a[0] + (v.sens === 'entree' ? nx * ecart : 0); v.y = a[1] + (v.sens === 'entree' ? ny * ecart : 0);
        v.dx = (b[0] + (v.sens === 'entree' ? 0 : nx * ecart) - v.x) / TRAJET; v.dy = (b[1] + (v.sens === 'entree' ? 0 : ny * ecart) - v.y) / TRAJET;
        v.trace = [];
      }
      if (p < TRAJET) { v.x += v.dx; v.y += v.dy; v.a = Math.atan2(v.dy, v.dx); v.alpha = Math.min(1, p / 25, (TRAJET - p) / 30); }
      else { v.alpha = 0; return; }
      v.trace.push([v.x, v.y]); if (v.trace.length > (v.m === 'E' ? 60 : 14)) v.trace.shift();
    };
    // v1.68 : étoiles filantes, de temps en temps, dans les bandes d'espace (haut et bord gauche de l'image)
    const filantes = [];
    let prochaine = 60;
    const filer = () => {
      if (--prochaine <= 0) {
        prochaine = 90 + Math.random() * 150;
        const haut = Math.random() < .7, a = haut ? (Math.random() < .5 ? .2 + Math.random() * .25 : Math.PI - .2 - Math.random() * .25) : 1.25 + Math.random() * .2;
        filantes.push({ x: haut ? 40 + Math.random() * 820 : 5 + Math.random() * 45, y: haut ? Math.random() * 35 : 200 + Math.random() * 520, a, v: 7 + Math.random() * 4, vie: 0, fin: 18 + Math.random() * 14 });
      }
      for (let i = filantes.length - 1; i >= 0; i--) { const e = filantes[i]; e.x += Math.cos(e.a) * e.v; e.y += Math.sin(e.a) * e.v; if (++e.vie > e.fin) filantes.splice(i, 1); }
    };
    const etoiles = () => filantes.forEach(e => {
      const L = 70, al = Math.sin(Math.PI * e.vie / e.fin), x0 = e.x - Math.cos(e.a) * L, y0 = e.y - Math.sin(e.a) * L;
      const g = ctx.createLinearGradient(x0, y0, e.x, e.y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(220,240,255,${(.9 * al).toFixed(3)})`);
      ctx.strokeStyle = g; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(e.x, e.y); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${al.toFixed(3)})`; ctx.beginPath(); ctx.arc(e.x, e.y, 1.4, 0, Math.PI * 2); ctx.fill();
    });
    // v1.68 : la planète (haut droit) tourne doucement : bandes nuageuses translucides qui défilent, projetées sur la sphère.
    // Calque à part (sans la lueur des drones), recalculé pixel par pixel toutes les 3 images à partir d'une texture périodique.
    const PL = { x: 1118, y: 30, r: 140 }, PX = 960, PW = 240, PH = PL.y + PL.r, TW = 512, TH = 256;
    const tex = new Uint8ClampedArray(TW * TH * 4);
    for (let v = 0; v < TH; v++) {
      const lat = v / TH, bande = Math.sin(lat * 31) + .6 * Math.sin(lat * 57 + 1.3) + .4 * Math.sin(lat * 13 + .4);
      for (let u = 0; u < TW; u++) {
        const t = u / TW * Math.PI * 2; // fonctions périodiques en u : la texture se raccorde
        let n = bande + .9 * (Math.sin(t * 3 + lat * 9) * .5 + Math.sin(t * 7 + lat * 23 + 2) * .3 + Math.sin(t * 13 - lat * 40) * .2) - .4;
        const o = (v * TW + u) * 4, clair = n > 0;
        tex[o] = clair ? 250 : 110; tex[o + 1] = clair ? 228 : 68; tex[o + 2] = clair ? 196 : 38;
        tex[o + 3] = Math.round(Math.min(1, Math.abs(n)) * 70);
      }
    }
    // correspondance pixel → (longitude, latitude) de la sphère, et atténuation vers le bord du disque
    const pu = new Int16Array(PW * PH).fill(-1), pv = new Int16Array(PW * PH), pa = new Float32Array(PW * PH);
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
      const dx = x + PX - PL.x, dy = y - PL.y, w2 = PL.r * PL.r - dy * dy, i = y * PW + x;
      if (w2 <= dx * dx) continue;
      pu[i] = Math.round((Math.asin(dx / Math.sqrt(w2)) / Math.PI + .5) * TW / 2);
      pv[i] = Math.min(TH - 1, Math.round((Math.asin(dy / PL.r) / Math.PI + .5) * TH));
      const r = Math.hypot(dx, dy) / PL.r; pa[i] = r < .7 ? 1 : Math.max(0, (1 - r) / .3);
    }
    const pcv = document.createElement('canvas'); pcv.className = 'fz-fourmi-planete'; pcv.width = PW; pcv.height = PH;
    Object.assign(pcv.style, { left: PX + 'px', width: PW + 'px', height: PH + 'px' });
    cv.before(pcv);
    const pctx = pcv.getContext('2d'), pimg = pctx.createImageData(PW, PH), pd = pimg.data;
    let rot = 0;
    const planete = () => {
      const r0 = Math.floor(rot);
      for (let i = 0; i < PW * PH; i++) {
        if (pu[i] < 0) continue;
        const o = (pv[i] * TW + (pu[i] + r0) % TW) * 4, q = i * 4;
        pd[q] = tex[o]; pd[q + 1] = tex[o + 1]; pd[q + 2] = tex[o + 2]; pd[q + 3] = tex[o + 3] * pa[i];
      }
      pctx.putImageData(pimg, 0, 0);
    };
    let image = 0;
    const dessiner = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      if (image % 3 === 0) planete();
      etoiles();
      drones.forEach(vaisseau); vols.forEach(v => { if (v.alpha > 0) vaisseau(v); });
    };
    // Mouvement réduit demandé par le système, ou test automatisé (navigateur piloté : captures comparées) : scène figée.
    const fige = navigator.webdriver || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    drones.forEach(d => { for (let i = 0; i < 10; i++) avancer(d); });
    dessiner();
    if (!fige) {
      let avant = 0;
      const boucle = (t) => { if (t - avant >= 33) { avant = t; image++; rot = (rot + .12) % TW; filer(); drones.forEach(avancer); vols.forEach(voler); dessiner(); } requestAnimationFrame(boucle); };
      requestAnimationFrame(boucle);
    }

    // --- panneaux HUD : aperçu au survol (souris), panneau épinglé au clic (croix pour fermer, plusieurs à la fois) ---
    const ligne = (b) => `<div class="fz-fp-item">${b.photo ? `<img src="${esc(b.photo)}" alt="">` : '<i></i>'}<div><b>${esc(b.nom)}</b>${b.niv !== '' && b.niv != null ? ` <span class="fz-fp-niv">niv. ${esc(b.niv)}</span>` : ''}${b.effet ? `<small>${esc(b.effet)}</small>` : ''}</div></div>`;
    // v1.68 : icône néon du skin (mêmes dessins que les icônes du jeu remplacées, NEON_ICONS) devant les valeurs de ressources
    const ico = (nom) => {
      const d = NEON_ICONS.find(x => x[0] === nom); if (!d) return '';
      return `<svg class="fz-fp-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="${d[1]}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 calc(2.5px*var(--fz-glow)) ${d[1]})">${d[2].replace(/"C"/g, `"${d[1]}"`)}</svg>`;
    };
    const ICO = { nourriture: 'icone_pomme', materiaux: 'icone_bois' };
    const val = (lib, v, cls) => `<div class="fz-fp-ligne${cls ? ' ' + cls : ''}"><span>${lib}</span><b>${v}</b></div>`;
    const attente = (noms) => noms.some(n => !(n in D));
    const rech = (nom) => { const r = D.labo && D.labo[nom.toLowerCase()]; return r || { nom, niv: attente(['labo']) ? '…' : '' }; };
    // anneau de remplissage (même dessin que la page Ressources : 10 segments, du vert (vide) au rouge (plein))
    const anneau = (pct) => {
      const col = `hsl(${Math.round(120 * (1 - pct / 100))},85%,52%)`, R = 26, C = 2 * Math.PI * R, SEG = 10, segLen = C / SEG - 3.2;
      let s = '';
      for (let i = 0; i < SEG; i++) {
        const on = i < Math.floor(pct / 10) || (i === Math.floor(pct / 10) && pct % 10 >= 5);
        s += `<circle cx="32" cy="32" r="${R}" fill="none" stroke="${on ? col : 'rgba(255,255,255,.12)'}" stroke-width="6" stroke-dasharray="${segLen.toFixed(2)} ${(C - segLen).toFixed(2)}" stroke-dashoffset="${(-i * C / SEG).toFixed(2)}" transform="rotate(-90 32 32)"/>`;
      }
      return `<svg class="fz-fp-anneau" viewBox="0 0 64 64" width="64" height="64" style="filter:drop-shadow(0 0 calc(3px*var(--fz-glow)) ${col})">${s}<text x="32" y="33" text-anchor="middle" dominant-baseline="middle" font-family="Orbitron,Segoe UI,sans-serif" font-weight="700" font-size="14" fill="#fff">${Math.round(pct)}%</text></svg>`;
    };
    const entrepot = (n, k) => {
      const b = batiment(n), c = D.constr && b && D.constr[b.nom.toLowerCase()], s = stock(k);
      let h = b ? ligne(Object.assign({}, b, { effet: '' })) : '';
      h += '<div class="fz-fp-entrepot">' + (s.pct != null ? anneau(s.pct) : '') + '<div>'
        + (s.qte != null ? val(ico(ICO[k]) + 'En stock', fmt(s.qte)) : '')
        + (c && c.actuel != null ? val(ico(ICO[k]) + 'Capacité', fmt(c.actuel)) : attente(['constr']) ? val(ico(ICO[k]) + 'Capacité', '…') : '')
        + (c && c.suivant != null ? val(ico(ICO[k]) + `Capacité au niveau ${c.nivSuiv}`, fmt(c.suivant), 'fz-fp-suiv') : '')
        + '</div></div>';
      // v1.68 : alerte au-delà de 90 % (le module passe au rouge) et heure de remplissage lue sur la page Ressources
      const pl = D.ress && D.ress.plein && D.ress.plein[k], alerte = s.pct != null && s.pct >= SEUIL;
      if (pl) h += val(pl.dans ? 'Plein dans' : 'Entrepôt', pl.dans ? `${esc(pl.dans)} <small>(${esc(pl.le)})</small>` : 'plein !', alerte || !pl.dans ? 'fz-fp-alerte' : '');
      else if (attente(['ress'])) h += val('Plein dans', '…');
      if (alerte) h += '<div class="fz-fp-note fz-fp-alerte">⚠ Entrepôt rempli à plus de 90 % : la production au-delà de la capacité est perdue.</div>';
      return h;
    };
    const RENDU = {
      // Solarium + Couveuse + Technique de ponte : chacun +10 % de vitesse de ponte par niveau, additionnés
      ponte: () => {
        const so = batiment(7), cv = batiment(6), tp = rech('Technique de ponte');
        const pts = [so, cv].map(b => b ? num(b.niv) * 10 : 0).concat(tp.niv !== '…' ? [num(tp.niv) * 10] : []);
        const tot = pts.reduce((a, b) => a + b, 0);
        return [so, cv].filter(Boolean).map((b, i) => ligne(Object.assign({}, b, { effet: `Vitesse de ponte +${fmt(pts[i])} %` }))).join('')
          + ligne(Object.assign({}, tp, { effet: tp.effet || '' }))
          + val('Vitesse de ponte totale', attente(['labo']) ? '…' : `+${fmt(tot)} %`, 'fz-fp-total');
      },
      militaire: () => [5, 4].map(batiment).filter(Boolean).map(ligne).join('') + ligne(rech('Armes')) + ligne(rech('Bouclier Thoracique')),
      etables: () => [1, 2].map(batiment).filter(Boolean).map(ligne).join(''),
      nourriture: () => entrepot(9, 'nourriture'),
      materiaux: () => entrepot(10, 'materiaux'),
      champignonniere: () => {
        const b = batiment(3), r = D.ress, c = D.constr && b && D.constr[b.nom.toLowerCase()];
        let h = b ? ligne(Object.assign({}, b, { effet: '' })) : '';
        if (!r) return h + '<p class="fz-fp-note">Lecture de la production…</p>';
        const champi = r.champi || (c && c.actuel) || 0, solde = r.recN + champi - r.conso;
        const sg = (v) => `<span class="${v > 0 ? 'fz-pos' : v < 0 ? 'fz-neg' : ''}">${v > 0 ? '+' : v < 0 ? '−' : ''}${fmt(Math.abs(v))}</span>`;
        const n = ico('icone_pomme');
        return h + '<div class="fz-fp-sous">Nourriture par jour</div>' + val(n + 'Récolte du terrain', sg(r.recN)) + val(n + 'Champignonnière', sg(champi))
          + (c && c.suivant != null ? val(n + `Champignonnière au niveau ${c.nivSuiv}`, sg(c.suivant), 'fz-fp-suiv') : '')
          + val(n + 'Coût de l\'armée', sg(-r.conso)) + val(n + 'Reste', sg(solde), 'fz-fp-total');
      },
      dome: () => [11, 12].map(batiment).filter(Boolean).map(ligne).join(''),
      recherche: () => [8, 13].map(batiment).filter(Boolean).map(ligne).join('') + ['Génétique', 'Poison', 'Acide'].map(n => ligne(rech(n))).join(''),
      troupes: () => {
        const a = D.armee; if (!a || (comptePlus && attente(['reine']))) return '<p class="fz-fp-note">Lecture de l\'armée…</p>';
        // v1.70 : Compte + → quantités de la page Reine (armée totale, en déplacement comprise) ; sinon détail de la page Armée
        const rn = comptePlus && D.reine && D.reine.unites && D.reine.unites.length ? D.reine.unites : null;
        const us = (rn || a.unites || []).filter(u => u.n > 0);
        let h = rn ? '<div class="fz-fp-sous">Armée totale</div><p class="fz-fp-note">Page Reine : unités en déplacement comprises.</p>'
          : `<div class="fz-fp-sous">Unités présentes</div><p class="fz-fp-note">Page Armée : ${comptePlus ? 'page Reine illisible' : 'sans Compte +'}, les unités en déplacement ne sont pas comptées.</p>`;
        h += us.length ? '<table class="fz-fp-armee">' + us.map(u => { const hit = UNIT_COLORS.find(([re]) => re.test(u.nom)); return `<tr style="color:${hit ? hit[1] : 'inherit'}"><td>${esc(u.nom)}</td><td>${fmt(u.n)}</td></tr>`; }).join('')
          + `<tr class="fz-fp-tot"><td>Total</td><td>${fmt(us.reduce((s, u) => s + u.n, 0))}</td></tr></table>` : '<p class="fz-fp-note">Aucune unité.</p>';
        // v1.74 : bouton de copie de l'armée affichée (même format que « Copier mon armée » de la page Reine)
        if (us.length) h += `<button type="button" class="fz-fp-copie" data-armee="${esc(JSON.stringify(us.map(u => ({ nom: u.nom, n: u.n }))))}">⧉ Copier l'armée</button>`;
        /* v1.74 : avec l'armée totale (Compte +), statistiques recalculées sur toutes les unités : caractéristiques de la page Reine
           (avec bonus de Bouclier et d'Armes), ou à défaut celles de base (RC_STATS) × (1 + 10 % par niveau). Les statistiques de la
           page Armée ne comptent que les unités présentes. */
        let st = a.vie ? { base: a.vie.base, vie: a.vie.base + a.vie.bouc, att: a.att, def: a.def } : null;
        if (rn) {
          const nb = a.vie ? a.vie.nivBouc : 0, na = a.nivArme || 0;
          st = rn.reduce((t, u) => {
            const b = u.base || rcStats(u.nom); if (!b) return t;
            const k = u.bonus || [b[0] * (1 + .1 * nb), b[1] * (1 + .1 * na), b[2] * (1 + .1 * na)];
            t.base += u.n * b[0]; t.vie += u.n * k[0]; t.att += u.n * k[1]; t.def += u.n * k[2]; return t;
          }, { base: 0, vie: 0, att: 0, def: 0 });
        }
        if (st) {
          // vie si toute l'armée était au même endroit : base + bouclier + bonus du lieu (Dôme 10 % + 5 %/niv, Loge 30 % + 15 %/niv, sur la base)
          const v = (bonus) => st.vie + st.base * bonus, nd = a.nivDome || 0, nl = a.nivLoge || 0;
          h += '<div class="fz-fp-sous">Statistiques</div>'
            + val(ico('icone_coeur') + 'Vie sur le terrain de chasse', fmt(v(0))) + val(ico('icone_coeur') + `Vie au Dôme (${nd})`, fmt(v(nd ? .10 + .05 * nd : 0)))
            + val(ico('icone_coeur') + `Vie en Loge (${nl})`, fmt(v(nl ? .30 + .15 * nl : 0)))
            + val(ico('icone_degat_attaque') + 'Dégâts en attaque', fmt(st.att)) + val(ico('icone_degat_defense') + 'Dégâts en défense', fmt(st.def))
            + val(ico('icone_pomme') + (rn ? 'Consommation journalière (unités présentes)' : 'Consommation journalière'), fmt(a.conso || 0));
        }
        return h;
      },
      // Port spatial : mouvements en cours / permis (niveau de Vitesse de chasse ou d'attaque + 1), capacité des convois
      port: () => {
        const ms = mouvements().filter(Boolean), lab = D.labo || {}, cv = D.convois;
        const permis = { chasse: lab['vitesse de chasse'], attaque: lab["vitesse d'attaque"] };
        let h = ms.length ? '' : '<p class="fz-fp-note">Mouvements en cours : boîte Compte + absente de la page.</p>';
        h += ms.map(m => {
          const p = permis[m.cle], max = p ? ` / ${p.niv + 1}` : m.cle === 'convoi' ? '' : attente(['labo']) ? ' / …' : '';
          return `<div class="fz-fp-mouv" style="--fz-zone:${m.c}"><div class="fz-fp-mt"><b>${esc(m.titre)}</b><span><b>${m.nb}${max}</b>${m.tps ? ' · ' + esc(m.tps) : ''}</span></div>`
            + (m.det.length ? `<table>${m.det.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>` : '') + '</div>';
        }).join('');
        // v1.74 : convois en route vers le joueur (page Convois), compte à rebours d'après l'heure d'arrivée ; arrivés = retirés
        const rebours = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
        const arr = cv && cv.arrivees ? cv.arrivees.filter(a => a.quand == null || a.quand > Date.now()) : [];
        if (arr.length) h += `<div class="fz-fp-mouv" style="--fz-zone:#4ade80"><div class="fz-fp-mt"><b>Convois en route vers toi</b><span><b>${arr.length}</b></span></div><table>`
          + arr.map(a => `<tr><td>${esc(a.de)}</td><td>${a.nour ? ico('icone_pomme') + fmt(a.nour) + ' ' : ''}${a.mat ? ico('icone_bois') + fmt(a.mat) : ''}</td><td>${a.quand ? `${esc(a.heure)} · ${rebours(a.quand - Date.now())}` : esc(a.dans)}</td></tr>`).join('')
          + '</table></div>';
        if (cv && cv.tot) h += '<div class="fz-fp-sous">Capacité des convois</div>' + val(ico('icone_ouvriere') + 'Ouvrières disponibles', fmt(cv.dispo))
          + val(ico('icone_pomme') + ico('icone_bois') + 'Livrable sans découvrir le TdC', fmt(cv.dispo * cv.cap)) + val(ico('icone_pomme') + ico('icone_bois') + 'Livrable avec 100 % des ouvrières', fmt(cv.tot * cv.cap))
          + `<p class="fz-fp-note">${cv.cap.toLocaleString('fr-FR')} ressources par ouvrière (Étable à pucerons niv. ${cv.bonus})</p>`;
        else if (attente(['convois'])) h += '<p class="fz-fp-note">Lecture des convois…</p>';
        return h;
      },
    };
    const BESOINS = { ponte: ['labo'], militaire: ['labo'], recherche: ['labo'], nourriture: ['constr', 'ress'], materiaux: ['constr', 'ress'], champignonniere: ['ress', 'constr'], troupes: comptePlus ? ['armee', 'reine'] : ['armee'], port: ['labo', 'convois'] };
    const html = (z, epingle) => `<div class="fz-fp-titre">${esc(z.titre)}${epingle ? `<a class="fz-fp-page" href="${z.page}" title="Ouvrir la page">›</a><button type="button" class="fz-fp-x" title="Fermer">×</button>` : ''}</div><div class="fz-fp-corps">${RENDU[z.id]()}</div>`;

    const dock = document.createElement('div'); dock.className = 'fz-fourmi-dock'; scene.after(dock);
    // v1.74 : bouton « Copier l'armée » des panneaux (contenu redessiné régulièrement : clic écouté sur le document)
    document.addEventListener('click', async (e) => {
      const b = e.target.closest && e.target.closest('.fz-fp-copie'); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      let list = []; try { list = JSON.parse(b.dataset.armee || '[]'); } catch (err) {}
      const txt = armyText(list); if (!txt) return;
      await copyText(txt); b.classList.add('fz-ok'); b.textContent = 'Armée copiée ✓';
      setTimeout(() => { b.classList.remove('fz-ok'); b.textContent = '⧉ Copier l\'armée'; }, 2000);
    }, true);
    const etroit = () => W * k < 600; // petit écran : les panneaux épinglés s'empilent sous la scène
    const epingles = []; // zones épinglées, dans l'ordre d'ouverture
    const chevauche = (a, b) => a.l < b.l + b.w + 6 && b.l < a.l + a.w + 6 && a.t < b.t + b.h + 6 && b.t < a.t + a.h + 6;
    // place un panneau près de sa zone, sans recouvrir les panneaux déjà épinglés (sinon : premier emplacement libre ;
    // s'il n'y en a plus, strict → null et le panneau va sous la scène)
    const placer = (z, el, autres, strict) => {
      const sw = W * k, sh = H * k, pw = Math.min(340, sw - 16);
      el.style.width = pw + 'px'; el.style.maxHeight = (sh - 16) + 'px';
      const ph = Math.min(el.offsetHeight, sh - 16);
      const [x0, y0, x1, y1] = z.box.map(v => v * k), cy = (y0 + y1) / 2 - ph / 2, cx = (x0 + x1) / 2 - pw / 2;
      const borne = (l, t) => ({ l: Math.max(8, Math.min(sw - pw - 8, l)), t: Math.max(8, Math.min(sh - ph - 8, t)), w: pw, h: ph });
      const cands = [borne(x1 + 12, cy), borne(x0 - 12 - pw, cy), borne(cx, y1 + 12), borne(cx, y0 - 12 - ph)];
      for (let t = 8; t <= sh - ph - 8; t += 24) for (let l = 8; l <= sw - pw - 8; l += 24) cands.push(borne(l, t));
      const r = cands.find(c => !autres.some(o => chevauche(c, o))) || (strict ? null : cands[0]);
      if (!r) return null;
      el.style.left = Math.round(r.l) + 'px'; el.style.top = Math.round(r.t) + 'px';
      return r;
    };
    const rect = (el) => ({ l: el.offsetLeft, t: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    const replacer = () => {
      const faits = [];
      dock.style.maxWidth = Math.floor(W * k) + 'px';
      epingles.filter(z => !z.libre).forEach(z => {
        const el = z.panneau;
        let r = null;
        if (!etroit()) { if (el.parentNode !== scene) scene.appendChild(el); el.classList.remove('fz-dock'); r = placer(z, el, faits, true); }
        if (r) faits.push(r);
        else { if (el.parentNode !== dock) dock.appendChild(el); el.classList.add('fz-dock'); el.style.left = el.style.top = el.style.width = el.style.maxHeight = ''; }
      });
    };
    const rafraichir = (z) => {
      if (apercu.zone === z) { apercu.innerHTML = html(z, false); placer(z, apercu, epingles.filter(x => x.panneau.parentNode === scene).map(x => rect(x.panneau))); }
      if (z.panneau) { const c = z.panneau.querySelector('.fz-fp-corps'), n = RENDU[z.id](); if (c && c.dataset.k !== n) { c.innerHTML = n; c.dataset.k = n; replacer(); } }
    };
    const preparer = (z) => (BESOINS[z.id] || []).forEach(n => { if (!(n in D)) charger(n).then(() => rafraichir(z)); });
    const apercu = document.createElement('div'); apercu.className = 'fz-fourmi-panneau fz-apercu'; scene.appendChild(apercu);
    const montrer = (z) => {
      if (z.panneau || etroit()) return;
      apercu.zone = z; apercu.style.setProperty('--fz-zone', z.c); apercu.innerHTML = html(z, false); apercu.classList.add('fz-on');
      placer(z, apercu, epingles.filter(x => x.panneau.parentNode === scene).map(x => rect(x.panneau)));
      z.el.classList.add('fz-on'); preparer(z);
    };
    const cacherApercu = (z) => { if (apercu.zone === z) { apercu.zone = null; apercu.classList.remove('fz-on'); } if (!z.panneau) z.el.classList.remove('fz-on'); };
    const fermer = (z) => { if (!z.panneau) return; z.panneau.remove(); z.panneau = null; z.libre = false; epingles.splice(epingles.indexOf(z), 1); z.el.classList.remove('fz-on', 'fz-pin'); replacer(); };
    // v1.68 : un panneau épinglé se déplace en tirant sa barre de titre (souris ou doigt), y compris hors du cadre de l'image.
    // Au premier déplacement il est posé sur la page (body) : il n'est plus replacé automatiquement, la croix le ferme toujours.
    const deplacable = (z, el) => {
      const tete = el.querySelector('.fz-fp-titre');
      tete.addEventListener('pointerdown', (e) => {
        if (e.button || e.target.closest('a,button')) return;
        const r0 = el.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top, x0 = e.clientX, y0 = e.clientY;
        let o = null; // origin du positionnement, en coordonnées de la page
        const bouger = (ev) => {
          if (ev.pointerId !== e.pointerId) return;
          if (!o) {
            if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 5) return;
            el.style.width = r0.width + 'px'; el.style.maxHeight = Math.min(r0.height, innerHeight - 16) + 'px';
            el.classList.remove('fz-dock'); el.classList.add('fz-libre'); document.body.appendChild(el);
            el.style.left = el.style.top = '0px'; const r = el.getBoundingClientRect(); o = [r.left + scrollX, r.top + scrollY];
            if (!z.libre) { z.libre = true; replacer(); }
          }
          ev.preventDefault();
          const l = Math.max(0, Math.min(document.documentElement.clientWidth - 40, ev.clientX - dx)) + scrollX - o[0];
          el.style.left = Math.round(l) + 'px'; el.style.top = Math.round(Math.max(0, ev.clientY - dy) + scrollY - o[1]) + 'px';
        };
        // écoute sur la fenêtre : la capture du pointeur serait perdue quand le panneau change de parent
        const fin = (ev) => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', bouger); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin); };
        addEventListener('pointermove', bouger, { passive: false }); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
      });
    };
    const epingler = (z) => {
      cacherApercu(z);
      if (z.panneau) { z.panneau.classList.remove('fz-flash'); void z.panneau.offsetWidth; z.panneau.classList.add('fz-flash'); return; }
      const el = document.createElement('div'); el.className = 'fz-fourmi-panneau fz-pin fz-on';
      el.style.setProperty('--fz-zone', z.c); el.innerHTML = html(z, true);
      el.querySelector('.fz-fp-x').addEventListener('click', (e) => { e.stopPropagation(); fermer(z); });
      z.panneau = el; epingles.push(z); z.el.classList.add('fz-on', 'fz-pin');
      deplacable(z, el);
      replacer(); preparer(z);
    };
    // v1.68 : entrepôts remplis à plus de 90 % : contour rouge clignotant permanent (la jauge du jeu est relue toutes les 5 s)
    const alertes = () => ZONES.forEach(z => { if (z.id === 'nourriture' || z.id === 'materiaux') { const s = stock(z.id); z.el.classList.toggle('fz-alerte', s.pct != null && s.pct >= SEUIL); } });
    setTimeout(alertes); setInterval(alertes, 5000);
    // le Port spatial suit les comptes à rebours du jeu
    setInterval(() => { const z = ZONES.find(x => x.id === 'port'); if (z.panneau || apercu.zone === z) rafraichir(z); }, 1000);
    window.addEventListener('resize', replacer);
    ZONES.forEach(z => {
      const el = document.createElementNS(NS, 'polygon');
      el.setAttribute('points', z.p.map(q => q.join(',')).join(' '));
      el.style.setProperty('--fz-zone', z.c);
      const titre = document.createElementNS(NS, 'title'); titre.textContent = z.titre; el.appendChild(titre);
      z.el = el;
      // sur écran tactile le navigateur simule mouseenter juste avant le clic : l'aperçu n'est montré qu'à la souris
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') montrer(z); });
      el.addEventListener('pointerleave', () => cacherApercu(z));
      el.addEventListener('click', () => epingler(z));
      svg.appendChild(el);
    });
  }
