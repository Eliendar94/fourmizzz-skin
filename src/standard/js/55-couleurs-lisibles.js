  // ---------- v1.89 : couleurs lisibles sur le fond beige (variante standard) ----------
  // Les fragments communs posent en ligne des couleurs claires, prévues pour le fond sombre du Futuriste : unités aux
  // couleurs de la page Stat (file de ponte, Armée, rapports de combat), temps de trajet et TDC (vert → rouge), libellés des
  // anneaux de la page Ressources, flèches des vignettes de la messagerie. Ici, toute couleur posée en ligne dans la page
  // et trop claire est ramenée à la même luminosité (même teinte, même priorité !important) : verts, jaunes et cyans
  // deviennent lisibles et s'harmonisent avec le vert du jeu (#0d7405). Les gris (peu saturés) ne sont pas touchés.
  const FZS_LUM_MAX = 0.30; // luminosité HSL maximale (0-1)
  // v1.92 : au lieu d'assombrir la teinte (verts et jaunes devenaient ternes, kaki ou olive), elle est remplacée par la couleur
  // franche correspondante de la palette du jeu (design7.css : rouge #c5130f, orange #b35c00, vert #0d7405, bleu #1e58b8),
  // complétée de quelques tons de même force ; entre deux repères, mélange des deux (dégradé vert → rouge du temps de trajet).
  const FZS_REPERES = [[0, [197, 19, 15]], [30, [179, 92, 0]], [50, [168, 104, 0]], [60, [138, 118, 0]], [90, [95, 125, 0]], [120, [13, 116, 5]],
    [175, [0, 115, 110]], [215, [30, 88, 184]], [270, [100, 40, 180]], [320, [170, 20, 120]], [360, [197, 19, 15]]];
  function fzsTeinteJeu(h) {
    let i = 0; while (i < FZS_REPERES.length - 2 && FZS_REPERES[i + 1][0] <= h) i++;
    const [h0, a] = FZS_REPERES[i], [h1, b] = FZS_REPERES[i + 1], k = (h - h0) / (h1 - h0);
    return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(', ')})`;
  }
  const FZS_LUM_MIN_SOMBRE = 0.40; // v2.13 : luminosité HSL minimale sur le panneau sombre des rapports de combat
  function fzsEclaircir(el, c) {
    const m = c.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/); if (!m) return;
    const [r, g, b] = [m[1], m[2], m[3]].map((v) => v / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    if (l >= FZS_LUM_MIN_SOMBRE || d === 0) return;
    const s = d / (1 - Math.abs(2 * l - 1));
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = Math.round(h * 60 + 360) % 360;
    el.style.setProperty('color', `hsl(${h}, ${Math.round(Math.min(s, 1) * 100)}%, ${FZS_LUM_MIN_SOMBRE * 100}%)`, el.style.getPropertyPriority('color'));
  }
  function couleursLisibles() {
    document.querySelectorAll('#centre [style*="color"], #fz-arr-pop [style*="color"]').forEach((el) => {
      const c = el.style.color; if (!c || el.dataset.fzsCouleur === c) return;
      // v2.00 : Jeune Soldate Naine (#9FE855) un peu trop claire sur le beige : vert plus foncé, même teinte (v2.01 : d'un cran de plus)
      // v2.13 : rapports de combat sur panneau brun foncé : couleurs d'origine des unités, sauf les plus sombres (Naines d'élite,
      // Concierges d'élite, Soldates d'élite…) éclaircies à même teinte pour rester lisibles
      if (el.closest('div.fz-rc')) { fzsEclaircir(el, c); el.dataset.fzsCouleur = el.style.color; return; }
      if (c === 'rgb(159, 232, 85)' && el.closest('.fz-unit, .fz-unit-qty')) { el.style.setProperty('color', '#58a618', el.style.getPropertyPriority('color')); el.dataset.fzsCouleur = el.style.color; return; }
      if (el.closest('td.fmz-mem-role, .fz-unit, .fz-unit-qty')) return; // v1.98 : unités aux couleurs d'origine du jeu (v1.99 : sans liseré)
      if (el.closest('#tabMembresAlliance')) return; // v2.22 : page Membres laissée telle que le jeu et fmz-moderne l'affichent (v1.95 : grades)
      const m = c.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/); if (!m) return;
      const [r, g, b] = [m[1], m[2], m[3]].map((v) => v / 255);
      const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
      const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
      if (l <= FZS_LUM_MAX || s < 0.25) { el.dataset.fzsCouleur = c; return; }
      let h = 0;
      if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h = Math.round(h * 60 + 360) % 360;
      el.style.setProperty('color', fzsTeinteJeu(h), el.style.getPropertyPriority('color'));
      el.dataset.fzsCouleur = el.style.color;
    });
  }

  // v1.94 : suivi par MutationObserver au lieu d'un passage toutes les 700 ms. Certains fragments reposent leur couleur claire
  // chaque seconde (temps de trajet de la page Membres) : corrigée avant l'affichage suivant, elle ne clignote plus.
  // Nos propres corrections déclenchent une mutation de plus, sans effet (data-fzs-couleur identique).
  function couleursLisiblesSuivre() {
    let prevu = false;
    const obs = new MutationObserver(() => { if (!prevu) { prevu = true; queueMicrotask(() => { prevu = false; couleursLisibles(); }); } });
    const cibles = () => ['centre', 'fz-arr-pop'].map((id) => document.getElementById(id)).filter(Boolean);
    const suivis = new WeakSet();
    const brancher = () => cibles().forEach((el) => { if (!suivis.has(el)) { suivis.add(el); obs.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] }); } });
    brancher(); setInterval(() => { brancher(); couleursLisibles(); }, 3000); // #fz-arr-pop est créé plus tard ; filet de sécurité
  }
