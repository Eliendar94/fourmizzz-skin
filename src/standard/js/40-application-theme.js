  // ---------- Application du CSS (variante standard, v1.89) ----------
  // Ni voile de chargement, ni copie pour l'extension anti-flash : le standard change peu l'apparence du jeu.
  const style = document.createElement('style');
  style.id = 'fz-skin-standard';
  style.textContent = STD_CSS + STD_MOBILE_CSS;
  (document.head || document.documentElement).appendChild(style);
