  // ---------- v1.89 : couleurs lisibles sur le fond beige (variante standard) ----------
  // Les fragments communs posent en ligne des couleurs claires, prévues pour le fond sombre du Futuriste : unités aux
  // couleurs de la page Stat (file de ponte, Armée, rapports de combat), temps de trajet et TDC (vert → rouge), libellés des
  // anneaux de la page Ressources, flèches des vignettes de la messagerie. Ici, toute couleur posée en ligne dans la page
  // et trop claire est ramenée à la même luminosité (même teinte, même priorité !important) : verts, jaunes et cyans
  // deviennent lisibles et s'harmonisent avec le vert du jeu (#0d7405). Les gris (peu saturés) ne sont pas touchés.
  const FZS_LUM_MAX = 0.30; // luminosité HSL maximale (0-1)
  function couleursLisibles() {
    document.querySelectorAll('#centre [style*="color"], #fz-arr-pop [style*="color"]').forEach((el) => {
      const c = el.style.color; if (!c || el.dataset.fzsCouleur === c) return;
      const m = c.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/); if (!m) return;
      const [r, g, b] = [m[1], m[2], m[3]].map((v) => v / 255);
      const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
      const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
      if (l <= FZS_LUM_MAX || s < 0.25) { el.dataset.fzsCouleur = c; return; }
      let h = 0;
      if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h = Math.round(h * 60 + 360) % 360;
      el.style.setProperty('color', `hsl(${h},${Math.round(Math.min(s, 0.9) * 100)}%,${FZS_LUM_MAX * 100}%)`, el.style.getPropertyPriority('color'));
      el.dataset.fzsCouleur = el.style.color;
    });
  }
