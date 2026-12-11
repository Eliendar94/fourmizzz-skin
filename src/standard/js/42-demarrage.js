  // ---------- Démarrage (variante standard, v1.89) ----------
  // Même ordre que src/js/42-demarrage.js, sans les transformations propres au thème Futuriste (panneau 🎨, icônes,
  // bannières, paysage, forum et chat sur fond sombre, jauges métal, mégastructure, compatibilité shadow DOM, voile).
  // Garder les deux fichiers alignés quand une fonctionnalité d'ergonomie est ajoutée.
  const onReady = () => {
    // v2.18 (CGU) : rien n'est lu en arrière-plan ; les chiffres utiles ailleurs sont relevés sur les pages que le joueur ouvre
    fzGarnisonsNoter(); fzsConvoiNoter(); fzsCapacitesNoter(); fzsStatsUnitesNoter(); diploNoter(); // Armée, Convois, Construction, Reine, profil / Diplomatie
    enhanceBuildButtons(); enhanceConvoyButton();
    if (/commerce\.php/i.test(location.pathname)) { convoyInfo(); setInterval(convoyInfo, 3000); }
    enhanceSimButtons(); enhanceHarvestButton(); enhanceCollectiveSend();
    if (document.getElementById('formulaireChoixArmee')) { enhanceAttackButtons(); setInterval(enhanceAttackButtons, 1000); }
    if (document.querySelector('#centre .boite_membre')) colorTravelTime();
    markCancelLinks(); setInterval(markCancelLinks, 2000); // certaines listes changent sans recharger la page
    if (document.querySelector('#centre > h4 + table.tableau_leger')) { formatPonteTimes(); setInterval(formatPonteTimes, 1000); }
    mobileLeftBoxesButton(); // bouton des boîtes de gauche, petit écran seulement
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
    if (document.querySelector('#centre .photo_unite')) { reinePanneaux(); setInterval(reinePanneaux, 1500); } // encarts Armée / Ponte sur 24 h (ordinateur)
    if (document.getElementById('tabChoixArmee')) { attaqueStatistiques(); setInterval(attaqueStatistiques, 700); } // v2.11 : panneau Statistiques de l'attaque
    ressourcesTableau(); setTimeout(ressourcesTableau, 1500); setInterval(ressourcesTableau, 2000); // v2.04 : tableau Remplissage à la place des anneaux
    if (document.getElementById('nbNourriture')) { productionTable(); setInterval(productionTable, 1000); }
    moveReturnTimer();
    markArmyHead(); colorArmyUnits();
    if (/alliance/i.test(location.pathname)) { fixMembers(); setInterval(fixMembers, 1000); }
    if (document.getElementById('messagerie')) { suivreDossierMessagerie(); tagMessages(); setInterval(tagMessages, 1500); colorCombatReports(); new MutationObserver(colorCombatReports).observe(document.getElementById('messagerie'), { childList: true, subtree: true }); messagerieOutils(); } // v2.14 : copie des rapports, réglages
    simulateurCombat(); // rapport du simulateur de combat (Compte +)
    couleursLisibles(); couleursLisiblesSuivre(); // couleurs claires posées en ligne, ramenées à une teinte lisible sur le beige (v1.94 : dès qu’elles changent)
  };
  const demarrer = () => onReady();
