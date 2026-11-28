// v1.1 (skin v1.73) : pose, avant le premier affichage, la copie du CSS du skin enregistrée à la page précédente
// (clé fzSkinCacheCss du stockage local du jeu, écrite par le skin). Le fond, le menu et les boîtes sont donc déjà
// habillés ; seul le contenu central attend le skin (voir anti-flash.css). Le skin retire cette copie dès qu'il est lancé.
// Aucune requête, aucun clic, aucune action de jeu : uniquement une balise <style>.
(() => {
  let css = null, bg = null;
  try { css = localStorage.getItem('fzSkinCacheCss'); bg = localStorage.getItem('fzSkinCacheBg'); } catch (e) { return; }
  if (!css) return; // première visite ou skin désactivé : anti-flash.css masque toute la page jusqu'au skin
  const s = document.createElement('style');
  s.id = 'fz-skin-cache';
  s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
  if (bg === '1') document.documentElement.classList.add('fz-has-bg');
})();
