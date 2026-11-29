  // ---------- v1.78 : boîte d'info (haut gauche, toutes les pages) — jauges en cellules ----------
  // Le jeu écrit : <div class="jauge"><div class="jauge_nourriture" style="width:38%"></div></div> (idem jauge_materiaux).
  // Ligne du terrain (td#boite_info_tdc) : jauge_nourriture = part du terrain occupée (ouvrières au travail),
  // jauge_materiaux par-dessus = part aux matériaux ; la nourriture est donc la différence. Ex. 100 % / 80 % →
  // 20 % des ouvrières à la nourriture, 80 % aux matériaux (vérifié sur Ressources.php le 29/11 : 50 000 / 203 947).
  // On ajoute nos cellules dans .jauge sans rien retirer (warehouseRings et la Fourmilière relisent les jauges du jeu).
  function boiteInfoCellules() {
    const t = document.getElementById('tableau_boite_info'); if (!t) return;
    const larg = (el) => el ? Math.max(0, Math.min(100, parseFloat(el.style.width) || 0)) : 0;
    const cellules = (j, n) => {
      let c = j.querySelector(':scope > .fz-cels');
      if (!c || c.children.length !== n) { if (c) c.remove(); c = document.createElement('span'); c.className = 'fz-cels'; c.innerHTML = '<span></span>'.repeat(n); j.appendChild(c); }
      return [...c.children];
    };
    t.querySelectorAll('.jauge').forEach(j => {
      const jn = j.querySelector(':scope > .jauge_nourriture'), jm = j.querySelector(':scope > .jauge_materiaux');
      if (j.closest('#boite_info_tdc')) {
        const occ = larg(jn), mat = Math.min(occ, larg(jm)), nou = occ - mat;
        const cle = occ + '/' + mat; if (j.dataset.fzCle === cle) return; j.dataset.fzCle = cle;
        j.classList.add('fz-cel', 'fz-rep');
        const cs = cellules(j, 20);
        // nombre de cellules : arrondi, mais au moins une si la part n'est pas nulle
        let kn = Math.round(nou / 5), km = Math.round(mat / 5);
        if (nou > 0 && !kn) kn = 1; if (mat > 0 && !km) km = 1;
        while (kn + km > 20) { if (kn > km) kn--; else km--; }
        cs.forEach((s, i) => { s.className = i < kn ? 'fz-n' : i < kn + km ? 'fz-m' : ''; });
        if (kn && km) { cs[kn - 1].classList.add('fz-bord'); cs[kn].classList.add('fz-bord'); }
        let leg = j.querySelector(':scope > .fz-rep-leg');
        if (!leg) { leg = document.createElement('span'); leg.className = 'fz-rep-leg'; leg.innerHTML = '<span></span><span></span>'; j.appendChild(leg); }
        const pn = occ ? Math.round(nou / occ * 100) : 0;
        leg.children[0].textContent = 'NOURR. ' + (occ ? pn : 0) + ' %';
        leg.children[1].textContent = (occ ? 100 - pn : 0) + ' % MAT.';
        return;
      }
      const g = jn || jm; if (!g) return;
      const p = larg(g), cle = String(p); if (j.dataset.fzCle === cle) return; j.dataset.fzCle = cle;
      j.classList.add('fz-cel', jn ? 'fz-cel-n' : 'fz-cel-m');
      j.classList.toggle('fz-plein', p >= 90);
      const cs = cellules(j, 12), x = p / 100 * cs.length;
      cs.forEach((s, i) => {
        const f = Math.max(0, Math.min(1, x - i));
        s.style.setProperty('--f', f.toFixed(3));
        s.className = f > 0 ? 'fz-on' : '';
        // cellule de tête (la dernière allumée) : scintille, sauf entrepôt plein
        if (f > 0 && i === Math.ceil(x) - 1 && p < 100) s.classList.add('fz-tete');
      });
    });
  }
