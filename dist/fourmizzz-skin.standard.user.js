// ==UserScript==
// @name         Fourmizzz — Skin standard
// @namespace    fourmizzz-skin-standard
// @version      2.21
// @description  Ergonomie du skin Fourmizzz, avec l'apparence d'origine du jeu (cosmétique uniquement)
// @match        https://*.fourmizzz.fr/*
// @match        https://fourmizzz.fr/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @downloadURL  https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-skin.standard.user.js
// @updateURL    https://raw.githubusercontent.com/Eliendar94/fourmizzz-skin/main/dist/fourmizzz-skin.standard.user.js
// ==/UserScript==

(function () {
'use strict';
const FZ_SANS_LECTURE = true;
const cfg = { enabled: true, buildBtn: true, neonIcons: false, stationImg: false, accent: '#c5130f' };
const STD_CSS = `:root{--fzs-fond:#c9ad63;--fzs-panneau:#d7c384;--fzs-alt:#c6ab62;--fzs-clair:#e4d091;--fzs-bord:#665832;--fzs-bord2:#997d33;--fzs-titre:#c5130f;--fzs-vert:#0d7405;--fzs-rouge:#c5130f;--fzs-bleu:#1e58b8;--fzs-orange:#b35c00;--fzs-texte:#000;--fzs-doux:#4a4030}#centre .fz-build-wrap{position:relative}#centre .fz-build-wrap[data-tip]:hover::after{content:attr(data-tip);position:absolute;top:50%;right:calc(100% + 10px);transform:translateY(-50%);z-index:60;white-space:nowrap;padding:3px 8px;font-size:.8em;font-weight:normal;color:#000;background:var(--fzs-fond);border:1px solid var(--fzs-bord);box-shadow:0 0 7px #000;pointer-events:none}#centre .fz-unit,#centre .fz-unit-qty{font-weight:bold}#centre td.fz-hidden-td,#centre .fz-build-wrap.fz-hidden,#centre .ppApres.fz-pp-hidden,#centre .fz-hidden-p{display:none!important}#centre input.fz-hidden-input:not(#fz-none):not(#fz-none2){display:none!important}@media screen and (min-width:61.0625em){html body #centre tr.ligneAmelioration{transition:background-color .12s}html body #centre tr.ligneAmelioration:hover{background-color:color-mix(in srgb,var(--fzs-zone,transparent) 9%,var(--fzs-panneau))!important;outline:2px solid var(--fzs-zone,transparent);outline-offset:-2px;border-radius:6px}}#tableau_boite_info .ligne_boite_info:has(.jauge){height:30px!important}#tableau_boite_info .ligne_boite_info .jauge{left:40px!important;top:20px!important;width:calc(100% - 40px)!important;height:6px!important;box-sizing:border-box;background:#2a2b24!important;border:1px solid #1a1b16!important;border-radius:4px!important;overflow:hidden!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.5)}#tableau_boite_info .ligne_boite_info .jauge>div{top:0!important;height:100%!important;border:0!important;border-radius:4px}#tableau_boite_info .ligne_boite_info .jauge>.jauge_nourriture{background:#d8322b!important}#tableau_boite_info .ligne_boite_info .jauge>.jauge_materiaux{background:#a8692c!important}#tableau_boite_info #boite_info_tdc .jauge>:is(.jauge_nourriture,.jauge_materiaux){background:#3fa62a!important}#centre .fz-build-wrap{display:block;margin:0 0 8px}#centre a.fz-build-btn,#centre span.fz-build-btn{--fzs-b:#14a454;--fzs-b2:#0b6e38;--fzs-bt:#fff;--fzs-ico:"⚒";position:relative;display:flex!important;align-items:center;gap:8px;min-width:150px;height:32px;box-sizing:border-box;padding:0 16px 0 3px!important;text-align:left;font-weight:bold;font-size:13px;text-decoration:none!important;white-space:nowrap;overflow:hidden;color:var(--fzs-bt)!important;background:var(--fzs-b)!important;border:0!important;border-radius:16px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.2),0 1px 2px rgba(60,45,10,.4);cursor:pointer;transition:filter .12s,transform .08s}#centre :is(a,span).fz-build-btn::before{content:var(--fzs-ico);flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.92);color:var(--fzs-b2);font-size:14px;font-weight:bold;line-height:1;letter-spacing:0}#centre a.fz-build-btn:hover{filter:brightness(1.1)}#centre a.fz-build-btn:active{transform:translateY(1px);filter:brightness(.95);box-shadow:inset 0 2px 3px rgba(0,0,0,.25)}#centre a.fz-build-btn img{display:none!important}#centre a.fz-build-btn.fz-research{--fzs-b:#8b3fe6;--fzs-b2:#5f1fb0;--fzs-ico:"⚗"}#centre a.fz-build-btn.fz-ponte{--fzs-b:#ff9f1c;--fzs-b2:#b85a00;--fzs-bt:#2a1600;--fzs-ico:"✚"}#centre a.fz-build-btn.fz-convoi{--fzs-b:#2a6fe0;--fzs-b2:#1747a8;--fzs-ico:"➜"}#centre a.fz-build-btn.fz-attack{--fzs-b:#d42a3a;--fzs-b2:#8e1220;--fzs-ico:"⚔"}#centre a.fz-build-btn.fz-recolte{--fzs-b:#ffb020;--fzs-b2:#b97800;--fzs-bt:#2a1600;--fzs-ico:"✿";height:28px;font-size:12px}#centre a.fz-build-btn.fz-recolte::before{width:22px;height:22px;font-size:12px}#centre a.fz-build-btn:is(.fz-sim-chasse,.fz-flood){--fzs-ico:"➤"}#centre :is(a,span).fz-build-btn.fz-disabled{--fzs-b:#a89a74;--fzs-b2:#7d7152;--fzs-bt:#f3eddc;--fzs-ico:"✕";cursor:not-allowed;filter:none;transform:none}#centre .fz-build-wrap.fz-act-wrap{display:inline-block;min-width:240px;margin:6px 0 2px;vertical-align:middle}#centre .fz-build-wrap.fz-act-wrap>a.fz-build-btn{white-space:nowrap}#centre .fz-build-wrap.fz-sim-wrap{min-width:180px}#centre .fz-build-wrap.fz-act-wrap.fz-recolte-wrap{min-width:140px;margin:8px 0 2px}#centre .fz-build-wrap.fz-msgc-wrap{min-width:160px;margin:10px 12px 0 0!important}#centre .fz-build-wrap.fz-btn-fixe{width:200px;max-width:100%}#centre .fz-build-wrap.fz-btn-fixe>.fz-build-btn{width:100%!important;min-width:0!important;line-height:1!important}html body #centre tr.ligneAmelioration>td.cout_amelioration:has(>.fz-build-wrap){vertical-align:top!important;padding-top:12px!important}html body #centre tr.ligneAmelioration.fz-u-ouv h2{color:var(--fzs-orange)!important}html body #centre tr.ligneAmelioration.fz-u-mil h2{color:var(--fzs-rouge)!important}html body #centre tr.ligneAmelioration.fz-u-mil.fz-u-ok h2{color:var(--fzs-vert)!important}html body #centre div.cliquable3[data-fz-dest="tdc"]{--fzs-dest:#c5130f}html body #centre div.cliquable3[data-fz-dest="dome"]{--fzs-dest:#b35c00}html body #centre div.cliquable3[data-fz-dest="loge"]{--fzs-dest:#0d7405}html body #centre div.cliquable3[data-fz-dest]:is([data-fz-dest="tdc"],[data-fz-dest="dome"],[data-fz-dest="loge"]){border:1px solid var(--fzs-dest)!important;border-radius:4px;background:color-mix(in srgb,var(--fzs-dest) 10%,var(--fzs-panneau))!important}html body #centre div.cliquable3[data-fz-dest]:is([data-fz-dest="tdc"],[data-fz-dest="dome"],[data-fz-dest="loge"]) span{color:var(--fzs-dest)!important;font-weight:bold}html body #centre div.cliquable3[data-fz-dest]:is([data-fz-dest="tdc"],[data-fz-dest="dome"],[data-fz-dest="loge"]):hover{background:color-mix(in srgb,var(--fzs-dest) 22%,var(--fzs-panneau))!important}#centre td.cout_amelioration.fz-ponte-cell{vertical-align:top!important;padding-top:10px!important}#centre td.cout_ponte{text-align:left!important;padding:2px 0 0 4px!important}#centre td.cout_ponte>div{display:block!important;margin:1px 0!important;height:auto!important}#centre td.cout_ponte>div>span{display:flex!important;align-items:center;gap:8px;width:auto!important}#centre td.cout_ponte>div>span img{display:block!important;width:18px!important;height:18px!important;object-fit:contain;flex:0 0 18px;margin:0!important}#centre td.cout_ponte>div>span>span{display:inline!important;text-align:left!important;width:auto!important}#centre .photo_unite{position:relative!important}#centre .photo_unite .fz-army-badge{position:absolute;top:0;right:0;z-index:2;display:block;padding:1px 6px;background:rgba(215,195,132,.92);border:solid var(--fzs-bord);border-width:0 0 1px 1px;border-bottom-left-radius:4px;font-size:11px;line-height:15px;color:#000;white-space:nowrap}#centre .photo_unite .fz-army-badge b{font-weight:bold}#centre .photo_unite .fz-army-badge i{font-style:normal;font-weight:bold;margin-left:3px}#centre .photo_unite .fz-army-badge em{font-style:normal;color:var(--fzs-vert);margin-left:3px}#centre tr.fz-u-ouv .photo_unite .fz-army-badge i{color:var(--fzs-orange)}#centre tr.fz-u-mil .photo_unite .fz-army-badge i{color:var(--fzs-rouge)}#centre .fz-copy-army-wrap{text-align:center;margin:4px 0 10px}#centre a.fz-copy-army{display:inline-flex;align-items:center;gap:6px;padding:2px 10px 2px 4px;font-size:13px;color:#000!important;text-decoration:none!important;background:linear-gradient(#e4d091,#ccb879);border:2px solid var(--fzs-bord2);border-radius:6px}#centre a.fz-copy-army:hover{background:linear-gradient(#f4e0a1,#dcc889)}#centre a.fz-copy-army .fz-plus{font-weight:bold}#centre a.fz-copy-army.fz-ok{border-color:var(--fzs-vert);color:var(--fzs-vert)!important}#centre>h4:has(+ table.tableau_leger){text-align:center!important;margin:12px 0 8px!important;display:block!important}#centre>h4 + table.tableau_leger{margin:0 auto 14px!important;background:var(--fzs-panneau)}#centre>h4 + table.tableau_leger :is(td,th){padding:3px 10px!important}#centre>h4 + table.tableau_leger tr:first-child>:is(td,th){font-weight:bold;font-variant:small-caps;background:var(--fzs-alt);white-space:nowrap}#centre td.fz-tcell{font-size:0!important;white-space:nowrap}#centre td.fz-tcell>.fz-time{font-size:12.8px;display:inline-grid;grid-template-columns:1.9em 2.7em 2.6em 2.5em;font-variant-numeric:tabular-nums}#centre td.fz-tcell .fz-t{text-align:right}@media screen and (min-width:61.0625em){html body #centre tr.ligneAmelioration.fz-u-ouv{--fzs-zone:#e08a00}html body #centre tr.ligneAmelioration.fz-u-mil{--fzs-zone:#c5130f}html body #centre tr.ligneAmelioration.fz-u-mil.fz-u-ok{--fzs-zone:#0d7405}}@media screen and (min-width:61.0625em){html body #centre td.cout_amelioration.fz-ponte-cell{position:relative}html body #centre td.fz-ponte-cell div.cliquable3[title="Changer la Destination"]{position:absolute!important;top:14px;right:calc(100% + 8px);height:24px;box-sizing:border-box;display:flex!important;align-items:center;margin:0!important;padding:0 8px!important;white-space:nowrap}html body #centre tr.ligneAmelioration:is(.fz-u-ok,.fz-u-ouv):has(td.fz-ponte-cell div.cliquable3[title="Changer la Destination"])>td.desciption_amelioration{padding-right:96px!important}}@media screen and (min-width:61.0625em){html body #centre tr.ligneAmelioration:has(.photo_unite){cursor:default}html body:has(#fz-fiche.fz-fiche-reine) #centre :is(#fz-fiche,#fz-fiche-voile){display:none!important}html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration,html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration [id^="descriptionComplete"]{font-size:0!important}html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration>:is(span,input,table,div:not([id^="descriptionComplete"])),html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration [id^="descriptionComplete"]>:not(br){font-size:.9rem}html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration :is(a[href*="fourmis.php"],[id^="ouvrirDescription"],[id^="descriptionComplete"]>br){display:none!important}}.fzs-infos,.fzs-tete{display:none}@media screen and (min-width:61.0625em){html body #centre tr.ligneAmelioration:has(.fzs-infos)>td.desciption_amelioration{min-width:450px;vertical-align:middle!important}html body #centre tr.ligneAmelioration:has(.fzs-infos)>td.desciption_amelioration{padding-right:96px!important}html body #centre tr.ligneAmelioration:has(.fzs-infos)>td.desciption_amelioration>h2{margin-top:0!important;line-height:32px;white-space:nowrap}html body #centre .fzs-tete{display:block;float:right;margin:0 0 0 10px;padding:1px 9px 2px;min-height:32px;box-sizing:border-box;background:var(--fzs-clair);border:1px solid var(--fzs-bord2);border-radius:5px;font-size:12px!important;line-height:1.25}html body #centre .fzs-tete *{font-size:inherit}#centre .fzs-tete .fzs-ligne{display:flex;align-items:baseline;gap:10px}html body #centre .fzs-infos{clear:both;display:flex;align-items:stretch;justify-content:space-between;gap:10px;margin:2px 0 3px;font-size:12px!important;line-height:1.3}html body #centre .fzs-infos *{font-size:inherit}#centre .fzs-bloc{box-sizing:border-box;padding:3px 9px 4px;background:var(--fzs-clair);border:1px solid var(--fzs-bord2);border-radius:5px}#centre .fzs-gauche{flex:none;width:max-content;min-width:var(--fzs-l,220px);display:flex;flex-direction:column;justify-content:center}#centre .fzs-ponte{flex:none;width:max-content;min-width:var(--fzs-r,0px)}#centre .fzs-titre{display:block;font-variant:small-caps;font-size:13px!important;color:var(--fzs-titre);margin-bottom:1px}#centre .fzs-total{font-size:16px!important;font-weight:bold;font-variant-numeric:tabular-nums}#centre .fzs-repart{display:flex;justify-content:space-between;gap:6px;margin-top:2px;padding-top:2px;border-top:1px dotted var(--fzs-bord2);font-size:11px!important;font-variant-numeric:tabular-nums;white-space:nowrap}#centre .fzs-repart .fzs-tdc{color:#c5130f}#centre .fzs-repart .fzs-dome{color:#b35c00}#centre .fzs-repart .fzs-loge{color:#0d7405}#centre .fzs-repart b{color:#000}#centre .fzs-bloc table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}#centre .fzs-gauche.fzs-forces{flex-direction:row;align-items:stretch;padding-left:0;padding-right:0}#centre .fzs-forces>:is(.fzs-f1,.fzs-f2){flex:none;border-collapse:separate;border-spacing:0;width:max-content;box-sizing:border-box;padding:0 9px;font-size:12.5px!important}#centre .fzs-forces>.fzs-f1{min-width:var(--fzs-f1,0px)}#centre .fzs-forces>.fzs-f2{flex:1 0 auto;min-width:var(--fzs-f2,0px);border-left:1px dotted var(--fzs-bord2)}#centre .fzs-forces td{padding:0;color:var(--fzs-doux);white-space:nowrap}#centre .fzs-forces td+td{padding-left:12px;text-align:right;font-weight:bold;color:#000}#centre .fzs-forces .fzs-tdc{color:#c5130f}#centre .fzs-forces .fzs-dome{color:#b35c00}#centre .fzs-forces .fzs-loge{color:#0d7405}#centre .fzs-forces .fzs-sans{display:flex;flex-direction:column;justify-content:center;text-align:center;color:var(--fzs-doux);font-size:11px!important}#centre .fzs-ponte :is(th,td){padding:0 0 0 12px;text-align:right;white-space:nowrap}#centre .fzs-ponte :is(th,td):first-child{padding-left:0;text-align:left}#centre .fzs-ponte th{font-weight:normal;color:var(--fzs-doux)}#centre .fzs-ponte tr.fzs-actuel td{font-weight:bold}#centre .fzs-livraison td{padding:0;white-space:nowrap}#centre .fzs-livraison td+td{padding-left:8px;text-align:right;font-weight:bold;color:var(--fzs-vert)}#centre .fzs-livraison small{display:block;color:var(--fzs-doux);font-size:11px!important}#centre .fzs-ponte small{color:var(--fzs-doux);font-size:11px!important}html body #centre .photo_unite .fz-army-badge>:is(b,em){display:none}html body #centre .photo_unite .fz-army-badge[data-fzs-file]::before{content:attr(data-fzs-file);font-weight:bold;color:var(--fzs-vert)}html body #centre .photo_unite .fz-army-badge[data-fzs-file]::after{content:"en cours";margin-left:3px}}html body #centre .fzs-cplus span[id^="cout_armee"]{height:auto!important;font-size:16px!important;padding:0 5px;margin-left:-5px;border-radius:4px;cursor:pointer;border-bottom:1px dashed var(--fzs-bord2)}html body #centre .fzs-cplus span[id^="cout_armee"]:hover{background:var(--fzs-panneau)}html body #centre .fzs-cplus input[id^="input_cout_armee"]{width:100px!important;height:22px!important;font-size:14px!important;font-weight:bold}@media screen and (min-width:61.0625em){html body #centre>table:has(>tbody>tr.ligneAmelioration){margin-left:auto!important;margin-right:auto!important}html body #centre td.cout_amelioration tr:has(>td>div.slider){display:none!important}html body #centre td.cout_amelioration table:has(div.slider){height:auto!important}html body #centre td.cout_ponte{padding:4px 0 0 4px!important}}html body #centre a.fzs-ouvrir{font-size:12px!important;font-weight:normal;color:var(--fzs-doux)!important;text-decoration:underline dotted!important;white-space:nowrap}html body #centre a.fzs-ouvrir:hover{color:#000!important}#centre :is(.photo_batiment,.photo_recherche){position:relative!important}#centre span.niveau_amelioration.fz-lvl-src{display:none!important}#centre .fz-lvls{display:inline-flex;align-items:center;margin:0 6px 0 12px;vertical-align:baseline}#centre .fz-lvl{display:inline-block;padding:1px 8px;border:1px solid var(--fzs-bord);border-radius:4px;background:var(--fzs-panneau);color:#000;font-size:13px;font-weight:bold;line-height:17px;white-space:nowrap}#centre .fz-lvl-up{border-color:var(--fzs-vert);color:var(--fzs-vert)}#centre .fz-lvls.fz-lvls-photo{position:absolute!important;top:0;right:0;margin:0!important;z-index:2}#centre .fz-lvls.fz-lvls-photo .fz-lvl{display:block;padding:1px 6px!important;border-width:0 0 1px 1px!important;border-radius:0 0 0 4px!important;background:rgba(215,195,132,.92)!important;font-size:12px!important;line-height:15px!important}#centre .fz-lvls.fz-lvls-photo .fz-lvl-up{color:var(--fzs-vert)!important}#centre td.cout_amelioration>div.fz-dup-wait,#centre td.cout_amelioration tr.fz-hidden-row,#centre td.fz-wait-cell span[data-fmz-hour]{display:none!important}#centre td.fz-wait-cell{font-weight:bold;white-space:nowrap}#centre td.fz-wait-cell .fz-when{margin-left:6px;font-weight:normal;color:var(--fzs-doux)}#centre b.fz-val{color:var(--fzs-vert)}#centre .fz-desc-btn{display:none}#centre .fz-chantier{box-shadow:inset 0 0 0 2px #e0a800!important}#centre .fz-chantier-fx{position:absolute;inset:0;z-index:1;pointer-events:none}#centre .fz-chantier-ruban{position:absolute;left:0;right:0;bottom:4px;height:18px;box-sizing:border-box;background:repeating-linear-gradient(-45deg,#ffc83a 0 8px,#2b2416 8px 16px);border-block:1px solid #8a6a10}#centre .fz-chantier-etiq{position:absolute;left:50%;bottom:4px;height:18px;box-sizing:border-box;transform:translateX(-50%);display:flex;align-items:center;gap:5px;padding:0 6px;background:var(--fzs-panneau);border:1px solid var(--fzs-bord);white-space:nowrap;font-size:10px;line-height:14px;color:#000}#centre .fz-chantier-etiq b{font-size:11px;font-variant-numeric:tabular-nums}#centre .fz-chantier-file{position:absolute;top:0;left:0;z-index:2;display:flex;align-items:center;gap:4px;padding:1px 6px;background:rgba(215,195,132,.92);border:solid var(--fzs-bord);border-width:0 1px 1px 0;border-bottom-right-radius:4px;font-size:11px;line-height:15px;color:#000;white-space:nowrap}#centre .fz-chantier-file i{width:7px;height:7px;border-radius:50%;background:#e0a800}#centre .fz-chantier-file.fz-attente i{opacity:.35}#centre .fz-chantier-file em{font-style:normal;font-weight:bold}@media screen and (min-width:61.0625em){html body #centre tr.ligneAmelioration:has(.photo_batiment){--fzs-zone:#14a454}html body #centre tr.ligneAmelioration:has(.photo_recherche){--fzs-zone:#8b3fe6}}@media screen and (min-width:61.0625em){html body #centre .fz-chantier-ruban{top:50%;bottom:auto;height:26px;transform:translateY(-50%);background:repeating-linear-gradient(-45deg,#ffc83a 0 11px,#2b2416 11px 22px);border-block:2px solid #8a6a10;box-shadow:0 1px 4px rgba(0,0,0,.45)}html body #centre .fz-chantier-etiq{top:50%;bottom:auto;height:22px;transform:translate(-50%,-50%);gap:6px;padding:0 9px;font-size:11px;line-height:16px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}html body #centre .fz-chantier-etiq b{font-size:13px}}#boite_ouvriere .fz-ring{display:inline-flex;align-items:center;gap:10px;vertical-align:middle;margin:2px 12px 2px 0}#boite_ouvriere .fz-rings-stock{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:8px 0 4px}#boite_ouvriere .fz-ring svg text{fill:#000!important;font-family:Verdana,sans-serif!important}#boite_ouvriere .fz-ring svg circle[stroke^="rgba(255,255,255"]{stroke:rgba(0,0,0,.15)!important}#boite_ouvriere .fz-ring svg circle{filter:none!important}#boite_ouvriere .fz-ring-lbl{font-size:12px;font-weight:bold}#boite_ouvriere .fz-ring-txt{display:inline-flex;flex-direction:column;gap:2px}#boite_ouvriere .fz-ring-qty{font-size:13px;font-weight:bold;color:#000;margin-left:2px;font-variant-numeric:tabular-nums}#boite_ouvriere .fz-ring-ico{width:16px!important;height:16px!important;vertical-align:-3px;margin-left:5px}#boite_ouvriere .fz-ring-sub{font-size:12px;color:var(--fzs-doux)}#boite_ouvriere table.fz-prod{border-collapse:collapse;margin:12px auto 6px;min-width:420px;background:var(--fzs-panneau);border:1px solid var(--fzs-bord);font-variant-numeric:tabular-nums}#boite_ouvriere table.fz-prod th,#boite_ouvriere table.fz-prod td{padding:3px 12px!important;border:0}#boite_ouvriere table.fz-prod thead th{background:var(--fzs-alt);font-variant:small-caps;text-align:right;border-bottom:1px solid var(--fzs-bord);white-space:nowrap}#boite_ouvriere table.fz-prod thead th:first-child{text-align:left}#boite_ouvriere table.fz-prod thead img{width:16px!important;height:16px!important;vertical-align:-3px;margin-right:4px}#boite_ouvriere table.fz-prod tbody th{text-align:left;font-weight:normal}#boite_ouvriere table.fz-prod tbody td{text-align:right;font-weight:bold}#boite_ouvriere table.fz-prod tr.fz-sec th{padding-top:6px!important;font-weight:bold;font-variant:small-caps;color:var(--fzs-titre)}#boite_ouvriere table.fz-prod tr.fz-solde>*{border-top:1px solid var(--fzs-bord);background:var(--fzs-alt)}#boite_ouvriere table.fz-prod tr.fz-solde th{font-weight:bold}#boite_ouvriere table.fz-prod .fz-pos{color:var(--fzs-vert)!important}#boite_ouvriere table.fz-prod .fz-neg{color:var(--fzs-rouge)!important}#boite_ouvriere table.fz-prod .fz-nul{color:var(--fzs-doux)!important}#boite_ouvriere .fz-retour{margin:10px 0 8px;text-align:center;font-size:14px}#boite_ouvriere .fz-retour #retour_ouvrieres{font-weight:bold;color:var(--fzs-titre)}#centre .fzs-cache{display:none!important}#centre .fzs-recoltes-wrap{margin:4px 0 14px}#centre table.fzs-recoltes{margin:0 auto;border-collapse:separate;border-spacing:0 2px;min-width:560px;font-variant-numeric:tabular-nums}#centre table.fzs-recoltes thead th{background:var(--fzs-alt);border-bottom:1px solid var(--fzs-bord);font-variant:small-caps;text-align:left;padding:3px 10px;white-space:nowrap}#centre table.fzs-recoltes tbody th{text-align:left;padding:4px 10px;white-space:nowrap}#centre table.fzs-recoltes tbody td{padding:4px 10px;white-space:nowrap}#centre table.fzs-recoltes tbody tr:nth-child(even)>*{background:var(--fzs-alt)}#centre table.fzs-recoltes td.fzs-qte img{height:16px;vertical-align:middle}#centre table.fzs-recoltes .fzs-mini{display:inline-block;width:100px;height:10px;margin-right:8px;vertical-align:middle;background:var(--fzs-alt);border:1px solid var(--fzs-bord);box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}#centre table.fzs-recoltes .fzs-mini i{display:block;height:100%;background:var(--fzs-c)}#centre table.fzs-recoltes td.fzs-rempl b{color:var(--fzs-c)}#centre table.fzs-recoltes td.fzs-plein-dans small{display:block;font-size:11px;color:var(--fzs-doux)}#centre table.fzs-recoltes .fzs-plein{color:var(--fzs-rouge)}@media screen and (max-width:41em){#centre table.fzs-recoltes{min-width:0;width:100%;font-size:12px}#centre table.fzs-recoltes :is(th,td){padding:3px 4px!important;white-space:normal!important}#centre table.fzs-recoltes .fzs-mini{width:50px;margin-right:4px}}@media screen and (min-width:41.0625em){html body #centre table.fzs-recoltes,html body #boite_ouvriere table.fz-prod,html body #boite_ouvriere table:is(:has(#RecolteNourriture),:has(#nbNourriture)):not(:has(table)){width:660px!important;min-width:0!important;max-width:100%;box-sizing:border-box;margin-left:auto!important;margin-right:auto!important}}html body #centre table.fzs-recoltes{border-collapse:collapse!important;border:1px solid var(--fzs-bord)!important;background:var(--fzs-panneau)}html body #centre table.fzs-recoltes thead th{padding:3px 12px!important}html body #centre table.fzs-recoltes tbody :is(th,td){padding:5px 12px!important}html body #centre table.fzs-recoltes tbody th{font-weight:normal}html body #boite_ouvriere table:is(:has(#RecolteNourriture),:has(#nbNourriture)):not(:has(table)){border:1px solid var(--fzs-bord)!important;border-collapse:collapse!important;background:var(--fzs-panneau)!important;box-shadow:none!important}html body #boite_ouvriere table:is(:has(#RecolteNourriture),:has(#nbNourriture)):not(:has(table)) td{border:0!important;padding:4px 12px!important}html body #boite_ouvriere img[src*="fleche_haut."]{content:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%2222%22%20height%3D%2222%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%2210.2%22%20fill%3D%22%23e4d091%22%20stroke%3D%22%233a2c00%22%20stroke-width%3D%221.6%22%2F%3E%3Cpath%20d%3D%22M12%2017V8M7.8%2011.6L12%207.4l4.2%204.2%22%20fill%3D%22none%22%20stroke%3D%22%233a2c00%22%20stroke-width%3D%222.4%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E")!important}html body #boite_ouvriere img[src*="croix."]{content:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%2222%22%20height%3D%2222%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%2210.2%22%20fill%3D%22%23e4d091%22%20stroke%3D%22%233a2c00%22%20stroke-width%3D%221.6%22%2F%3E%3Cpath%20d%3D%22M8.4%208.4l7.2%207.2M15.6%208.4l-7.2%207.2%22%20fill%3D%22none%22%20stroke%3D%22%23c5130f%22%20stroke-width%3D%222.6%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E")!important}html body #boite_ouvriere :is(img[src*="fleche_haut."],img[src*="croix."]){width:22px!important;height:22px!important;vertical-align:middle!important;cursor:pointer;transition:transform .12s}html body #boite_ouvriere :is(img[src*="fleche_haut."],img[src*="croix."]):hover{transform:scale(1.12)}html body #boite_ouvriere :is(img[src*="fleche_haut."],img[src*="croix."]){position:static!important;top:auto!important;left:auto!important;margin:0 0 0 6px!important}html body #boite_ouvriere td:has(>img[src*="fleche_haut."]),html body #boite_ouvriere td:has(>a>img[src*="fleche_haut."]),html body #boite_ouvriere td:has(input[id^="Recolte"]){vertical-align:middle!important}html body #boite_ouvriere td:has(input[id^="Recolte"])>:is(input,img,a){vertical-align:middle!important}html body #boite_ouvriere a:has(>img[src*="fleche_haut."]){display:inline-block;vertical-align:middle;line-height:0}#centre table.simulateur tr.fz-thead:not(:has(table))>td{background:var(--fzs-alt)!important;border-block:1px solid var(--fzs-bord)!important;font-variant:small-caps}#centre table.simulateur h3.fz-band{margin:2px 0 8px!important;text-align:center!important;color:var(--fzs-titre);font-style:italic}#centre table.simulateur.fz-stats{margin-top:14px!important;box-sizing:border-box}#centre table.simulateur.fz-stats td{overflow:hidden;text-overflow:ellipsis}#centre table.simulateur.fz-stats tr.fz-stats-cols>td{font-weight:bold;font-variant:small-caps;background:var(--fzs-alt)!important;border-bottom:1px solid var(--fzs-bord);padding:3px 6px!important}html body #centre #tabChoixArmee{margin-left:auto!important;margin-right:auto!important}html body #centre img[src*="fleche-armee"]{content:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%2222%22%20height%3D%2222%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%2210.2%22%20fill%3D%22%23e4d091%22%20stroke%3D%22%233a2c00%22%20stroke-width%3D%221.6%22%2F%3E%3Cpath%20d%3D%22M7.2%209.4h9.6L12%2016.4z%22%20fill%3D%22%233a2c00%22%20stroke%3D%22%233a2c00%22%20stroke-width%3D%221%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E")!important;width:22px!important;height:22px!important;position:static!important;left:auto!important;top:auto!important;vertical-align:middle!important;margin:0 5px 0 0!important;transition:transform .12s}html body #centre a:hover>img[src*="fleche-armee"]{transform:scale(1.12)}html body #centre :is(td,th):is(:has(>a>img[src*="fleche-armee"]),:has(>img[src*="fleche-armee"])){text-align:center!important;vertical-align:middle!important;white-space:nowrap}html body #centre :is(td,th):has(>a>img[src*="fleche-armee"])>a{display:inline-block;vertical-align:middle;line-height:0}html body #centre :is(td,th):has(>a>img[src*="fleche-armee"])>strong{vertical-align:middle}html body #centre table.simulateur:has(>tbody>tr.fz-thead):not(:has(table)){border-collapse:separate!important;border-spacing:0 2px!important}html body #centre table.simulateur:has(>tbody>tr.fz-thead):not(:has(table))>tbody>tr:has(>td:nth-child(10))>td:is(:nth-child(2),:nth-child(5),:nth-child(8)),html body #centre table.simulateur:has(>tbody>tr.fz-thead):not(:has(table))>tbody>tr:not(:has(>td:nth-child(5)))>td:nth-child(n+2){border-left:2px solid var(--fzs-panneau)!important}html body #centre table.simulateur tr.fz-thead:not(:has(table))>td{border-top:0!important;border-bottom:1px solid var(--fzs-bord)!important;padding-top:3px!important;padding-bottom:3px!important}html body #centre #tabChoixArmee{border-collapse:separate!important;border-spacing:0 2px!important}html body #centre #tabChoixArmee>tbody>tr>:is(th,td):is(:nth-child(2),:nth-child(3),:nth-child(4),:nth-child(5)){border-left:2px solid var(--fzs-panneau)!important}html body #centre #tabChoixArmee>tbody>tr:first-child>*{background:var(--fzs-alt)!important;border-bottom:1px solid var(--fzs-bord)!important;padding-top:3px!important;padding-bottom:3px!important;vertical-align:middle!important}html body #centre #tabChoixArmee>tbody>tr>td{padding-top:1px!important;padding-bottom:1px!important;vertical-align:middle!important}html body #centre #fzs-stats-attaque{margin:14px auto 6px;border-collapse:separate;border-spacing:0 2px;font-variant-numeric:tabular-nums;min-width:520px}html body #centre #fzs-stats-attaque caption{font:italic bold 1.25em Verdana,sans-serif;color:var(--fzs-titre);padding-bottom:6px}html body #centre #fzs-stats-attaque thead th{background:var(--fzs-alt);border-bottom:1px solid var(--fzs-bord);font-variant:small-caps;padding:3px 10px;white-space:nowrap}html body #centre #fzs-stats-attaque :is(td,th){padding:2px 10px;text-align:right}html body #centre #fzs-stats-attaque :is(td,th):first-child{text-align:left}html body #centre #fzs-stats-attaque>*>tr>:nth-child(n+2){border-left:2px solid var(--fzs-panneau)}html body #centre #fzs-stats-attaque tbody tr:nth-child(even)>*{background:var(--fzs-alt)}html body #centre #fzs-stats-attaque td.fzs-nom{font-weight:bold}html body #centre #fzs-stats-attaque tfoot>tr>*{background:var(--fzs-alt);border-top:1px solid var(--fzs-bord);font-weight:bold}html body #centre #fzs-stats-attaque td.fzs-vide{text-align:center;color:var(--fzs-doux);font-style:italic}#centre table.simulateur.fz-convoi-info{margin-top:12px!important}#centre table.simulateur.fz-convoi-info>tbody>tr>:is(th,td){padding:4px 12px!important;border-bottom:1px solid rgba(102,88,50,.3)}#centre table.simulateur.fz-convoi-info>tbody>tr>th{text-align:left!important;font-weight:normal}#centre table.simulateur.fz-convoi-info th small{color:var(--fzs-doux);font-size:11px}#centre table.simulateur.fz-convoi-info th img{width:18px!important;height:18px!important;vertical-align:-4px;margin-right:6px}#centre table.simulateur.fz-convoi-info>tbody>tr>td{text-align:right!important;font-weight:bold;font-size:14px;font-variant-numeric:tabular-nums}#centre table.simulateur.fz-convoi-info>tbody>tr:nth-child(2)>td{color:var(--fzs-bleu)}#centre table.simulateur.fz-convoi-info>tbody>tr:nth-child(3)>td{color:var(--fzs-vert)}#centre table.simulateur.fz-convoi-info>tbody>tr:nth-child(4)>td{color:var(--fzs-orange)}#centre table.simulateur.fz-convoi-info>tbody>tr:first-child>td{border-bottom:0}#centre table.simulateur.fz-convoi-info a.fz-ci-fill{color:inherit!important;cursor:pointer;border-bottom:1px dashed currentColor;padding:0 2px}#centre table.simulateur.fz-convoi-info a.fz-ci-fill:hover{background:rgba(0,0,0,.08)}#centre table.simulateur.fz-convoi-info a.fz-ci-fill.fz-ci-done{background:rgba(13,116,5,.2)}#centre table.simulateur.fz-convoi-info tr.fz-ci-note td{font-size:11px;font-weight:normal;text-align:center!important;color:var(--fzs-doux);border-bottom:0}#centre table.simulateur.fz-convoi-info>tbody>tr.fz-ci-simhead>td{text-align:left!important;font-size:12px!important;font-variant:small-caps;background:var(--fzs-alt)!important;border-top:1px solid var(--fzs-bord);color:#000}#centre table.simulateur.fz-convoi-info .fz-ci-ctl{float:right;display:inline-flex;align-items:center;gap:4px}#centre table.simulateur.fz-convoi-info .fz-ci-ctl button{width:22px;height:22px;padding:0;font-weight:bold;cursor:pointer;background:linear-gradient(#e4d091,#ccb879);border:1px solid var(--fzs-bord2);border-radius:4px}#centre table.simulateur.fz-convoi-info .fz-ci-lvl{width:52px!important;height:22px;box-sizing:border-box;text-align:center!important;font-weight:bold;-moz-appearance:textfield}#centre table.simulateur.fz-convoi-info .fz-ci-lvl::-webkit-inner-spin-button{display:none}#centre table.simulateur.fz-convoi-info tr.fz-ci-sim>td{padding:4px 8px 8px!important;font-size:13px;font-weight:normal;color:#000;border-bottom:0}#centre table.fz-ci-simt{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}#centre table.fz-ci-simt th{font-size:11px!important;font-variant:small-caps;text-align:right!important;padding:3px 8px!important;border-bottom:1px solid var(--fzs-bord)!important}#centre table.fz-ci-simt td{padding:3px 8px!important;text-align:right!important;font-weight:bold;border-bottom:1px solid rgba(102,88,50,.25)!important}#centre table.fz-ci-simt td:first-child{text-align:left!important;font-weight:normal}#centre table.fz-ci-simt td:nth-child(3){color:var(--fzs-bleu)}#centre table.fz-ci-simt em{font-style:normal;color:var(--fzs-doux)}#centre table.fz-ci-simt em.up{color:var(--fzs-vert)}#centre table.fz-ci-simt em.down{color:var(--fzs-rouge)}html body #centre #tabMembresAlliance tr.fz-me>td{color:var(--fzs-vert)!important;font-weight:bold;background:rgba(13,116,5,.14)!important;border-block:1px solid var(--fzs-vert)!important}html body #centre #tabMembresAlliance tr.fz-me>td:first-child{border-left:3px solid var(--fzs-vert)!important}html body #centre #tabMembresAlliance tr.fz-me a{color:var(--fzs-vert)!important}#centre .fz-mem-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px}#centre :is(a.fz-addfriends,label.fz-cols-tf){display:inline-flex!important;align-items:center;gap:6px;height:28px;box-sizing:border-box;padding:2px 10px 2px 4px;font-size:13px;font-weight:bold;color:#000!important;text-decoration:none!important;background:linear-gradient(#e4d091,#ccb879);border:2px solid var(--fzs-bord2);border-radius:6px;cursor:pointer}#centre :is(a.fz-addfriends,label.fz-cols-tf):hover{background:linear-gradient(#f4e0a1,#dcc889)}#centre a.fz-addfriends .fz-plus{font-size:16px;color:var(--fzs-vert)}#centre label.fz-cols-tf input{margin:0;accent-color:var(--fzs-vert)}#centre label.fz-cols-tf .fz-cols-box{display:none}html.fz-cache-tf #centre #tabMembresAlliance .fz-col-tf{display:none!important}#centre #tabMembresAlliance td.fz-traj{white-space:nowrap;font-variant-numeric:tabular-nums}#centre #tabMembresAlliance td.fz-atk-src,#centre #tabMembresAlliance td.fz-def-src{width:0!important;padding:0!important}#centre #tabMembresAlliance img.fz-def,#centre #tabMembresAlliance a.fz-atk{float:none!important;display:inline-block!important;width:18px;vertical-align:middle;margin:0!important}#centre #tabMembresAlliance .fz-tdcv{display:inline-block;width:72px;text-align:center;vertical-align:middle}#centre #tabMembresAlliance td:has(>.fz-tdcv){text-align:center!important;white-space:nowrap;padding:0 4px!important}#centre #tabMembresAlliance .fz-arr-src,#centre #tabMembresAlliance td.fz-arr-fus{display:none!important}#centre #tabMembresAlliance tr>:empty:has(+ .fz-arr-src){width:0!important;min-width:0!important;padding:0!important}#centre #tabMembresAlliance th.fz-arr-col{white-space:nowrap;line-height:1.15}#centre #tabMembresAlliance td.fz-arr-col{text-align:center!important;vertical-align:middle;white-space:nowrap;padding:3px 6px!important;font-variant-numeric:tabular-nums}#centre #tabMembresAlliance td.fz-arr-ap{opacity:.8}#centre #tabMembresAlliance td.fz-arr-clic{cursor:pointer}#centre #tabMembresAlliance td.fz-arr-clic .fz-arr-val{text-decoration:underline dotted;text-underline-offset:3px}#centre #tabMembresAlliance .fz-arr-val{font-weight:bold}#centre #tabMembresAlliance :is(.fz-arr-col,td.fmz-mem-arr) .up,#centre #tabMembresAlliance td.fmz-mem-arr.up{color:var(--fzs-vert)!important}#centre #tabMembresAlliance :is(.fz-arr-col,td.fmz-mem-arr) .down,#centre #tabMembresAlliance td.fmz-mem-arr.down{color:var(--fzs-rouge)!important}#fz-arr-pop{position:absolute;z-index:10000;min-width:230px;max-width:420px;padding:4px 10px;background:var(--fzs-fond);border:1px solid var(--fzs-bord);box-shadow:0 0 7px #000;color:#000;font:12px/1.6 Verdana,sans-serif;font-variant-numeric:tabular-nums}#fz-arr-pop .fz-arr-l{display:flex;gap:6px;align-items:baseline;white-space:nowrap}#fz-arr-pop .fz-arr-t{font-weight:bold;font-variant:small-caps;margin-bottom:2px}#fz-arr-pop :is(.fz-arr-h,i){color:var(--fzs-doux);font-style:normal}#fz-arr-pop .fz-arr-r{margin-left:auto;color:var(--fzs-doux);padding-left:10px}#fz-arr-pop .fz-arr-p{color:var(--fzs-bleu);font-weight:bold}#fz-arr-pop .up{color:var(--fzs-vert);font-weight:bold}#fz-arr-pop .down{color:var(--fzs-rouge);font-weight:bold}#fz-arr-pop .fz-arr-tot{margin-top:4px;padding-top:4px;border-top:1px solid var(--fzs-bord)}#fz-arr-pop .fz-arr-tot b{margin-left:auto}#centre form:has(#message_collectif) .tousLesSmiley.fz-smiley-box{margin:0 0 8px!important;padding:4px 6px;border:1px solid var(--fzs-bord2);background:var(--fzs-clair)}#centre .boiteMessagerie [id^="listeSmiley"] img{vertical-align:middle!important}html body #centre #tabMembresAlliance tr,html body #centre #tabMembresAlliance tr>td{opacity:1!important;filter:none!important}html body #centre #tabMembresAlliance .fz-arr-val:not(.up):not(.down),html body #centre #tabMembresAlliance td.fmz-mem-arr:not(.up):not(.down){font-weight:normal!important}html body #centre :is(#nouveauxMessages,#anciensMessages)>p.fz-chat-me>:is(a[href*="classementAlliance"],strong,strong a),html body #centre :is(#nouveauxMessages,#anciensMessages)>p.fz-chat-ally>a[href*="classementAlliance"]{color:var(--fzs-vert)!important;font-weight:bold}html body #centre :is(#nouveauxMessages,#anciensMessages)>p.fz-chat-other>a[href*="classementAlliance"]{color:#8a4b00!important;font-weight:bold}#centre table.tab_triable tr#ancre>td{font-weight:bold;background:rgba(13,116,5,.14)!important;border-block:1px solid var(--fzs-vert)!important}#centre table.tab_triable tr#ancre>td:first-child{border-left:3px solid var(--fzs-vert)!important}#centre td.fz-trajet{font-weight:bold}#messagerie .fz-tag{--fzs-tag:color-mix(in srgb,var(--tag) 55%,#000);display:inline-block;box-sizing:border-box;min-width:70px;margin-right:8px;padding:0 5px;border:1px solid var(--fzs-tag);border-radius:4px;background:color-mix(in srgb,var(--tag) 18%,transparent);color:var(--fzs-tag)!important;font-size:10px;font-weight:bold;line-height:14px;text-align:center;vertical-align:middle;white-space:nowrap}#messagerie .fz-tag-arrow{margin-left:4px;font-size:9px}#messagerie .fz-new{display:inline-block;margin:0 8px 0 0;padding:0 6px;border:1px solid #0000aa;border-radius:4px;color:#0000aa!important;font-size:10px;font-weight:bold;line-height:14px;vertical-align:middle}#centre #messagerie tr.fz-unread a.intitule_message{font-weight:bold!important}:is(#messagerie,#fz-sim) div.fz-rc{border-left:3px solid var(--fzs-rc,var(--fzs-bord));padding-left:10px;line-height:1.55}:is(#messagerie,#fz-sim) div.fz-rc-zone-tdc{--fzs-rc:#c5130f}:is(#messagerie,#fz-sim) div.fz-rc-zone-dome{--fzs-rc:#b35c00}:is(#messagerie,#fz-sim) div.fz-rc-zone-loge{--fzs-rc:#0d7405}:is(#messagerie,#fz-sim) div.fz-rc-chasse{--fzs-rc:#0d7405}:is(#messagerie,#fz-sim) .fz-rc-lieu{padding:0 5px;border:1px solid currentColor;border-radius:4px;font-variant:small-caps;white-space:nowrap}:is(#messagerie,#fz-sim) .fz-rc-tdc{color:#c5130f!important}:is(#messagerie,#fz-sim) .fz-rc-dome{color:#b35c00!important}:is(#messagerie,#fz-sim) .fz-rc-loge{color:#0d7405!important}:is(#messagerie,#fz-sim) .fz-rc-troupes{color:var(--fzs-doux)}:is(#messagerie,#fz-sim) .fz-rc-ennemi{font-weight:bold}:is(#messagerie,#fz-sim) :is(.fz-rc-bonus,strong.fz-rc-victoire){color:var(--fzs-vert)!important}:is(#messagerie,#fz-sim) :is(strong.fz-rc-tues,strong.fz-rc-defaite){color:var(--fzs-rouge)!important}:is(#messagerie,#fz-sim) strong.fz-rc-fin{display:inline-block;margin-top:2px}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc{--fzs-rc-fond:#463c2a;--fzs-rc-texte:#f1e6c6;--fzs-rc-doux:#c9b98f;--fzs-rc-vert:#6fdc5a;--fzs-rc-rouge:#ff6b5e;--fzs-rc-orange:#ffad4d;--fzs-rc-lien:#9cc2ff;margin:2px 0 4px;padding:6px 12px 8px 12px;background:var(--fzs-rc-fond);color:var(--fzs-rc-texte);border:1px solid var(--fzs-bord);border-left:4px solid var(--fzs-rc,var(--fzs-bord));border-radius:4px}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-tdc{--fzs-rc:#ff5a4d}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-dome{--fzs-rc:#ffad4d}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-zone-loge,html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc-chasse{--fzs-rc:#6fdc5a}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(strong,b){color:#fff8e4}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc a{color:var(--fzs-rc-lien)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-troupes{color:var(--fzs-rc-doux)}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-tdc{color:var(--fzs-rc-rouge)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-dome{color:var(--fzs-rc-orange)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-rc-loge{color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(.fz-rc-bonus,strong.fz-rc-victoire){color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc :is(strong.fz-rc-tues,strong.fz-rc-defaite){color:var(--fzs-rc-rouge)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-bilan-plus{color:var(--fzs-rc-vert)!important}html:not(.fz-msg-sans-couleurs) :is(#messagerie,#fz-sim) div.fz-rc .fz-bilan-moins{color:var(--fzs-rc-rouge)!important}:is(#messagerie,#fz-sim) :is(.fz-rc-nb,strong.fz-rc-degats,strong.fz-rc-tues,.fz-rc-ennemi){white-space:nowrap}:is(#messagerie,#fz-sim) .fz-bilan{box-sizing:border-box;max-width:560px;margin:10px 0 6px;padding:6px 10px 8px;background:var(--fzs-clair);border:1px solid var(--fzs-bord2);border-left:3px solid var(--fzs-bord)}:is(#messagerie,#fz-sim) .fz-bilan-titre{font-weight:bold;font-variant:small-caps;font-size:14px;color:var(--fzs-titre);margin-bottom:4px}:is(#messagerie,#fz-sim) .fz-bilan-l{display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:space-between;padding:2px 0;border-bottom:1px solid rgba(102,88,50,.25)}:is(#messagerie,#fz-sim) .fz-bilan-l:last-child{border-bottom:0}:is(#messagerie,#fz-sim) .fz-bilan-lib{color:var(--fzs-doux)}:is(#messagerie,#fz-sim) .fz-bilan-val{font-weight:bold;font-variant-numeric:tabular-nums;text-align:right}:is(#messagerie,#fz-sim) .fz-bilan-val small{font-weight:normal}:is(#messagerie,#fz-sim) .fz-bilan-xp{display:inline-block;margin-left:12px;font-weight:normal;white-space:nowrap}:is(#messagerie,#fz-sim) .fz-bilan-xp:first-child{margin-left:0}:is(#messagerie,#fz-sim) .fz-bilan-plus{color:var(--fzs-vert)!important}:is(#messagerie,#fz-sim) .fz-bilan-moins{color:var(--fzs-rouge)!important}:is(#messagerie,#fz-sim) .fz-flood-cm2{font-weight:bold;white-space:nowrap}:is(#messagerie,#fz-sim) table.fz-bilan-armee{width:100%;margin-top:6px;border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums}:is(#messagerie,#fz-sim) table.fz-bilan-armee :is(th,td){padding:2px 6px;text-align:right;border:0;border-bottom:1px solid rgba(102,88,50,.25);background:transparent!important}:is(#messagerie,#fz-sim) table.fz-bilan-armee th{font-weight:normal}:is(#messagerie,#fz-sim) table.fz-bilan-armee th:first-child{text-align:left;width:34%}:is(#messagerie,#fz-sim) table.fz-bilan-armee tr:first-child th{font-weight:bold;font-variant:small-caps}:is(#messagerie,#fz-sim) table.fz-bilan-armee td{font-weight:bold}:is(#messagerie,#fz-sim) table.fz-bilan-armee tr:last-child :is(th,td){border-bottom:0;border-top:1px solid var(--fzs-bord);font-weight:bold}:is(#messagerie,#fz-sim) .fz-bilan-note{margin-top:4px;font-size:.85em;color:var(--fzs-doux)}#fz-sim{margin:6px 0 10px}#fz-sim>.contenuJoueur{text-align:left}.fz-abr>.fz-orig{display:none}.fz-abr::after{content:attr(data-abr)}.fz-abr{cursor:help;white-space:nowrap}@media screen and (max-width:41em){:is(#messagerie,#fz-sim) table.fz-bilan-armee :is(th,td){padding:2px 1px;font-size:11px}}#fz-msg-barre{position:relative;margin:0 0 6px;text-align:right}.fz-msg-btn{padding:2px 10px;border:1px solid var(--fzs-bord);border-radius:4px;background:var(--fzs-clair);color:var(--fzs-texte);font-size:12px;cursor:pointer}.fz-msg-btn:hover{background:var(--fzs-panneau);border-color:var(--fzs-titre)}#fz-msg-reglages{position:absolute;right:0;top:calc(100% + 4px);z-index:50;width:380px;max-width:90vw;box-sizing:border-box;padding:8px 12px 10px;text-align:left;background:var(--fzs-panneau);border:1px solid var(--fzs-bord);border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.45)}#fz-msg-reglages[hidden]{display:none}.fz-msg-reglages-titre{margin:6px 0 4px;font-weight:bold;font-variant:small-caps;color:var(--fzs-titre)}.fz-msg-reglages-titre:first-child{margin-top:0}.fz-msg-option{display:block;padding:2px 0;cursor:pointer}.fz-msg-vignettes{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;margin-bottom:8px}.fz-msg-vignette{display:flex;align-items:center;gap:6px;cursor:pointer}.fz-msg-vignette input[type=color]{width:28px;height:20px;padding:0;border:1px solid var(--fzs-bord);background:none;cursor:pointer}#fz-msg-reglages .fz-tag{--fzs-tag:color-mix(in srgb,var(--tag) 55%,#000);display:inline-block;box-sizing:border-box;min-width:70px;padding:0 5px;border:1px solid var(--fzs-tag);border-radius:4px;background:color-mix(in srgb,var(--tag) 18%,transparent);color:var(--fzs-tag);font-size:10px;font-weight:bold;line-height:14px;text-align:center;white-space:nowrap}#messagerie .fz-rc-copie{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}html.fz-msg-sans-copie #messagerie .fz-rc-copie{display:none}html.fz-msg-sans-bilan :is(#messagerie,#fz-sim) .fz-bilan{display:none}html.fz-msg-sans-couleurs :is(#messagerie,#fz-sim) .fz-rc-unite{color:inherit!important}html.fz-msg-nombres-bruts .fz-abr>.fz-orig{display:inline}html.fz-msg-nombres-bruts .fz-abr::after{content:none}#messagerie :is(div.fz-convoi,a.intitule_message) :is(.fz-convoi-val,.fz-convoi-pseudo,.fz-msg-pseudo){font-weight:bold}html #centre #messagerie tr.en_tete_message.fz-ligne-col.fz-ligne-col>td.td_participants{display:table-cell!important;width:1px;padding-right:6px;white-space:nowrap}#messagerie tr.fz-ligne-col>td.td_participants>:not(.fz-tag-col){display:none!important}#messagerie tr.fz-ligne-col>td.td_participants>.fz-tag-col{display:inline-block;margin:0}#messagerie tr.fz-ligne-col>td.td_objet .fz-tag:not(.fz-tag-col){display:none}#messagerie .fz-expe-nom{font-weight:bold}html.fz-msg-envoyes #messagerie .fz-expe-nom::before{content:"À ";font-weight:normal}@media screen and (max-width:61em){#messagerie tr.fz-ligne-col>td.td_participants>.fz-tag-col{min-width:58px;padding:0 3px;font-size:9px;line-height:13px}}#centre a.fz-cancel{display:inline-block!important;width:16px!important;height:16px!important;margin:0 4px!important;vertical-align:middle!important;font-size:0!important;line-height:0!important;color:transparent!important;text-decoration:none!important;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23c5130f%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%229.5%22%20fill%3D%22%23c5130f%22%20fill-opacity%3D%22.12%22%2F%3E%3Cpath%20d%3D%22M8.5%208.5l7%207M15.5%208.5l-7%207%22%20stroke-width%3D%222.4%22%2F%3E%3C%2Fsvg%3E") center/contain no-repeat!important}#centre a.fz-cancel *{display:none!important}#centre a.fz-cancel:hover{transform:scale(1.15)}`;
const STD_MOBILE_CSS = `#fz-boites-btn{display:none}@media screen and (max-width:61em){html body #menu #fz-boites-btn{display:flex;align-items:center;justify-content:center;position:absolute;left:0;top:0;z-index:3001;width:44px;height:48px;margin:0;padding:0;border:0;border-right:1px solid color-mix(in srgb,var(--fz-accent) 35%,transparent);background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}html body #menu #fz-boites-btn>span{display:block;width:24px;height:24px;background:none!important;filter:drop-shadow(0 0 calc(3px*var(--fz-glow)) var(--fz-accent))}html body #menu #fz-boites-btn svg{display:block;width:24px;height:24px;stroke:var(--fz-accent);transition:transform .2s}html.fz-boites-ouvertes body #menu #fz-boites-btn{background:color-mix(in srgb,var(--fz-accent) 18%,transparent);box-shadow:inset 0 -2px 0 var(--fz-accent)}html.fz-boites-ouvertes body #menu #fz-boites-btn svg{transform:rotate(90deg)}html.fz-boites-ouvertes body #menuBoite{top:48px!important;z-index:19999!important}html.fz-boites-ouvertes body #menu ul.menu_colonne{visibility:hidden!important}html.fz-boites-ouvertes body #menuBoite::before{content:"";position:fixed;inset:0;z-index:-1;background:rgba(2,6,14,.72);backdrop-filter:blur(2px)}}html body #centre .fz-page-hero.fz-has-info{height:auto!important;min-height:150px}@media screen and (max-width:41em){html{position:relative!important;width:fit-content!important;min-width:100%!important}body::before{position:absolute!important}html body #centre>h4 + table.tableau_leger{width:100%!important;max-width:100%}html body #centre>h4 + table.tableau_leger :is(td,th){padding:3px 4px!important}html body #centre>h4 + table.tableau_leger :is(td,th):not(.fz-tcell){font-size:12px!important}html body #centre>h4 + table.tableau_leger tr:first-child>:is(td,th){white-space:normal!important;font-size:9.5px!important;letter-spacing:.04em!important;line-height:1.3}html body #centre>h4 + table.tableau_leger td.fz-tcell>.fz-time{font-size:11.5px!important}html body #centre .photo_unite .fz-army-badge{left:0;right:0;padding:2px 2px 3px!important;text-align:center;white-space:nowrap;font-size:9.5px!important;letter-spacing:0!important;clip-path:none!important}html body #centre .photo_unite .fz-army-badge em{font-size:8.5px!important}html body #centre .fz-lvls.fz-lvls-photo:has(.fz-lvl-up){left:0;right:0;display:block!important}html body #centre .fz-lvls.fz-lvls-photo:has(.fz-lvl-up) .fz-lvl{padding:3px 2px 4px!important;text-align:center;font-size:11px!important;letter-spacing:0!important;clip-path:none!important}html body #centre .fz-page-hero.fz-has-info{min-height:0;padding:14px 0 16px!important}html body #centre .fz-page-hero .fz-page-hero-head{margin:0 18px 0 22px!important;gap:8px!important}html body #centre .fz-page-hero .fz-page-hero-title{font-size:22px!important;letter-spacing:.14em!important}html body #centre .fz-page-hero-info{padding:5px 10px!important}html body #centre .fz-page-hero-info .fz-hero-line{font-size:12px!important}html body #centre .fz-page-hero-info :is(.fz-hero-sub,.fz-hero-fin){font-size:10.5px!important}}@media screen and (max-width:61em){#centre #messagerie tr.contenu_conversation .date_envoi{font-size:12px!important;line-height:18px!important;margin-left:8px!important;padding:1px 7px}}html body #centre .ligneAmelioration button.fz-desc-btn{display:none!important}@media screen and (max-width:61em){html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration :is([id^="descriptionComplete"],[id^="ouvrirDescription"],.fz-desc-txt){display:none!important}html body #centre tr.ligneAmelioration.fz-desc-open:has(.photo_unite) td.desciption_amelioration :is([id^="descriptionComplete"],.fz-desc-txt){display:block!important;margin-top:6px;font-size:12.5px;line-height:1.4}html body #centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration:has(.fz-desc-btn){padding-bottom:46px!important}html body #centre .fz-desc-txt>br:first-child{display:none}html body #centre .ligneAmelioration h2 ~ button.fz-desc-btn{display:flex!important;width:fit-content;height:auto!important;min-width:0!important;top:0!important;align-items:center;gap:6px;margin:8px 0 0!important;padding:3px 5px 3px 9px!important;line-height:16px!important;border:1px solid color-mix(in srgb,var(--fz-accent) 55%,transparent)!important;border-radius:2px;background:color-mix(in srgb,var(--fz-accent) 10%,transparent)!important;color:var(--fz-accent)!important;font-family:"Orbitron","Segoe UI",sans-serif!important;font-size:10.5px!important;font-weight:700;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;box-shadow:0 0 calc(6px*var(--fz-glow)) color-mix(in srgb,var(--fz-accent) 25%,transparent)}html body #centre .ligneAmelioration .fz-desc-btn span{font-family:inherit!important}html body #centre .ligneAmelioration .fz-desc-btn b{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;background:var(--fz-accent);color:#04121f;font-size:14px;line-height:1;border-radius:2px}html body #centre tr.ligneAmelioration:has(.fz-desc-btn) td.fz-ponte-cell div.cliquable3[title="Changer la Destination"]{top:auto!important;bottom:12px}}@media screen and (max-width:61em){#centre .fz-mem-actions{flex-wrap:nowrap;align-items:stretch;gap:24px;width:100%;max-width:520px;margin:14px auto 6px;padding:0 6px;box-sizing:border-box}#centre .fz-mem-actions>:is(a.fz-addfriends,label.fz-cols-tf){flex:1 1 0;min-width:0;height:auto!important;min-height:44px;padding:6px 10px 6px 6px!important;justify-content:flex-start;text-align:left;line-height:1.3!important;white-space:normal}#centre .fz-mem-actions>:is(a.fz-addfriends,label.fz-cols-tf)>:is(.fz-plus,.fz-cols-box){flex:0 0 auto}}@media screen and (max-width:61em){html body #centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)) [id^="descriptionComplete"]:has(.fz-desc-txt){display:block!important}html body #centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)):has(.fz-desc-txt) [id^="ouvrirDescription"]{display:none!important}html body #centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)) .fz-desc-txt{display:none}html body #centre tr.ligneAmelioration.fz-desc-open:is(:has(.photo_batiment),:has(.photo_recherche)) .fz-desc-txt{display:inline}html body #centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)):not(.fz-desc-open) .fz-desc-txt + br{display:none}html body #centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)) .fz-desc-btn{margin-bottom:4px!important}}@media screen and (max-width:41em){#centre .fz-build-wrap.fz-btn-fixe{width:150px}}@media screen and (max-width:41em){html body #centre .fz-chantier-ruban{bottom:3px;height:16px;background-size:25.46px 16px}html body #centre .fz-chantier-etiq{bottom:3px;height:16px;padding:0 3px}html body #centre .fz-chantier-etiq span{display:none}html body #centre .fz-chantier-etiq b{font-size:9.5px;letter-spacing:0}html body #centre .fz-chantier-file{top:21px;padding:1px 6px 2px 3px;gap:3px;font-size:9.5px;line-height:13px;letter-spacing:0;clip-path:none}html body #centre .fz-chantier-file span{display:none}html body #centre .fz-chantier-file i{width:6px;height:6px}}#centre .fz-carte-infos{display:none}#centre tr.ligneAmelioration[data-fz-fiche]{cursor:pointer}@media screen and (max-width:61em){html body #centre table:has(>tbody>tr.fz-carte){display:block!important;width:100%!important;border-spacing:0!important;margin:0!important}html body #centre table:has(>tbody>tr.fz-carte)>tbody{display:flex!important;flex-direction:column;gap:10px}html body #centre table:has(>tbody>tr.fz-carte)>tbody>tr:has(>td.separateur){display:none!important}html body #centre tr.ligneAmelioration.fz-carte{position:relative;display:grid!important;grid-template-columns:46% minmax(0,1fr);grid-template-rows:1fr auto;min-height:148px;margin:0!important;padding:0!important;background:linear-gradient(180deg,rgba(14,30,52,.85),rgba(8,14,28,.92))!important;border:1px solid color-mix(in srgb,var(--fz-accent) 35%,transparent)!important;box-shadow:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent}html body #centre tr.ligneAmelioration.fz-carte::after{content:"";position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border-right:2px solid var(--fz-accent);border-bottom:2px solid var(--fz-accent);pointer-events:none}html body #centre tr.ligneAmelioration.fz-carte:active{filter:brightness(1.12)}html body #centre tr.ligneAmelioration.fz-carte>td{display:block!important;min-width:0;width:auto!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}html body #centre tr.ligneAmelioration.fz-carte>td:not(:first-child):not(.desciption_amelioration):not(.cout_amelioration){display:none!important}html body #centre tr.ligneAmelioration.fz-carte>td:first-child{grid-column:1;grid-row:1/3;position:relative;overflow:hidden}html body #centre tr.ligneAmelioration.fz-carte>td:first-child::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,transparent 42%,rgba(4,8,16,.9))}html body #centre tr.ligneAmelioration.fz-carte :is(.photo_batiment,.photo_recherche){position:absolute!important;inset:0;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background-size:cover!important;background-position:center!important}html body #centre tr.ligneAmelioration.fz-carte h2{position:absolute!important;left:0;bottom:0;z-index:3;box-sizing:border-box;width:46%;margin:0!important;padding:0 8px 7px!important;pointer-events:none;text-align:left!important;font:700 12px/1.15 "Orbitron","Segoe UI",sans-serif!important;letter-spacing:.04em!important;text-transform:uppercase;font-style:normal!important;color:#fff!important;text-shadow:0 1px 3px #000,0 0 calc(10px*var(--fz-glow)) color-mix(in srgb,var(--fz-accent) 55%,transparent)!important;overflow-wrap:anywhere}html body #centre tr.fz-carte .fz-lvls.fz-lvls-photo{left:auto!important;right:0}html body #centre tr.fz-carte .fz-lvls.fz-lvls-photo .fz-lvl{padding:3px 7px 4px 13px!important;font-size:10.5px!important;letter-spacing:.04em!important;clip-path:polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))!important}html body #centre tr.fz-carte .fz-chantier-file{top:0!important;padding:2px 8px 3px 5px!important;gap:4px!important;font-size:9.5px!important}html body #centre tr.fz-carte .fz-chantier-file span{display:none}html body #centre tr.fz-carte .fz-chantier-fx{z-index:2}html body #centre tr.fz-carte :is(.fz-chantier-ruban,.fz-chantier-etiq){bottom:auto!important;top:50%;height:18px!important;margin-top:-9px}html body #centre tr.fz-carte .fz-chantier-ruban{background-size:25.46px 18px!important}html body #centre tr.fz-carte .fz-chantier-etiq{padding:0 6px!important}html body #centre tr.fz-carte .fz-chantier-etiq b{font-size:10.5px!important;letter-spacing:.04em!important}html body #centre tr.fz-carte>td.desciption_amelioration{grid-column:2;grid-row:1;padding:9px 9px 2px!important}html body #centre tr.ligneAmelioration.fz-carte.fz-carte>td.desciption_amelioration>:not(h2):not(.fz-carte-infos){display:none!important}html body #centre tr.fz-carte>td.cout_amelioration{grid-column:2;grid-row:2;align-self:end;padding:4px 9px 9px!important}html body #centre tr.fz-carte>td.cout_amelioration>:not(.fz-build-wrap){display:none!important}html body #centre .fz-carte-infos{display:grid;gap:5px;font:500 12.5px/1.2 "Exo 2","Segoe UI",sans-serif;color:var(--fz-text);font-variant-numeric:tabular-nums}html body #centre .fz-carte-infos .fz-ci{display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap}html body #centre .fz-carte-infos svg{flex:none;width:15px;height:15px;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}html body #centre .fz-ci-temps svg{stroke:var(--fz-accent)}html body #centre .fz-ci-mat svg{stroke:#e3a15f}html body #centre .fz-ci-nour svg{stroke:#7be36a}html body #centre .fz-ci-ouv svg{stroke:#cfd8e6}html body #centre .fz-ci-att{color:#ffc83a}html body #centre .fz-ci-att svg{stroke:#ffc83a}html body #centre :is(.fz-carte-infos,#fz-fiche) .fz-rouge{color:#ff5d6c!important}html body #centre tr.fz-carte .fz-build-wrap{width:100%!important;margin:0!important}html body #centre tr.fz-carte .fz-build-wrap>.fz-build-btn{display:flex!important;align-items:center;justify-content:center;width:100%!important;min-width:0!important;height:34px!important;padding:0 6px!important;font-size:10.5px!important;letter-spacing:.12em!important;white-space:nowrap}html body #centre tr.fz-carte .fz-build-wrap.fz-off>.fz-build-btn[data-raison]{font-size:0!important;letter-spacing:0!important}html body #centre tr.fz-carte .fz-build-wrap.fz-off>.fz-build-btn[data-raison]::after{content:attr(data-raison);position:static;inset:auto;border:0;font-size:9.5px;letter-spacing:.06em;white-space:normal;text-align:center;line-height:1.15}}html.fz-fiche-ouverte,html.fz-fiche-ouverte body{overflow:hidden!important}html.fz-fiche-ouverte #fz-skin-btn{visibility:hidden!important}html body #centre #fz-fiche-voile{display:block;position:fixed;inset:0;z-index:100000;background:rgba(2,5,12,.66);opacity:0;pointer-events:none;transition:opacity .2s}html body #centre #fz-fiche-voile.fz-ouvert{opacity:1;pointer-events:auto}html body #centre #fz-fiche{display:flex;flex-direction:column;position:fixed;left:0;right:0;bottom:0;z-index:100001;height:92%;height:92dvh;max-width:640px;margin:0 auto;box-sizing:border-box;background:linear-gradient(180deg,#0f2038,#081020 40%);border-top:1px solid var(--fz-accent);border-radius:16px 16px 0 0;overflow:hidden;color:var(--fz-text);text-align:left;font:500 14px/1.35 "Exo 2","Segoe UI",sans-serif;box-shadow:0 -10px 40px rgba(0,0,0,.6),0 -1px calc(14px*var(--fz-glow)) color-mix(in srgb,var(--fz-accent) 40%,transparent);transform:translateY(102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);visibility:hidden}html body #centre #fz-fiche.fz-ouvert{transform:none;visibility:visible}html body #centre #fz-fiche .fz-fiche-poignee{flex:none;height:40px;display:grid;place-items:center;cursor:grab;touch-action:none}html body #centre #fz-fiche .fz-fiche-poignee::before{content:"";width:44px;height:4px;border-radius:2px;background:#3a5677}html body #centre #fz-fiche .fz-fiche-fermer{position:absolute;top:5px;right:12px;z-index:5;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid #3a5677;background:rgba(4,10,20,.85);color:#fff;font-size:17px;line-height:1;cursor:pointer}html body #centre #fz-fiche .fz-fiche-corps{flex:1;overflow-y:auto;overscroll-behavior:contain;padding-bottom:14px}html body #centre #fz-fiche .fz-fiche-photo{position:relative;aspect-ratio:340/224;max-height:42vh;margin:0 12px;border:1px solid color-mix(in srgb,var(--fz-accent) 35%,transparent);background:#0b1424 center/cover no-repeat;overflow:hidden}html body #centre #fz-fiche .fz-fiche-photo .fz-chantier-etiq b{font-size:13px}html body #centre #fz-fiche .fz-fiche-titre{padding:12px 14px 2px}html body #centre #fz-fiche h3{margin:0!important;padding:0!important;border:0!important;background:none!important;font:800 18px/1.2 "Orbitron","Segoe UI",sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase;text-align:left!important;color:#4ade80!important;text-shadow:0 0 calc(8px*var(--fz-glow)) rgba(74,222,128,.6)!important}html body #centre #fz-fiche.fz-fiche-labo h3{color:#b57cff!important;text-shadow:0 0 calc(8px*var(--fz-glow)) rgba(181,124,255,.6)!important}html body #centre #fz-fiche .fz-fiche-titre p{margin:4px 0 0;font-size:13px;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-titre b{color:#4ade80}html body #centre #fz-fiche .fz-fiche-sec{margin:12px 12px 0;padding:10px 12px 12px;background:linear-gradient(180deg,rgba(14,30,52,.85),rgba(8,14,28,.92));border:1px solid color-mix(in srgb,var(--fz-accent) 30%,transparent)}html body #centre #fz-fiche h4{margin:0 0 8px;padding:0;border:0;background:none;font:700 10.5px "Orbitron","Segoe UI",sans-serif;letter-spacing:.18em;text-transform:uppercase;text-align:left;color:var(--fz-accent)}html body #centre #fz-fiche h4::before,html body #centre #fz-fiche h4::after{display:none}html body #centre #fz-fiche .fz-fiche-effets ul{margin:0;padding:0;list-style:none;display:grid;gap:5px;font-size:13.5px}html body #centre #fz-fiche .fz-fiche-requis{font-size:12.5px;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-requis .fz-ok{color:#4ade80}html body #centre #fz-fiche table.fz-fiche-niv{width:100%;border-collapse:collapse;border:0;margin:0;background:none;font-size:13px;font-variant-numeric:tabular-nums}html body #centre #fz-fiche .fz-fiche-niv :is(th,td){padding:7px 0 7px 6px;border:0;border-top:1px solid rgba(57,208,255,.12);background:none;text-align:right;white-space:nowrap;color:var(--fz-text)}html body #centre #fz-fiche .fz-fiche-niv th{padding-top:0;border:0;background:none!important;box-shadow:none!important;font:700 9.5px "Orbitron","Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-niv :is(th,td):first-child{text-align:left;padding-left:0}html body #centre #fz-fiche .fz-fiche-niv td:first-child{font:700 12px "Orbitron","Segoe UI",sans-serif;color:#fff}html body #centre #fz-fiche .fz-fiche-niv tr.fz-prochain td{color:#fff}html body #centre #fz-fiche .fz-fiche-niv tr.fz-prochain td:first-child{color:#4ade80}html body #centre #fz-fiche .fz-fiche-niv i{font-style:normal;color:#8aa0bb;font-size:11px;margin-left:2px}html body #centre #fz-fiche .fz-fiche-sim{display:block;font-size:11.5px;color:#4ade80}html body #centre #fz-fiche .fz-fiche-note{margin:8px 0 0;font-size:11.5px;color:#8aa0bb;line-height:1.4}html body #centre #fz-fiche .fz-fiche-simu{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:10px}html body #centre #fz-fiche .fz-fiche-pas{width:40px;height:40px;padding:0;border:1px solid var(--fz-accent);background:color-mix(in srgb,var(--fz-accent) 10%,transparent);color:#fff;font:700 18px "Orbitron","Segoe UI",sans-serif;cursor:pointer;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}html body #centre #fz-fiche .fz-fiche-pas:disabled{opacity:.35;cursor:default}html body #centre #fz-fiche .fz-fiche-simu-val{text-align:center}html body #centre #fz-fiche .fz-fiche-simu-val b{display:block;font:800 21px "Orbitron","Segoe UI",sans-serif;color:#fff;letter-spacing:.06em}html body #centre #fz-fiche .fz-fiche-simu-val small{font-size:12px;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-simu-res{margin-top:10px;display:flex;justify-content:space-between;gap:8px;font-size:13px;font-variant-numeric:tabular-nums}html body #centre #fz-fiche .fz-fiche-simu-res b{color:#4ade80}html body #centre #fz-fiche .fz-fiche-pied{flex:none;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));background:#060c18;border-top:1px solid color-mix(in srgb,var(--fz-accent) 30%,transparent)}html body #centre #fz-fiche .fz-fiche-pied .fz-build-wrap{width:100%!important;margin:0!important}html body #centre #fz-fiche .fz-fiche-pied .fz-build-btn{display:flex!important;align-items:center;justify-content:center;width:100%!important;min-width:0!important;height:44px!important;padding:0 10px!important;font-size:12.5px!important}html body #centre #fz-fiche .fz-fiche-pied p{margin:6px 0 0;text-align:center;font-size:12px;color:#8aa0bb}@media (prefers-reduced-motion:reduce){html body #centre #fz-fiche{transition:none}}@media screen and (min-width:61.0001em){html body #centre #fz-fiche{top:50%;bottom:auto;height:min(900px,90vh);border:1px solid color-mix(in srgb,var(--fz-accent) 60%,transparent);border-radius:12px;opacity:0;transform:translateY(-47%) scale(.98);transition:transform .22s cubic-bezier(.2,.8,.2,1),opacity .18s}html body #centre #fz-fiche.fz-ouvert{opacity:1;transform:translateY(-50%)}html body #centre #fz-fiche .fz-fiche-poignee{cursor:default}html body #centre #fz-fiche .fz-fiche-poignee::before{display:none}html body #centre #fz-fiche .fz-fiche-pied{padding-bottom:12px}}@media screen and (max-width:61em){html body #centre tr.ligneAmelioration.fz-carte.fz-carte.fz-carte>td.desciption_amelioration>h2 ~ button:not(.fz-desc-btn){display:inline-flex!important;align-items:center;justify-content:center;position:static!important;inset:auto!important;transform:none!important;translate:none!important;float:right!important;box-sizing:border-box!important;min-width:34px;min-height:30px;max-width:100%;margin:-3px -3px 4px 6px!important}html body #centre .fz-ci-stock svg{stroke:#8fd3ff}html body #centre .fz-ci-cap-nour{color:#4ade80}html body #centre .fz-ci-cap-mat{color:#ffb020}html body #centre .fz-ci-stock small{font-size:10.5px;color:#8aa0bb}}#centre .fz-cadenas{display:none}@media screen and (max-width:61em){html body #centre tr.ligneAmelioration.fz-carte-unite.fz-carte{min-height:156px;grid-template-rows:auto 1fr}html body #centre tr.fz-carte-unite .photo_unite{position:absolute!important;inset:0;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background-size:cover!important;background-position:center!important}html body #centre tr.fz-carte-unite.fz-u-verrou .photo_unite{filter:grayscale(.75) brightness(.7)}html body #centre .fz-cadenas{display:grid;place-items:center;position:absolute;top:6px;left:6px;z-index:3;width:24px;height:24px;box-sizing:border-box;border-radius:50%;background:rgba(4,10,20,.85);border:1px solid #ffb020}html body #centre .fz-cadenas svg{width:13px;height:13px;fill:none;stroke:#ffb020;stroke-width:2;stroke-linecap:round}html body #centre tr.ligneAmelioration.fz-carte.fz-u-ok h2{color:#4ade80!important;text-shadow:0 1px 3px #000,0 0 calc(8px*var(--fz-glow)) rgba(74,222,128,.6)!important}html body #centre tr.ligneAmelioration.fz-carte.fz-u-verrou h2{color:#ff4d5e!important;text-shadow:0 1px 3px #000,0 0 calc(8px*var(--fz-glow)) rgba(255,93,108,.5)!important}html body #centre tr.ligneAmelioration.fz-carte.fz-u-ouv h2{color:#f4f8fc!important;text-shadow:0 1px 3px #000,0 0 calc(8px*var(--fz-glow)) rgba(235,245,255,.5)!important}html body #centre tr.fz-carte-unite .photo_unite .fz-army-badge{left:auto!important;right:0!important;padding:3px 7px 4px 13px!important;font-size:10.5px!important;letter-spacing:.02em!important;clip-path:polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))!important}html body #centre tr.ligneAmelioration.fz-carte-unite.fz-carte:has(.photo_unite)>td.desciption_amelioration:is(*,:has(.fz-desc-btn)){padding:8px 9px 0!important}html body #centre tr.ligneAmelioration.fz-carte.fz-u-ok>td.desciption_amelioration>span[id^="cout_armee"]:not([style*="none"]),html body #centre tr.ligneAmelioration.fz-carte.fz-u-ok>td.desciption_amelioration>input[id^="input_cout_armee"]:not([style*="none"]){display:block!important}html body #centre tr.fz-carte-unite span[id^="cout_armee"]{height:auto!important;margin:0 0 5px;font:600 12.5px/1.2 "Exo 2","Segoe UI",sans-serif;color:#fff;font-variant-numeric:tabular-nums}html body #centre tr.fz-carte-unite span[id^="cout_armee"]::before{content:"Armée finale ";font-size:10px;font-weight:500;letter-spacing:.04em;text-transform:uppercase;color:#8aa0bb}html body #centre tr.fz-carte-unite input[id^="input_cout_armee"]{width:100%!important;box-sizing:border-box;margin:0 0 5px}html body #centre tr.fz-carte-unite .fz-carte-infos small{font-size:10.5px;color:#8aa0bb}html body #centre tr.fz-carte-unite .fz-ci-req{display:grid;gap:4px;margin-bottom:2px;font-size:12px;line-height:1.25;white-space:normal}html body #centre tr.fz-carte-unite .fz-ci-req>span,html body #centre #fz-fiche .fz-fiche-req>span{display:flex;align-items:baseline;gap:6px}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) i{flex:none;width:7px;height:7px;border-radius:50%;transform:translateY(-1px)}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ok{color:#4ade80}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ok i{background:#4ade80}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ko{color:#ffb020}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ko i{background:#ffb020}html body #centre tr.ligneAmelioration.fz-carte-unite.fz-carte>td.cout_amelioration{display:flex!important;flex-direction:column;gap:6px;align-self:stretch;padding:4px 9px 9px!important}html body #centre tr.ligneAmelioration.fz-carte-unite.fz-carte>td.cout_amelioration>.fz-build-wrap{order:2;margin-top:auto!important}html body #centre tr.ligneAmelioration.fz-carte-unite.fz-carte.fz-u-ok>td.cout_amelioration>form{display:block!important;order:1;margin:0!important}html body #centre tr.fz-carte-unite td.cout_amelioration form :is(table,tbody){display:block!important;width:100%!important;height:auto!important}html body #centre tr.fz-carte-unite td.cout_amelioration form tr{display:block!important}html body #centre tr.fz-carte-unite td.cout_amelioration form td{display:block!important;width:auto!important;padding:0!important;border:0!important}html body #centre tr.fz-carte-unite td.cout_amelioration form td.fz-hidden-td{display:none!important}html body #centre tr.fz-carte-unite td.cout_amelioration form .slider{display:block!important;width:auto!important;margin:6px 8px 8px!important;background:color-mix(in srgb,var(--fz-accent) 28%,transparent)!important}html body #centre tr.fz-carte-unite td.cout_amelioration form .slider .ui-slider-range{background:#ffb020!important}html body #centre tr.fz-carte-unite td.cout_ponte>div{margin:0 0 2px!important}html body #centre tr.fz-carte-unite td.cout_ponte>div>span{gap:6px!important;font-size:12.5px;font-variant-numeric:tabular-nums}html body #centre tr.fz-carte-unite td.cout_ponte>div>span img{width:15px!important;height:15px!important;flex-basis:15px!important}html body #centre tr.fz-carte-unite td.cout_ponte input{max-width:100%;box-sizing:border-box}html body #centre tr.ligneAmelioration.fz-carte-unite td.fz-ponte-cell div.cliquable3[title="Changer la Destination"]{position:static!important;display:flex!important;width:fit-content;height:26px;margin:6px auto 0 0!important;padding:0 9px!important;font-size:10px!important}html body #centre tr.fz-carte-unite .fz-build-wrap>.fz-build-btn.fz-ponte{height:34px!important}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger,html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger>tbody{display:block!important;width:100%!important;box-sizing:border-box}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger tr:first-child{display:none!important}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger tr:not(:first-child){display:grid!important;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;column-gap:8px;padding:5px 6px;border-bottom:1px solid color-mix(in srgb,var(--fz-accent) 18%,transparent)}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger tr:not(:first-child)>td{display:block!important;padding:1px 0!important;border:0!important;background:none!important;text-align:left!important}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(1){grid-area:1/1;font-weight:600;color:#fff}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(4){grid-area:1/2;justify-self:end}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(2){grid-area:2/1;font-size:11.5px!important;color:#8aa0bb}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(5){grid-area:2/2;justify-self:end;font-size:11.5px!important;color:#8aa0bb}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(3){grid-area:3/1/4/3;color:#8aa0bb}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(3)::before{content:"Durée de la ponte";margin-right:8px;font-size:11.5px}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(3)>.fz-time{font-size:11.5px}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(6){grid-area:1/3/4/4}}html body #centre #fz-fiche.fz-fiche-reine .fz-fiche-photo{aspect-ratio:456/300}html body #centre #fz-fiche .fz-fiche-photo .fz-army-badge{position:absolute;top:0;right:0;z-index:2;padding:4px 9px 5px 15px;font:700 12px "Orbitron","Segoe UI",sans-serif;color:#fff;background:linear-gradient(180deg,rgba(6,14,28,.94),rgba(4,10,20,.9));clip-path:polygon(0 0,100% 0,100% 100%,10px 100%,0 calc(100% - 10px))}html body #centre #fz-fiche .fz-fiche-photo .fz-army-badge i{font-style:normal;margin-left:3px;color:#d98a8a}html body #centre #fz-fiche .fz-fiche-photo .fz-army-badge em{font-style:normal;margin-left:3px;font-size:10.5px;color:#9ccfa8}html body #centre #fz-fiche h3.fz-ko{color:#ff4d5e!important;text-shadow:0 0 calc(8px*var(--fz-glow)) rgba(255,93,108,.55)!important}html body #centre #fz-fiche h3.fz-ouv{color:#f4f8fc!important;text-shadow:0 0 calc(8px*var(--fz-glow)) rgba(235,245,255,.5)!important}html body #centre #fz-fiche .fz-fiche-req{display:grid;gap:5px;font-size:13px}html body #centre #fz-fiche .fz-fiche-niv td small{font:500 11px "Exo 2","Segoe UI",sans-serif;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-niv td.fz-plus{color:#4ade80!important}html body #centre #fz-fiche .fz-fiche-st td:first-child{font:600 13px "Exo 2","Segoe UI",sans-serif!important;color:#fff}html body #centre #fz-fiche .fz-fiche-st tr.fz-st-lieu td{padding-top:4px;border-top-color:transparent;font-size:12.5px}html body #centre #fz-fiche .fz-fiche-st tr.fz-st-lieu td:first-child{padding-left:12px;font-size:12px!important;color:#cfd8e6}html body #centre #fz-fiche .fz-fiche-rang{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}html body #centre #fz-fiche .fz-fiche-rang span{padding:3px 8px;border:1px solid #2b4566;font-size:11.5px;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-rang b{color:#4ade80;font-weight:600}html body #centre #fz-fiche .fz-fiche-gros{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}html body #centre #fz-fiche .fz-fiche-gros b{font:800 22px "Orbitron","Segoe UI",sans-serif;color:#fff;letter-spacing:.04em}html body #centre #fz-fiche .fz-fiche-gros span{font-size:12.5px;color:#8aa0bb}html body #centre #fz-fiche :is(.fz-fiche-repart,.fz-fiche-puiss){display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:12px;text-align:center;font-variant-numeric:tabular-nums}html body #centre #fz-fiche .fz-fiche-repart.fz-4{grid-template-columns:repeat(4,1fr)}html body #centre #fz-fiche .fz-fiche-repart>div{padding:6px 2px;border:1px solid #23405f;background:rgba(4,10,20,.5)}html body #centre #fz-fiche .fz-fiche-repart small{display:block;margin-bottom:2px;font:700 8.5px "Orbitron","Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase}html body #centre #fz-fiche .fz-fiche-repart .fz-tdc small{color:#ff4d5e}html body #centre #fz-fiche .fz-fiche-repart .fz-dome small{color:#ffb020}html body #centre #fz-fiche .fz-fiche-repart .fz-loge small{color:#4ade80}html body #centre #fz-fiche .fz-fiche-repart .fz-ailleurs small{color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-puiss{margin-top:8px}html body #centre #fz-fiche .fz-fiche-puiss>div{padding:6px 2px;border:1px solid #23405f}html body #centre #fz-fiche .fz-fiche-puiss small{display:block;font-size:10px;color:#8aa0bb}html body #centre #fz-fiche .fz-fiche-puiss b{font-weight:600;color:#fff}html body #centre #fz-fiche .fz-fiche-req>span{display:flex;align-items:baseline;gap:6px}html body #centre #fz-fiche .fz-fiche-req i{flex:none;width:7px;height:7px;border-radius:50%;transform:translateY(-1px)}html body #centre #fz-fiche .fz-fiche-req .fz-ok{color:#4ade80}html body #centre #fz-fiche .fz-fiche-req .fz-ok i{background:#4ade80}html body #centre #fz-fiche .fz-fiche-req .fz-ko{color:#ffb020}html body #centre #fz-fiche .fz-fiche-req .fz-ko i{background:#ffb020}html body #centre #fz-fiche .fz-cadenas{display:grid;place-items:center;position:absolute;top:8px;left:8px;z-index:3;width:28px;height:28px;box-sizing:border-box;border-radius:50%;background:rgba(4,10,20,.85);border:1px solid #ffb020}html body #centre #fz-fiche .fz-cadenas svg{width:15px;height:15px;fill:none;stroke:#ffb020;stroke-width:2;stroke-linecap:round}html body #centre #fz-fiche .fz-fiche-qte{display:flex;align-items:center;gap:10px;margin:8px 0 0}html body #centre #fz-fiche .fz-fiche-qte span{flex:none;font:700 10px "Orbitron","Segoe UI",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#ffc83a}html body #centre #fz-fiche .fz-fiche-qte input{flex:1;min-width:0;height:40px;box-sizing:border-box;margin:0;padding:0 12px;border:1px solid rgba(255,176,32,.6)!important;border-radius:2px;background:rgba(4,10,20,.8)!important;color:#fff!important;font:600 16px "Exo 2","Segoe UI",sans-serif;font-variant-numeric:tabular-nums;text-align:right;outline:none}html body #centre #fz-fiche .fz-fiche-qte input:focus{border-color:#ffc83a!important;box-shadow:0 0 calc(8px*var(--fz-glow)) rgba(255,176,32,.45)}html body #centre #fz-fiche .fz-fiche-qte input::placeholder{color:#5d7390;font-size:13px}@media screen and (max-width:61em){html body #centre tr.fz-carte-unite td.cout_ponte span[id^="bouton_cout_nombre"],html body #centre tr.fz-carte-unite td.cout_ponte input[id^="input_cout_nombre"]{display:none!important}html body #centre tr.fz-carte-unite .fz-carte-qte{display:flex;flex-direction:column;gap:3px;margin:0 0 6px}html body #centre tr.fz-carte-unite .fz-carte-qte span{flex:none;text-align:left;font:700 9px "Orbitron","Segoe UI",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#ffc83a}html body #centre tr.fz-carte-unite .fz-carte-qte input{flex:1;min-width:0;width:auto!important;height:34px!important;box-sizing:border-box;margin:0;padding:0 10px;border:1px solid rgba(255,176,32,.6)!important;border-radius:2px;background:rgba(4,10,20,.8)!important;color:#fff!important;font:600 16px "Exo 2","Segoe UI",sans-serif;font-variant-numeric:tabular-nums;text-align:right;outline:none}html body #centre tr.fz-carte-unite .fz-carte-qte input:focus{border-color:#ffc83a!important;box-shadow:0 0 calc(8px*var(--fz-glow)) rgba(255,176,32,.45)}html body #centre tr.fz-carte-unite .fz-carte-qte input::placeholder{color:#5d7390;font-size:13px}}@media screen and (min-width:61.0001em){#centre .fz-carte-qte{display:none!important}}@media screen and (max-width:61em){html:not(.fz-msg-envoyes) #centre #messagerie tr.en_tete_message>td.td_participants{display:none!important}}@media screen and (max-width:61em){#centre #tabMembresAlliance th.fz-arr-col .fz-arr-long{display:none}#centre #tabMembresAlliance th.fz-arr-col{padding:4px 3px!important}#centre #tabMembresAlliance td.fz-arr-col{padding:2px 3px!important;font-size:12px}#fz-arr-pop{min-width:0;max-width:calc(100vw - 12px);font-size:13px;padding:8px 10px}#fz-arr-pop .fz-arr-l{white-space:normal;flex-wrap:wrap;column-gap:6px;row-gap:0}}html body #centre #fz-fiche-voile{background:rgba(7,7,9,.7)}html body #centre #fz-fiche{background:var(--fzs-panneau);border-top:2px solid var(--fzs-bord);color:#000;box-shadow:0 0 10px #000}html body #centre #fz-fiche,html body #centre #fz-fiche *{font-family:Verdana,"Trebuchet MS",Tahoma,sans-serif!important;text-shadow:none!important;letter-spacing:normal!important}html body #centre #fz-fiche .fz-fiche-poignee::before{background:var(--fzs-bord)}html body #centre #fz-fiche .fz-fiche-fermer{border:2px solid var(--fzs-bord2);background:linear-gradient(#e4d091,#ccb879);color:#000}html body #centre #fz-fiche .fz-fiche-photo{border:1px solid var(--fzs-bord);background-color:var(--fzs-fond)}html body #centre #fz-fiche h3{color:var(--fzs-titre)!important;font-style:italic!important;text-transform:none!important}html body #centre #fz-fiche.fz-fiche-labo h3{color:#5f1fb0!important}html body #centre #fz-fiche :is(.fz-fiche-titre p,.fz-fiche-requis,.fz-fiche-niv i,.fz-fiche-note,.fz-fiche-simu-val small,.fz-fiche-pied p,.fz-fiche-niv th){color:var(--fzs-doux)!important}html body #centre #fz-fiche :is(.fz-fiche-titre b,.fz-fiche-requis .fz-ok,.fz-fiche-sim,.fz-fiche-simu-res b,.fz-fiche-niv tr.fz-prochain td:first-child,.fz-ok){color:var(--fzs-vert)!important}html body #centre #fz-fiche .fz-fiche-sec{background:var(--fzs-clair);border:1px solid var(--fzs-bord2)}html body #centre #fz-fiche h4{color:var(--fzs-titre);text-transform:none;font-variant:small-caps;font-size:13px}html body #centre #fz-fiche .fz-fiche-niv :is(th,td){color:#000;border-top-color:rgba(102,88,50,.3);text-transform:none}html body #centre #fz-fiche .fz-fiche-niv :is(td:first-child,tr.fz-prochain td){color:#000}html body #centre #fz-fiche .fz-fiche-pas{border:2px solid var(--fzs-bord2);background:linear-gradient(#e4d091,#ccb879);color:#000;clip-path:none;border-radius:6px}html body #centre #fz-fiche .fz-fiche-simu-val b{color:#000}html body #centre #fz-fiche .fz-fiche-pied{background:var(--fzs-alt);border-top:1px solid var(--fzs-bord)}html body #centre #fz-fiche .fz-fiche-pied .fz-build-btn{justify-content:flex-start!important;padding:0 14px 0 6px!important;border-radius:22px!important;font-size:14px!important}html body #centre #fz-fiche .fz-fiche-pied .fz-build-btn::before{width:34px;height:34px;font-size:17px}html body #centre :is(.fz-carte-infos,#fz-fiche) .fz-rouge{color:var(--fzs-rouge)!important}html body #centre #fz-fiche :is(.fz-fiche-st td:first-child,.fz-fiche-gros b,.fz-fiche-puiss b){color:#000}html body #centre #fz-fiche :is(.fz-fiche-niv td small,.fz-fiche-st tr.fz-st-lieu td:first-child,.fz-fiche-rang span,.fz-fiche-gros span,.fz-fiche-puiss small,.fz-fiche-repart .fz-ailleurs small){color:var(--fzs-doux)}html body #centre #fz-fiche .fz-fiche-rang span{border-color:var(--fzs-bord2)}html body #centre #fz-fiche .fz-fiche-repart .fz-tdc small{color:var(--fzs-rouge)}html body #centre #fz-fiche .fz-fiche-repart .fz-dome small{color:var(--fzs-orange)}html body #centre #fz-fiche .fz-fiche-repart .fz-loge small{color:var(--fzs-vert)}html body #centre #fz-fiche h3.fz-ouv{color:var(--fzs-orange)!important}html body #centre #fz-fiche .fz-fiche-photo .fz-army-badge{background:rgba(215,195,132,.92);color:#000;border:solid var(--fzs-bord);border-width:0 0 1px 1px;clip-path:none}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ko{color:var(--fzs-orange)}html body #centre :is(tr.fz-carte-unite .fz-ci-req,#fz-fiche .fz-fiche-req) .fz-ko i{background:var(--fzs-orange)}html body #centre #fz-fiche .fz-cadenas{background:var(--fzs-panneau);border-color:var(--fzs-orange)}html body #centre #fz-fiche .fz-cadenas svg{stroke:var(--fzs-orange)}html body #centre :is(#fz-fiche .fz-fiche-qte,tr.fz-carte-unite .fz-carte-qte) span{color:var(--fzs-orange);text-transform:none;letter-spacing:normal;font-family:Verdana,sans-serif;font-size:11px}html body #centre :is(#fz-fiche .fz-fiche-qte,tr.fz-carte-unite .fz-carte-qte) input{border:1px solid var(--fzs-bord)!important;border-radius:4px;background:#fff!important;color:#000!important;font-family:Verdana,sans-serif;box-shadow:none}html body #centre :is(#fz-fiche .fz-fiche-qte,tr.fz-carte-unite .fz-carte-qte) input::placeholder{color:#998f78}@media screen and (min-width:61.0625em){html body #centre #fz-fiche{border:2px solid var(--fzs-bord)}}html body #centre .ligneAmelioration h2 ~ button.fz-desc-btn{border:2px solid var(--fzs-bord2)!important;border-radius:6px;background:linear-gradient(#e4d091,#ccb879)!important;color:#000!important;font-family:Verdana,sans-serif!important;font-size:11px!important;text-transform:none;letter-spacing:normal;box-shadow:none}html body #centre .ligneAmelioration .fz-desc-btn b{background:var(--fzs-bord);color:#fff}@media screen and (max-width:61em){html body #menu #fz-boites-btn{border-right:1px solid #25261e}html body #menu #fz-boites-btn svg{stroke:#d3d9b8}html.fz-boites-ouvertes body #menu #fz-boites-btn{background:#5d614c}html.fz-boites-ouvertes body #menuBoite::before{background:rgba(7,7,9,.7);backdrop-filter:none}html body #centre tr.ligneAmelioration.fz-carte{background:var(--fzs-panneau)!important;border:1px solid var(--fzs-bord)!important}html body #centre tr.ligneAmelioration.fz-carte::after{border-color:var(--fzs-bord)}html body #centre tr.ligneAmelioration.fz-carte h2{font-family:Verdana,sans-serif!important;text-transform:none!important;letter-spacing:normal!important}html body #centre .fz-carte-infos{font-family:Verdana,sans-serif!important;color:#000}html body #centre .fz-ci-temps svg{stroke:var(--fzs-bleu)}html body #centre .fz-ci-mat svg{stroke:#8a4b00}html body #centre .fz-ci-nour svg{stroke:var(--fzs-vert)}html body #centre .fz-ci-ouv svg{stroke:var(--fzs-doux)}html body #centre .fz-ci-att,html body #centre .fz-ci-att svg{color:var(--fzs-orange);stroke:var(--fzs-orange)}html body #centre tr.fz-carte .fz-build-wrap>.fz-build-btn{font-size:12px!important;letter-spacing:normal!important;justify-content:flex-start!important;padding:0 10px 0 4px!important;border-radius:17px!important}html body #centre tr.fz-carte .fz-lvls.fz-lvls-photo .fz-lvl{clip-path:none!important}html body #centre tr.fz-carte-unite span[id^="cout_armee"]{font-family:Verdana,sans-serif;color:#000}html body #centre tr.fz-carte-unite span[id^="cout_armee"]::before,html body #centre tr.fz-carte-unite .fz-carte-infos small{color:var(--fzs-doux);text-transform:none}html body #centre .fz-cadenas{background:var(--fzs-panneau);border-color:var(--fzs-orange)}html body #centre .fz-cadenas svg{stroke:var(--fzs-orange)}html body #centre :is(tr.fz-carte-unite,tr.fz-carte) :is(.photo_unite .fz-army-badge,.fz-lvls.fz-lvls-photo .fz-lvl),html body #centre :is(.photo_unite .fz-army-badge,.fz-lvls.fz-lvls-photo .fz-lvl){clip-path:none!important}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger td:nth-child(1){color:#000}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger :is(td:nth-child(2),td:nth-child(3),td:nth-child(5)){color:var(--fzs-doux)}html body #centre:has(tr.fz-carte-unite)>h4 + table.tableau_leger tr:not(:first-child){border-bottom-color:rgba(102,88,50,.3)!important}html body #centre tr.fz-carte-unite td.cout_amelioration form .slider .ui-slider-range{background:var(--fzs-fond)!important}}`;
const BUILD_BTN_CSS = ``;
function proxyActionButton(inp, btnCls, wrapCls, label) {
if (!inp || inp.classList.contains('fz-hidden-input')) return;
const w = document.createElement('div');
w.className = 'fz-build-wrap fz-act-wrap ' + wrapCls;
const a = document.createElement('a');
a.href = '#'; a.className = 'fz-build-btn ' + btnCls;
a.addEventListener('click', e => { e.preventDefault(); if (!inp.disabled) inp.click(); });
w.appendChild(a);
inp.parentNode.insertBefore(w, inp);
inp.classList.add('fz-hidden-input');
const sync = () => {
if (!inp.isConnected) { w.remove(); clearInterval(t); return; }
const txt = label || (inp.value || '').trim(); if (a.textContent !== txt) a.textContent = txt;
w.classList.toggle('fz-off', inp.disabled); a.classList.toggle('fz-disabled', inp.disabled);
w.classList.toggle('fz-hidden', inp.style.display === 'none' || inp.hidden);
};
sync(); const t = setInterval(sync, 500);
}
function enhanceConvoyButton() {
proxyActionButton(document.querySelector('#centre form input[type="submit"][name="convoi"]'), 'fz-convoi', 'fz-convoi-wrap');
}
function enhanceAttackButtons() {
proxyActionButton(document.querySelector('#formulaireChoixArmee input[type="submit"][name="ChoixArmee"]'), 'fz-attack', 'fz-attack-wrap');
proxyActionButton(document.getElementById('Calys_OF_btnLaunch'), 'fz-flood', 'fz-flood-wrap');
}
const XATAK_CARD = '';
function easterEggXatak() {
const h2 = document.querySelector('#centre center > h2');
if (!h2 || h2.textContent.trim().toLowerCase() !== 'xatak' || document.querySelector('#centre .fz-egg')) return;
const box = h2.parentElement.querySelector('.boite_membre'); if (!box) return;
const d = document.createElement('div'); d.className = 'fz-egg';
const img = document.createElement('img'); img.src = XATAK_CARD; img.alt = 'XaTaK'; img.title = 'XaTaK';
d.appendChild(img); box.before(d);
}
function colorTravelTime() {
document.querySelectorAll('#centre .boite_membre tr').forEach(tr => {
if (!/temps de trajet/i.test((tr.cells[0] && tr.cells[0].textContent) || '')) return;
const td = tr.cells[1]; if (!td) return;
const t = td.textContent;
const n = re => { const m = t.match(re); return m ? +m[1] : 0; };
const h = n(/(\d+)\s*J/i) * 24 + n(/(\d+)\s*H/) + n(/(\d+)\s*m/) / 60 + n(/(\d+)\s*s/) / 3600;
const k = Math.min(1, Math.max(0, (h - 1) / 9));
td.classList.add('fz-trajet');
td.style.setProperty('color', `hsl(${Math.round(140 * (1 - k))},85%,60%)`, 'important');
});
}
function colorPonteNames() {
if (!/reine/i.test(location.pathname)) return;
document.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
const h = tr.querySelector('h2'); if (!h || tr.classList.contains('fz-u-ouv') || tr.classList.contains('fz-u-mil')) return;
tr.classList.add(/^\s*ouvri.re\s*$/i.test(h.textContent) ? 'fz-u-ouv' : 'fz-u-mil');
tr.classList.add(tr.querySelector('td.td_icone_ponte input[type=image], .icone_ponte input[type=image]') ? 'fz-u-ok' : 'fz-u-verrou');
});
}
function colorPonteDestinations() {
document.querySelectorAll('#centre span[id^="texte_destination"]').forEach(sp => {
const btn = sp.parentElement; if (!btn) return;
const set = () => { const t = sp.textContent.trim(); btn.dataset.fzDest = /^d.me/i.test(t) ? 'dome' : /^loge/i.test(t) ? 'loge' : /^terrain|^tdc/i.test(t) ? 'tdc' : ''; };
set();
if (!sp.dataset.fzObs) { sp.dataset.fzObs = '1'; new MutationObserver(set).observe(sp, { childList: true, characterData: true, subtree: true }); }
});
}
function levelBadges() {
document.querySelectorAll('#centre span.niveau_amelioration.fz-lvl-src').forEach(sp => { const box = sp.parentElement && sp.parentElement.querySelector('.fz-lvls'); if (box && sp.nextElementSibling !== box) sp.after(box); });
document.querySelectorAll('#centre span.niveau_amelioration:not(.fz-lvl-src)').forEach(sp => {
const m = sp.textContent.match(/niveau\s*(\d+)(?:\s*-+>\s*(\d+))?/i); if (!m) return;
const box = document.createElement('span'); box.className = 'fz-lvls'; box.title = sp.textContent.trim();
box.innerHTML = m[2] ? `<span class="fz-lvl fz-lvl-up">Niv. ${m[1]} › ${m[2]}</span>` : `<span class="fz-lvl">Niv. ${m[1]}</span>`;
sp.classList.add('fz-lvl-src'); sp.after(box);
});
document.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
const box = tr.querySelector('.fz-lvls'), photo = tr.querySelector('.photo_batiment, .photo_recherche, .photo_unite');
if (box && photo && box.parentElement !== photo) { box.classList.add('fz-lvls-photo'); photo.appendChild(box); }
});
}
function waitTimes() {
const pad = n => String(n).padStart(2, '0');
const when = (h) => {
const d = new Date(Date.now() + h * 3600e3), now = new Date();
const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
const diff = Math.round((day(d) - day(now)) / 864e5), hm = `${pad(d.getHours())}h${pad(d.getMinutes())}`;
return diff === 0 ? `aujourd'hui ${hm}` : diff === 1 ? `demain ${hm}` : `le ${pad(d.getDate())}/${pad(d.getMonth() + 1)} à ${hm}`;
};
document.querySelectorAll('#centre td.cout_amelioration').forEach(td => {
let img = td.querySelector('img[src*="horloge."]'), row = img && img.closest('tr');
td.querySelectorAll('div.ouvriere').forEach(o => { const tr = o.closest('tr'); if (tr) tr.classList.toggle('fz-hidden-row', /^\s*0\s*$/.test(o.textContent)); });
if (!row) {
const src = [...td.querySelectorAll(':scope > div')].find(d => /⏱\s*\d/.test(d.textContent));
const tb = td.querySelector('table > tbody');
if (src && tb) {
const t = src.textContent, g = (re) => { const m = t.match(re); return m ? +m[1] : 0; };
const J = g(/(\d+)\s*j/i), H = g(/(\d+)\s*h/i), M = g(/(\d+)\s*min/i);
const txt = J ? `${J}J ${H}h` : `${H}h ${M}m`;
let r = tb.querySelector('tr.fz-wait-row');
if (!r) { r = document.createElement('tr'); r.className = 'fz-wait-row'; r.innerHTML = '<td><img src="images/icone/horloge.png" width="18" height="18" alt=""></td><td></td>'; tb.appendChild(r); }
if (r.cells[1].dataset.fzWait !== txt) { r.cells[1].textContent = txt + ' '; delete r.cells[1].dataset.fzWait; }
img = r.querySelector('img'); row = r;
}
}
[...td.querySelectorAll(':scope > div')].forEach(d => { if (/⏱\s*(\d|ressources disponibles)/i.test(d.textContent)) d.classList.add('fz-dup-wait'); });
if (!row || !row.cells[1]) return;
const cell = row.cells[1];
const raw = [...cell.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').split('→')[0].trim();
if (!raw || cell.dataset.fzWait === raw) return;
const n = (re) => { const m = raw.match(re); return m ? +m[1] : 0; };
const h = n(/(\d+)\s*j/i) * 24 + n(/(\d+)\s*h/i) + n(/(\d+)\s*m(?!s)/i) / 60;
let w = cell.querySelector('.fz-when'); if (!w) { w = document.createElement('span'); w.className = 'fz-when'; cell.appendChild(w); }
w.textContent = h > 0 ? '→ ' + when(h) : '';
cell.dataset.fzWait = raw; cell.classList.add('fz-wait-cell');
});
}
function membersPageExtras() {
const t = document.getElementById('tabMembresAlliance'); if (!t) return;
const a = [...document.querySelectorAll('#centre a[href*="amis.php"]')].find(x => /ajouter tous les membres/i.test(x.textContent));
if (a && !a.classList.contains('fz-addfriends')) { a.classList.add('fz-addfriends'); a.innerHTML = '<span class="fz-plus">+</span><span>Ajouter les membres à ma liste d\'amis</span>'; const br = a.previousElementSibling; if (br && br.tagName === 'BR') br.remove(); }
const h = [...document.querySelectorAll('#centre table.simulateur h2')].find(x => /membres de l.alliance/i.test(x.textContent));
if (h && !h.classList.contains('fz-band')) { h.classList.add('fz-band'); h.parentElement.classList.add('fz-band-cell'); }
membersColsToggle(t, a);
}
function membersColsToggle(t, a) {
const show = GM_getValue('fzMembresTechFourmi', true);
document.documentElement.classList.toggle('fz-cache-tf', !show);
const head = t.rows[0]; if (!head) return;
const cible = new Set(); let pos = 0;
[...head.cells].forEach(c => { const n = c.colSpan || 1; if (/technolog|fourmili/i.test(c.textContent)) for (let i = 0; i < n; i++) cible.add(pos + i); pos += n; });
[...t.rows].forEach(r => { let p = 0; [...r.cells].forEach(c => { const n = c.colSpan || 1; let tout = true; for (let i = 0; i < n; i++) if (!cible.has(p + i)) tout = false; c.classList.toggle('fz-col-tf', tout && cible.size > 0); p += n; }); });
if (document.getElementById('fz-cols-tf')) return;
const lab = document.createElement('label'); lab.id = 'fz-cols-tf'; lab.className = 'fz-cols-tf'; lab.title = 'Afficher ou masquer les colonnes Technologie et Fourmilière';
lab.innerHTML = '<input type="checkbox"><span class="fz-cols-box"></span><span>Technologie / Fourmilière</span>';
const cb = lab.querySelector('input'); cb.checked = show;
cb.addEventListener('change', () => { GM_setValue('fzMembresTechFourmi', cb.checked); document.documentElement.classList.toggle('fz-cache-tf', !cb.checked); });
const row = document.createElement('div'); row.className = 'fz-mem-actions';
if (a && a.classList.contains('fz-addfriends')) { a.before(row); row.append(a, lab); } else { t.after(row); row.append(lab); }
}
function markMeInMembers() {
membersPageExtras();
const t = document.getElementById('tabMembresAlliance'); const p = document.getElementById('pseudo');
if (!t || !p) return; const me = p.textContent.trim().toLowerCase(); if (!me) return;
[...t.rows].forEach(r => r.classList.toggle('fz-me', [...r.querySelectorAll('a')].some(a => a.textContent.trim().toLowerCase() === me)));
}
function splitArmyStats() {
const anchor = document.querySelector('#centre table.simulateur span#Vie'); const row = anchor && anchor.closest('tr');
const t = row && row.closest('table'); if (!t || t.classList.contains('fz-stats')) return;
const h = t.querySelector('h3'); if (h) h.classList.add('fz-band');
const st = document.createElement('table'); st.className = 'simulateur fz-stats'; st.style.textAlign = 'center';
const tb = document.createElement('tbody'); st.appendChild(tb);
const head = document.createElement('tr'); head.innerHTML = '<td colspan="10"><h3 class="fz-band">Statistiques</h3></td>'; tb.appendChild(head);
const th = t.querySelector('tr.fz-thead') || t.rows[1];
if (th && th.cells.length >= 4) { const cols = document.createElement('tr'); cols.className = 'fz-stats-cols'; cols.innerHTML = '<td></td>' + [...th.cells].slice(1, 4).map(c => `<td colspan="${c.colSpan}">${c.textContent.trim()}</td>`).join(''); tb.appendChild(cols); }
let r = row; while (r) { const nx = r.nextElementSibling; tb.appendChild(r); r = nx; }
t.after(st);
syncArmyStatsCols();
}
function syncArmyStatsCols() {
const st = document.querySelector('#centre table.simulateur.fz-stats'); const t = st && st.previousElementSibling; if (!t) return;
const head = t.querySelector('tr.fz-thead') || [...t.rows].find(r => r.cells.length === 4); if (!head) return;
const ws = []; [...head.cells].forEach(c => { const w = c.getBoundingClientRect().width; for (let i = 0; i < c.colSpan; i++) ws.push(w / c.colSpan); });
const sum = ws.reduce((x, y) => x + y, 0); if (!sum) return;
let cg = st.querySelector('colgroup'); if (!cg) { cg = document.createElement('colgroup'); st.insertBefore(cg, st.firstChild); }
if (cg.children.length !== ws.length) cg.innerHTML = ws.map(() => '<col>').join('');
ws.forEach((w, i) => { cg.children[i].style.width = (w / sum * 100).toFixed(3) + '%'; });
st.style.tableLayout = 'fixed'; st.style.minWidth = ''; st.style.width = t.getBoundingClientRect().width.toFixed(2) + 'px';
}
const UNIT_ABBR = [[/^ouvri/i,'OUV'],[/^jeune soldate naine/i,'JSN'],[/^soldate naine/i,'SN'],[/^naine/i,'NE'],[/^jeune soldate/i,'JS'],[/^soldate d/i,'SE'],[/^soldate/i,'S'],[/^concierge d/i,'CE'],[/^concierge/i,'C'],[/^artilleuse d/i,'AE'],[/^artilleuse/i,'A'],[/^tank d/i,'TkE'],[/^tank/i,'Tk'],[/^tueuse d/i,'TE'],[/^tueuse/i,'T']];
const fmtKMGT = (v) => {
const U = [[1e12,'T'],[1e9,'G'],[1e6,'M'],[1e3,'K']];
for (const [b, u] of U) if (v >= b) return (Math.ceil(v / b * 100) / 100).toFixed(2) + u;
return String(v);
};
const UNIT_PHOTOS = {
OUV: '',
JSN: '',
SN: '',
NE: '',
JS: '',
S: '',
SE: '',
C: '',
CE: '',
A: '',
AE: '',
Tk: '',
TkE: '',
T: '',
TE: '',
};
const pluralUnit = (name) => name.split(' ').map(w => /^d[’']/i.test(w) ? (/s$/i.test(w) ? w : w + 's') : (/^(de|du|des)$/i.test(w) || /s$/i.test(w) ? w : w + 's')).join(' ');
const armyText = (list) => {
const parts = list.filter(u => u.n > 0 && !/^ouvri/i.test(u.nom)).map(u => `${u.n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} ${u.n > 1 ? pluralUnit(u.nom) : u.nom}`);
return parts.length ? parts.join(', ') + '.' : '';
};
async function copyText(txt) {
try { await navigator.clipboard.writeText(txt); }
catch (err) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
}
function armyCopyText() {
const list = [];
document.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
const h = tr.querySelector('h2'); if (!h) return;
list.push({ nom: h.textContent.trim(), n: parseInt(((h.nextElementSibling && h.nextElementSibling.textContent) || '').replace(/[^\d]/g, ''), 10) || 0 });
});
return armyText(list);
}
function armyCopyButton() {
if (!/reine/i.test(location.pathname) || document.querySelector('#centre .fz-copy-army')) return;
const first = document.querySelector('#centre tr.ligneAmelioration'); const tbl = first && first.closest('table'); if (!tbl) return;
const wrap = document.createElement('div'); wrap.className = 'fz-copy-army-wrap';
const b = document.createElement('a'); b.href = '#'; b.className = 'fz-copy-army';
b.innerHTML = '<span class="fz-plus">⧉</span><span class="fz-copy-lbl">Copier mon armée</span>';
b.title = 'Copie les unités de combat (hors ouvrières) dans le presse-papier';
b.addEventListener('click', async (e) => {
e.preventDefault(); const txt = armyCopyText(); const lbl = b.querySelector('.fz-copy-lbl');
if (!txt) { lbl.textContent = 'Aucune unité de combat'; setTimeout(() => { lbl.textContent = 'Copier mon armée'; }, 2000); return; }
await copyText(txt);
b.classList.add('fz-ok'); lbl.textContent = 'Armée copiée ✓';
setTimeout(() => { b.classList.remove('fz-ok'); lbl.textContent = 'Copier mon armée'; }, 2000);
});
wrap.appendChild(b); tbl.parentNode.insertBefore(wrap, tbl);
}
function ponteArmyBadges() {
if (!/reine/i.test(location.pathname)) return;
document.querySelectorAll('#centre tr.ligneAmelioration').forEach(tr => {
const h = tr.querySelector('h2'), photo = tr.querySelector('.photo_unite'); if (!h || !photo) return;
const name = h.textContent.trim(), ab = (UNIT_ABBR.find(([re]) => re.test(name)) || [null, ''])[1];
if (UNIT_PHOTOS[ab] && photo.dataset.fzUnit !== ab) { photo.dataset.fzUnit = ab; photo.style.setProperty('background', `url("${UNIT_PHOTOS[ab]}") center/cover no-repeat`, 'important'); }
const num = (t) => parseInt(String(t || '').replace(/[^\d]/g, ''), 10) || 0;
const cur = num(h.nextElementSibling && h.nextElementSibling.textContent);
const pp = tr.querySelector('.ppApres'); const plus = pp && pp.querySelector('.plus'); const q = plus ? num(plus.textContent) : 0;
if (pp) pp.classList.add('fz-pp-hidden');
let b = photo.querySelector('.fz-army-badge'); if (!b) { b = document.createElement('span'); b.className = 'fz-army-badge'; photo.appendChild(b); }
const html = `<b>${fmtKMGT(cur)}</b> <i>${ab}</i>${q > 0 ? ` <em>(+${fmtKMGT(q)})</em>` : ''}`;
if (b.innerHTML !== html) b.innerHTML = html;
b.title = `${name} : ${cur.toLocaleString('fr-FR')}` + (q > 0 ? ` (+${q.toLocaleString('fr-FR')} en ponte)` : '');
});
}
function enhanceCollectiveSend() {
const ta = document.getElementById('message_collectif'); const f = ta && ta.form; if (!f) return;
proxyActionButton(f.querySelector('input[type="submit"]'), 'fz-convoi', 'fz-convoi-wrap fz-msgc-wrap', 'Envoyer');
}
function placeCollectiveSmileys() {
const ta = document.getElementById('message_collectif'); const f = ta && ta.form; if (!f) return;
const box = f.closest('.boiteMessagerie'), sm = box && box.querySelector(':scope > .tousLesSmiley'), bar = f.querySelector('span.sur_une_ligne');
if (sm && bar && sm.parentElement !== f) { sm.classList.add('fz-smiley-box'); f.insertBefore(sm, bar); }
}
let fzDiplo = null, fzDiploLoading = false;
function diploNoter() {
let c = null; try { c = JSON.parse(localStorage.getItem('fzDiplo') || 'null'); } catch (e) {}
c = c || { tag: '', allies: [], ts: 0 };
const me = ((document.getElementById('pseudo') || {}).textContent || '').trim(), q = new URLSearchParams(location.search);
let change = false;
if (me && /membre\.php/i.test(location.pathname) && (q.get('Pseudo') || '').trim() === me) {
const a = document.querySelector('tr.monAlliance a[href*="classementAlliance"]') || document.querySelector('.boite_membre a[href*="classementAlliance"]');
c.tag = a ? a.textContent.trim() : ''; change = true;
}
const l = [...document.querySelectorAll('#menu a')].find(a => /^diplomatie$/i.test(a.textContent.trim()));
if (l && l.href.replace(/#.*/, '') === location.href.replace(/#.*/, '')) {
c.allies = [...document.querySelectorAll('#centre a[href*="classementAlliance"]')].filter(a => /pacte/i.test((a.closest('tr') || {}).textContent || '')).map(a => a.textContent.trim()); change = true;
}
if (change) { c.ts = Date.now(); try { localStorage.setItem('fzDiplo', JSON.stringify(c)); } catch (e) {} }
return c;
}
async function loadDiplo() {
if (FZ_SANS_LECTURE) { fzDiplo = diploNoter(); return; }
try { const c = JSON.parse(localStorage.getItem('fzDiplo') || 'null'); if (c && Date.now() - c.ts < 3600e3) { fzDiplo = c; return; } } catch (e) {}
if (fzDiploLoading) return; fzDiploLoading = true;
try {
const get = async (u) => new DOMParser().parseFromString(await (await fetch(u, { credentials: 'include' })).text(), 'text/html');
const me = (document.getElementById('pseudo') || {}).textContent; let tag = '';
if (me) { const d = await get('Membre.php?Pseudo=' + encodeURIComponent(me.trim())); const a = d.querySelector('tr.monAlliance a[href*="classementAlliance"]') || d.querySelector('.boite_membre a[href*="classementAlliance"]'); tag = a ? a.textContent.trim() : ''; }
let allies = []; const l = [...document.querySelectorAll('#menu a')].find(a => /^diplomatie$/i.test(a.textContent.trim()));
if (l) { const d = await get(l.getAttribute('href')); allies = [...d.querySelectorAll('a[href*="classementAlliance"]')].filter(a => /pacte/i.test((a.closest('tr') || {}).textContent || '')).map(a => a.textContent.trim()); }
fzDiplo = { tag, allies, ts: Date.now() }; try { localStorage.setItem('fzDiplo', JSON.stringify(fzDiplo)); } catch (e) {}
} catch (e) {} finally { fzDiploLoading = false; }
}
function colorChatTags() {
const lines = document.querySelectorAll('#nouveauxMessages > p, #anciensMessages > p'); if (!lines.length) return;
if (!fzDiplo) { loadDiplo(); return; }
lines.forEach(p => {
if (p.dataset.fzTag) return;
const a = p.querySelector(':scope > a[href*="classementAlliance"]'); const t = a ? a.textContent.trim() : '';
p.dataset.fzTag = '1';
if (!t) return;
p.classList.add(t === fzDiplo.tag ? 'fz-chat-me' : fzDiplo.allies.includes(t) ? 'fz-chat-ally' : 'fz-chat-other');
});
}
function convoyInfo() {
const h = [...document.querySelectorAll('#centre table.simulateur h2')].find(x => /^convois$/i.test(x.textContent.trim())); if (!h) return;
h.classList.add('fz-band');
const t = h.closest('table');
const num = (id) => { const e = document.getElementById(id); return e ? Math.floor(parseFloat(e.textContent)) || 0 : 0; };
let bonus = 0; for (const sc of document.scripts) { const m = sc.textContent.match(/function\s+maj_input_convoi[\s\S]*?var\s+bonus\s*=\s*(\d+(?:\.\d+)?)/); if (m) { bonus = parseFloat(m[1]); break; } }
const cap = 10 * (1 + 0.05 * bonus);
const total = num('nb_ouvrieres'), tdc = num('quantite_tdc');
const dispo = Math.max(0, total - Math.min(total, tdc));
const f = (v) => Math.floor(v).toLocaleString('fr-FR');
const icon = (src) => { const i = document.querySelector(`#centre form img[src*="${src}"]`); return i ? `<img src="${i.getAttribute('src')}" alt="">` : ''; };
let box = document.querySelector('#centre .fz-convoi-info');
if (!box) {
box = document.createElement('table'); box.className = 'simulateur fz-convoi-info';
t.after(box);
const fN = document.getElementById('input_nbNourriture'), fM = document.getElementById('input_nbMateriaux');
const hN = document.getElementById('nbNourriture'), hM = document.getElementById('nbMateriaux');
let last = null;
[fN, fM].forEach(x => x && x.addEventListener('focus', () => { last = x; }));
box.addEventListener('click', (e) => {
const a = e.target.closest('.fz-ci-fill'); if (!a) return; e.preventDefault();
const n = (x) => x ? parseInt(String(x.value).replace(/[^\d]/g, ''), 10) || 0 : 0;
const shown = (x) => n(x) > 0;
const has = (x, h) => shown(x) || n(h) > 0;
let target;
if (shown(fN) !== shown(fM)) target = shown(fN) ? fN : fM;
else if (has(fN, hN) !== has(fM, hM)) target = has(fN, hN) ? fN : fM;
else target = last || fM;
if (!target) return;
const other = target === fN ? fM : fN, otherH = target === fN ? hM : hN;
const stock = num(target === fN ? 'nb_nourriture' : 'nb_materiaux');
const v = Math.min(parseInt(a.dataset.v, 10) || 0, stock);
const $ = window.jQuery;
if (other) { other.value = ''; if (otherH) otherH.value = '0'; if ($) $(other).trigger('keyup').trigger('change'); }
target.value = String(v);
if ($) $(target).trigger('keyup').trigger('change'); else target.dispatchEvent(new Event('change', { bubbles: true }));
target.focus(); last = target;
a.classList.add('fz-ci-done'); setTimeout(() => a.classList.remove('fz-ci-done'), 900);
});
}
const html = `<tbody><tr><td colspan="2"><h3 class="fz-band">Capacité de convoi</h3></td></tr>
      <tr><th>${icon('icone_ouvriere')}Ouvrières disponibles <small>(total − terrain de chasse)</small></th><td>${f(dispo)}</td></tr>
      <tr><th>${icon('icone_pomme')}${icon('icone_bois')}Livrable sans découvrir le TdC</th><td><a href="#" class="fz-ci-fill" data-v="${Math.floor(dispo * cap)}" title="Remplir le convoi avec ce montant">${f(dispo * cap)}</a></td></tr>
      <tr><th>${icon('icone_pomme')}${icon('icone_bois')}Livrable avec 100 % des ouvrières</th><td><a href="#" class="fz-ci-fill" data-v="${Math.floor(total * cap)}" title="Remplir le convoi avec ce montant">${f(total * cap)}</a></td></tr>
      <tr class="fz-ci-note"><td colspan="2">${f(total)} ouvrières au total · ${f(Math.min(total, tdc))} sur le terrain de chasse · ${cap.toLocaleString('fr-FR')} ressources par ouvrière (Étable à pucerons niv. ${bonus})</td></tr>
      <tr class="fz-ci-simhead"><td colspan="2"><span>Simulation · Étable à pucerons</span>
        <span class="fz-ci-ctl"><button type="button" data-d="-1">−</button><input type="number" min="0" max="100" class="fz-ci-lvl"><button type="button" data-d="1">+</button></span></td></tr>
      <tr class="fz-ci-sim"><td colspan="2"></td></tr></tbody>`;
if (box.dataset.k !== html) {
const keep = box.querySelector('.fz-ci-lvl'); const lvl = keep ? keep.value : String(bonus + 1);
box.innerHTML = html; box.dataset.k = html;
const inp = box.querySelector('.fz-ci-lvl'); inp.value = lvl;
const render = () => {
const L = Math.max(0, Math.min(100, parseInt(inp.value, 10) || 0)), c2 = 10 * (1 + 0.05 * L);
const d = (a, b) => { const g = b - a; return `<em class="${g > 0 ? 'up' : g < 0 ? 'down' : ''}">${g > 0 ? '+' : g < 0 ? '−' : '±'}${f(Math.abs(g))}</em>`; };
box.querySelector('.fz-ci-sim > td').innerHTML = `<table class="fz-ci-simt"><tr><th></th><th>Actuel (niv. ${bonus})</th><th>Simulé (niv. ${L})</th><th>Gain</th></tr>
          <tr><td>Par ouvrière</td><td>${cap.toLocaleString('fr-FR')}</td><td>${c2.toLocaleString('fr-FR')}</td><td><em class="${c2 > cap ? 'up' : c2 < cap ? 'down' : ''}">${c2 >= cap ? '+' : '−'}${Math.abs(c2 - cap).toLocaleString('fr-FR', { maximumFractionDigits: 2 })}</em></td></tr>
          <tr><td>Sans découvrir le TdC</td><td>${f(dispo * cap)}</td><td>${f(dispo * c2)}</td><td>${d(dispo * cap, dispo * c2)}</td></tr>
          <tr><td>Avec 100 % des ouvrières</td><td>${f(total * cap)}</td><td>${f(total * c2)}</td><td>${d(total * cap, total * c2)}</td></tr></table>`;
};
inp.addEventListener('input', render);
box.querySelectorAll('.fz-ci-ctl button').forEach(b => b.addEventListener('click', () => { inp.value = Math.max(0, Math.min(100, (parseInt(inp.value, 10) || 0) + +b.dataset.d)); render(); }));
render();
}
box.style.width = t.getBoundingClientRect().width + 'px'; box.style.boxSizing = 'border-box';
}
function enhanceHarvestButton() {
proxyActionButton(document.querySelector('#boite_ouvriere input#ChangeRessource[type="submit"]'), 'fz-recolte', 'fz-recolte-wrap', 'Récolter');
}
function enhanceSimButtons() {
const chasse = /simulateurChasse/i.test(location.pathname);
document.querySelectorAll('#centre input[type="submit"]').forEach(i => {
if (!/^\s*fight/i.test(i.value)) return;
if (chasse) proxyActionButton(i, 'fz-sim-chasse', 'fz-sim-wrap fz-sim-chasse-wrap', 'Simuler chasse');
else proxyActionButton(i, 'fz-attack', 'fz-sim-wrap fz-attack-wrap', 'Simuler combat');
});
}
function markCancelLinks() {
document.querySelectorAll('#centre a:not(.fz-cancel)').forEach(a => {
if (/^\s*annuler\s*$/i.test(a.textContent) || /annuler/i.test(a.getAttribute('href') || '')) {
a.classList.add('fz-cancel'); if (!a.title) a.title = 'Annuler';
}
});
}
 const BTN_LABEL = /laboratoire/.test(location.pathname) ? 'Rechercher' : 'Construire';
function enhanceBuildButtons() {
document.querySelectorAll('#centre tr.ligneAmelioration').forEach(row => {
if (row.querySelector('.fz-build-wrap')) return;
const cost = row.querySelector('td.cout_amelioration');
if (cost && row.querySelector('td.td_icone_ponte, .icone_ponte') || (cost && /reine/i.test(location.pathname))) {
const pw = document.createElement('div');
pw.className = 'fz-build-wrap fz-ponte-wrap';
const inp = row.querySelector('td.td_icone_ponte input[type=image], .icone_ponte input[type=image]');
if (inp) {
const a = document.createElement('a');
a.href = '#'; a.className = 'fz-build-btn fz-ponte'; a.textContent = 'Pondre';
a.addEventListener('click', e => { e.preventDefault(); inp.click(); });
pw.appendChild(a);
const td = inp.closest('td'); if (td) td.classList.add('fz-hidden-td');
} else {
const off = document.createElement('span');
off.className = 'fz-build-btn fz-disabled'; off.textContent = 'Pondre';
pw.classList.add('fz-off'); pw.dataset.tip = 'Prérequis manquants'; pw.appendChild(off);
}
cost.insertBefore(pw, cost.firstChild);
cost.classList.add('fz-ponte-cell');
return;
}
const src = row.querySelector('.icone_construction, .icone_recherche, .bouton_gris');
if (!cost) return;
const wrap = document.createElement('div');
wrap.className = 'fz-build-wrap fz-btn-fixe';
if (!src) {
const off = document.createElement('span');
off.className = 'fz-build-btn fz-disabled'; off.textContent = BTN_LABEL; wrap.dataset.tip = 'Prérequis manquants';
wrap.classList.add('fz-off'); wrap.appendChild(off);
cost.insertBefore(wrap, cost.firstChild);
const last = row.lastElementChild;
if (last !== cost && !last.textContent.trim()) last.classList.add('fz-hidden-td');
return;
}
const link = src.querySelector('a');
if (link) {
link.classList.add('fz-build-btn'); if (BTN_LABEL === 'Rechercher') { link.classList.add('fz-research'); wrap.classList.add('fz-research-wrap'); }
link.append(document.createTextNode(BTN_LABEL));
wrap.appendChild(link);
} else {
const img = src.querySelector('img');
const off = document.createElement('span');
off.className = 'fz-build-btn fz-disabled';
off.textContent = BTN_LABEL;
wrap.dataset.tip = (img && (img.title || img.alt)) || 'Indisponible';
wrap.classList.add('fz-off');
wrap.appendChild(off);
}
cost.insertBefore(wrap, cost.firstChild);
const oldTd = src.closest('td');
if (oldTd && oldTd !== cost) oldTd.classList.add('fz-hidden-td');
});
}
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
function formatPonteTimes() {
const table = document.querySelector('#centre > h4 + table.tableau_leger');
if (!table) return;
table.querySelectorAll('tr').forEach((tr, i) => {
if (i === 0) return;
[2, 3].forEach(col => {
const td = tr.children[col];
if (!td) return;
td.classList.add('fz-tcell');
let out = td.querySelector(':scope > .fz-time');
if (!out) { out = document.createElement('span'); out.className = 'fz-time'; td.appendChild(out); }
let raw = '';
td.childNodes.forEach(n => { if (n !== out) raw += n.textContent; });
raw = raw.trim();
if (out.dataset.src === raw) return;
out.dataset.src = raw;
const parts = { J: '', H: '', m: '', s: '' };
let any = false;
raw.replace(/(\d+)\s*([JjHhms])/g, (_, v, u) => { const k = u === 'j' ? 'J' : u === 'h' ? 'H' : u; parts[k] = v + k; any = true; });
out.innerHTML = any ? ['J', 'H', 'm', 's'].map(k => `<span class="fz-t fz-t-${k}">${parts[k]}</span>`).join('') : `<span>${raw}</span>`;
});
});
}
const PONTE_TABLE_CSS = ``;
function terrainRing() {
const strong = [...document.querySelectorAll('#boite_ouvriere strong')].find(s => /du terrain est exploit/i.test(s.textContent));
if (!strong || strong.dataset.fzRing) return;
const m = strong.textContent.match(/(\d+(?:[.,]\d+)?)\s*%/);
if (!m) return;
const pct = Math.max(0, Math.min(100, parseFloat(m[1].replace(',', '.'))));
const hue = Math.round(pct * 1.2);
const col = `hsl(${hue},85%,52%)`;
const R = 26, C = 2 * Math.PI * R, SEG = 10, gap = 3.2;
const segLen = C / SEG - gap;
let arcs = '';
for (let i = 0; i < SEG; i++) {
const on = i < Math.floor(pct / 10) || (i === Math.floor(pct / 10) && pct % 10 >= 5);
arcs += `<circle cx="32" cy="32" r="${R}" fill="none" stroke="${on ? col : 'rgba(255,255,255,.12)'}" stroke-width="6"
        stroke-dasharray="${segLen.toFixed(2)} ${(C - segLen).toFixed(2)}" stroke-dashoffset="${(-i * C / SEG).toFixed(2)}"
        transform="rotate(-90 32 32)"${on ? ` style="filter:drop-shadow(0 0 calc(3px*var(--fz-glow)) ${col})"` : ''}/>`;
}
const done = pct >= 100;
const center = `<text x="32" y="33" text-anchor="middle" dominant-baseline="middle" font-family="Orbitron,Segoe UI,sans-serif" font-weight="700" font-size="${pct >= 100 ? 12.5 : 14}" fill="#fff">${Math.round(pct)}%</text>`;
const wrap = document.createElement('span');
wrap.className = 'fz-ring';
wrap.title = strong.textContent.trim();
wrap.innerHTML = `<svg viewBox="0 0 64 64" width="64" height="64">${arcs}${center}</svg><span class="fz-ring-lbl" style="color:${col}">${done ? 'Terrain entièrement exploité' : 'du terrain exploité'}</span>`;
strong.dataset.fzRing = '1';
strong.style.display = 'none';
strong.parentNode.insertBefore(wrap, strong);
const n = strong.nextSibling;
if (n && n.nodeType === 3) n.textContent = n.textContent.replace(/^\s*:\s*/, ' ');
}
function warehouseRings() {
const strong = document.getElementById('zonePourcentageTdcUtil') || [...document.querySelectorAll('#boite_ouvriere strong')].find(s => /du terrain est exploit/i.test(s.textContent));
const p = strong && strong.closest('p'); if (!p) return;
const fill = (kind) => {
const td = [...document.querySelectorAll('#tableau_boite_info td[title]')].find(t => new RegExp('entrep.t de ' + kind, 'i').test(t.title));
const j = document.querySelector('#tableau_boite_info .jauge_' + (kind === 'nourriture' ? 'nourriture' : 'materiaux'));
if (j && j.parentElement && j.parentElement.offsetWidth) return Math.min(100, j.offsetWidth / j.parentElement.offsetWidth * 100);
const m = td && td.title.match(/(\d+(?:[.,]\d+)?)\s*%/); return m ? Math.min(100, parseFloat(m[1].replace(',', '.'))) : null;
};
const full = (kind) => {
const txt = (document.getElementById('boite_ouvriere') || document.body).textContent.replace(/\s+/g, ' ');
const m = txt.match(new RegExp('entrep.t de ' + kind + ' sera plein dans ([^(]+?)\\s*\\((le [^)]+)\\)', 'i'));
return m ? 'plein dans ' + m[1].trim() + ' · ' + m[2].trim() : (new RegExp('entrep.t de ' + kind + ' est plein', 'i').test(txt) ? 'plein !' : '');
};
const stock = (k) => { const j = document.querySelector('#tableau_boite_info .jauge_' + k); const td = j && j.closest('td'); const t = td && td.querySelector('.texte_ligne_boite_info'); return t ? t.textContent.trim() : ''; };
const prodP = document.getElementById('nbNourriture') && document.getElementById('nbNourriture').closest('p');
const icons = prodP ? [...prodP.querySelectorAll('img')].map(i => i.getAttribute('src')) : [];
const qtyHtml = (k) => { const q = stock(k), src = icons[k === 'nourriture' ? 0 : 1]; return q ? ` : <b class="fz-ring-qty" data-k="${k}">${q}</b>${src ? `<img class="fz-ring-ico" src="${src}" alt="">` : ''}` : ''; };
const ring = (pct, label, sub, lblCol) => {
const hue = Math.round(120 * (1 - pct / 100)), col = `hsl(${hue},85%,52%)`;
const R = 26, C = 2 * Math.PI * R, SEG = 10, gap = 3.2, segLen = C / SEG - gap;
let arcs = '';
for (let i = 0; i < SEG; i++) {
const on = i < Math.floor(pct / 10) || (i === Math.floor(pct / 10) && pct % 10 >= 5);
arcs += `<circle cx="32" cy="32" r="${R}" fill="none" stroke="${on ? col : 'rgba(255,255,255,.12)'}" stroke-width="6" stroke-dasharray="${segLen.toFixed(2)} ${(C - segLen).toFixed(2)}" stroke-dashoffset="${(-i * C / SEG).toFixed(2)}" transform="rotate(-90 32 32)"${on ? ` style="filter:drop-shadow(0 0 calc(3px*var(--fz-glow)) ${col})"` : ''}/>`;
}
const el = document.createElement('span'); el.className = 'fz-ring fz-ring-stock';
el.title = `${label} rempli à ${pct.toFixed(1).replace('.', ',')} %`;
el.innerHTML = `<svg viewBox="0 0 64 64" width="64" height="64">${arcs}<text x="32" y="33" text-anchor="middle" dominant-baseline="middle" font-family="Orbitron,Segoe UI,sans-serif" font-weight="700" font-size="14" fill="#fff">${Math.round(pct)}%</text></svg><span class="fz-ring-txt"><span class="fz-ring-lbl" style="color:${lblCol || col}">${label}${qtyHtml(/nourriture/i.test(label) ? 'nourriture' : 'materiaux')}</span>${sub ? `<span class="fz-ring-sub">${sub}</span>` : ''}</span>`;
return el;
};
const hideFullText = () => {
const w = document.createTreeWalker(document.getElementById('boite_ouvriere') || document.body, NodeFilter.SHOW_TEXT); let n;
while ((n = w.nextNode())) if (/entrep.t de (nourriture|mat.riaux) sera plein/i.test(n.textContent) && n.parentElement && n.parentElement.tagName === 'P') n.parentElement.classList.add('fz-hidden-p');
};
hideFullText();
const old = p.querySelector('.fz-rings-stock');
if (old) { old.querySelectorAll('.fz-ring-qty').forEach(b => { const q = stock(b.dataset.k); if (q && b.textContent !== q) b.textContent = q; });
old.querySelectorAll('.fz-ring-stock').forEach((el, i) => { const sub = full(i ? 'mat.riaux' : 'nourriture'); let sp = el.querySelector('.fz-ring-sub'); if (sub && !sp) { sp = document.createElement('span'); sp.className = 'fz-ring-sub'; el.querySelector('.fz-ring-txt').appendChild(sp); } if (sp && sub) sp.textContent = sub; });
return;
}
const box = document.createElement('span'); box.className = 'fz-rings-stock';
[['nourriture', 'Entrepôt de nourriture', '#7dff9a'], ['matériaux', 'Entrepôt de matériaux', '#ffae42']].forEach(([k, lbl, lc]) => {
const pct = fill(k === 'matériaux' ? 'mat.riaux' : k); if (pct == null) return;
box.appendChild(ring(pct, lbl, full(k === 'matériaux' ? 'mat.riaux' : k), lc));
});
const note = [...p.querySelectorAll('span')].find(sp => /plus d.une ouvri.re par cm/i.test(sp.textContent));
if (note) { const br = note.nextElementSibling; note.replaceWith(box); if (br && br.tagName === 'BR') br.remove(); }
else p.appendChild(box);
}
function productionTable() {
const nN = document.getElementById('nbNourriture'), nM = document.getElementById('nbMateriaux');
const p = nN && nN.closest('p'); if (!p) return;
const num = (el) => el ? parseInt(el.textContent.replace(/[^\d]/g, ''), 10) || 0 : 0;
const strongAfter = (re) => {
let hit = false;
for (const n of p.childNodes) { if (n.nodeType === 3 && re.test(n.textContent)) hit = true; else if (hit && n.nodeType === 1 && n.tagName === 'STRONG') return n; }
return null;
};
let champi = null, last = null;
for (const n of p.childNodes) { if (n.nodeType === 1 && n.tagName === 'STRONG') last = n; else if (n.nodeType === 3 && /champignonni/i.test(n.textContent) && last && last !== nN && last !== nM) { champi = last; break; } }
const imgs = [...p.querySelectorAll('img')], srcF = imgs[0] ? imgs[0].getAttribute('src') : '', srcM = imgs[1] ? imgs[1].getAttribute('src') : '';
const conso = strongAfter(/consomme/i);
const fmt = (v, sign) => (v === null ? '—' : (sign && v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toLocaleString('fr-FR'));
const cls = (v) => v > 0 ? 'fz-pos' : v < 0 ? 'fz-neg' : 'fz-nul';
let tbl = p.previousElementSibling && p.previousElementSibling.classList.contains('fz-prod') ? p.previousElementSibling : null;
if (!tbl) {
tbl = document.createElement('table'); tbl.className = 'fz-prod';
p.parentNode.insertBefore(tbl, p); p.classList.add('fz-hidden-p');
}
const food = num(nN), mat = num(nM), ch = champi ? num(champi) : null, co = conso ? num(conso) : null;
const soldeF = food + (ch || 0) - (co || 0), soldeM = mat;
const row = (lbl, f, m, extra = '') => `<tr class="${extra}"><th>${lbl}</th><td class="${cls(f)}">${fmt(f, true)}</td><td class="${cls(m)}">${fmt(m, true)}</td></tr>`;
const html = `<thead><tr><th>Par jour</th><th>${srcF ? `<img src="${srcF}" alt="">` : ''}Nourriture</th><th>${srcM ? `<img src="${srcM}" alt="">` : ''}Matériaux</th></tr></thead><tbody>
      <tr class="fz-sec"><th colspan="3">Production</th></tr>
      ${row('Récolte du terrain', food, mat)}
      ${ch !== null ? row('Champignonnière', ch, null) : ''}
      <tr class="fz-sec"><th colspan="3">Pertes</th></tr>
      ${co !== null ? row('Consommation de l\'armée', -co, null) : row('Consommation de l\'armée', null, null)}
      ${row('Solde', soldeF, soldeM, 'fz-solde')}</tbody>`;
if (tbl.dataset.k !== html) { tbl.innerHTML = html; tbl.dataset.k = html; }
}
function moveReturnTimer() {
const t = document.getElementById('retour_ouvrieres'); const set = document.getElementById('ChangeRessource');
const center = set && set.closest('center'); if (!t || !center || t.closest('.fz-retour')) return;
const lbl = t.previousElementSibling && t.previousElementSibling.tagName === 'STRONG' && /rentreront/i.test(t.previousElementSibling.textContent) ? t.previousElementSibling : null;
const d = document.createElement('div'); d.className = 'fz-retour';
if (lbl) d.appendChild(lbl); d.appendChild(document.createTextNode(' ')); d.appendChild(t);
center.parentNode.insertBefore(d, center);
}
function markArmyHead() {
const t = document.querySelector('#centre table.simulateur');
if (!t) return;
const tr = [...t.querySelectorAll('tr')].find(r => /Unit/.test(r.textContent) && /Loge/.test(r.textContent));
if (tr) tr.classList.add('fz-thead');
}
const armyHeadCss = (accent) => {
const mk = (d) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="3" opacity=".55"/>${d}</svg>`);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M8 12.5l4 4 4-4"/></svg>`;
return `#centre table.simulateur tr.fz-thead > td{background:color-mix(in srgb,var(--fz-accent) 16%,transparent)!important;border-top:1px solid color-mix(in srgb,var(--fz-accent) 60%,transparent)!important;border-bottom:1px solid color-mix(in srgb,var(--fz-accent) 60%,transparent)!important;padding:6px 4px!important;vertical-align:middle!important;}
#centre table.simulateur tr.fz-thead strong{font-family:"Orbitron","Segoe UI",sans-serif!important;font-size:11px!important;letter-spacing:.08em;text-transform:uppercase;color:var(--fz-accent)!important;font-weight:700;vertical-align:middle;}
#centre table.simulateur tr.fz-thead > td > a{display:inline-flex!important;align-items:center;justify-content:center;width:20px;height:20px;vertical-align:middle;margin-right:6px;}
#centre table.simulateur tr.fz-thead > td > a img{display:block!important;margin:0!important;position:static!important;top:auto!important;content:url("data:image/svg+xml,${encodeURIComponent(svg)}")!important;filter:drop-shadow(0 0 calc(2.5px*var(--fz-glow)) var(--fz-accent));transition:transform .15s;}
#centre table.simulateur tr.fz-thead > td > a:hover img{transform:scale(1.15);}
#centre table.simulateur img[src*="fleche-champs-gauche."]{content:url("${mk('<path d="M13.5 7.5L9 12l4.5 4.5M17 7.5L12.5 12l4.5 4.5"/>')}")!important;}
#centre table.simulateur img[src*="fleche-champs-droite."]{content:url("${mk('<path d="M10.5 7.5L15 12l-4.5 4.5M7 7.5l4.5 4.5L7 16.5"/>')}")!important;}
#centre table.simulateur img[src*="fleche-champs-"]{width:18px!important;height:18px!important;vertical-align:middle!important;cursor:pointer;filter:drop-shadow(0 0 calc(2.5px*var(--fz-glow)) var(--fz-accent))!important;transition:transform .15s;}
#centre table.simulateur img[src*="fleche-champs-"]:hover{transform:scale(1.15);}
#centre sup[data-fmz-fullxp]{display:none!important;}`;
};
function colorArmyUnits() {
document.querySelectorAll('#centre table.simulateur tr').forEach(tr => {
const td = tr.children[0];
if (!td || tr.classList.contains('fz-thead') || tr.children.length < 2 || td.classList.contains('fz-unit')) return;
const txt = td.textContent.replace(/[\s ]+/g, ' ').trim();
if (txt.length > 40) return;
const hit = UNIT_COLORS.find(([re]) => new RegExp('^' + re.source, 'i').test(txt));
if (!hit) return;
td.classList.add('fz-unit');
[td, ...td.querySelectorAll('*')].forEach(e => e.style.setProperty('color', hit[1], 'important'));
[...tr.children].slice(1).forEach(c => {
if (!/\d/.test(c.textContent)) return;
c.classList.add('fz-unit-qty');
[c, ...c.querySelectorAll('*')].forEach(e => e.style.setProperty('color', hit[1], 'important'));
});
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
function fixMembers() {
const t = document.getElementById('tabMembresAlliance');
if (!t) return;
t.querySelectorAll('td.fmz-mem-role').forEach(td => {
const c = td.style.color;
if (c && td.style.getPropertyPriority('color') !== 'important') td.style.setProperty('color', c, 'important');
});
t.querySelectorAll('tr').forEach(tr => {
const td = tr.cells[10];
if (!td || !/\d\s*(h|min|j)\b/.test(td.textContent)) return;
const n = td.textContent.replace(/[^\d\sjhmins–-]/g, '').replace(/(\d+)\s*(j|h|min|s)\b/g, (m, v, u) => v + (u === 'min' ? 'm' : u)).replace(/\s+/g, '').trim();
if (td.textContent !== n) { td.textContent = n; td.classList.add('fz-traj'); }
});
[...t.rows].forEach(r => {
if (r.cells.length < 15) return;
const tdc = r.cells[8];
const atk = tdc.querySelector('a.fz-atk') || r.cells[9].querySelector(':scope > a');
if (atk) { atk.classList.add('fz-atk'); if (tdc.lastChild !== atk) tdc.appendChild(atk); }
r.cells[9].classList.add('fz-atk-src');
const def = r.cells[5].querySelector(':scope > img');
if (def && !tdc.querySelector('.fz-def')) { def.classList.add('fz-def'); tdc.insertBefore(def, tdc.firstChild); }
r.cells[5].classList.add('fz-def-src');
if (!tdc.querySelector('.fz-tdcv')) {
const tn = [...tdc.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.textContent));
if (tn) { const sp = document.createElement('span'); sp.className = 'fz-tdcv'; sp.textContent = tn.textContent.trim(); tdc.replaceChild(sp, tn); }
}
});
t.querySelectorAll('tr').forEach(tr => {
const td = tr.cells[10];
if (!td || !/\d/.test(td.textContent)) return;
let min = 0;
td.textContent.replace(/(\d+)(j|h|m|s)/g, (x, v, u) => { min += +v * (u === 'j' ? 1440 : u === 'h' ? 60 : u === 'm' ? 1 : 1 / 60); });
const k = Math.max(0, Math.min(1, (min - 60) / 540));
td.style.setProperty('color', `hsl(${Math.round(120 * (1 - k))},85%,58%)`, 'important');
td.style.fontWeight = '600';
});
splitTdcArrivee();
}
const MEMBERS_CSS = ``;
const style = document.createElement('style');
style.id = 'fz-skin-standard';
style.textContent = STD_CSS + STD_MOBILE_CSS;
(document.head || document.documentElement).appendChild(style);
const onReady = () => {
fzGarnisonsNoter(); fzsCapacitesNoter(); fzsStatsUnitesNoter(); diploNoter();
enhanceBuildButtons(); enhanceConvoyButton();
if (/commerce\.php/i.test(location.pathname)) { convoyInfo(); setInterval(convoyInfo, 3000); }
enhanceSimButtons(); enhanceHarvestButton(); enhanceCollectiveSend();
if (document.getElementById('formulaireChoixArmee')) { enhanceAttackButtons(); setInterval(enhanceAttackButtons, 1000); }
if (document.querySelector('#centre .boite_membre')) colorTravelTime();
markCancelLinks(); setInterval(markCancelLinks, 2000);
if (document.querySelector('#centre > h4 + table.tableau_leger')) { formatPonteTimes(); setInterval(formatPonteTimes, 1000); }
mobileLeftBoxesButton();
colorPonteNames(); colorPonteDestinations();
if (document.getElementById('nouveauxMessages') || /chat\.php|alliance/i.test(location.pathname)) { colorChatTags(); setInterval(colorChatTags, 1000); }
if (/reine/i.test(location.pathname)) { ponteArmyBadges(); fzsBadgesFile(); setInterval(() => { ponteArmyBadges(); fzsBadgesFile(); }, 1000); armyCopyButton(); reineDescriptionButtons(); }
if (/armee/i.test(location.pathname)) { splitArmyStats(); setTimeout(() => { splitArmyStats(); syncArmyStatsCols(); }, 1500); window.addEventListener('resize', syncArmyStatsCols); }
if (/alliance/i.test(location.pathname)) { markMeInMembers(); setInterval(() => { markMeInMembers(); placeCollectiveSmileys(); enhanceCollectiveSend(); }, 700); placeCollectiveSmileys(); }
batimentsEffets(); setTimeout(batimentsEffets, 1500);
if (document.querySelector('#centre span.niveau_amelioration')) { levelBadges(); setInterval(levelBadges, 1500); waitTimes(); setInterval(waitTimes, 1500); }
if (document.querySelector('#centre :is(.photo_batiment,.photo_recherche)')) { chantiersEnCours(); setInterval(chantiersEnCours, 1000); }
if (document.querySelector('#centre :is(.photo_batiment,.photo_recherche)')) { cartesMobiles(); setInterval(cartesMobiles, 1500); FZ_MQ_CARTES.addEventListener('change', cartesMobiles); }
if (document.querySelector('#centre .photo_unite')) { cartesReine(); setInterval(cartesReine, 1500); FZ_MQ_CARTES.addEventListener('change', cartesReine); }
if (document.querySelector('#centre .photo_unite')) { reinePanneaux(); setInterval(reinePanneaux, 1500); }
if (document.getElementById('tabChoixArmee')) { attaqueStatistiques(); setInterval(attaqueStatistiques, 700); }
ressourcesTableau(); setTimeout(ressourcesTableau, 1500); setInterval(ressourcesTableau, 2000);
if (document.getElementById('nbNourriture')) { productionTable(); setInterval(productionTable, 1000); }
moveReturnTimer();
markArmyHead(); colorArmyUnits();
if (/alliance/i.test(location.pathname)) { fixMembers(); setInterval(fixMembers, 1000); }
if (document.getElementById('messagerie')) { suivreDossierMessagerie(); tagMessages(); setInterval(tagMessages, 1500); colorCombatReports(); new MutationObserver(colorCombatReports).observe(document.getElementById('messagerie'), { childList: true, subtree: true }); messagerieOutils(); }
simulateurCombat();
couleursLisibles(); couleursLisiblesSuivre();
};
const demarrer = () => onReady();
function mobileLeftBoxesButton() {
const mq = window.matchMedia('screen and (max-width: 61em)');
const root = document.documentElement;
const OPEN = 'fz-boites-ouvertes';
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.5 8h1.5M5.5 11h1.5M5.5 14h1.5"/></svg>';
const setOpen = (open) => {
root.classList.toggle(OPEN, open);
const btn = document.getElementById('fz-boites-btn');
if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
};
const sync = () => {
const menu = [...document.querySelectorAll('#menu')].find((m) => m.querySelector('#menu_horizontal'));
const boxes = document.getElementById('menuBoite');
let btn = document.getElementById('fz-boites-btn');
if (!mq.matches || !menu || !boxes) { if (btn) btn.remove(); setOpen(false); return; }
if (btn) return;
btn = document.createElement('button');
btn.type = 'button';
btn.id = 'fz-boites-btn';
btn.title = 'Afficher / cacher les infos du joueur et Compte +';
btn.setAttribute('aria-label', btn.title);
btn.setAttribute('aria-controls', 'menuBoite');
btn.setAttribute('aria-expanded', 'false');
btn.innerHTML = '<span>' + ICON + '</span>';
btn.addEventListener('click', (e) => { e.preventDefault(); setOpen(!root.classList.contains(OPEN)); });
menu.insertBefore(btn, menu.firstChild);
};
document.addEventListener('click', (e) => { if (root.classList.contains(OPEN) && e.target && e.target.id === 'menuBoite') setOpen(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains(OPEN)) setOpen(false); });
if (mq.addEventListener) mq.addEventListener('change', sync); else mq.addListener(sync);
sync();
}
function infoButton(td) {
const btn = document.createElement('button');
btn.type = 'button'; btn.className = 'fz-desc-btn'; btn.setAttribute('aria-expanded', 'false');
btn.innerHTML = '<span>Info</span><b>+</b>';
btn.addEventListener('click', (e) => {
e.preventDefault();
const tr = td.closest('tr'); const open = !tr.classList.contains('fz-desc-open');
tr.classList.toggle('fz-desc-open', open);
btn.setAttribute('aria-expanded', open ? 'true' : 'false');
btn.querySelector('b').textContent = open ? '−' : '+';
});
return btn;
}
function reineDescriptionButtons() {
const mq = window.matchMedia('screen and (max-width: 61em)');
const run = () => {
if (!mq.matches) return;
document.querySelectorAll('#centre tr.ligneAmelioration:has(.photo_unite) td.desciption_amelioration').forEach(td => {
if (td.querySelector('.fz-desc-btn') || !td.querySelector('h2')) return;
if (!td.querySelector('[id^="descriptionComplete"]')) {
const livre = td.querySelector('a[href*="fourmis.php"]');
const debut = livre && livre.previousSibling && livre.previousSibling.nodeName === 'BR' ? livre.previousSibling : livre;
if (!debut) return;
const sp = document.createElement('span'); sp.className = 'fz-desc-txt';
td.insertBefore(sp, debut);
while (sp.nextSibling) sp.appendChild(sp.nextSibling);
}
const btn = infoButton(td);
const ref = td.querySelector('.fz-desc-txt, [id^="descriptionComplete"]');
td.insertBefore(btn, ref);
});
};
run();
if (mq.addEventListener) mq.addEventListener('change', run);
}
function batimentsEffets() {
const NUM = /[+\-]?\d[\d   ]*(?:[.,]\d+)?\s?%?/g;
document.querySelectorAll('#centre tr.ligneAmelioration:is(:has(.photo_batiment),:has(.photo_recherche)) [id^="descriptionComplete"]').forEach(d => {
if (d.dataset.fzEffets) return; d.dataset.fzEffets = '1';
const br = [...d.childNodes].find(n => n.nodeName === 'BR');
if (br && br.previousSibling) {
const sp = document.createElement('span'); sp.className = 'fz-desc-txt';
d.insertBefore(sp, d.firstChild);
while (sp.nextSibling && sp.nextSibling !== br) sp.appendChild(sp.nextSibling);
}
[...d.childNodes].filter(n => n.nodeType === 3 && /:/.test(n.textContent) && /\d/.test(n.textContent.split(':').slice(1).join(':'))).forEach(n => {
const t = n.textContent, i = t.indexOf(':') + 1;
const line = document.createElement('span'); line.className = 'fz-effet';
line.appendChild(document.createTextNode(t.slice(0, i)));
let rest = t.slice(i), last = 0, m; NUM.lastIndex = 0;
while ((m = NUM.exec(rest))) {
const v = m[0].replace(/\s+$/, ''); if (!/\d/.test(v)) continue;
if (m.index > last) line.appendChild(document.createTextNode(rest.slice(last, m.index)));
const b = document.createElement('b'); b.className = 'fz-val'; b.textContent = v; line.appendChild(b);
last = m.index + v.length;
}
line.appendChild(document.createTextNode(rest.slice(last)));
n.replaceWith(line);
});
const td = d.closest('td');
if (td && d.querySelector('.fz-desc-txt') && !td.querySelector('.fz-desc-btn')) td.insertBefore(infoButton(td), d);
});
}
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
const FZ_MQ_CARTES = window.matchMedia('screen and (max-width: 61em)');
const FZ_LABO = /laboratoire/i.test(location.pathname);
const FZ_FICHE_IGNORE = 'a, button, input, select, textarea, label, .cliquable3, .cliquable, .slider, .ui-slider, [onclick]';
const FZ_ICO = {
temps: '<svg viewBox="0 0 24 24"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/></svg>',
mat: '<svg viewBox="0 0 24 24"><path d="M3 15l9-5 9 5-9 5z"/><path d="M3 10l9-5 9 5"/></svg>',
nour: '<svg viewBox="0 0 24 24"><path d="M12 7c-4-3-8 0-8 5s3 9 6 9c1 0 1.5-.5 2-.5s1 .5 2 .5c3 0 6-4 6-9s-4-8-8-5z"/><path d="M12 7c0-2 1-4 3-4"/></svg>',
ouv: '<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><ellipse cx="12" cy="12" rx="2.5" ry="3"/><ellipse cx="12" cy="18.5" rx="3" ry="3"/><path d="M9 11L4 8M15 11l5-3M9 13l-5 2M15 13l5 2"/></svg>',
att: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
stock: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/></svg>'
};
const fzSec = (t) => { let s = 0; for (const m of String(t).matchAll(/(\d+)\s*([JjHhms])/g)) s += +m[1] * ({ j: 86400, h: 3600, m: 60, s: 1 })[m[2].toLowerCase()]; return s; };
const fzDuree = (s, sec) => {
s = Math.round(s); const j = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), r = s % 60, p = [];
if (j) p.push(j + 'J'); if (h || j) p.push(h + 'H'); if (!j && (m || h || !r)) p.push(m + 'm'); if (!j && !h && (sec || !m)) p.push(r + 's');
return p.join(' ');
};
const fzNb = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fzCourt = (n) => n >= 1e9 ? (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace('.', ',') + ' G' : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.', ',') + ' M' : n >= 1e4 ? Math.round(n / 1e3) + ' k' : fzNb(n);
const fzQuand = (s) => {
const d = new Date(Date.now() + s * 1000), pad = (x) => String(x).padStart(2, '0');
const jour = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
const k = Math.round((jour(d) - jour(new Date())) / 864e5), hm = pad(d.getHours()) + 'h' + pad(d.getMinutes());
return k === 0 ? "aujourd'hui " + hm : k === 1 ? 'demain ' + hm : 'le ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' à ' + hm;
};
function fzLireLigne(tr) {
const cout = tr.querySelector('td.cout_amelioration'), photo = tr.querySelector('.photo_batiment, .photo_recherche');
const nv = ((tr.querySelector('span.niveau_amelioration') || {}).textContent || '').match(/niveau\s*(\d+)(?:\s*-+>\s*(\d+))?/i);
const val = (cls) => {
const el = cout && cout.querySelector('.' + cls); if (!el) return null;
const n = +el.textContent.replace(/\D/g, '');
return { n, rouge: el.classList.contains('rouge') || /c5130f|197,\s*19,\s*15/i.test(el.getAttribute('style') || '') };
};
const tps = cout && cout.querySelector('.temps');
let att = '';
const horloge = cout && cout.querySelector('img[src*="horloge."]'), ligneH = horloge && horloge.closest('tr');
if (ligneH && ligneH.cells[1]) att = [...ligneH.cells[1].childNodes].filter((x) => x.nodeType === 3).map((x) => x.textContent).join(' ').split('→')[0].trim();
const wrap = tr.querySelector('.fz-build-wrap'), lien = wrap && wrap.querySelector('a.fz-build-btn');
const desc = tr.querySelector('[id^="descriptionComplete"]');
const l = {
tr, photo, nom: ((tr.querySelector('h2') || {}).textContent || '').trim(),
niv: nv ? +nv[1] : 0, vers: nv && nv[2] ? +nv[2] : 0,
t: tps ? fzSec(tps.textContent) : 0, mat: val('materiaux'), nour: val('nourriture'), ouv: val('ouvriere'),
att: /\d/.test(att) ? att : '', lien, tip: wrap ? wrap.dataset.tip || '' : '',
requisManquant: !!(desc && desc.querySelector('a.verificationNonOK')), desc
};
l.manque = !!l.att || [l.mat, l.nour, l.ouv].some((v) => v && v.rouge);
l.raison = l.vers ? 'En cours' : l.lien ? '' : l.requisManquant ? 'Requis manquant' : l.manque || /insuffisant/i.test(l.tip) ? 'Ressources insuffisantes' : 'Indisponible';
return l;
}
const FZ_SIMU = FZ_LABO ? { cle: 'analyse', nom: "Salle d'analyse", page: '/construction.php', re: /salle d.analyse/i }
: { cle: 'architecture', nom: 'Architecture', page: '/laboratoire.php', re: /^architecture$/i };
const FZ_NIV_NOMS = [[/^architecture$/i, 'architecture'], [/salle d.analyse/i, 'analyse'], [/^couveuse/i, 'couveuse'], [/^solarium/i, 'solarium'],
[/^technique de ponte/i, 'ponte'], [/^d[oô]me/i, 'dome'], [/^loge/i, 'loge'],
[/^[ée]table [àa] pucerons/i, 'pucerons']];
const fzNivLire = () => { try { return JSON.parse(localStorage.getItem('fzNivSimu') || '{}'); } catch (e) { return {}; } };
const fzNivNoter = (doc) => {
const o = fzNivLire();
doc.querySelectorAll('tr.ligneAmelioration').forEach((tr) => {
const nom = ((tr.querySelector('h2') || {}).textContent || '').trim();
const cle = (FZ_NIV_NOMS.find(([re]) => re.test(nom)) || [])[1]; if (!cle) return;
const m = ((tr.querySelector('span.niveau_amelioration') || {}).textContent || '').match(/niveau\s*(\d+)(?:\s*-+>\s*(\d+))?/i);
if (m) o[cle] = { niv: +m[1], vers: m[2] ? +m[2] : 0, t: Date.now() };
});
try { localStorage.setItem('fzNivSimu', JSON.stringify(o)); } catch (e) {   }
return o;
};
let fzNivEnCours = null;
const fzNivSimu = () => {
const o = fzNivLire()[FZ_SIMU.cle];
if (o && Date.now() - o.t < 3600e3) return Promise.resolve(o);
if (FZ_SANS_LECTURE) return Promise.resolve(o || null);
if (!fzNivEnCours) fzNivEnCours = fetch(FZ_SIMU.page, { credentials: 'same-origin' }).then((r) => r.text())
.then((h) => fzNivNoter(new DOMParser().parseFromString(h, 'text/html'))[FZ_SIMU.cle] || o || null).catch(() => o || null);
return fzNivEnCours;
};
function fzViewportEcran() {
const vp = document.querySelector('meta[name="viewport"]');
if (vp && /width=\d/.test(vp.content)) vp.content = 'width=device-width, initial-scale=1';
}
function cartesMobiles() {
if (!fzCartesInit) {
fzCartesInit = true; fzNivNoter(document);
fzViewportEcran();
}
document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
if (!tr.querySelector('.photo_batiment, .photo_recherche')) return;
if (!tr.dataset.fzFiche) {
tr.dataset.fzFiche = '1';
tr.addEventListener('click', (e) => { if (!e.target.closest(FZ_FICHE_IGNORE) && !String(getSelection()).trim()) ficheOuvrir(tr); });
}
if (!FZ_MQ_CARTES.matches) return;
const l = fzLireLigne(tr), td = tr.querySelector('td.desciption_amelioration'); if (!td) return;
tr.classList.add('fz-carte');
let box = td.querySelector(':scope > .fz-carte-infos');
if (!box) { box = document.createElement('div'); box.className = 'fz-carte-infos'; td.appendChild(box); }
const ligne = (cls, html) => `<span class="fz-ci fz-ci-${cls}">${FZ_ICO[cls]}<span>${html}</span></span>`;
const cout = (cls, v) => v && (v.n || cls !== 'ouv') ? ligne(cls, `<span${v.rouge ? ' class="fz-rouge"' : ''}>${fzCourt(v.n)}</span>`) : '';
let h = (l.t ? ligne('temps', fzDuree(l.t)) : '') + cout('mat', l.mat) + cout('nour', l.nour) + cout('ouv', l.ouv);
if (l.att && !l.vers) h += ligne('att', `dans ${l.att}`);
const cap = /^entrep[oô]t de (nourriture|mat)/i.test(l.nom) && l.desc && l.desc.textContent.match(/capacit[ée] actuelle\s*:\s*([\d\s\u00a0.]+)/i);
if (cap) h += ligne('stock', `<span class="fz-ci-cap-${/nourr/i.test(l.nom) ? 'nour' : 'mat'}">${fzCourt(+cap[1].replace(/\D/g, ''))}</span> <small>capacité</small>`);
if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
const off = tr.querySelector('.fz-build-wrap.fz-off > .fz-build-btn'); if (off && off.dataset.raison !== l.raison) off.dataset.raison = l.raison;
});
}
let fzCartesInit = false;
function ficheCadre() {
const centre = document.getElementById('centre'); if (!centre) return null;
let voile = document.getElementById('fz-fiche-voile'), f = document.getElementById('fz-fiche');
if (!f) {
voile = document.createElement('div'); voile.id = 'fz-fiche-voile';
f = document.createElement('section'); f.id = 'fz-fiche'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true');
f.innerHTML = '<div class="fz-fiche-poignee"></div><button type="button" class="fz-fiche-fermer" aria-label="Fermer">✕</button><div class="fz-fiche-corps"></div><div class="fz-fiche-pied"></div>';
centre.append(voile, f);
voile.addEventListener('click', () => ficheFermer());
f.querySelector('.fz-fiche-fermer').addEventListener('click', () => ficheFermer());
const p = f.querySelector('.fz-fiche-poignee'); let y0 = null;
p.addEventListener('pointerdown', (e) => { y0 = e.clientY; f.style.transition = 'none'; p.setPointerCapture(e.pointerId); });
p.addEventListener('pointermove', (e) => { if (y0 !== null) f.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; });
const lacher = (e) => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; f.style.transition = ''; f.style.transform = ''; if (dy > 90) ficheFermer(); };
p.addEventListener('pointerup', lacher); p.addEventListener('pointercancel', lacher);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && f.classList.contains('fz-ouvert')) ficheFermer(); });
window.addEventListener('popstate', () => { if (f.classList.contains('fz-ouvert')) ficheFermer(true); });
}
return f;
}
function ficheMontrer(f) {
const voile = document.getElementById('fz-fiche-voile');
f.querySelector('.fz-fiche-corps').scrollTop = 0;
if (!f.classList.contains('fz-ouvert')) { try { history.pushState({ fzFiche: 1 }, ''); } catch (e) {   } }
requestAnimationFrame(() => { voile.classList.add('fz-ouvert'); f.classList.add('fz-ouvert'); document.documentElement.classList.add('fz-fiche-ouverte'); });
}
let fzFicheTimer = 0;
function ficheOuvrir(tr) {
const l = fzLireLigne(tr), f = ficheCadre(); if (!f) return;
f.classList.toggle('fz-fiche-labo', FZ_LABO); f.classList.remove('fz-fiche-reine');
const base = l.vers || l.niv;
const photo = l.photo ? getComputedStyle(l.photo).backgroundImage : 'none';
const corps = f.querySelector('.fz-fiche-corps');
corps.innerHTML = `<div class="fz-fiche-photo"></div>
      <div class="fz-fiche-titre"><h3></h3><p></p></div>
      <div class="fz-fiche-sec fz-fiche-effets"><h4>Effets</h4><ul></ul></div>
      <div class="fz-fiche-sec"><h4>Prochains niveaux</h4><table class="fz-fiche-niv"></table>
        <p class="fz-fiche-note">≈ estimé (coûts ×2 et temps ×${FZ_LABO ? '1,7' : '1,6'} par niveau). En vert : temps avec la simulation ci-dessous.</p></div>
      <div class="fz-fiche-sec"><h4>Simuler ${FZ_SIMU.nom}</h4>
        <div class="fz-fiche-simu"><button type="button" class="fz-fiche-pas fz-fiche-moins" aria-label="Un niveau de moins">−</button>
          <div class="fz-fiche-simu-val"><b>…</b><small></small></div>
          <button type="button" class="fz-fiche-pas fz-fiche-plus" aria-label="Un niveau de plus">+</button></div>
        <div class="fz-fiche-simu-res"></div></div>`;
const ph = corps.querySelector('.fz-fiche-photo'); ph.style.backgroundImage = photo;
const lv = tr.querySelector('.fz-lvls'); if (lv) ph.appendChild(lv.cloneNode(true));
const fx = tr.querySelector('.fz-chantier-fx'), fl = tr.querySelector('.fz-chantier-file');
if (fx) ph.appendChild(fx.cloneNode(true)); if (fl) ph.appendChild(fl.cloneNode(true));
corps.querySelector('h3').textContent = l.nom;
const sous = corps.querySelector('.fz-fiche-titre p');
sous.innerHTML = l.vers ? `En cours vers le niveau <b>${l.vers}</b>` : `Niveau actuel <b>${l.niv}</b>`;
const ul = corps.querySelector('.fz-fiche-effets ul');
(l.desc ? [...l.desc.querySelectorAll('.fz-effet')] : []).forEach((e) => { const li = document.createElement('li'); li.className = 'fz-effet'; li.append(...[...e.childNodes].map((n) => n.cloneNode(true))); ul.appendChild(li); });
const req = l.desc ? [...l.desc.querySelectorAll('a.cliquable3')] : [];
if (req.length) { const li = document.createElement('li'); li.className = 'fz-fiche-requis'; li.append('Requis : '); req.forEach((a, i) => { const s = document.createElement('span'); s.className = a.classList.contains('verificationNonOK') ? 'fz-rouge' : 'fz-ok'; s.textContent = a.textContent.trim(); if (i) li.append(', '); li.append(s); }); ul.appendChild(li); }
if (!ul.children.length) corps.querySelector('.fz-fiche-effets').remove();
const pied = f.querySelector('.fz-fiche-pied');
const label = FZ_LABO ? 'Rechercher' : 'Construire';
pied.innerHTML = '<div class="fz-build-wrap"></div><p></p>';
const bw = pied.firstChild;
if (l.lien) {
const a = document.createElement('a'); a.href = l.lien.getAttribute('href') || '#';
a.className = 'fz-build-btn' + (FZ_LABO ? ' fz-research' : ''); a.textContent = `${label} · niveau ${base + 1}`;
a.addEventListener('click', (e) => { e.preventDefault(); l.lien.click(); });
if (FZ_LABO) bw.classList.add('fz-research-wrap'); bw.appendChild(a);
} else {
const s = document.createElement('span'); s.className = 'fz-build-btn fz-disabled'; s.textContent = l.raison; bw.classList.add('fz-off'); bw.appendChild(s);
}
pied.lastChild.textContent = l.vers ? 'Déjà dans la file de ' + (FZ_LABO ? 'recherche' : 'construction')
: l.att ? `Ressources réunies dans ${l.att}, ${fzQuand(fzSec(l.att))}`
: l.lien ? `Durée ${fzDuree(l.t, true)}, fin ${fzQuand(l.t)}`
: l.requisManquant ? 'Un bâtiment ou une recherche requis manque'
: l.manque || /insuffisant/i.test(l.tip) ? 'Ressources insuffisantes pour le moment' : 'Indisponible pour le moment (file pleine ?)';
const fT = FZ_LABO ? 1.7 : 1.6, doubleOk = !(!FZ_LABO && /champignonni/i.test(l.nom));
let ref = null, simu = null;
const rendre = () => {
const fac = ref === null ? 1 : Math.pow(0.9, simu - ref.niv);
const cols = [['ouv', 'Ouv.'], ['nour', 'Nourr.'], ['mat', 'Matériaux']].filter(([k]) => l[k] && (k !== 'ouv' || l[k].n));
let h = '<tr><th>Niveau</th>' + cols.map(([, t]) => `<th>${t}</th>`).join('') + '<th>Temps</th></tr>';
for (let k = 1; k <= 3; k++) {
const est = k > 1 ? '<i>≈</i>' : '', tk = l.t * Math.pow(fT, k - 1);
h += `<tr${k === 1 ? ' class="fz-prochain"' : ''}><td>${base + k}</td>` + cols.map(([c]) => `<td>${k > 1 && !doubleOk ? '?' : fzCourt(l[c].n * Math.pow(2, k - 1)) + est}</td>`).join('')
+ `<td>${fzDuree(tk)}${est}${fac !== 1 ? `<span class="fz-fiche-sim">${fzDuree(tk * fac)}</span>` : ''}</td></tr>`;
}
corps.querySelector('.fz-fiche-niv').innerHTML = h;
const v = corps.querySelector('.fz-fiche-simu-val'), res = corps.querySelector('.fz-fiche-simu-res');
corps.querySelector('.fz-fiche-moins').disabled = ref === null || simu <= ref.niv;
corps.querySelector('.fz-fiche-plus').disabled = ref === null || simu >= ref.niv + 10;
if (ref === null) { v.querySelector('b').textContent = '?'; v.querySelector('small').textContent = 'niveau inconnu'; res.textContent = ''; return; }
v.querySelector('b').textContent = 'Niv. ' + simu;
v.querySelector('small').textContent = simu === ref.niv ? 'votre niveau actuel' : simu === ref.vers ? 'à la fin de la recherche en cours' : `+${simu - ref.niv} niveau${simu - ref.niv > 1 ? 'x' : ''}`;
res.innerHTML = fac === 1 ? `<span>Niveau ${base + 1} : ${fzDuree(l.t, true)}</span><span>Touchez +</span>`
: `<span>Niveau ${base + 1} : <b>${fzDuree(l.t * fac, true)}</b></span><span>gain <b>−${fzDuree(l.t * (1 - fac))}</b></span>`;
};
corps.querySelector('.fz-fiche-moins').addEventListener('click', () => { simu--; rendre(); });
corps.querySelector('.fz-fiche-plus').addEventListener('click', () => { simu++; rendre(); });
rendre();
fzNivSimu().then((o) => { if (o && f.dataset.ligne === l.nom) { ref = o; simu = o.vers || o.niv; rendre(); } });
f.dataset.ligne = l.nom;
clearInterval(fzFicheTimer);
fzFicheTimer = setInterval(() => { const a = tr.querySelector('.fz-chantier-etiq b'), b = ph.querySelector('.fz-chantier-etiq b'); if (a && b && a.textContent !== b.textContent) b.textContent = a.textContent; }, 1000);
ficheMontrer(f);
}
function ficheFermer(parRetour) {
const f = document.getElementById('fz-fiche'), v = document.getElementById('fz-fiche-voile'); if (!f || !f.classList.contains('fz-ouvert')) return;
f.classList.remove('fz-ouvert'); if (v) v.classList.remove('fz-ouvert'); document.documentElement.classList.remove('fz-fiche-ouverte');
clearInterval(fzFicheTimer);
if (!parRetour && history.state && history.state.fzFiche) history.back();
}
const FZ_ICO_CADENAS = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const fzDec = (v, n) => (n === undefined ? String(+(+v).toFixed(2)) : (+v).toFixed(n)).replace('.', ',');
const fzNum = (t) => parseFloat(String(t || '').replace(/\s/g, '').replace(',', '.')) || 0;
function fzLireUnite(tr) {
const nom = ((tr.querySelector('td.desciption_amelioration h2') || {}).textContent || '').trim();
const type = ((tr.querySelector('input[name="typeUnite"]') || {}).value || '');
const ouv = /^ouvri/i.test(nom), pondre = tr.querySelector('td.td_icone_ponte input[type=image], .icone_ponte input[type=image]');
const tps = tr.querySelector('span[id^="cout_temps"]'), nour = tr.querySelector('span[id^="cout_nourriture"]');
const nb = tr.querySelector('span[id^="cout_nombre"]');
const init = tr.querySelector('span[id^="armee_initial"]'), armee = tr.querySelector('span[id^="cout_armee"]');
const tabs = [...tr.querySelectorAll('td.icones_unite table.tab_stat')];
const stats = (t) => t ? [t.querySelector('td.vie'), ...t.querySelectorAll('td.degat_defense')].map((x) => fzNum(x && x.textContent)) : null;
const titre = (re) => { const x = tabs[1] && [...tabs[1].querySelectorAll('tr[title]')].map((r) => r.title).join(' ').match(re); return x ? +x[1] : null; };
const desc = tr.querySelector('[id^="descriptionComplete"]');
const req = desc ? [...desc.querySelectorAll('a.cliquable3')].map((a) => ({ txt: a.textContent.trim(), ok: !a.classList.contains('verificationNonOK') })) : [];
const n = nb ? fzNum(nb.textContent) : 1;
return {
tr, nom, type, ouv, pondre, ok: !!pondre, req,
t: tps && n === 1 ? fzNum(tps.textContent) : 0, nour: nour && n === 1 ? fzNum(nour.textContent) : 0,
armee: init ? fzNum(init.textContent) : armee ? fzNum(armee.textContent) : null,
compteplus: !!init,
base: stats(tabs[0]), bonus: stats(tabs[1]),
bouclier: titre(/bouclier\D*(\d+)/i), armes: titre(/armes\D*(\d+)/i)
};
}
const fzQteTexte = (t) => {
const s = String(t).replace(/\s/g, '').replace(',', '.'), m = s.match(/^(\d+(?:\.\d+)?)([kmg]?)$/i);
return m ? String(Math.round(+m[1] * ({ k: 1e3, m: 1e6, g: 1e9 }[m[2].toLowerCase()] || 1))) : s.toLowerCase();
};
function fzCaseQte(tr, cls, apres) {
const champ = tr.querySelector('input[id^="input_cout_nombre"]'); if (!champ) return null;
const q = document.createElement('label'); q.className = cls;
q.innerHTML = '<span>Quantité</span><input type="text" autocomplete="off" enterkeyhint="done" placeholder="ex. 100K, 100000">';
const inp = q.querySelector('input'), autre = tr.querySelector('.fz-carte-qte input');
inp.value = autre ? autre.value : '';
inp.addEventListener('input', () => {
champ.value = inp.value.trim() ? fzQteTexte(inp.value) : '1';
champ.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
if (apres) apres(inp);
});
inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
return q;
}
const fzUniteT = new WeakMap();
const fzNivPages = {};
function fzNivReine() {
const o = fzNivLire(), frais = (k) => o[k] && Date.now() - o[k].t < 3600e3;
if (FZ_SANS_LECTURE) return Promise.resolve(o);
const pages = [];
if (!['couveuse', 'solarium', 'dome', 'loge'].every(frais)) pages.push('/construction.php');
if (!frais('ponte')) pages.push('/laboratoire.php');
return Promise.all(pages.map((p) => fzNivPages[p] || (fzNivPages[p] = fetch(p, { credentials: 'same-origin' }).then((r) => r.text())
.then((h) => { fzNivNoter(new DOMParser().parseFromString(h, 'text/html')); }).catch(() => null)))).then(() => fzNivLire());
}
function fzGarnisonsDe(d) {
const g = {};
d.querySelectorAll('[onclick*="remplirFormulaire"]').forEach((el) => {
const m = el.getAttribute('onclick').match(/remplirFormulaire\((\d+)\s*,\s*'(unite\d+)'\s*,\s*(\d)/); if (!m) return;
const u = g[m[2]] || (g[m[2]] = {}); u[m[3]] = (u[m[3]] || 0) + +m[1];
});
const niv = (re) => { const el = [...d.querySelectorAll('[title]')].find((x) => re.test(x.title)); const m = el && el.title.match(/niveau\s*(\d+)/i); return m ? +m[1] : null; };
return { g, dome: niv(/^d[oô]me/i), loge: niv(/^loge/i) };
}
function fzGarnisonsNoter() {
if (!/armee\.php/i.test(location.pathname)) return;
const o = fzGarnisonsDe(document); if (!document.querySelector('[onclick*="remplirFormulaire"]')) return;
try { localStorage.fzGarnisons = JSON.stringify({ ...o, t: Date.now() }); } catch (e) {   }
}
let fzGarnisons = null;
function fzLireGarnisons() {
if (FZ_SANS_LECTURE) { try { return Promise.resolve(JSON.parse(localStorage.fzGarnisons || 'null')); } catch (e) { return Promise.resolve(null); } }
if (!fzGarnisons) fzGarnisons = fetch('/Armee.php', { credentials: 'same-origin' }).then((r) => r.text())
.then((h) => fzGarnisonsDe(new DOMParser().parseFromString(h, 'text/html'))).catch(() => null);
return fzGarnisons;
}
let fzReineInit = false;
function cartesReine() {
if (!fzReineInit) { fzReineInit = true; fzViewportEcran(); }
document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
if (!tr.querySelector('.photo_unite')) return;
const u = fzLireUnite(tr), td = tr.querySelector('td.desciption_amelioration'); if (!td || !u.nom) return;
if (!fzUniteT.has(tr) && u.t) fzUniteT.set(tr, { t: u.t, nour: u.nour });
if (!tr.dataset.fzFiche) {
tr.dataset.fzFiche = '1';
tr.addEventListener('click', (e) => { if (!e.target.closest(FZ_FICHE_IGNORE) && !String(getSelection()).trim()) ficheUnite(tr); });
}
if (!FZ_MQ_CARTES.matches) return;
tr.classList.add('fz-carte', 'fz-carte-unite', u.ok ? 'fz-u-ok' : 'fz-u-verrou');
const photo = tr.querySelector('.photo_unite');
const cel = photo.parentElement;
if (!u.ok && cel && !cel.querySelector(':scope > .fz-cadenas')) { const c = document.createElement('span'); c.className = 'fz-cadenas'; c.innerHTML = FZ_ICO_CADENAS; cel.appendChild(c); }
let box = td.querySelector(':scope > .fz-carte-infos');
if (!box) { box = document.createElement('div'); box.className = 'fz-carte-infos'; td.appendChild(box); }
const r = fzUniteT.get(tr) || u; const ligne = (cls, html) => `<span class="fz-ci fz-ci-${cls}">${FZ_ICO[cls]}<span>${html}</span></span>`;
let h = '';
if (!u.ok) h += `<span class="fz-ci-req">${u.req.map((q) => `<span class="${q.ok ? 'fz-ok' : 'fz-ko'}"><i></i>${q.txt.replace(/</g, '&lt;')}</span>`).join('')}</span>`;
if (!u.ok) h += ligne('temps', `${fzDec(r.t)} s <small>/ unité</small>`) + ligne('nour', `${fzDec(r.nour)} <small>/ unité</small>`);
if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; }
const off = tr.querySelector('.fz-build-wrap.fz-off > .fz-build-btn'); if (off && !off.dataset.raison) off.dataset.raison = 'Prérequis manquants';
const bn = u.ok && tr.querySelector('td.cout_ponte span[id^="bouton_cout_nombre"]');
if (bn && !tr.querySelector('.fz-carte-qte')) { const q = fzCaseQte(tr, 'fz-carte-qte'); if (q) bn.parentElement.before(q); }
});
}
function ficheUnite(tr) {
const u = fzLireUnite(tr), f = ficheCadre(); if (!f) return;
const r = fzUniteT.get(tr) || u;
f.classList.remove('fz-fiche-labo'); f.classList.add('fz-fiche-reine');
f.dataset.ligne = u.nom; clearInterval(fzFicheTimer);
const photo = tr.querySelector('.photo_unite'), corps = f.querySelector('.fz-fiche-corps');
corps.innerHTML = `<div class="fz-fiche-photo"></div>
      <div class="fz-fiche-titre"><h3 class="${u.ouv ? 'fz-ouv' : u.ok ? 'fz-ok' : 'fz-ko'}"></h3><p></p></div>
      <div class="fz-fiche-reqs"></div><div class="fz-fiche-ponte"></div><div class="fz-fiche-stats"></div><div class="fz-fiche-armee"></div>`;
const ph = corps.querySelector('.fz-fiche-photo');
ph.style.backgroundImage = photo ? getComputedStyle(photo).backgroundImage : 'none';
if (!u.ok) ph.classList.add('fz-verrou');
const badge = photo && photo.querySelector('.fz-army-badge'); if (badge) ph.appendChild(badge.cloneNode(true));
if (!u.ok) { const c = document.createElement('span'); c.className = 'fz-cadenas'; c.innerHTML = FZ_ICO_CADENAS; ph.appendChild(c); }
corps.querySelector('h3').textContent = u.nom;
corps.querySelector('.fz-fiche-titre p').textContent = `${u.ok ? 'Débloquée' : 'Verrouillée : prérequis manquants'} · ${fzDec(r.t)} s et ${fzDec(r.nour)} nourriture par unité`;
if (u.req.length) corps.querySelector('.fz-fiche-reqs').outerHTML = `<div class="fz-fiche-sec"><h4>Prérequis</h4><div class="fz-fiche-req">${u.req.map((q) =>
`<span class="${q.ok ? 'fz-ok' : 'fz-ko'}"><i></i>${q.txt.replace(/</g, '&lt;')} · ${q.ok ? 'atteint' : 'à atteindre'}</span>`).join('')}</div></div>`;
const debloq = [...document.querySelectorAll('#centre tr.ligneAmelioration')].map((x) => { const z = x === tr ? u : fzLireUnite(x), m = fzUniteT.get(x); if (m) z.nour = m.nour; return z; }).filter((x) => x.ok && x.bonus && x.nour);
const rendre = (niv, garn) => {
const tdp = ['couveuse', 'solarium', 'ponte'].every((k) => niv[k]) ? niv.couveuse.niv + niv.solarium.niv + niv.ponte.niv : null;
let t = r.t;
if (tdp !== null && t) {
const c = Math.pow(0.9, tdp), b = Math.round(t / c / 10) * 10;
if (b && Math.abs(b * c - t) <= 0.006) t = b * c;
}
let h = '<div class="fz-fiche-sec"><h4>Ponte sur 24 h</h4><table class="fz-fiche-niv"><tr><th>Temps de ponte</th><th>Unités</th><th>Nourriture</th></tr>';
for (let k = 0; k <= 2; k++) {
const n = t ? Math.floor(86400 / (t * Math.pow(0.9, k))) : 0;
h += `<tr${k ? '' : ' class="fz-prochain"'}><td>TDP${k ? '+' + k : ''}${tdp !== null ? ` <small>(${tdp + k})</small>` : ''}</td><td${k ? ' class="fz-plus"' : ''}>${fzNb(n)}</td><td>${fzCourt(n * r.nour)}</td></tr>`;
}
h += `</table><p class="fz-fiche-note">${tdp !== null ? `TDP = Couveuse ${niv.couveuse.niv} + Solarium ${niv.solarium.niv} + Technique de ponte ${niv.ponte.niv} = ${tdp}.` : 'TDP = Couveuse + Solarium + Technique de ponte (niveaux en cours de lecture).'}
        Chaque niveau de plus : −10 % de temps par unité.</p></div>`;
corps.querySelector('.fz-fiche-ponte').innerHTML = h;
const dome = (garn && garn.dome) || (niv.dome && niv.dome.niv) || null, loge = (garn && garn.loge) || (niv.loge && niv.loge.niv) || null;
if (u.base && u.bonus) {
const [bv, ba, bd] = u.base, [xv, xa, xd] = u.bonus, bcl = u.bouclier !== null ? u.bouclier : Math.round((xv / bv - 1) * 10);
const lieu = (p) => [bv * (1 + p), bv * (1 + 0.1 * bcl + p)];
const lignes = [['Vie', bv, xv]];
if (dome !== null) lignes.push([`Vie en Dôme <small>(Niv. ${dome})</small>`, ...lieu(0.10 + 0.05 * dome)]);
if (loge !== null) lignes.push([`Vie en Loge <small>(Niv. ${loge})</small>`, ...lieu(0.30 + 0.15 * loge)]);
lignes.push(['Attaque', ba, xa], ['Défense', bd, xd]);
h = `<div class="fz-fiche-sec"><h4>Statistiques par unité</h4><table class="fz-fiche-niv fz-fiche-st"><tr><th></th><th>Sans bonus</th><th>Avec bonus</th></tr>
          ${lignes.map(([l, a, b], i) => `<tr${i && i < lignes.length - 2 ? ' class="fz-st-lieu"' : ''}><td>${l}</td><td>${fzDec(a, a % 1 ? 1 : 0)}</td><td class="fz-plus">${fzDec(b, b % 1 ? 1 : 0)}</td></tr>`).join('')}</table>
          <p class="fz-fiche-note">Avec bonus : Bouclier thoracique ${bcl} (vie)${u.armes !== null ? `, Armes ${u.armes} (attaque, défense)` : ''}.${dome !== null || loge !== null ? ` Au Dôme et en Loge, la vie gagne aussi ${[dome !== null ? `+${10 + 5 * dome} % (Dôme)` : '', loge !== null ? `+${30 + 15 * loge} % (Loge)` : ''].filter(Boolean).join(' et ')}.` : ''}</p>`;
if (u.ok && debloq.length > 1) {
const rang = (k) => 1 + [...debloq].sort((p, q) => q.bonus[k] / q.nour - p.bonus[k] / p.nour).findIndex((z) => z.nom === u.nom);
h += `<div class="fz-fiche-rang"><span>Vie par nourriture : <b>${fzDec(xv / r.nour, 2)}</b> (${rang(0)}<sup>e</sup>/${debloq.length})</span><span>Attaque par nourriture : <b>${fzDec(xa / r.nour, 2)}</b> (${rang(1)}<sup>e</sup>/${debloq.length})</span></div>`;
}
corps.querySelector('.fz-fiche-stats').innerHTML = h + '</div>';
}
const g = (garn && garn.g && garn.g[u.type]) || null;
const somme = g ? (g[1] || 0) + (g[2] || 0) + (g[3] || 0) : 0;
const total = u.compteplus ? u.armee : garn ? somme : null;
h = `<div class="fz-fiche-sec"><h4>${u.compteplus ? 'Armée totale (Compte +)' : 'Armée'}</h4>
        <div class="fz-fiche-gros"><b>${total === null ? '…' : fzNb(total)}</b><span>unité${total > 1 ? 's' : ''}${u.compteplus ? ' au total' : ''}</span></div>`;
if (!u.ouv && garn) {
const tuile = (cls, l, v) => `<div class="fz-${cls}"><small>${l}</small>${fzNb(v)}</div>`;
const hors = u.compteplus ? Math.max(0, u.armee - somme) : 0;
h += `<div class="fz-fiche-repart${u.compteplus ? ' fz-4' : ''}">${tuile('tdc', 'TdC', (g && g[1]) || 0)}${tuile('dome', 'Dôme', (g && g[2]) || 0)}${tuile('loge', 'Loge', (g && g[3]) || 0)}${u.compteplus ? tuile('ailleurs', 'Ailleurs', hors) : ''}</div>`;
}
if (!u.ouv && total && u.bonus) h += `<div class="fz-fiche-puiss"><div><small>Vie totale</small><b>${fzCourt(total * u.bonus[0])}</b></div><div><small>Attaque</small><b>${fzCourt(total * u.bonus[1])}</b></div><div><small>Défense</small><b>${fzCourt(total * u.bonus[2])}</b></div></div>`;
corps.querySelector('.fz-fiche-armee').innerHTML = h + '</div>';
};
rendre(fzNivLire(), null);
Promise.all([fzNivReine(), u.ouv ? null : fzLireGarnisons()]).then(([niv, garn]) => { if (f.dataset.ligne === u.nom) rendre(niv || {}, garn); });
const pied = f.querySelector('.fz-fiche-pied');
pied.innerHTML = '<div class="fz-build-wrap fz-ponte-wrap"></div><p></p>';
const bw = pied.firstChild, info = pied.lastChild;
const majInfo = () => {
const du = tr.querySelector('span[id^="cout_temps"]'), no = tr.querySelector('span[id^="cout_nourriture"]'), de = tr.querySelector('span[id^="texte_destination"]');
info.textContent = u.ok ? `Durée ${(du ? du.textContent : '').trim()} · nourriture ${(no ? no.textContent : '').trim()}${de ? ' · vers ' + de.textContent.trim() : ''}` : 'Débloquez les prérequis pour pondre cette unité';
};
if (u.pondre) {
const a = document.createElement('a'); a.href = '#'; a.className = 'fz-build-btn fz-ponte'; a.textContent = 'Pondre';
a.addEventListener('click', (e) => { e.preventDefault(); u.pondre.click(); });
bw.appendChild(a);
const q = fzCaseQte(tr, 'fz-fiche-qte', (inp) => { majInfo(); const c = tr.querySelector('.fz-carte-qte input'); if (c) c.value = inp.value; });
if (q) bw.after(q);
} else {
const s = document.createElement('span'); s.className = 'fz-build-btn fz-disabled'; s.textContent = 'Prérequis manquants'; bw.classList.add('fz-off'); bw.appendChild(s);
}
majInfo(); fzFicheTimer = setInterval(majInfo, 1000);
ficheMontrer(f);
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
const ARR_LIGNE = /^(?:(~)?\s*(\d{1,2}):(\d{2})\s*·\s*)?(.*\S)\s*:\s*(?:([+\-−])\s*([\d\s\u00a0\u202f]*\d)|\?)\s*(?:→\s*([\d\s\u00a0\u202f]*\d))?\s*$/;
const arrNombre = s => +String(s).replace(/[^\d]/g, '');
const arrFormat = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const arrHeure = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
function arrTrajet(tr) {
if (tr.dataset.fmzSec && isFinite(+tr.dataset.fmzSec)) return +tr.dataset.fmzSec / 60;
const td = tr.querySelector('td[data-fmz-trip]') || tr.cells[10];
if (!td) return null;
let min = 0, vu = false;
td.textContent.replace(/(\d+)\s*(j|h|min|m|s)(?![a-z])/g, (x, v, u) => { vu = true; min += +v * (u === 'j' ? 1440 : u === 'h' ? 60 : u === 's' ? 1 / 60 : 1); });
return vu ? min : null;
}
function arrCase(tr, cls) {
let td = tr.querySelector('td.' + cls);
if (!td) { td = document.createElement('td'); td.className = 'fz-arr-col ' + cls; }
return td;
}
const arrEsc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const arrPseudo = q => { if (/chasse/i.test(q)) return 'Chasse'; const m = /(?:reçu de|envoyé à|envoyée à|de|à|par)\s+([^\s[\]]+)/i.exec(q); return m ? m[1] : q; };
function arrRemplir(td, valeur, ref, mvts, detail) {
const sens = valeur > ref ? 'up' : valeur < ref ? 'down' : '';
const html = valeur == null ? '<span class="fz-arr-val">–</span>' : `<span class="fz-arr-val ${sens}">${arrFormat(valeur)}</span>`;
if (td.innerHTML !== html) td.innerHTML = html;
const groupes = [];
mvts.forEach(m => {
const g = groupes[groupes.length - 1];
if (g && g.hh === m.hh && g.signe === m.signe && g.delta === m.delta && g.quoi === m.quoi) { g.n++; g.apres = m.apres; } else groupes.push({ ...m, n: 1 });
});
td._fzArr = detail && { ...detail, groupes };
td.classList.toggle('fz-arr-clic', !!detail);
const titre = detail ? 'Cliquer pour le détail' : '';
if (td.title !== titre) td.title = titre;
if (!td.dataset.fzArrClic) { td.dataset.fzArrClic = '1'; td.addEventListener('click', arrPopup); }
}
function arrFermer() { const p = document.getElementById('fz-arr-pop'); if (p) p.remove(); }
function arrPopup(ev) {
const td = ev.currentTarget, d = td._fzArr, old = document.getElementById('fz-arr-pop');
ev.stopPropagation();
if (old) { const meme = old._td === td; old.remove(); if (meme) return; }
if (!d) return;
const pop = document.createElement('div');
pop.id = 'fz-arr-pop'; pop._td = td;
const ligne = (g, txt) => { const r = document.createElement('div'); r.className = 'fz-arr-l'; r.innerHTML = txt; return r; };
pop.append(ligne(null, `<b class="fz-arr-t">${d.titre}</b>`));
if (d.arrivee) pop.append(ligne(null, `<span class="fz-arr-h">Arrivée</span> ${d.arrivee} <span class="fz-arr-r">(trajet ${d.trajet})</span>`));
pop.append(ligne(null, `<span class="fz-arr-h">${d.depart}</span> <span class="fz-arr-r">${arrFormat(d.ref)}</span>`));
d.groupes.forEach(g => {
const r = ligne(g, `<b>${g.hh}</b> <span class="${g.signe > 0 ? 'up' : g.signe < 0 ? 'down' : ''}">${g.delta == null ? '?' : (g.signe > 0 ? '+' : '−') + arrFormat(g.delta)}</span>${g.n > 1 ? ` <i>×${g.n}</i>` : ''} <span class="fz-arr-p">${arrEsc(arrPseudo(g.quoi))}</span><span class="fz-arr-r">→ ${arrFormat(g.apres)}</span>`);
r.title = g.quoi; pop.append(r);
});
if (!d.groupes.length) pop.append(ligne(null, '<span class="fz-arr-r">Aucun mouvement</span>'));
pop.append(ligne(null, `<span class="fz-arr-h">${d.fin}</span> <b>${arrFormat(d.valeur)}</b>`));
pop.lastChild.classList.add('fz-arr-tot');
document.body.append(pop);
const r = td.getBoundingClientRect();
pop.style.left = Math.max(4, Math.min(r.left + scrollX + r.width / 2 - pop.offsetWidth / 2, document.documentElement.clientWidth + scrollX - pop.offsetWidth - 4)) + 'px';
pop.style.top = (r.bottom + scrollY + 4) + 'px';
if (!arrPopup.ecoute) {
arrPopup.ecoute = true;
document.addEventListener('click', e => { const p = document.getElementById('fz-arr-pop'); if (p && !p.contains(e.target)) p.remove(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') arrFermer(); });
}
}
function splitTdcArrivee() {
const t = document.getElementById('tabMembresAlliance');
if (!t || !t.querySelector('td.fmz-mem-arr, td[data-fmz-trip]')) return;
const head = t.rows[0];
if (head && !head.querySelector('th.fz-arr-av')) {
const src = [...head.cells].find(c => /arriv/i.test(c.textContent) && !c.classList.contains('fz-arr-col'));
if (!src) return;
const av = document.createElement('th'), ap = document.createElement('th');
av.className = 'fz-arr-col fz-arr-av'; av.innerHTML = 'Avant<span class="fz-arr-long"><br>mon arrivée</span>';
ap.className = 'fz-arr-col fz-arr-ap'; ap.innerHTML = 'Après<span class="fz-arr-long"><br>mon arrivée</span>';
av.title = ap.title = 'Mouvements de terrain avant / après l’arrivée d’une attaque lancée maintenant (heure actuelle + temps de trajet)';
src.classList.add('fz-arr-src'); src.after(av, ap);
}
const now = new Date();
[...t.rows].forEach(tr => {
let src = tr.querySelector('td.fmz-mem-arr');
if (!src && head && head.querySelector('th.fz-arr-src') && tr.cells.length > 10 && tr.querySelector('td[data-fmz-trip]'))
src = [...tr.cells].filter(c => !c.classList.contains('fz-arr-col')).pop();
if (!src || src.tagName !== 'TD') return;
src.classList.add('fz-arr-src');
const av = arrCase(tr, 'fz-arr-av'), ap = arrCase(tr, 'fz-arr-ap');
if (src.nextElementSibling !== av) src.after(av);
if (av.nextElementSibling !== ap) av.after(ap);
const lignes = (src.getAttribute('title') || '').split('\n');
let actuel = null;
const mvts = [];
lignes.forEach(l => {
const a = /TDC actuel\s*:\s*([\d\s  ]+)/i.exec(l);
if (a) { actuel = arrNombre(a[1]); return; }
if (/^TDC à l/i.test(l.trim())) return;
const m = ARR_LIGNE.exec(l.trim());
if (!m) return;
let d = null, hh = '–';
if (m[2]) {
d = new Date(now); d.setHours(+m[2], +m[3], 0, 0);
if (d < now - 30 * 60000) d.setDate(d.getDate() + 1);
hh = (m[1] ? '~' : '') + m[2].padStart(2, '0') + ':' + m[3];
}
mvts.push({ d, hh, quoi: m[4], signe: m[5] === '+' ? 1 : m[5] ? -1 : 0, delta: m[6] ? arrNombre(m[6]) : null, apres: m[7] ? arrNombre(m[7]) : null, ligne: l.trim() });
});
if (actuel == null) actuel = arrNombre(src.textContent) || null;
let cumul = actuel || 0;
mvts.forEach(m => { cumul = m.apres != null ? m.apres : cumul + m.signe * (m.delta || 0); m.apres = cumul; });
const trajet = arrTrajet(tr);
const fusion = trajet == null;
if (av.colSpan !== (fusion ? 2 : 1)) av.colSpan = fusion ? 2 : 1;
ap.classList.toggle('fz-arr-fus', fusion);
if (fusion) {
const fin = mvts.length ? mvts[mvts.length - 1].apres : actuel;
arrRemplir(av, fin, actuel, mvts, mvts.length ? { titre: 'Toutes les évolutions', arrivee: null, depart: 'TDC actuel', ref: actuel, fin: 'TDC final', valeur: fin } : null);
return;
}
const arrivee = new Date(now.getTime() + trajet * 60000);
const avant = mvts.filter(m => !m.d || m.d <= arrivee), apres = mvts.filter(m => m.d && m.d > arrivee);
let c = actuel || 0;
const cumuler = l => l.forEach(m => { c = m.delta == null ? (m.apres ?? c) : Math.max(0, c + m.signe * m.delta); m.apres = c; });
cumuler(avant);
const tdcArrivee = c;
cumuler(apres);
const tdcFin = c;
const base = { arrivee: arrHeure(arrivee), trajet: Math.floor(trajet / 60) + 'h' + String(Math.round(trajet % 60)).padStart(2, '0') };
arrRemplir(av, tdcArrivee, actuel, avant, { ...base, titre: 'Avant mon arrivée', depart: 'TDC actuel', ref: actuel, fin: 'TDC à mon arrivée', valeur: tdcArrivee });
arrRemplir(ap, apres.length ? tdcFin : null, tdcArrivee, apres,
apres.length ? { ...base, titre: 'Après mon arrivée', depart: 'TDC à mon arrivée', ref: tdcArrivee, fin: 'TDC final', valeur: tdcFin } : null);
});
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
function fzsConvoi(u, niv) {
const e = document.querySelector('#boite_info_tdc .texte_ligne_boite_info') || document.getElementById('boite_info_tdc');
const m = e && e.textContent.replace(/[\s\u00a0.]/g, '').match(/\d+/);
let tot = u.armee;
if (tot === null) {
const l = [...document.querySelectorAll('#tableau_boite_info .ligne_boite_info, #tableau_boite_info td')].find((x) => /ouvri/i.test(x.innerHTML));
const n = l && l.textContent.replace(/[\s\u00a0.]/g, '').match(/\d+/); tot = n ? +n[0] : null;
}
return { tot, tdc: m ? +m[0] : null, bonus: niv.pucerons ? niv.pucerons.niv : null };
}
const fzsOuvrir = (url, nom) => `<a class="fzs-ouvrir" href="${url}" title="Les chiffres sont relevés quand tu ouvres la page ${nom}">Ouvrir ${nom}</a>`;
function fzsPanneauHtml(tr, niv, garn) {
const u = fzLireUnite(tr), r = fzUniteT.get(tr) || { t: u.t, nour: u.nour };
const g = (garn && garn.g && garn.g[u.type]) || null;
const somme = g ? (g[1] || 0) + (g[2] || 0) + (g[3] || 0) : 0;
const total = u.compteplus ? u.armee : garn ? somme : null;
let tete = `<b class="fzs-titre">${u.compteplus ? 'Armée totale' : 'Armée'}</b><div class="fzs-ligne">
      ${u.compteplus && tr.querySelector('span[id^="cout_armee"]') ? '<div class="fzs-total fzs-cplus"></div>' : `<div class="fzs-total">${total === null ? fzsOuvrir('/Armee.php', 'Armée') : fzNb(total)}</div>`}`;
tete += '</div>';
let h;
if (!u.ouv) {
const v = (i) => total && u.bonus ? fzCourt(total * u.bonus[i]) : '…';
const rep = [['TdC', 'tdc', 1], ['Dôme', 'dome', 2], ['Loge', 'loge', 3]];
let c1 = '<table class="fzs-f1">', c2 = '';
[['Vie', 0], ['Attaque', 1], ['Défense', 2]].forEach(([nom, i], k) => {
c1 += `<tr><td>${nom}</td><td>${v(i)}</td></tr>`;
if (garn) c2 += `<tr><td class="fzs-${rep[k][1]}">${rep[k][0]}</td><td>${fzNb((g && g[rep[k][2]]) || 0)}</td></tr>`;
});
c2 = garn ? `<table class="fzs-f2">${c2}</table>` : `<div class="fzs-f2 fzs-sans">${fzsOuvrir('/Armee.php', 'Armée')}<br>pour la répartition</div>`;
h = `<div class="fzs-bloc fzs-gauche fzs-forces">${c1}</table>${c2}</div>`;
} else {
h = '<div class="fzs-bloc fzs-gauche fzs-livraison"><b class="fzs-titre">Livraisons</b>';
const conv = fzsConvoi(u, niv);
if (conv.tot !== null && conv.tdc !== null && conv.bonus !== null) {
const cap = 10 * (1 + 0.05 * conv.bonus), dispo = Math.max(0, conv.tot - Math.min(conv.tot, conv.tdc));
h += `<table><tr><td>Sans découvrir le TdC</td><td>${fzNb(Math.floor(dispo * cap))}</td></tr>
          <tr><td>Avec 100 % des ouvrières</td><td>${fzNb(Math.floor(conv.tot * cap))}</td></tr></table>
          <small title="${fzNb(conv.tot)} ouvrières, dont ${fzNb(Math.min(conv.tot, conv.tdc))} sur le terrain de chasse · Étable à pucerons niveau ${conv.bonus}">${fzNb(dispo)} libres · ${cap.toLocaleString('fr-FR')} par ouvrière</small>`;
} else if (conv.bonus === null) h += fzsOuvrir('/construction.php', 'Construction');
else h += '…';
h += '</div>';
}
const tdp = ['couveuse', 'solarium', 'ponte'].every((k) => niv[k]) ? niv.couveuse.niv + niv.solarium.niv + niv.ponte.niv : null;
let t = r.t;
if (tdp !== null && t) {
const c = Math.pow(0.9, tdp), b = Math.round(t / c / 10) * 10;
if (b && Math.abs(b * c - t) <= 0.006) t = b * c;
}
if (t) {
h += `<div class="fzs-bloc fzs-ponte"><b class="fzs-titre">Ponte sur 24 h</b><table><tr><th></th><th>Unités</th><th>Nourriture</th></tr>`;
for (let k = 0; k <= 2; k++) {
const n = Math.floor(86400 / (t * Math.pow(0.9, k)));
h += `<tr${k ? '' : ' class="fzs-actuel"'}><td>TDP${k ? ' +' + k : ''}${tdp !== null ? ` <small>(${tdp + k})</small>` : ''}</td><td>${fzNb(n)}</td><td>${fzCourt(n * r.nour)}</td></tr>`;
}
h += '</table></div>';
}
return [tete, h];
}
function fzsBadgesFile() {
const file = document.querySelector('#centre > h4 + table.tableau_leger'), n = {};
if (file) [...file.rows].slice(1).forEach((tr) => {
const m = ((tr.cells[0] || {}).textContent || '').replace(/[\s\u00a0]+/g, ' ').trim().match(/^([\d ]+)\s+(\D.*)$/); if (!m) return;
const k = fzsNomCle(m[2]); n[k] = (n[k] || 0) + (+m[1].replace(/\D/g, '') || 0);
});
document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
const h = tr.querySelector('h2'), b = tr.querySelector('.photo_unite .fz-army-badge'); if (!h || !b) return;
const q = n[fzsNomCle(h.textContent)] || 0, v = q ? '+' + fmtKMGT(q) : '';
if ((b.dataset.fzsFile || '') !== v) { if (v) b.dataset.fzsFile = v; else delete b.dataset.fzsFile; }
});
}
function fzsAligner() {
const t = document.querySelector('#centre table:has(> tbody > tr.ligneAmelioration .fzs-infos)'); if (!t) return;
for (const [sel, v] of [['.fzs-forces > .fzs-f1', '--fzs-f1'], ['.fzs-forces > .fzs-f2', '--fzs-f2'], ['.fzs-infos > .fzs-gauche', '--fzs-l'], ['.fzs-infos > .fzs-ponte', '--fzs-r']]) {
const w = Math.ceil(Math.max(0, ...[...t.querySelectorAll(sel)].map((e) => e.getBoundingClientRect().width)));
if (w && t.style.getPropertyValue(v) !== w + 'px') t.style.setProperty(v, w + 'px');
}
}
let fzsPanneauxDonnees = null;
function reinePanneaux() {
if (FZ_MQ_CARTES.matches) return;
const lignes = [...document.querySelectorAll('#centre tr.ligneAmelioration')].filter((tr) => tr.querySelector('.photo_unite'));
const [niv, garn] = fzsPanneauxDonnees || [fzNivLire(), null];
lignes.forEach((tr) => {
const td = tr.querySelector('td.desciption_amelioration'), h2 = td && td.querySelector('h2'); if (!h2) return;
let tete = td.querySelector(':scope > .fzs-tete');
if (!tete) { tete = document.createElement('div'); tete.className = 'fzs-tete'; h2.before(tete); }
let box = td.querySelector(':scope > .fzs-infos');
if (!box) {
box = document.createElement('div'); box.className = 'fzs-infos';
const ref = td.querySelector(':scope > input[id^="input_cout_armee"]') || td.querySelector(':scope > span[id^="cout_armee"]') || h2;
ref.after(box);
}
const [ht, hb] = fzsPanneauHtml(tr, niv || {}, garn);
if (tete.dataset.html !== ht) {
tete.querySelectorAll('.fzs-cplus > *').forEach((el) => tete.after(el));
tete.innerHTML = ht; tete.dataset.html = ht;
}
if (box.dataset.html !== hb) { box.innerHTML = hb; box.dataset.html = hb; }
const cplus = tete.querySelector('.fzs-cplus');
if (cplus) td.querySelectorAll('span[id^="cout_armee"], input[id^="input_cout_armee"]').forEach((el) => { if (el.parentElement !== cplus) cplus.appendChild(el); });
});
fzsAligner();
if (!fzsPanneauxDonnees && lignes.length) {
fzsPanneauxDonnees = [fzNivLire(), null];
Promise.all([fzNivReine(), fzLireGarnisons()]).then(([n, g]) => { fzsPanneauxDonnees = [n || {}, g]; reinePanneaux(); });
}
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
let fzsCapP = null, fzsCap = null;
function fzsCapacitesNoter() {
if (!/construction\.php/i.test(location.pathname)) return;
const c = { t: Date.now() };
document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
const nom = ((tr.querySelector('h2') || {}).textContent || '').trim(), k = /^entrep.t de nourriture/i.test(nom) ? 'nourriture' : /^entrep.t de mat/i.test(nom) ? 'materiaux' : null;
const m = k && tr.textContent.replace(/\s+/g, ' ').match(/capacit[ée] actuelle\s*:\s*([\d\s\u00a0.]+)/i);
if (m) c[k] = +m[1].replace(/\D/g, '');
});
if (c.nourriture || c.materiaux) { try { localStorage.fzsCapacites = JSON.stringify(c); } catch (e) {   } }
}
function fzsLireCapacites() {
if (fzsCapP) return fzsCapP;
try { fzsCap = JSON.parse(localStorage.fzsCapacites || 'null'); } catch (e) { fzsCap = null; }
return (fzsCapP = Promise.resolve(fzsCap));
}
function fzsSoldeJour() {
const n = (id) => { const e = document.getElementById(id); return e ? +String(e.value || e.getAttribute('value') || '').replace(/\D/g, '') || 0 : 0; };
const r = { nourriture: n('RecolteNourriture') * 48, materiaux: n('RecolteMateriaux') * 48 };
const par = document.getElementById('nbNourriture') && document.getElementById('nbNourriture').closest('p');
if (par) {
let last = null, champi = 0;
for (const x of par.childNodes) {
if (x.nodeType === 1 && x.tagName === 'STRONG') last = x;
else if (x.nodeType === 3 && last && !last.id && /champignonni/i.test(x.textContent)) champi = +last.textContent.replace(/\D/g, '') || 0;
}
const m = par.textContent.replace(/\s+/g, ' ').match(/consomme\s+([\d\s\u00a0.]+)/i);
r.nourriture += champi - (m ? +m[1].replace(/\D/g, '') : 0);
}
return r;
}
function fzsPleinCalcule(k, stockTxt) {
if (!fzsCap || !fzsCap[k]) return null;
const stock = +String(stockTxt).replace(/\D/g, ''), cap = fzsCap[k], jour = fzsSoldeJour()[k];
if (stock >= cap) return '<b class="fzs-plein">Plein !</b>';
if (!(jour > 0)) return '—<small>ne se remplit pas</small>';
const sec = (cap - stock) / jour * 86400, j = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), mn = Math.floor(sec % 3600 / 60);
const fin = new Date(Date.now() + sec * 1000);
const le = `le ${fin.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })} à ${String(fin.getHours()).padStart(2, '0')}h${String(fin.getMinutes()).padStart(2, '0')}`;
return `${j ? j + ' j ' : ''}${j || h ? h + ' h ' : ''}${j ? '' : mn + ' min'}<small>${le}</small>`;
}
function ressourcesTableau() {
const box = document.getElementById('boite_ouvriere') || document.getElementById('centre'); if (!box) return;
const strong = document.getElementById('zonePourcentageTdcUtil') || [...box.querySelectorAll('strong')].find((s) => /du terrain est exploit/i.test(s.textContent));
const p = strong && strong.closest('p'); if (!p) return;
const txtP = p.textContent.replace(/\s+/g, ' ');
const mPct = (strong.textContent + ' ' + txtP).match(/(\d+(?:[.,]\d+)?)\s*%/);
const pctT = mPct ? Math.max(0, Math.min(100, parseFloat(mPct[1].replace(',', '.')))) : null;
const mOuv = txtP.match(/([\d][\d\s.]*)\s*ouvri[eè]res? travaillent sur\s*([\d][\d\s.]*)\s*cm/i);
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
if (m) return `${m[1].trim()}<small>${m[2].trim()}</small>`;
if (new RegExp('entrep.t de ' + re + ' est plein', 'i').test(txtB)) return '<b class="fzs-plein">Plein !</b>';
const k = /nourr/.test(re) ? 'nourriture' : 'materiaux';
return fzsPleinCalcule(k, stock(k)) || (fzsCapP ? '…' : '—');
};
fzsLireCapacites().then((c) => { if (c && !ressourcesTableau.relu) { ressourcesTableau.relu = true; ressourcesTableau(); } });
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
const cache = document.createElement('span'); cache.className = 'fzs-cache';
let n = p.firstChild; while (n && n.nodeName !== 'BR') { const s = n.nextSibling; cache.appendChild(n); n = s; }
if (n) n.remove();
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
const fzsNomCle = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').replace(/s\b/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
let fzsStatsP = null;
function fzsStatsUnitesNoter() {
if (!/reine\.php/i.test(location.pathname)) return;
const c = { t: Date.now(), u: {} };
document.querySelectorAll('#centre tr.ligneAmelioration').forEach((tr) => {
if (!tr.querySelector('.photo_unite')) return;
const u = fzLireUnite(tr), s = u.bonus || u.base; if (!u.nom || !s) return;
c.u[fzsNomCle(u.nom)] = { nom: u.nom, s, bonus: !!u.bonus };
});
if (Object.keys(c.u).length) { try { localStorage.fzsStatsUnites = JSON.stringify(c); } catch (e) {   } }
}
function fzsLireStatsUnites() {
if (fzsStatsP) return fzsStatsP;
let c = null; try { c = JSON.parse(localStorage.fzsStatsUnites || 'null'); } catch (e) {   }
return (fzsStatsP = Promise.resolve(c));
}
const fzsFmt = (n) => n < 1e6 ? fzNb(n) : fzCourt(n);
let fzsStats = null;
function attaqueStatistiques() {
const t = document.getElementById('tabChoixArmee'); if (!t) return;
if (!fzsStats) { fzsLireStatsUnites().then((c) => { fzsStats = c || { u: {} }; attaqueStatistiques(); }); fzsStats = { attente: true, u: {} }; }
const lignes = [];
[...t.rows].slice(1).forEach((tr) => {
const inp = tr.querySelector('input[type="text"], input[type="tel"], input:not([type])'); if (!inp || !tr.cells[0]) return;
const n = fzNum(inp.value); if (!(n > 0)) return;
const nom = tr.cells[0].textContent.replace(/\s+/g, ' ').trim(), st = fzsStats.u[fzsNomCle(nom)];
lignes.push({ nom, n, s: st ? st.s : null, coul: tr.cells[0].style.color || '' });
});
let box = document.getElementById('fzs-stats-attaque');
if (!box) { box = document.createElement('table'); box.id = 'fzs-stats-attaque'; t.after(box); }
const tot = [0, 0, 0]; let inconnu = false;
let h = `<caption>Statistiques de l'attaque</caption><thead><tr><th>Unités</th><th>Nombre</th><th>Vie</th><th>Dégâts en attaque</th><th>Dégâts en défense</th></tr></thead><tbody>`;
if (!lignes.length) h += '<tr><td colspan="5" class="fzs-vide">Aucune unité sélectionnée</td></tr>';
lignes.forEach((l) => {
const v = l.s ? l.s.map((x, i) => { const r = x * l.n; tot[i] += r; return fzsFmt(r); }) : [fzsStats.attente ? '…' : '?', '', ''];
if (!l.s && !fzsStats.attente) inconnu = true;
h += `<tr><td class="fzs-nom fz-unit"${l.coul ? ` style="color:${l.coul}"` : ''}>${l.nom}</td><td>${fzNb(l.n)}</td><td>${v[0]}</td><td>${v[1]}</td><td>${v[2]}</td></tr>`;
});
h += '</tbody>';
if (lignes.length) h += `<tfoot><tr><th>Total</th><td>${fzNb(lignes.reduce((a, l) => a + l.n, 0))}</td><td>${fzsFmt(tot[0])}</td><td>${fzsFmt(tot[1])}</td><td>${fzsFmt(tot[2])}</td></tr>${inconnu ? '<tr><td colspan="5" class="fzs-vide">? : statistiques introuvables sur la page Reine, unité non comptée</td></tr>' : ''}</tfoot>`;
if (box.dataset.html !== h) { box.innerHTML = h; box.dataset.html = h; }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
