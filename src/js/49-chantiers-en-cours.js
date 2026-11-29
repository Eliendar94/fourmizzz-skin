  // ---------- v1.76 : Construction / Laboratoire — photo du chantier en cours habillée d'un ruban de chantier ----------
  // Le jeu liste les chantiers en tête de page : <strong>- Solarium 17 se termine dans : <span id="batiment_…">17 heures
  // 38 minutes 11 secondes</span> … - Annuler</strong> (Laboratoire : « Architecture 16 terminé dans: », span#recherche_…).
  // Le jeu met ce <span> à jour chaque seconde : on le relit et on recopie le temps restant sur le ruban, sans les secondes
  // (« 2J 18H 15M », « 17H 38M » sous un jour). Plusieurs chantiers → « File : 1/2 » sur le premier, « 2/2 » sur le suivant.
  // Rien n'est retiré de la page : le texte d'origine reste lisible par les autres scripts.
  function chantiersEnCours() {
    const c = document.getElementById('centre'); if (!c) return;
    const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    const file = [];
    c.querySelectorAll('strong').forEach(st => {
      const sp = st.querySelector('span[id^="batiment_"], span[id^="recherche_"]'); if (!sp) return;
      const m = st.textContent.match(/-\s*(.+?)\s+\d+\s+(?:se\s+)?termin\S*\s+dans/i); if (!m) return;
      file.push({ nom: norm(m[1]), sp });
    });
    const temps = (t) => {
      const n = (re) => { const x = t.match(re); return x ? +x[1] : 0; };
      if (!/\d/.test(t)) return t.trim();
      const j = n(/(\d+)\s*j/i), h = n(/(\d+)\s*h/i), m = n(/(\d+)\s*m(?!s)/i);
      return (j ? j + 'J ' : '') + h + 'H ' + String(m).padStart(2, '0') + 'M';
    };
    c.querySelectorAll('tr.ligneAmelioration').forEach(tr => {
      const ph = tr.querySelector('.photo_batiment, .photo_recherche'), h2 = tr.querySelector('h2'); if (!ph || !h2) return;
      const rang = file.findIndex(f => f.nom === norm(h2.textContent));
      let fx = ph.querySelector(':scope > .fz-chantier-fx'), fl = ph.querySelector(':scope > .fz-chantier-file');
      if (rang < 0) { if (fx) fx.remove(); if (fl) fl.remove(); ph.classList.remove('fz-chantier'); return; }
      ph.classList.add('fz-chantier');
      if (!fx) {
        fx = document.createElement('div'); fx.className = 'fz-chantier-fx';
        fx.innerHTML = '<span class="fz-chantier-ruban"></span><span class="fz-chantier-etiq"><span>FIN DANS</span> <b></b></span>';
        ph.insertBefore(fx, ph.firstChild);
      }
      const b = fx.querySelector('b'), t = temps(file[rang].sp.textContent);
      if (b.textContent !== t) b.textContent = t;
      if (file.length > 1) {
        if (!fl) { fl = document.createElement('span'); fl.innerHTML = '<i></i><span>File :</span><em></em>'; fx.after(fl); }
        fl.className = 'fz-chantier-file' + (rang ? ' fz-attente' : '');
        const txt = `${rang + 1}/${file.length}`, em = fl.querySelector('em'); if (em.textContent !== txt) em.textContent = txt;
      } else if (fl) fl.remove();
    });
  }
