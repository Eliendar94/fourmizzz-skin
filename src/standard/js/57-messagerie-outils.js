  // ---------- v2.14 : Messagerie, boutons de copie des rapports de combat et réglages ----------
  // Variante standard et script « Messagerie + ». Rien n'est envoyé au jeu : la copie va dans le presse-papiers du joueur,
  // et les réglages sont enregistrés dans le navigateur (localStorage, propre à chaque serveur).

  // --- Réglages ---
  const MSG_REGLAGES_CLE = 'fzMessagerieReglages';
  // vignettes réglables, dans l'ordre du panneau, avec leur couleur d'origine (MSG_TAGS de 34-messagerie-tags.js)
  const MSG_VIGNETTES = [...new Map(MSG_TAGS.map(([, l, c]) => [l, c])).entries()]
    .concat([['Système', '#9a9a9a'], ['Message', '#b77cff'], ['Message groupé', '#b77cff']]);
  const MSG_OPTIONS = [
    ['couleurs', 'Couleurs des unités et panneau des rapports'],
    ['bilan', 'Bilan en fin de combat / de chasse'],
    ['nombres', 'Grands nombres abrégés (10.000M…)'],
    ['copie', 'Boutons de copie sous les rapports de combat'],
  ];
  function msgReglages() {
    let r = {};
    try { r = JSON.parse(localStorage.getItem(MSG_REGLAGES_CLE)) || {}; } catch (e) { r = {}; }
    const o = { couleurs: true, bilan: true, nombres: true, copie: true, ...r };
    o.vignettes = { ...(r.vignettes || {}) };
    return o;
  }
  function msgEnregistrer(r) { try { localStorage.setItem(MSG_REGLAGES_CLE, JSON.stringify(r)); } catch (e) { /* stockage refusé */ } }
  // options globales : classes sur <html> (le CSS s'en sert ; posées dès le chargement, avant la mise en forme des rapports)
  function msgAppliquerClasses(r) {
    const h = document.documentElement;
    h.classList.toggle('fz-msg-sans-couleurs', !r.couleurs);
    h.classList.toggle('fz-msg-sans-bilan', !r.bilan);
    h.classList.toggle('fz-msg-nombres-bruts', !r.nombres);
    h.classList.toggle('fz-msg-sans-copie', !r.copie);
  }
  if (document.documentElement) msgAppliquerClasses(msgReglages());
  else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); msgAppliquerClasses(msgReglages()); } }).observe(document, { childList: true });
  // couleurs des vignettes : la couleur d'origine est gardée dans data-fz-defaut pour pouvoir y revenir
  function msgCouleursVignettes() {
    const v = msgReglages().vignettes;
    document.querySelectorAll('#messagerie .fz-tag').forEach((t) => {
      if (!t.dataset.fzDefaut) t.dataset.fzDefaut = t.style.getPropertyValue('--tag');
      const l = t.firstChild && t.firstChild.textContent.trim();
      const c = (l && v[l]) || t.dataset.fzDefaut;
      if (t.style.getPropertyValue('--tag') !== c) t.style.setProperty('--tag', c);
    });
  }
  // après un changement de « nombres » : abréviations et bilans refaits
  function msgRafraichirNombres() {
    document.querySelectorAll('.fz-abr-ok').forEach((el) => el.classList.remove('fz-abr-ok'));
    document.querySelectorAll('#messagerie .fz-bilan').forEach((b) => { delete b.dataset.cle; });
    rcAbregerTout(); bilanCombats();
  }

  // panneau des réglages : bouton dans une barre placée juste avant la messagerie (hors de son formulaire, pour que
  // « tout cocher » et la suppression de messages du jeu n'y touchent pas)
  function msgPanneauReglages() {
    const m = document.getElementById('messagerie');
    if (!m || document.getElementById('fz-msg-barre')) return;
    const barre = document.createElement('div'); barre.id = 'fz-msg-barre';
    const bouton = document.createElement('button'); bouton.type = 'button'; bouton.className = 'fz-msg-btn';
    bouton.textContent = '⚙ Réglages de la messagerie';
    const panneau = document.createElement('div'); panneau.id = 'fz-msg-reglages'; panneau.hidden = true;
    barre.append(bouton, panneau);
    m.parentNode.insertBefore(barre, m);
    bouton.addEventListener('click', () => { panneau.hidden = !panneau.hidden; if (!panneau.hidden) remplir(); });
    function remplir() {
      const r = msgReglages();
      panneau.textContent = '';
      const titre = (t) => { const h = document.createElement('div'); h.className = 'fz-msg-reglages-titre'; h.textContent = t; panneau.appendChild(h); };
      titre('Modules');
      MSG_OPTIONS.forEach(([k, lib]) => {
        const lab = document.createElement('label'); lab.className = 'fz-msg-option';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!r[k];
        cb.addEventListener('change', () => {
          const n = msgReglages(); n[k] = cb.checked; msgEnregistrer(n); msgAppliquerClasses(n);
          if (k === 'nombres') msgRafraichirNombres();
        });
        lab.append(cb, ' ' + lib); panneau.appendChild(lab);
      });
      titre('Couleurs des vignettes');
      const grille = document.createElement('div'); grille.className = 'fz-msg-vignettes';
      MSG_VIGNETTES.forEach(([l, defaut]) => {
        const lab = document.createElement('label'); lab.className = 'fz-msg-vignette';
        const apercu = document.createElement('span'); apercu.className = 'fz-tag'; apercu.textContent = l;
        const c = r.vignettes[l] || defaut;
        apercu.style.setProperty('--tag', c);
        const inp = document.createElement('input'); inp.type = 'color'; inp.value = c;
        inp.addEventListener('input', () => {
          apercu.style.setProperty('--tag', inp.value);
          const n = msgReglages(); n.vignettes[l] = inp.value; msgEnregistrer(n); msgCouleursVignettes();
        });
        lab.append(inp, apercu); grille.appendChild(lab);
      });
      panneau.appendChild(grille);
      const raz = document.createElement('button'); raz.type = 'button'; raz.className = 'fz-msg-btn';
      raz.textContent = 'Couleurs d’origine';
      raz.addEventListener('click', () => { const n = msgReglages(); n.vignettes = {}; msgEnregistrer(n); msgCouleursVignettes(); remplir(); });
      panneau.appendChild(raz);
    }
  }

  // --- Copie des rapports de combat (pas des chasses) ---
  // Texte du rapport tel que le jeu l'a écrit : les nombres complets (pas les abréviations, affichées par CSS), une ligne
  // par <br>. BBCode pour le forum du jeu : [b]…[/b] pour le gras, [player]Pseudo[/player] pour les liens vers un joueur.
  function rcTexte(noeud, bb) {
    let t = '';
    noeud.childNodes.forEach((n) => {
      if (n.nodeType === 3) { t += n.textContent; return; }
      if (n.nodeType !== 1 || n.classList.contains('fz-rc-copie')) return;
      if (n.nodeName === 'BR') { t += '\n'; return; }
      const dedans = rcTexte(n, bb);
      if (n.nodeName === 'A' && /[?&]Pseudo=/i.test(n.getAttribute('href') || '')) t += bb ? '[player]' + dedans.trim() + '[/player]' : dedans;
      else if (bb && /^(STRONG|B)$/.test(n.nodeName) && dedans.trim()) t += '[b]' + dedans + '[/b]';
      else t += dedans;
    });
    return t;
  }
  /* v2.15 : date et heure du rapport (colonne de gauche « 28/11/26 à 00h52 », ou div.date_envoi), en tête de la copie */
  function rcDate(d) {
    const tr = d.closest('tr');
    const td = tr && tr.querySelector('td.expe'), de = tr && tr.querySelector('.date_envoi');
    const t = [td, de].map((el) => el && el.textContent.replace(/\s+/g, ' ').trim()).find((x) => x && /\d{1,2}h\d{2}/.test(x));
    return t || '';
  }
  const rcTexteFinal = (d, bb) => (rcDate(d) ? (bb ? '[b]' + rcDate(d) + '[/b]' : rcDate(d)) + '\n' : '') + rcTexte(d, bb).split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).join('\n')
    .replace(/\n{3,}/g, '\n\n').trim();
  function copierTexte(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } finally { ta.remove(); }
    return Promise.resolve();
  }
  function rcBoutonsCopie() {
    document.querySelectorAll('#messagerie div.contenuJoueur.fz-rc:not(.fz-rc-chasse)').forEach((d) => {
      if (d.nextElementSibling && d.nextElementSibling.classList.contains('fz-rc-copie')) return;
      const boite = document.createElement('div'); boite.className = 'fz-rc-copie';
      [['Copier pour Discord', false], ['Copier en BBCode (forum)', true]].forEach(([lib, bb]) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'fz-msg-btn'; b.textContent = lib;
        b.addEventListener('click', () => {
          copierTexte(rcTexteFinal(d, bb)).then(() => { b.textContent = 'Copié ✓'; }, () => { b.textContent = 'Copie impossible'; })
            .then(() => setTimeout(() => { b.textContent = lib; }, 1500));
        });
        boite.appendChild(b);
      });
      d.after(boite);
    });
  }

  function messagerieOutils() {
    const m = document.getElementById('messagerie');
    if (!m) return;
    msgPanneauReglages(); msgCouleursVignettes(); rcBoutonsCopie(); convoisGras(); msgColonneMobile();
    new MutationObserver(() => { msgCouleursVignettes(); rcBoutonsCopie(); convoisGras(); msgColonneMobile(); }).observe(m, { childList: true, subtree: true });
    setInterval(() => { msgCouleursVignettes(); msgColonneMobile(); }, 1500); // les vignettes sont posées toutes les 1,5 s par tagMessages()
  }

  // --- v2.16 : messages de convoi, quantités livrées et pseudos en gras ---
  /* Le titre (« Convoi livré à X », « Convoi reçu de X ») est dans la ligne d'en-tête qui précède la conversation : il dit
     qu'il s'agit d'un convoi et donne le pseudo, mis en gras partout où il apparaît dans le message (lien ou texte simple).
     Seul le texte est enveloppé dans des <span> : le texte d'origine reste lisible par les autres scripts. */
  const CONVOI_NB = /\d{1,3}(?:[   ]\d{3})+|\d+/g;
  const convoiEchapper = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // titres des messages du jeu : pseudo en gras (v2.17 : combats, invasions, butins, vols ; v2.16 : convois, avec la quantité)
  //   « Attaque réussie contre X : … », « Attaque annulée contre X : … », « Invasion de X : … », « Butin chez X : 144 435 cm² »,
  //   « Vol par X : 96 127 cm² », « Convoi livré à 1234 : 582 239 300 962 » (quantité déjà abrégée parfois)
  const TITRE_PSEUDO = /^(\s*(?:convoi\s[\s\S]*?\s(?:à|de|par|pour)|attaque\s[\s\S]*?\scontre|invasion\s+de|butin\s+chez|vol\s+par)\s+)([^:]+?)(\s*:\s*|\s*$)([\s\S]*)$/i;
  function convoisTitres() {
    document.querySelectorAll('#messagerie a.intitule_message:not(.fz-titre-ok)').forEach((a) => {
      const n = [...a.childNodes].find((x) => x.nodeType === 3 && TITRE_PSEUDO.test(x.textContent));
      if (!n) return;
      a.classList.add('fz-titre-ok');
      const [, debut, pseudo, sep, reste] = n.textContent.match(TITRE_PSEUDO);
      const frag = document.createDocumentFragment();
      frag.append(debut, rcSpan('fz-msg-pseudo', pseudo), sep);
      const convoi = /^\s*convoi/i.test(debut), q = convoi && reste.match(/^([\d \u00a0\u202f]*\d)([\s\S]*)$/);
      if (q) { frag.appendChild(rcSpan('fz-convoi-val', q[1])); if (q[2]) frag.append(q[2]); }
      else if (reste) frag.append(reste); // butin / vol : les cm² restent du texte, colorés par colorFloods()
      n.replaceWith(frag);
      if (convoi) a.querySelectorAll('.fz-abr').forEach((x) => x.classList.add('fz-convoi-val')); // quantité déjà abrégée
    });
  }
  function convoisGras() {
    convoisTitres();
    document.querySelectorAll('#messagerie tr.contenu_conversation').forEach((tr) => {
      const tete = tr.previousElementSibling, a = tete && tete.querySelector('a.intitule_message');
      if (!a || !/^\s*convoi/i.test(a.textContent)) return;
      const pm = a.textContent.replace(/\s+/g, ' ').match(/\s(?:à|de|par|pour)\s+([^:]+?)\s*(?::.*)?$/i);
      const pseudo = pm && pm[1].trim();
      tr.querySelectorAll('div.contenuJoueur:not(.fz-convoi)').forEach((d) => {
        d.classList.add('fz-convoi');
        d.querySelectorAll('a[href*="Pseudo="]').forEach((l) => l.classList.add('fz-convoi-pseudo'));
        const motif = new RegExp((pseudo ? '(' + convoiEchapper(pseudo) + ')|' : '') + '(\\d{1,2}h\\d{2})|(' + CONVOI_NB.source + ')', 'g');
        const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), nodes = [];
        let n;
        while ((n = w.nextNode())) if (!n.parentNode.closest('a, .fz-convoi-val, .fz-convoi-pseudo')) nodes.push(n);
        nodes.forEach((node) => {
          const t = node.textContent; let last = 0, frag = null, m;
          motif.lastIndex = 0;
          while ((m = motif.exec(t))) {
            const heure = pseudo ? m[2] : m[1];
            if (heure) continue; // heures (12h30) laissées telles quelles
            frag = frag || document.createDocumentFragment();
            frag.appendChild(document.createTextNode(t.slice(last, m.index)));
            frag.appendChild(rcSpan(pseudo && m[1] ? 'fz-convoi-pseudo' : 'fz-convoi-val', m[0]));
            last = m.index + m[0].length;
          }
          if (!frag) return;
          frag.appendChild(document.createTextNode(t.slice(last)));
          node.replaceWith(frag);
        });
      });
    });
  }

  // --- v2.18 : téléphone (v2.19 : et ordinateur), colonne de l'expéditeur recréée pour la vignette, expéditeur devant le titre des messages ---
  /* Sous 61em, la colonne des participants (masquée depuis la v1.85) revient, mais n'affiche plus qu'une copie de la vignette
     de type (la vignette d'origine, devant le titre, est masquée). Pour les messages entre joueurs (Message, Message groupé),
     le titre est précédé de l'expéditeur : « moiloic57 [NPF] : Salut ! » (participants sans « Moi » ; message groupé :
     les deux premiers noms, expéditeur d'origine et dernière réponse ; « À … » dans
     « Envoyés »). v2.19 : même présentation sur ordinateur. Le texte d'origine reste dans la page. */
  function msgColonneMobile() {
    document.querySelectorAll('#messagerie tr.en_tete_message').forEach((tr) => {
      const td = tr.querySelector('td.td_participants'), tag = tr.querySelector('td.td_objet .fz-tag');
      if (!td || !tag) return;
      let copie = td.querySelector('.fz-tag-col');
      if (!copie || copie.dataset.src !== tag.textContent + '|' + tag.style.getPropertyValue('--tag')) {
        if (copie) copie.remove();
        copie = tag.cloneNode(true); copie.classList.add('fz-tag-col');
        copie.dataset.src = tag.textContent + '|' + tag.style.getPropertyValue('--tag');
        td.appendChild(copie);
      }
      tr.classList.add('fz-ligne-col');
      const libelle = tag.firstChild && tag.firstChild.textContent.trim();
      const a = tr.querySelector('a.intitule_message');
      if (!a || !/^Message( group[ée])?$/.test(libelle) || a.parentNode.querySelector('.fz-expe-titre')) return;
      const l = td.querySelector('a:not(.fz-tag)') || td;
      const noms = l.textContent.split(',').map((x) => x.trim()).filter(Boolean);
      // v2.19 : message groupé, le jeu liste d'abord l'expéditeur d'origine puis l'auteur de la dernière réponse : ces deux-là
      // seulement ; message à deux, l'autre joueur (sans « Moi »)
      const autres = noms.filter((x) => !/^moi$/i.test(x));
      const affiche = /group/i.test(libelle) ? noms.slice(0, 2) : (autres.length ? autres : noms);
      const s = document.createElement('span'); s.className = 'fz-expe-titre';
      s.appendChild(rcSpan('fz-expe-nom', affiche.join(', ')));
      s.appendChild(document.createTextNode(' : '));
      a.before(s);
    });
  }
