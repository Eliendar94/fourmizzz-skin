  // ---------- v1.78 : boîte d'info (haut gauche, toutes les pages) — jauges redessinées ----------
  // v1.83 : proposition « Métal » (à l'essai à la place des cellules de la v1.78, demandée le 30/11) :
  //  • stocks : barre biseautée en métal 3 tons, reflet balayant comme les boutons du skin, nourriture verte,
  //    matériaux orange, rouge clignotant à partir de 90 % ;
  //  • terrain de chasse : « duel » vert (nourriture) contre orange (matériaux), éclair blanc à la frontière,
  //    terrain libre éteint, répartition en % dessous.
  // Le jeu écrit : <div class="jauge"><div class="jauge_nourriture" style="width:38%"></div></div> (idem jauge_materiaux).
  // Ligne du terrain (td#boite_info_tdc) : jauge_nourriture = part du terrain occupée (ouvrières au travail),
  // jauge_materiaux par-dessus = part aux matériaux ; la nourriture est donc la différence. Ex. 100 % / 80 % →
  // 20 % des ouvrières à la nourriture, 80 % aux matériaux (vérifié sur Ressources.php le 29/11 : 50 000 / 203 947).
  // On ajoute nos barres dans .jauge sans rien retirer (warehouseRings et la Fourmilière relisent les jauges du jeu).
  // Tout est en <span> : le jeu met en position absolue chaque <div> de .ligne_boite_info.
  function boiteInfoJauges() {
    const t = document.getElementById('tableau_boite_info'); if (!t) return;
    const larg = (el) => el ? Math.max(0, Math.min(100, parseFloat(el.style.width) || 0)) : 0;
    const creer = (j, cls, html) => {
      let c = j.querySelector(':scope > .' + cls);
      if (!c) { c = document.createElement('span'); c.className = cls; c.innerHTML = html; j.appendChild(c); }
      return c;
    };
    t.querySelectorAll('.jauge').forEach(j => {
      const jn = j.querySelector(':scope > .jauge_nourriture'), jm = j.querySelector(':scope > .jauge_materiaux');
      if (j.closest('#boite_info_tdc')) {
        const occ = larg(jn), mat = Math.min(occ, larg(jm)), nou = occ - mat;
        const cle = occ + '/' + mat; if (j.dataset.fzCle === cle) return; j.dataset.fzCle = cle;
        j.classList.add('fz-met', 'fz-duel');
        const d = creer(j, 'fz-duel-piste', '<span class="fz-dn"></span><span class="fz-dm"></span><span class="fz-eclair"></span>');
        d.style.setProperty('--n', nou.toFixed(2)); d.style.setProperty('--m', mat.toFixed(2));
        d.classList.toggle('fz-sans-eclair', !(nou && mat)); // éclair seulement s'il y a une frontière vert / orange
        const leg = creer(j, 'fz-rep-leg', '<span></span><span></span>');
        const pn = occ ? Math.round(nou / occ * 100) : 0;
        leg.children[0].textContent = 'NOURR. ' + (occ ? pn : 0) + ' %';
        leg.children[1].textContent = (occ ? 100 - pn : 0) + ' % MAT.';
        return;
      }
      const g = jn || jm; if (!g) return;
      const p = larg(g), cle = String(p); if (j.dataset.fzCle === cle) return; j.dataset.fzCle = cle;
      j.classList.add('fz-met', jn ? 'fz-met-n' : 'fz-met-m');
      j.classList.toggle('fz-plein', p >= 90);
      creer(j, 'fz-met-barre', '<span class="fz-met-fill"></span>').style.setProperty('--p', p.toFixed(2));
    });
  }
