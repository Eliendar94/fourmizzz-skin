  const vars = (c) => `:root{--fz-bg:${c.bg};--fz-panel:${c.panel};--fz-panel2:${c.panel2};--fz-border:${c.border};--fz-text:${c.text};--fz-accent:${c.accent};--fz-link:${c.link};--fz-danger:${c.danger};--fz-radius:${c.radius}px;--fz-font:${c.font};--fz-side-dim:${c.sideDim};--fz-glow:${c.glow};--fz-bg-veil:${c.bgVeil};--fz-bg-img:${c.bgImg?`url("${c.bgImg}")`:'none'};--fz-side-img:${c.sideImg?`url("${c.sideImg}")`:'none'};--fz-photo-filter:${c.holo?'grayscale(1) sepia(1) hue-rotate(160deg) saturate(2.4) brightness(.95) contrast(1.15)':'none'};--fz-icon-filter:${c.holo?'hue-rotate(170deg) saturate(1.4) brightness(1.1)':'none'};}`;

  const style = document.createElement('style');
  style.id = 'fz-skin';
  const apply = () => {
    const futur = cfg.enabled && PRESETS[cfg.preset] && PRESETS[cfg.preset].futur;
    style.textContent = !cfg.enabled ? '' : (futur ? FUTUR_IMPORT : '') + VOILE_CSS + vars(cfg) + SKIN_CSS + (futur ? FUTUR_CSS : '') + (cfg.stationImg ? STATION_CSS + CUSTOM_IMG_CSS : '') + (cfg.buildBtn ? BUILD_BTN_CSS : '') + PONTE_TABLE_CSS + RING_CSS + MSG_TAG_CSS + MEMBERS_CSS + CHAT_CSS + PSEUDO_CSS + ALLY_NAME_CSS + forumCss(cfg) + (cfg.neonIcons ? msgIconCss(cfg) : '') + armyHeadCss(cfg.accent) + RES_LAYOUT_CSS + (cfg.neonIcons ? extraIconCss(cfg) : '') + (cfg.neonIcons ? neonIconCss(cfg.accent) + compteIconCss(cfg.accent) + menuIconCss(cfg.accent) + cplusIconCss(cfg) : '') + ACCUEIL_CSS + MOBILE_CSS;
    document.documentElement.classList.toggle('fz-has-bg', !!(futur && cfg.bgImg));
    cacheCss(!!(futur && cfg.bgImg));
  };
  // v1.73 : copie du CSS du skin pour l'extension anti-flash (extension-anti-flash/cache.js), qui la pose au chargement
  // suivant AVANT le premier affichage (Tampermonkey lance ce script trop tard sur certains Chrome). Les grosses images
  // en data:/blob: sont retirées (trop lourdes, ou adresses valables seulement sur cette page) : elles arrivent avec le skin.
  // Écrit seulement si le CSS a changé ; rien si le skin est désactivé.
  function cacheCss(bg) {
    try {
      const css = style.textContent.replace(/url\((["']?)(blob:[^"')]*|data:image\/(?:jpeg|png|webp|gif)[^"')]*)\1\)/g, 'none');
      if (!css) { localStorage.removeItem('fzSkinCacheCss'); return; }
      if (localStorage.getItem('fzSkinCacheCss') !== css) localStorage.setItem('fzSkinCacheCss', css);
      localStorage.setItem('fzSkinCacheBg', bg ? '1' : '0');
    } catch (e) { /* stockage plein ou interdit : l'extension masque simplement la page, comme en v1.69 */ }
  }
  apply();
  (document.head || document.documentElement).appendChild(style);
  // le vrai CSS est là : la copie posée par l'extension ne sert plus (même contenu, on évite de l'avoir en double)
  const cacheStyle = document.getElementById('fz-skin-cache'); if (cacheStyle) cacheStyle.remove();

  // v1.69 : voile de chargement (voir commun/voile-chargement.css). Levé par leverVoile() à la fin de onReady(),
  // et au plus tard après 2,5 s quoi qu'il arrive (page lente, erreur) : la page ne peut pas rester invisible.
  let voileLeve = !cfg.enabled || document.readyState !== 'loading';
  const leverVoile = () => {
    if (voileLeve) return;
    voileLeve = true;
    const root = document.documentElement;
    root.classList.add('fz-apparition');
    root.classList.remove('fz-voile');
    setTimeout(() => { root.classList.remove('fz-apparition'); if (!root.classList.length) root.removeAttribute('class'); }, 200);
  };
  if (!voileLeve) { document.documentElement.classList.add('fz-voile'); setTimeout(leverVoile, 2500); }

