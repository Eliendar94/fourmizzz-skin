  // ---------- v2.04 : page Ressources (variante standard) — tableau « Remplissage » à la place des anneaux ----------
  // Les anneaux (26-ressources-anneaux.js) sont propres au Futuriste ; ici, un petit tableau au style du tableau de production :
  // Terrain exploité / Entrepôt de nourriture / Entrepôt de matériaux, avec la quantité, une mini-barre + le %, et « Plein dans ».
  // Couleur passée en variable --fzs-c (pas en « color » : 55-couleurs-lisibles la modifierait).
  // Couleurs choisies par le joueur : terrain du rouge (0 %) au vert (100 %), nourriture rouge, matériaux marron.
  // Les textes d'origine (ligne du terrain, « (Vous ne pouvez avoir plus d'une ouvrière par cm²) », phrases « … sera plein dans … »)
  // sont masqués, pas supprimés : les scripts tiers peuvent toujours les lire.
  function ressourcesTableau() {
    const box = document.getElementById('boite_ouvriere') || document.getElementById('centre'); if (!box) return;
    const strong = document.getElementById('zonePourcentageTdcUtil') || [...box.querySelectorAll('strong')].find((s) => /du terrain est exploit/i.test(s.textContent));
    const p = strong && strong.closest('p'); if (!p) return;
    const txtP = p.textContent.replace(/\s+/g, ' ');
    const mPct = (strong.textContent + ' ' + txtP).match(/(\d+(?:[.,]\d+)?)\s*%/);
    const pctT = mPct ? Math.max(0, Math.min(100, parseFloat(mPct[1].replace(',', '.')))) : null;
    const mOuv = txtP.match(/([\d][\d\s.]*)\s*ouvri[eè]res? travaillent sur\s*([\d][\d\s.]*)\s*cm/i);
    // jauges et quantités de la boîte d'infos (mises à jour en direct par le jeu)
    const jauge = (k) => document.querySelector('#tableau_boite_info .jauge_' + k);
    const fill = (k, re) => {
      const j = jauge(k);
      if (j && j.parentElement && j.parentElement.offsetWidth) return Math.min(100, j.offsetWidth / j.parentElement.offsetWidth * 100);
      const td = [...document.querySelectorAll('#tableau_boite_info td[title]')].find((t) => re.test(t.title));
      const m = td && td.title.match(/(\d+(?:[.,]\d+)?)\s*%/); return m ? Math.min(100, parseFloat(m[1].replace(',', '.'))) : null;
    };
    const stock = (k) => { const j = jauge(k), td = j && j.closest('td'), t = td && td.querySelector('.texte_ligne_boite_info'); return t ? t.textContent.trim() : ''; };
    const txtB = box.textContent.replace(/\s+/g, ' ');
    const plein = (re) => {
      const m = txtB.match(new RegExp('entrep.t de ' + re + ' sera plein dans ([^(]+?)\\s*\\((le [^)]+)\\)', 'i'));
      return m ? `${m[1].trim()}<small>${m[2].trim()}</small>` : new RegExp('entrep.t de ' + re + ' est plein', 'i').test(txtB) ? '<b class="fzs-plein">Plein !</b>' : '—';
    };
    const prodP = document.getElementById('nbNourriture') && document.getElementById('nbNourriture').closest('p');
    const icos = prodP ? [...prodP.querySelectorAll('img')].map((i) => i.getAttribute('src')) : [];
    const ico = (i) => icos[i] ? ` <img src="${icos[i]}" alt="">` : '';
    const ligne = (lbl, qte, pct, col, pl) => pct == null ? '' : `<tr><th>${lbl}</th><td class="fzs-qte">${qte}</td>
      <td class="fzs-rempl" style="--fzs-c:${col}"><span class="fzs-mini"><i style="width:${pct.toFixed(1)}%"></i></span><b>${Math.round(pct)} %</b></td><td class="fzs-plein-dans">${pl}</td></tr>`;
    const html = '<table class="fzs-recoltes"><thead><tr><th></th><th>Quantité</th><th>Remplissage</th><th>Plein dans</th></tr></thead><tbody>'
      + ligne('Terrain exploité', mOuv ? `${mOuv[1].trim()} / ${mOuv[2].trim()} cm²` : '', pctT, fzsTeinteJeu(Math.round((pctT || 0) * 1.2)), '—')
      + ligne('Entrepôt de nourriture', stock('nourriture') + ico(0), fill('nourriture', /entrep.t de nourriture/i), '#c5130f', plein('nourriture'))
      + ligne('Entrepôt de matériaux', stock('materiaux') + ico(1), fill('materiaux', /entrep.t de mat.riaux/i), '#8b5a2b', plein('mat.riaux'))
      + '</tbody></table>';
    let t = p.querySelector(':scope > .fzs-recoltes-wrap');
    if (!t) {
      // ligne du terrain (jusqu'au premier <br>) et mention « une ouvrière par cm² » masquées
      const cache = document.createElement('span'); cache.className = 'fzs-cache';
      let n = p.firstChild; while (n && n.nodeName !== 'BR') { const s = n.nextSibling; cache.appendChild(n); n = s; }
      if (n) n.remove(); // le <br> qui suivait
      p.insertBefore(cache, p.firstChild);
      const note = [...p.querySelectorAll('span')].find((sp) => /plus d.une ouvri.re par cm/i.test(sp.textContent));
      if (note) { note.classList.add('fzs-cache'); const br = note.nextElementSibling; if (br && br.tagName === 'BR') br.classList.add('fzs-cache'); }
      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let x;
      while ((x = w.nextNode())) if (/entrep.t de (nourriture|mat.riaux) (sera|est) plein/i.test(x.textContent) && x.parentElement && x.parentElement.tagName === 'P' && x.parentElement !== p) x.parentElement.classList.add('fzs-cache');
      t = document.createElement('div'); t.className = 'fzs-recoltes-wrap';
      p.insertBefore(t, cache);
    }
    if (t.dataset.html !== html) { t.innerHTML = html; t.dataset.html = html; }
  }
