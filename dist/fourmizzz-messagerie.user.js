// ==UserScript==
// @name         Fourmizzz - Messagerie +
// @namespace    fourmizzz-messagerie-plus
// @version      1.7
// @description  Messagerie de Fourmizzz plus lisible : vignettes de type, rapports de combat colorés, bilan des combats (affichage uniquement)
// @match        https://*.fourmizzz.fr/*
// @match        https://fourmizzz.fr/*
// @run-at       document-start
// @grant        none
// @downloadURL  https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-messagerie.user.js
// @updateURL    https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-messagerie.user.js
// ==/UserScript==

(function () {
'use strict';
const MSG_CSS = `:root{--fzs-fond:#c9ad63;--fzs-panneau:#d7c384;--fzs-alt:#c6ab62;--fzs-clair:#e4d091;--fzs-bord:#665832;--fzs-bord2:#997d33;--fzs-titre:#c5130f;--fzs-vert:#0d7405;--fzs-rouge:#c5130f;--fzs-bleu:#1e58b8;--fzs-orange:#b35c00;--fzs-texte:#000;--fzs-doux:#4a4030}#centre .fz-unit{font-weight:bold}@media screen and (max-width:61em){#centre #messagerie tr.contenu_conversation .date_envoi{font-size:12px!important;line-height:18px!important;margin-left:8px!important;padding:1px 7px}}#messagerie .fz-tag{--fzs-tag:color-mix(in srgb,var(--tag) 55%,#000);display:inline-block;box-sizing:border-box;min-width:70px;margin-right:8px;padding:0 5px;border:1px solid var(--fzs-tag);border-radius:4px;background:color-mix(in srgb,var(--tag) 18%,transparent);color:var(--fzs-tag)!important;font-size:10px;font-weight:bold;line-height:14px;text-align:center;vertical-align:middle;white-space:nowrap}#messagerie .fz-tag-arrow{margin-left:4px;font-size:9px}#messagerie .fz-new{display:inline-block;margin:0 8px 0 0;padding:0 6px;border:1px solid #0000aa;border-radius:4px;color:#0000aa!important;font-size:10px;font-weight:bold;line-height:14px;vertical-align:middle}#centre #messagerie tr.fz-unread a.intitule_message{font-weight:bold!important}:is(#messagerie,#fz-sim) div.fz-rc{border-left:3px solid var(--fzs-rc,var(--fzs-bord));padding-left:10px;line-height:1.55}:is(#messagerie,#fz-sim) div.fz-rc-zone-tdc{--fzs-rc:#c5130f}:is(#messagerie,#fz-sim) div.fz-rc-zone-dome{--fzs-rc:#b35c00}:is(#messagerie,#fz-sim) div.fz-rc-zone-loge{--fzs-rc:#0d7405}:is(#messagerie,#fz-sim) div.fz-rc-chasse{--fzs-rc:#0d7405}:is(#messagerie,#fz-sim) .fz-rc-lieu{padding:0 5px;border:1px solid currentColor;border-radius:4px;font-variant:small-caps;white-space:nowrap}:is(#messagerie,#fz-sim) .fz-rc-tdc{color:#c5130f!important}:is(#messagerie,#fz-sim) .fz-rc-dome{color:#b35c00!important}:is(#messagerie,#fz-sim) .fz-rc-loge{color:#0d7405!important}:is(#messagerie,#fz-sim) .fz-rc-troupes{color:var(--fzs-doux)}:is(#messagerie,#fz-sim) .fz-rc-ennemi{font-weight:bold}:is(#messagerie,#fz-sim) :is(.fz-rc-bonus,strong.fz-rc-victoire){color:var(--fzs-vert)!important}:is(#messagerie,#fz-sim) :is(strong.fz-rc-tues,strong.fz-rc-defaite){color:var(--fzs-rouge)!important}:is(#messagerie,#fz-sim) strong.fz-rc-fin{display:inline-block;margin-top:2px}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc{--fzs-rc-fond:#463c2a;--fzs-rc-texte:#f1e6c6;--fzs-rc-doux:#c9b98f;--fzs-rc-vert:#6fdc5a;--fzs-rc-rouge:#ff6b5e;--fzs-rc-orange:#ffad4d;--fzs-rc-lien:#9cc2ff;margin:2px 0 4px;padding:6px 12px 8px 12px;background:var(--fzs-rc-fond);color:var(--fzs-rc-texte);border:1px solid var(--fzs-bord);border-left:4px solid var(--fzs-rc,var(--fzs-bord));border-radius:4px}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-tdc{--fzs-rc:#ff5a4d}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-dome{--fzs-rc:#ffad4d}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-loge,html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-chasse{--fzs-rc:#6fdc5a}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(strong,b){color:#fff8e4}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc a{color:var(--fzs-rc-lien)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-troupes{color:var(--fzs-rc-doux)}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-tdc{color:var(--fzs-rc-rouge)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-dome{color:var(--fzs-rc-orange)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-loge{color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(.fz-rc-bonus,strong.fz-rc-victoire){color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(strong.fz-rc-tues,strong.fz-rc-defaite){color:var(--fzs-rc-rouge)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-bilan-plus{color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-bilan-moins{color:var(--fzs-rc-rouge)!important}:is(#messagerie,#fz-sim) :is(.fz-rc-nb,strong.fz-rc-degats,strong.fz-rc-tues,.fz-rc-ennemi){white-space:nowrap}:is(#messagerie,#fz-sim) .fz-bilan{box-sizing:border-box;max-width:560px;margin:10px 0 6px;padding:6px 10px 8px;background:var(--fzs-clair);border:1px solid var(--fzs-bord2);border-left:3px solid var(--fzs-bord)}:is(#messagerie,#fz-sim) .fz-bilan-titre{font-weight:bold;font-variant:small-caps;font-size:14px;color:var(--fzs-titre);margin-bottom:4px}:is(#messagerie,#fz-sim) .fz-bilan-l{display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:space-between;padding:2px 0;border-bottom:1px solid rgba(102,88,50,.25)}:is(#messagerie,#fz-sim) .fz-bilan-l:last-child{border-bottom:0}:is(#messagerie,#fz-sim) .fz-bilan-lib{color:var(--fzs-doux)}:is(#messagerie,#fz-sim) .fz-bilan-val{font-weight:bold;font-variant-numeric:tabular-nums;text-align:right}:is(#messagerie,#fz-sim) .fz-bilan-val small{font-weight:normal}:is(#messagerie,#fz-sim) .fz-bilan-xp{display:inline-block;margin-left:12px;font-weight:normal;white-space:nowrap}:is(#messagerie,#fz-sim) .fz-bilan-xp:first-child{margin-left:0}:is(#messagerie,#fz-sim) .fz-bilan-plus{color:var(--fzs-vert)!important}:is(#messagerie,#fz-sim) .fz-bilan-moins{color:var(--fzs-rouge)!important}:is(#messagerie,#fz-sim) .fz-flood-cm2{font-weight:bold;white-space:nowrap}:is(#messagerie,#fz-sim) table.fz-bilan-armee{width:100%;margin-top:6px;border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums}:is(#messagerie,#fz-sim) table.fz-bilan-armee :is(th,td){padding:2px 6px;text-align:right;border:0;border-bottom:1px solid rgba(102,88,50,.25);background:transparent!important}:is(#messagerie,#fz-sim) table.fz-bilan-armee th{font-weight:normal}:is(#messagerie,#fz-sim) table.fz-bilan-armee th:first-child{text-align:left;width:34%}:is(#messagerie,#fz-sim) table.fz-bilan-armee tr:first-child th{font-weight:bold;font-variant:small-caps}:is(#messagerie,#fz-sim) table.fz-bilan-armee td{font-weight:bold}:is(#messagerie,#fz-sim) table.fz-bilan-armee tr:last-child :is(th,td){border-bottom:0;border-top:1px solid var(--fzs-bord);font-weight:bold}:is(#messagerie,#fz-sim) .fz-bilan-note{margin-top:4px;font-size:.85em;color:var(--fzs-doux)}#fz-sim{margin:6px 0 10px}#fz-sim>.contenuJoueur{text-align:left}.fz-abr>.fz-orig{display:none}.fz-abr::after{content:attr(data-abr)}.fz-abr{cursor:help;white-space:nowrap}@media screen and (max-width:41em){:is(#messagerie,#fz-sim) table.fz-bilan-armee :is(th,td){padding:2px 1px;font-size:11px}}#fz-msg-barre{position:relative;margin:0 0 6px;text-align:right}.fz-msg-btn{padding:2px 10px;border:1px solid var(--fzs-bord);border-radius:4px;background:var(--fzs-clair);color:var(--fzs-texte);font-size:12px;cursor:pointer}.fz-msg-btn:hover{background:var(--fzs-panneau);border-color:var(--fzs-titre)}#fz-msg-reglages{position:absolute;right:0;top:calc(100% + 4px);z-index:50;width:380px;max-width:90vw;box-sizing:border-box;padding:8px 12px 10px;text-align:left;background:var(--fzs-panneau);border:1px solid var(--fzs-bord);border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.45)}#fz-msg-reglages[hidden]{display:none}.fz-msg-reglages-titre{margin:6px 0 4px;font-weight:bold;font-variant:small-caps;color:var(--fzs-titre)}.fz-msg-reglages-titre:first-child{margin-top:0}.fz-msg-option{display:block;padding:2px 0;cursor:pointer}.fz-msg-vignettes{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;margin-bottom:8px}.fz-msg-vignette{display:flex;align-items:center;gap:6px;cursor:pointer}.fz-msg-vignette input[type=color]{width:28px;height:20px;padding:0;border:1px solid var(--fzs-bord);background:none;cursor:pointer}#fz-msg-reglages .fz-tag{--fzs-tag:color-mix(in srgb,var(--tag) 55%,#000);display:inline-block;box-sizing:border-box;min-width:70px;padding:0 5px;border:1px solid var(--fzs-tag);border-radius:4px;background:color-mix(in srgb,var(--tag) 18%,transparent);color:var(--fzs-tag);font-size:10px;font-weight:bold;line-height:14px;text-align:center;white-space:nowrap}#messagerie .fz-rc-copie{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}html.fz-msg-sans-copie #messagerie .fz-rc-copie{display:none}html.fz-msg-sans-bilan :is(#messagerie,#fz-sim) .fz-bilan{display:none}html.fz-msg-sans-couleurs :is(#messagerie,#fz-sim) .fz-rc-unite{color:inherit!important}html.fz-msg-nombres-bruts .fz-abr>.fz-orig{display:inline}html.fz-msg-nombres-bruts .fz-abr::after{content:none}#messagerie :is(div.fz-convoi,a.intitule_message) :is(.fz-convoi-val,.fz-convoi-pseudo,.fz-msg-pseudo){font-weight:bold}#messagerie :is(.fz-tag-col,.fz-expe-titre){display:none}@media screen and (max-width:61em){html #centre #messagerie tr.en_tete_message.fz-ligne-col.fz-ligne-col>td.td_participants{display:table-cell!important;width:1px;padding-right:6px;white-space:nowrap}#messagerie tr.fz-ligne-col>td.td_participants>:not(.fz-tag-col){display:none!important}#messagerie tr.fz-ligne-col>td.td_participants>.fz-tag-col{display:inline-block;min-width:58px;margin:0;padding:0 3px;font-size:9px;line-height:13px}#messagerie tr.fz-ligne-col>td.td_objet .fz-tag:not(.fz-tag-col){display:none}#messagerie .fz-expe-titre{display:inline}#messagerie .fz-expe-nom{font-weight:bold}html.fz-msg-envoyes #messagerie .fz-expe-nom::before{content:"À ";font-weight:normal}}@media screen and (max-width:61em){html:not(.fz-msg-envoyes) #centre #messagerie tr.en_tete_message>td.td_participants{display:none!important}}`;
const UNIT_COLORS = [
[/jeunes? soldates? naines?/i, '#9FE855'],
[/naines? d.?[ée]lite/i, '#21610B'],
[/soldates? naines?/i, '#34C924'],
[/soldates? d.?[ée]lite/i, '#088A85'],
[/jeunes? soldates?/i, '#81F7F3'],
[/concierges? d.?[ée]lite/i, '#013ADF'],
[/concierges?/i, '#5882FA'],
[/artilleuses? d.?[ée]lite/i, '#DF01A5'],
[/artilleuses?/i, '#FA58D0'],
[/tanks? d.?[ée]lite/i, '#FF0000'],
[/tanks?/i, '#FA5858'],
[/tueuses? d.?[ée]lite/i, '#FFFF00'],
[/tueuses?/i, '#F4FA58'],
[/soldates?/i, '#00FFFF'],
];
function colorPonteUnits() {
const table = document.querySelector('#centre > h4 + table.tableau_leger');
if (!table) return;
table.querySelectorAll('tr').forEach((tr, i) => {
if (i === 0) return;
const td = tr.querySelector('td');
if (!td || td.querySelector('.fz-unit')) return;
const txt = td.textContent;
const hit = UNIT_COLORS.find(([re]) => re.test(txt));
if (!hit) return;
const m = txt.match(hit[0]);
const walker = document.createTreeWalker(td, NodeFilter.SHOW_TEXT);
let node;
while ((node = walker.nextNode())) {
const idx = node.textContent.search(hit[0]);
if (idx < 0) continue;
const after = node.splitText(idx);
after.splitText(m[0].length);
const span = document.createElement('span');
span.className = 'fz-unit'; span.style.color = hit[1];
after.parentNode.replaceChild(span, after); span.appendChild(after);
break;
}
});
}
const MSG_TAGS = [
[/^\s*vol\b/i, 'Flood', '#ff9f1c', ['▼', '#ff4d4d']],
[/^\s*butin\b/i, 'Flood', '#ff9f1c', ['▲', '#5dff7a']],
[/^\s*chasse\b|chasseuses? ont conquis/i, 'Chasse', '#5dff7a'],
[/^\s*(attaque|invasion)\b/i, 'Combat', '#ff5470'],
[/^\s*convoi\s+livr/i, 'Convoi', '#6cc8ff', ['▼', '#ff4d4d']],
[/^\s*convoi\s+re[çc]u/i, 'Convoi', '#6cc8ff', ['▲', '#5dff7a']],
[/^\s*convoi/i, 'Convoi', '#6cc8ff'],
[/coloni/i, 'Colonie', '#b89a6a'],
];
const msgSysteme = (a) => {
const tr = a.closest('tr'), td = tr && tr.querySelector('td.td_participants');
return !!td && /^\s*fourmizzz\s*$/i.test(td.textContent);
};
const msgGroupe = (a) => {
const tr = a.closest('tr'); if (!tr) return false;
if (tr.dataset.type === 'Alliance') return true;
const td = tr.querySelector('td.td_participants'), l = td && td.querySelector('a:not(.intitule_message)');
return !!l && l.textContent.split(',').map(x => x.trim()).filter(x => x && !/^moi$/i.test(x)).length > 1;
};
function tagMessages() {
document.querySelectorAll('#messagerie a.intitule_message').forEach(a => {
if (a.parentNode.querySelector('.fz-tag')) return;
const title = a.textContent.trim();
if (!title) return;
const hit = MSG_TAGS.find(([re]) => re.test(title));
const [, label, color, arrow] = hit || (msgSysteme(a) ? [null, 'Système', '#9a9a9a']
: [null, msgGroupe(a) ? 'Message groupé' : 'Message', '#b77cff']);
const tag = document.createElement('span');
tag.className = 'fz-tag';
tag.textContent = label;
if (arrow) {
const ar = document.createElement('span');
ar.className = 'fz-tag-arrow'; ar.textContent = arrow[0]; ar.style.color = arrow[1];
tag.appendChild(ar);
}
tag.style.setProperty('--tag', color);
a.parentNode.insertBefore(tag, a);
});
document.querySelectorAll('#messagerie tr.en_tete_message').forEach(tr => {
const sp = tr.querySelector('span.nbr_mess_non_lus_conv');
const has = !!sp;
let badge = tr.querySelector('.fz-new');
if (has && !badge) {
badge = document.createElement('span');
badge.className = 'fz-new'; badge.textContent = 'Nouveau';
const tag = tr.querySelector('.fz-tag');
if (tag) tag.after(badge); else sp.after(badge);
}
if (badge) {
badge.style.display = has ? '' : 'none';
const n = has ? sp.textContent.replace(/\D/g, '') : '';
badge.title = n ? n + ' message(s) non lu(s)' : 'Non lu';
}
tr.classList.toggle('fz-unread', has);
});
}
const MSG_TAG_CSS = ``;
const onReady = () => {
const messagerie = document.getElementById('messagerie');
if (!messagerie) return;
const style = document.createElement('style');
style.id = 'fz-messagerie';
style.textContent = MSG_CSS;
(document.head || document.documentElement).appendChild(style);
suivreDossierMessagerie(); tagMessages(); setInterval(tagMessages, 1500); colorCombatReports();
new MutationObserver(colorCombatReports).observe(messagerie, { childList: true, subtree: true });
messagerieOutils();
couleursLisibles(); couleursLisiblesSuivre();
};
const demarrer = () => onReady();
const RC_LIEUX = [
[/terrain de chasse/i, 'tdc'],
[/d[ôo]me|fourmili[èe]re/i, 'dome'],
[/loge imp[ée]riale/i, 'loge'],
];
const RC_VICTOIRE = /vous avez gagn[ée] cette bataille/i;
const RC_DEFAITE = /vos troupes ont [ée]chou[ée]|l.ennemi p[ée]n[èe]tre vos d[ée]fenses/i;
const rcSpan = (cls, txt) => { const s = document.createElement('span'); s.className = cls; s.textContent = txt; return s; };
function rcTroupes(node, chasse) {
const m = node.textContent.match(/^(\s*Troupes en [^:]*:\s*)([\s\S]*)$/i);
if (!m) return;
const frag = document.createDocumentFragment();
frag.appendChild(rcSpan('fz-rc-troupes', m[1]));
const ennemis = chasse && /d[ée]fense/i.test(m[1]);
m[2].split(/(,\s*|\s+et\s+)/).forEach((part, i) => {
if (i % 2) { frag.appendChild(document.createTextNode(part)); return; }
const p = part.match(/^(\s*)([\s\S]*?)([.\s]*)$/);
const hit = p[2] && UNIT_COLORS.find(([re]) => re.test(p[2]));
if (p[1]) frag.appendChild(document.createTextNode(p[1]));
if (hit) {
const q = p[2].match(/^([\d\s\u00a0\u202f]*\d)(\s+[\s\S]*)$/);
const s = rcSpan('fz-unit fz-rc-unite', q ? '' : p[2]); s.style.color = hit[1];
if (q) { s.appendChild(rcSpan('fz-rc-nb', q[1])); s.appendChild(document.createTextNode(q[2])); }
frag.appendChild(s);
}
else if (p[2] && ennemis) frag.appendChild(rcSpan('fz-rc-ennemi', p[2]));
else if (p[2]) frag.appendChild(document.createTextNode(p[2]));
if (p[3]) frag.appendChild(document.createTextNode(p[3]));
});
node.replaceWith(frag);
}
const RC_EVOL = /^(\s*-?\s*)([\d\s\u00a0\u202f]*\d\s+)([\s\S]+?)(\s+(?:sont|est)\s+devenues?\s+(?:des\s+|une\s+)?)([\s\S]*?)([.!\s]*)$/i;
const rcCouleur = (nom) => { const hit = UNIT_COLORS.find(([re]) => re.test(nom)); return hit && hit[1]; };
function rcEvolution(node) {
const m = node.textContent.match(RC_EVOL);
if (!m) return;
const suite = !m[5] && node.nextSibling && node.nextSibling.nodeName === 'STRONG' ? node.nextSibling : null;
if (suite) { const c = rcCouleur(suite.textContent); if (c) { suite.classList.add('fz-unit', 'fz-rc-unite'); suite.style.color = c; } }
const c1 = rcCouleur(m[3]), c2 = m[5] && rcCouleur(m[5]);
const frag = document.createDocumentFragment();
const unite = (txt, c, nb) => {
if (!c) { frag.appendChild(document.createTextNode((nb || '') + txt)); return; }
const s = rcSpan('fz-unit fz-rc-unite', ''); s.style.color = c;
if (nb) s.appendChild(rcSpan('fz-rc-nb', nb.trimEnd())), s.appendChild(document.createTextNode(' '));
s.appendChild(document.createTextNode(txt)); frag.appendChild(s);
};
if (!c1 && !c2) return;
if (m[1]) frag.appendChild(document.createTextNode(m[1]));
unite(m[3], c1, m[2]);
frag.appendChild(document.createTextNode(m[4]));
if (m[5]) unite(m[5], c2);
if (m[6]) frag.appendChild(document.createTextNode(m[6]));
node.replaceWith(frag);
}
function colorCombatReports() {
document.querySelectorAll(':is(#messagerie,#fz-sim) div.contenuJoueur:not(.fz-rc-evol)').forEach(d => {
d.classList.add('fz-rc-evol');
const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT), nodes = [];
let n;
while ((n = w.nextNode())) if (/devenues?\s/i.test(n.textContent) && !n.parentNode.closest('.fz-rc-unite')) nodes.push(n);
nodes.forEach(rcEvolution);
});
document.querySelectorAll(':is(#messagerie,#fz-sim) div.contenuJoueur:not(.fz-rc)').forEach(d => {
if (!/Troupes en attaque/i.test(d.textContent) || !/inflige/i.test(d.textContent)) return;
d.classList.add('fz-rc');
const chasse = /chasseuses ont conquis|carcasses des pr[ée]dateurs/i.test(d.textContent);
if (chasse) d.classList.add('fz-rc-chasse');
const strongs = [...d.querySelectorAll('strong')];
const tete = strongs[0];
if (tete) {
const w = document.createTreeWalker(tete, NodeFilter.SHOW_TEXT);
let n;
while ((n = w.nextNode())) {
const lieu = RC_LIEUX.map(([re, k]) => [n.textContent.match(re), k]).find(([mm]) => mm);
if (!lieu) continue;
const [mm, k] = lieu, a = n.splitText(mm.index);
a.splitText(mm[0].length);
a.replaceWith(rcSpan('fz-rc-lieu fz-rc-' + k, mm[0]));
d.classList.add('fz-rc-zone-' + k);
tete.classList.add('fz-rc-titre');
break;
}
}
strongs.forEach(s => {
const t = s.textContent;
const dg = t.match(/^([\s\S]*?)(\(\s*\+[\s\S]*\))\s*$/);
if (dg && s.children.length === 0) {
s.textContent = dg[1];
s.appendChild(rcSpan('fz-rc-bonus', dg[2]));
s.classList.add('fz-rc-degats');
return;
}
const avant = s.previousSibling;
if (/^[\d\s  ]+$/.test(t) && avant && avant.nodeType === 3 && /\btu(ez|e)\s*$/i.test(avant.textContent)) s.classList.add('fz-rc-tues');
if (RC_VICTOIRE.test(t)) s.classList.add('fz-rc-fin', 'fz-rc-victoire');
else if (RC_DEFAITE.test(t)) s.classList.add('fz-rc-fin', 'fz-rc-defaite');
});
[...d.childNodes].filter(n => n.nodeType === 3 && /^\s*Troupes en /i.test(n.textContent)).forEach(n => rcTroupes(n, chasse));
});
colorFloods();
rcAbregerTout();
bilanCombats();
}
const RC_STATS = [
[/jeunes? soldates? naines?/i, [8, 3, 2], 'JSN'],
[/naines? d.?[ée]lites?/i, [13, 7, 6], 'NE'],
[/soldates? naines?/i, [10, 5, 4], 'SN'],
[/soldates? d.?[ée]lites?/i, [27, 24, 23], 'SE'],
[/jeunes? soldates?/i, [16, 10, 9], 'JS'],
[/concierges? d.?[ée]lites?/i, null, 'CE'],
[/concierges?/i, [30, 1, 25], 'C'],
[/artilleuses? d.?[ée]lites?/i, [12, 35, 18], 'AE'],
[/artilleuses?/i, [10, 30, 15], 'A'],
[/tanks? d.?[ée]lites?/i, null, 'TkE'],
[/tanks?/i, [35, 55, 1], 'Tk'],
[/tueuses? d.?[ée]lites?/i, [55, 55, 55], 'TE'],
[/tueuses?/i, [50, 50, 50], 'T'],
[/soldates?/i, [20, 15, 14], 'S'],
];
const RC_ORDRE = ['JSN', 'SN', 'NE', 'JS', 'S', 'C', 'CE', 'A', 'AE', 'SE', 'Tk', 'TkE', 'T', 'TE'];
const rcUnite = (nom) => RC_STATS.find(([re]) => re.test(nom));
const rcStats = (nom) => { const hit = rcUnite(nom); return hit ? hit[1] : null; };
const rcNb = (s) => parseInt(String(s).replace(/[^\d]/g, ''), 10) || 0;
const rcAbr = (n) => { if (document.documentElement.classList.contains('fz-msg-nombres-bruts')) return null; const a = Math.abs(n); return a >= 1e12 ? (n / 1e12).toFixed(3) + 'T' : a >= 1e9 ? (n / 1e9).toFixed(3) + 'G' : a >= 1e7 ? (n / 1e6).toFixed(3) + 'M' : null; };
const rcFmt = (n) => rcAbr(Math.round(n)) || Math.round(n).toLocaleString('fr-FR');
const RC_GRAND = /\d{1,3}(?:[ \u00a0\u202f]\d{3}){2,}|\d{8,}/g;
function rcAbreger(root) {
const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
let n;
while ((n = w.nextNode())) if (!n.parentNode.closest('.fz-abr, .fz-bilan') && /\d[ \u00a0\u202f]?\d{3}[ \u00a0\u202f]?\d{3}/.test(n.textContent)) nodes.push(n);
nodes.forEach(node => {
const t = node.textContent; let last = 0, frag = null, m;
RC_GRAND.lastIndex = 0;
while ((m = RC_GRAND.exec(t))) {
const abr = rcAbr(rcNb(m[0]));
if (!abr) continue;
frag = frag || document.createDocumentFragment();
frag.appendChild(document.createTextNode(t.slice(last, m.index)));
const s = document.createElement('span');
s.className = 'fz-abr'; s.dataset.abr = abr; s.title = m[0];
s.appendChild(rcSpan('fz-orig', m[0]));
frag.appendChild(s); last = m.index + m[0].length;
}
if (!frag) return;
frag.appendChild(document.createTextNode(t.slice(last)));
node.replaceWith(frag);
});
}
function rcAbregerTout() {
document.querySelectorAll(':is(#messagerie,#fz-sim) div.contenuJoueur:is(.fz-rc,.fz-flood):not(.fz-abr-ok)').forEach(d => { d.classList.add('fz-abr-ok'); rcAbreger(d); });
document.querySelectorAll('#messagerie a.intitule_message:not(.fz-abr-ok)').forEach(a => { a.classList.add('fz-abr-ok'); rcAbreger(a); });
}
const rcPct = (n) => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u202f%';
const rcLignes = (d) => d.innerHTML.split(/<br\s*\/?>/i).map(h => h.replace(/<[^>]*>/g, '')
.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#0?39;|&rsquo;/g, '’')
.replace(/[\s  ]+/g, ' ').trim()).filter(Boolean);
const rcArmee = (txt) => txt.replace(/\.\s*$/, '').split(/,\s*|\s+et\s+/).map(p => p.trim().match(/^([\d\s]*\d)\s+(.+)$/)).filter(Boolean).map(m => [rcNb(m[1]), m[2]]);
function rcLire(d) {
const L = rcLignes(d), txt = L.join('\n');
const r = { chasse: d.classList.contains('fz-rc-chasse'), armee: [], ennemis: 0, tues: 0, perdus: 0, evol: [], victoire: RC_VICTOIRE.test(txt), defaite: RC_DEFAITE.test(txt), cm2: 0, nourriture: 0 };
const defense = /attaque votre/i.test(L[0] || '');
const mien = L.find(l => (defense ? /^Troupes en d[ée]fense\s*:/i : /^Troupes en attaque\s*:/i).test(l));
if (mien) r.armee = rcArmee(mien.replace(/^[^:]*:\s*/, ''));
const autre = L.find(l => (defense ? /^Troupes en attaque\s*:/i : /^Troupes en d[ée]fense\s*:/i).test(l));
if (autre) r.ennemis = rcArmee(autre.replace(/^[^:]*:\s*/, '')).reduce((s, [n]) => s + n, 0);
L.forEach(l => {
let m;
if ((m = l.match(/\btuez\s+([\d\s]*\d)/i))) r.tues += rcNb(m[1]);
if ((m = l.match(/\ben tue\s+([\d\s]*\d)/i))) r.perdus += rcNb(m[1]);
if ((m = l.match(/^-?\s*([\d\s]*\d)\s+(.+?)\s+(?:sont|est)\s+devenues?\s+(?:des\s+|une\s+)?(.+?)[.!\s]*$/i))) r.evol.push([rcNb(m[1]), m[2], m[3]]);
if ((m = l.match(/conquis\s+([\d\s]*\d)\s*cm/i))) r.cm2 += rcNb(m[1]);
if ((m = l.match(/carcasses[^\d]*([\d\s]*\d)/i))) r.nourriture += rcNb(m[1]);
});
return r;
}
function rcBilan(rs) {
const b = { etapes: rs.length, victoires: 0, defaites: 0, tues: 0, perdus: 0, engages: 0, ennemis: 0, cm2: 0, nourriture: 0, chasse: rs.some(r => r.chasse), base: [0, 0, 0], gain: [0, 0, 0], perte: [0, 0, 0], evolues: 0, inconnu: false };
rs.forEach(r => {
if (r.victoire) b.victoires++; else if (r.defaite) b.defaites++;
b.tues += r.tues; b.ennemis += r.ennemis; b.perdus += r.perdus; b.cm2 += r.cm2; b.nourriture += r.nourriture;
r.armee.forEach(([n, nom]) => { b.engages += n; const s = rcStats(nom); if (s) s.forEach((v, i) => { b.base[i] += n * v; }); else b.inconnu = true; });
let reste = r.perdus;
r.armee.map(([n, nom]) => [n, nom, RC_ORDRE.indexOf((rcUnite(nom) || [])[2])])
.sort((x, y) => (x[2] < 0 ? 99 : x[2]) - (y[2] < 0 ? 99 : y[2]))
.forEach(([n, nom]) => {
const k = Math.min(n, reste); reste -= k;
if (!k) return;
const st = rcStats(nom);
if (st) st.forEach((v, i) => { b.perte[i] += k * v; }); else b.inconnu = true;
});
r.evol.forEach(([n, de, vers]) => {
b.evolues += n;
const s1 = rcStats(de), s2 = rcStats(vers);
if (s1 && s2) s1.forEach((v, i) => { b.gain[i] += n * (s2[i] - v); }); else b.inconnu = true;
});
});
return b;
}
function rcEncart(b) {
const ligne = (lib, val, cls) => `<div class="fz-bilan-l"><span class="fz-bilan-lib">${lib}</span><span class="fz-bilan-val ${cls || ''}">${val}</span></div>`;
let h = `<div class="fz-bilan-titre">Bilan${b.etapes > 1 ? ' des ' + b.etapes + ' ' + (b.chasse ? 'chasses' : 'combats') : b.chasse ? ' de la chasse' : ' du combat'}</div><div class="fz-bilan-grille">`;
if (b.etapes > 1) h += ligne('Résultat', `<span class="fz-bilan-plus">${b.victoires} victoire${b.victoires > 1 ? 's' : ''}</span> / <span class="fz-bilan-moins">${b.defaites} défaite${b.defaites > 1 ? 's' : ''}</span>`);
h += ligne('Unités tuées', rcFmt(b.tues) + (b.ennemis ? ` <small>(${rcPct(b.tues / b.ennemis * 100)} des ${rcFmt(b.ennemis)} ennemies engagées)</small>` : ''), 'fz-bilan-plus');
h += ligne('Unités perdues', rcFmt(b.perdus) + (b.engages ? ` <small>(${rcPct(b.perdus / b.engages * 100)} des ${rcFmt(b.engages)} unités engagées)</small>` : ''), 'fz-bilan-moins');
h += ligne('Ratio tuées / perdues', b.perdus ? (b.tues / b.perdus).toLocaleString('fr-FR', { maximumFractionDigits: 2 }) : '∞');
if (b.cm2) h += ligne('Terrain gagné', '+' + rcFmt(b.cm2) + ' cm²', 'fz-bilan-plus');
if (b.chasse) {
if (b.nourriture) h += ligne('Nourriture (carcasses)', rcFmt(b.nourriture));
if (b.cm2) h += ligne('Rendement', b.perdus ? rcFmt(b.cm2 / b.perdus) + ' cm² par unité perdue' : 'aucune perte');
}
h += '</div>';
if (b.base[0] && (b.perdus || b.evolues)) {
const pc = (x, i) => b.base[i] ? x / b.base[i] * 100 : 0;
const cell = (v) => `<td class="fz-bilan-${v < 0 ? 'moins' : v > 0 ? 'plus' : 'nul'}">${v > 0 ? '+' : v < 0 ? '−' : ''}${rcPct(Math.abs(v))}</td>`;
const rang = (lib, f) => `<tr><th>${lib}</th>${[0, 1, 2].map(i => cell(f(i))).join('')}</tr>`;
h += `<table class="fz-bilan-armee"><tr><th></th><th>Vie</th><th>Attaque</th><th>Défense</th></tr>`
+ rang('Pertes', i => -pc(b.perte[i], i))
+ rang('XP' + (b.evolues ? ' <small>(' + rcFmt(b.evolues) + ' évolutions)</small>' : ''), i => pc(b.gain[i], i))
+ rang('Bilan', i => pc(b.gain[i] - b.perte[i], i))
+ `</table>` + (b.inconnu ? '<div class="fz-bilan-note">≈ Concierges et Tanks d’élite : caractéristiques inconnues, hors calcul.</div>' : '');
}
return h;
}
function bilanCombats() {
document.querySelectorAll('#messagerie tr.contenu_conversation, #fz-sim').forEach(tr => {
const rapports = [...tr.querySelectorAll('div.contenuJoueur.fz-rc')];
let box = tr.querySelector('.fz-bilan');
if (!rapports.length) { if (box) box.remove(); return; }
const cle = rapports.length + ':' + rapports.map(d => d.textContent.length).join(',');
if (box && box.dataset.cle === cle) return;
const html = rcEncart(rcBilan(rapports.map(rcLire)));
if (!box) {
box = document.createElement('div');
box.className = 'fz-bilan';
const derniere = rapports[rapports.length - 1];
derniere.closest('#fz-sim, td').appendChild(box);
} else if (!rapports[rapports.length - 1].closest('#fz-sim, td').contains(box)) rapports[rapports.length - 1].closest('#fz-sim, td').appendChild(box);
box.dataset.cle = cle;
box.innerHTML = html;
});
}
const FLOOD_GAIN = /conquis\s+[\d\s\u00a0\u202f]*\d\s*cm²\s+lors de leur derni[èe]re bataille/i;
const FLOOD_PERTE = /vous a pris\s+[\d\s\u00a0\u202f]*\d\s*cm²/i;
const floodSens = (d) => FLOOD_GAIN.test(d.textContent) ? 1 : FLOOD_PERTE.test(d.textContent) ? -1 : 0;
function rcColorCm2(el, sens) {
const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
let n;
while ((n = w.nextNode())) {
const m = n.textContent.match(/[\d\s\u00a0\u202f]*\d\s*cm²/);
if (!m) continue;
const i = m.index + (m[0].length - m[0].trimStart().length);
const x = n.splitText(i); x.splitText(m[0].trimStart().length);
x.replaceWith(rcSpan('fz-flood-cm2 fz-bilan-' + sens, m[0].trimStart()));
return;
}
}
function colorFloods() {
document.querySelectorAll('#messagerie div.contenuJoueur:not(.fz-flood-b)').forEach(d => {
d.classList.add('fz-flood-b');
const sens = floodSens(d);
if (sens) { d.classList.add('fz-flood'); rcColorCm2(d, sens > 0 ? 'plus' : 'moins'); }
});
document.querySelectorAll('#messagerie a.intitule_message:not(.fz-flood-ok)').forEach(a => {
const sens = /^\s*butin\b|chasseuses? ont conquis/i.test(a.textContent) ? 'plus' : /^\s*vol\b/i.test(a.textContent) ? 'moins' : '';
a.classList.add('fz-flood-ok');
if (!sens) return;
rcColorCm2(a, sens);
});
}
function simulateurCombat() {
if (!/\/simulateur\.php/i.test(location.pathname) || document.getElementById('fz-sim')) return;
const h2 = [...document.querySelectorAll('#centre h2')].find(h => /Message que recevrait/i.test(h.textContent));
if (!h2) return;
const boite = document.createElement('div'); boite.id = 'fz-sim';
const corps = document.createElement('div'); corps.className = 'contenuJoueur';
boite.appendChild(corps);
let n = h2.nextSibling;
while (n && !(n.nodeType === 1 && (n.matches('div.Bas, h2, table, fieldset, form')))) { const s = n.nextSibling; corps.appendChild(n); n = s; }
if (!/Troupes en/i.test(corps.textContent)) { while (corps.firstChild) h2.parentNode.insertBefore(corps.firstChild, n); return; }
h2.parentNode.insertBefore(boite, n);
colorCombatReports();
}
function suivreDossierMessagerie() {
const m = document.getElementById('messagerie');
if (!m) return;
const html = document.documentElement;
if (/[?&][^=&]*=envoy/i.test(location.search)) html.classList.add('fz-msg-envoyes');
m.addEventListener('click', (e) => {
const el = e.target.closest && e.target.closest('tr.tr_gestion a, tr.tr_gestion span, tr.tr_gestion div, .groupe_dossiers');
if (!el || e.target.closest('input')) return;
const txt = el.textContent.replace(/\s+/g, ' ').trim();
if (!txt || txt.length > 40 || /^autres$/i.test(txt)) return;
html.classList.toggle('fz-msg-envoyes', /^envoy/i.test(txt));
}, true);
}
const FZS_LUM_MAX = 0.30;
const FZS_REPERES = [[0, [197, 19, 15]], [30, [179, 92, 0]], [50, [168, 104, 0]], [60, [138, 118, 0]], [90, [95, 125, 0]], [120, [13, 116, 5]],
[175, [0, 115, 110]], [215, [30, 88, 184]], [270, [100, 40, 180]], [320, [170, 20, 120]], [360, [197, 19, 15]]];
function fzsTeinteJeu(h) {
let i = 0; while (i < FZS_REPERES.length - 2 && FZS_REPERES[i + 1][0] <= h) i++;
const [h0, a] = FZS_REPERES[i], [h1, b] = FZS_REPERES[i + 1], k = (h - h0) / (h1 - h0);
return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(', ')})`;
}
const FZS_LUM_MIN_SOMBRE = 0.40;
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
if (el.closest('div.fz-rc')) { fzsEclaircir(el, c); el.dataset.fzsCouleur = el.style.color; return; }
if (c === 'rgb(159, 232, 85)' && el.closest('.fz-unit, .fz-unit-qty')) { el.style.setProperty('color', '#58a618', el.style.getPropertyPriority('color')); el.dataset.fzsCouleur = el.style.color; return; }
if (el.closest('td.fmz-mem-role, .fz-unit, .fz-unit-qty')) return;
if (el.closest('td.fmz-mem-role')) return;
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
function couleursLisiblesSuivre() {
let prevu = false;
const obs = new MutationObserver(() => { if (!prevu) { prevu = true; queueMicrotask(() => { prevu = false; couleursLisibles(); }); } });
const cibles = () => ['centre', 'fz-arr-pop'].map((id) => document.getElementById(id)).filter(Boolean);
const suivis = new WeakSet();
const brancher = () => cibles().forEach((el) => { if (!suivis.has(el)) { suivis.add(el); obs.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] }); } });
brancher(); setInterval(() => { brancher(); couleursLisibles(); }, 3000);
}
const MSG_REGLAGES_CLE = 'fzMessagerieReglages';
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
function msgEnregistrer(r) { try { localStorage.setItem(MSG_REGLAGES_CLE, JSON.stringify(r)); } catch (e) {   } }
function msgAppliquerClasses(r) {
const h = document.documentElement;
h.classList.toggle('fz-msg-sans-couleurs', !r.couleurs);
h.classList.toggle('fz-msg-sans-bilan', !r.bilan);
h.classList.toggle('fz-msg-nombres-bruts', !r.nombres);
h.classList.toggle('fz-msg-sans-copie', !r.copie);
}
if (document.documentElement) msgAppliquerClasses(msgReglages());
else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); msgAppliquerClasses(msgReglages()); } }).observe(document, { childList: true });
function msgCouleursVignettes() {
const v = msgReglages().vignettes;
document.querySelectorAll('#messagerie .fz-tag').forEach((t) => {
if (!t.dataset.fzDefaut) t.dataset.fzDefaut = t.style.getPropertyValue('--tag');
const l = t.firstChild && t.firstChild.textContent.trim();
const c = (l && v[l]) || t.dataset.fzDefaut;
if (t.style.getPropertyValue('--tag') !== c) t.style.setProperty('--tag', c);
});
}
function msgRafraichirNombres() {
document.querySelectorAll('.fz-abr-ok').forEach((el) => el.classList.remove('fz-abr-ok'));
document.querySelectorAll('#messagerie .fz-bilan').forEach((b) => { delete b.dataset.cle; });
rcAbregerTout(); bilanCombats();
}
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
setInterval(() => { msgCouleursVignettes(); msgColonneMobile(); }, 1500);
}
const CONVOI_NB = /\d{1,3}(?:[   ]\d{3})+|\d+/g;
const convoiEchapper = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
else if (reste) frag.append(reste);
n.replaceWith(frag);
if (convoi) a.querySelectorAll('.fz-abr').forEach((x) => x.classList.add('fz-convoi-val'));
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
if (heure) continue;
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
const autres = noms.filter((x) => !/^moi$/i.test(x));
const affiche = /group/i.test(libelle) ? noms.slice(0, 2) : (autres.length ? autres : noms);
const s = document.createElement('span'); s.className = 'fz-expe-titre';
s.appendChild(rcSpan('fz-expe-nom', affiche.join(', ')));
s.appendChild(document.createTextNode(' : '));
a.before(s);
});
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
