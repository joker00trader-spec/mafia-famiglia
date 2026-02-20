// ===== FICHIER PRINCIPAL main.js =====
// À placer dans le dossier js/

// ===== GESTIONNAIRE AUDIO =====
const audio = document.getElementById('bgMusic');
const playBtn = document.getElementById('playMusicBtn');
let isPlaying = false;

if (audio && playBtn) {
    audio.volume = 0.2;
    
    window.addEventListener('load', function() {
        audio.play().then(() => {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            playBtn.classList.add('playing');
        }).catch(error => {
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
    });
    
    playBtn.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.classList.remove('playing');
            isPlaying = false;
        } else {
            audio.play();
            playBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            playBtn.classList.add('playing');
            isPlaying = true;
        }
    });
}

// ===== SYSTÈME DE CALCUL AUTOMATIQUE =====
// ===== DONNÉES CENTRALISÉES =====
const gameData = {
    // Ressources du joueur
    player: {
        pseudo: 'VitoLuciano',
        famille: 'Noctera',
        role: 'Capo',
        palier: 'P2',
        avatar: 'VL'
    },
    
    // Finances
    finances: {
        argent: 1245000,
        diamonds: 3500,
        vip: 1200
    },
    
    // Armes & Armures
    armes: {
        '9mm': 1000,
        'ak47': 540,
        'thompson': 820,
        'gilet_simple': 980,
        'gilet_renforce': 420
    },
    
    // Hommes
    hommes: {
        'gardes': 2500,
        'gangsters': 3200,
        'tueurs': 1800
    },
    
    // Travailleurs
    travailleurs: {
        'braqueurs': 890,
        'tricheurs': 450,
        'faussaires': 380
    },
    
    // Ressources
    ressources: {
        'vans': 24,
        'tabac': 1200,
        'alcool': 950
    },
    
    // Bonus actifs
    bonus: {
        ville: 'Paris',
        famille: 'Noctera'
    }
};

// ===== CALCUL DU SCORE =====
function calculateScore() {
    // Le score est basé sur :
    // - Argent (x0.5)
    // - Diamonds (x10)
    // - Hommes (x100)
    // - Travailleurs (x150)
    // - Armes (x50)
    // - Ressources (x20)
    
    const argent = gameData.finances.argent * 0.5;
    const diamonds = gameData.finances.diamonds * 10;
    
    const hommes = (gameData.hommes.gardes + 
                    gameData.hommes.gangsters + 
                    gameData.hommes.tueurs) * 100;
    
    const travailleurs = (gameData.travailleurs.braqueurs + 
                          gameData.travailleurs.tricheurs + 
                          gameData.travailleurs.faussaires) * 150;
    
    const armes = (gameData.armes['9mm'] + 
                   gameData.armes.ak47 + 
                   gameData.armes.thompson + 
                   gameData.armes.gilet_simple + 
                   gameData.armes.gilet_renforce) * 50;
    
    const ressources = (gameData.ressources.vans * 1000 + 
                        gameData.ressources.tabac * 2 + 
                        gameData.ressources.alcool * 5);
    
    const score = argent + diamonds + hommes + travailleurs + armes + ressources;
    
    return Math.floor(score);
}

// ===== CALCUL DU REVENU HORAIRE =====
function calculateRevenuHoraire() {
    // Base par type d'unité
    const gains = {
        gardes: 20,      // 20$/h par garde
        gangsters: 35,   // 35$/h par gangster
        tueurs: 50,      // 50$/h par tueur
        braqueurs: 80,   // 80$/h par braqueur
        tricheurs: 60,   // 60$/h par tricheur
        faussaires: 100, // 100$/h par faussaire
        vans: 200,       // 200$/h par van
        tabac: 0.5,      // 0.5$/h par unité de tabac
        alcool: 1        // 1$/h par unité d'alcool
    };
    
    // Bonus de ville
    const villeBonus = {
        'Paris': { braqueurs: 0.15, faussaires: 0.10 },
        'New York': { gangsters: 0.08, braqueurs: 0.12 },
        'Las Vegas': { tricheurs: 0.20, tueurs: 0.05 },
        'Sicile': { tueurs: 0.10, faussaires: 0.05, gardes: 0.05 }
    };
    
    // Bonus de famille
    const familleBonus = {
        'Noctera': { faussaires: 0.10, tueurs: 0.10 },
        'Dravello': { gangsters: 0.15, braqueurs: 0.10 },
        'Bellarco': { tous: 0.05, braqueurs: 0.15 },
        'Valtorio': { tueurs: 0.20, tricheurs: 0.05 },
        'Montelaro': { gardes: 0.20, tous: 0.05 }
    };
    
    let revenuTotal = 0;
    
    // Calcul du revenu de base
    for (let [type, quantite] of Object.entries(gameData.hommes)) {
        revenuTotal += quantite * (gains[type] || 0);
    }
    
    for (let [type, quantite] of Object.entries(gameData.travailleurs)) {
        revenuTotal += quantite * (gains[type] || 0);
    }
    
    for (let [type, quantite] of Object.entries(gameData.ressources)) {
        revenuTotal += quantite * (gains[type] || 0);
    }
    
    // Application des bonus de ville
    const ville = gameData.bonus.ville;
    if (villeBonus[ville]) {
        for (let [type, bonus] of Object.entries(villeBonus[ville])) {
            if (gameData.travailleurs[type]) {
                revenuTotal += gameData.travailleurs[type] * gains[type] * bonus;
            }
            if (gameData.hommes[type]) {
                revenuTotal += gameData.hommes[type] * gains[type] * bonus;
            }
        }
    }
    
    // Application des bonus de famille
    const famille = gameData.bonus.famille;
    if (familleBonus[famille]) {
        for (let [type, bonus] of Object.entries(familleBonus[famille])) {
            if (type === 'tous') {
                // Bonus pour tous les types
                for (let t of Object.keys(gameData.hommes)) {
                    revenuTotal += gameData.hommes[t] * gains[t] * bonus;
                }
                for (let t of Object.keys(gameData.travailleurs)) {
                    revenuTotal += gameData.travailleurs[t] * gains[t] * bonus;
                }
            } else {
                if (gameData.travailleurs[type]) {
                    revenuTotal += gameData.travailleurs[type] * gains[type] * bonus;
                }
                if (gameData.hommes[type]) {
                    revenuTotal += gameData.hommes[type] * gains[type] * bonus;
                }
            }
        }
    }
    
    return Math.floor(revenuTotal);
}

// ===== SYSTÈME DE SYNCHRONISATION COMPLÈTE =====

// ===== SAUVEGARDER TOUTES LES DONNÉES =====
function saveGameData() {
    localStorage.setItem('gameData', JSON.stringify(gameData));
    
    // Sauvegarder aussi individuellement pour compatibilité
    localStorage.setItem('currentVille', gameData.bonus.ville);
    localStorage.setItem('diamonds', gameData.finances.diamonds);
    localStorage.setItem('money', gameData.finances.argent);
    localStorage.setItem('vip', gameData.finances.vip);
    
    // Sauvegarder les stocks
    localStorage.setItem('equipmentStocks', JSON.stringify(gameData.armes));
    localStorage.setItem('hommeStocks', JSON.stringify(gameData.hommes));
    localStorage.setItem('workerStocks', JSON.stringify(gameData.travailleurs));
    localStorage.setItem('ressourceStocks', JSON.stringify(gameData.ressources));
    
    // Sauvegarder le score et revenu calculés
    localStorage.setItem('currentScore', calculateScore());
    localStorage.setItem('currentRevenu', calculateRevenuHoraire());
}

// ===== CHARGER LES DONNÉES =====
function loadGameData() {
    const savedData = localStorage.getItem('gameData');
    if (savedData) {
        Object.assign(gameData, JSON.parse(savedData));
    } else {
        // Initialiser avec les données par défaut
        saveGameData();
    }
    
    // Mettre à jour l'affichage
    updateAllDisplays();
}

// ===== METTRE À JOUR TOUS LES AFFICHAGES =====
function updateAllDisplays() {
    // Mettre à jour la ville
    const villeEl = document.getElementById('villeActuelle');
    if (villeEl) villeEl.querySelector('span').textContent = gameData.bonus.ville;
    
    // Mettre à jour les finances
    const moneyEl = document.getElementById('playerMoney');
    if (moneyEl) moneyEl.textContent = gameData.finances.argent.toLocaleString() + ' $';
    
    const diamondsEl = document.getElementById('playerDiamonds');
    if (diamondsEl) diamondsEl.textContent = gameData.finances.diamonds.toLocaleString() + ' 💎';
    
    const vipEl = document.getElementById('playerVip');
    if (vipEl) vipEl.textContent = gameData.finances.vip.toLocaleString() + ' 💎';
    
    // Mettre à jour les armes
    const armesMap = {
        'stock9mm': '9mm',
        'stockAK47': 'ak47',
        'stockThompson': 'thompson',
        'stockGiletsSimples': 'gilet_simple',
        'stockGiletsRenforces': 'gilet_renforce'
    };
    
    for (let [elId, dataKey] of Object.entries(armesMap)) {
        const el = document.getElementById(elId);
        if (el) el.textContent = gameData.armes[dataKey].toLocaleString();
    }
    
    // Mettre à jour les hommes
    const hommesMap = {
        'stockGardes': 'gardes',
        'stockGangsters': 'gangsters',
        'stockTueurs': 'tueurs'
    };
    
    for (let [elId, dataKey] of Object.entries(hommesMap)) {
        const el = document.getElementById(elId);
        if (el) el.textContent = gameData.hommes[dataKey].toLocaleString();
    }
    
    // Mettre à jour les travailleurs
    const travailleursMap = {
        'stockBraqueurs': 'braqueurs',
        'stockTricheurs': 'tricheurs',
        'stockFaussaires': 'faussaires'
    };
    
    for (let [elId, dataKey] of Object.entries(travailleursMap)) {
        const el = document.getElementById(elId);
        if (el) el.textContent = gameData.travailleurs[dataKey].toLocaleString();
    }
    
    // Mettre à jour les ressources
    const ressourcesMap = {
        'stockVans': 'vans',
        'stockTabac': 'tabac',
        'stockAlcool': 'alcool'
    };
    
    for (let [elId, dataKey] of Object.entries(ressourcesMap)) {
        const el = document.getElementById(elId);
        if (el) el.textContent = gameData.ressources[dataKey].toLocaleString();
    }
    
    // Mettre à jour le revenu horaire
    const revenu = calculateRevenuHoraire();
    const revenuEl = document.getElementById('revenuHoraire');
    if (revenuEl) revenuEl.textContent = '+ ' + revenu.toLocaleString() + ' $';
    
    // Mettre à jour le score (si affiché)
    const scoreEl = document.getElementById('playerScore');
    if (scoreEl) scoreEl.textContent = calculateScore().toLocaleString();
}

// ===== TIMER DE DIAMONDS (toutes les heures) =====
let diamondTimer = 59 * 60 + 5; // 59:05 en secondes

function updateDiamondTimer() {
    diamondTimer--;
    
    if (diamondTimer <= 0) {
        // Ajouter des diamants bonus
        gameData.finances.diamonds += 100; // Bonus de 100 diamants
        saveGameData();
        updateAllDisplays();
        
        // Réinitialiser le timer à 59:05
        diamondTimer = 59 * 60 + 5;
        
        // Afficher notification
        showNotification('🎁 Bonus diamants !', '+100 💎');
    }
    
    const minutes = Math.floor(diamondTimer / 60);
    const seconds = diamondTimer % 60;
    
    const timerEl = document.getElementById('bonusTimer');
    if (timerEl) {
        timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}

// Démarrer le timer
setInterval(updateDiamondTimer, 1000);

// ===== TIMER DE FIN DE ROUND (14 jours) =====
let roundEndTime = new Date();
roundEndTime.setDate(roundEndTime.getDate() + 14);
roundEndTime.setHours(12, 20, 0);

function updateRoundTimer() {
    const now = new Date();
    const diff = roundEndTime - now;
    
    if (diff <= 0) {
        // Nouveau round
        roundEndTime = new Date();
        roundEndTime.setDate(roundEndTime.getDate() + 14);
        roundEndTime.setHours(12, 20, 0);
        
        // Distribuer les récompenses de round
        distributeRoundRewards();
    }
    
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    const timerEl = document.getElementById('roundTimer');
    if (timerEl) {
        timerEl.textContent = `${d}j ${h}h ${m}m`;
    }
}

setInterval(updateRoundTimer, 60000); // Mise à jour toutes les minutes

// ===== DISTRIBUER LES RÉCOMPENSES DE ROUND =====
function distributeRoundRewards() {
    // Cette fonction serait appelée à la fin de chaque round
    // pour distribuer les récompenses basées sur le classement
    
    // Exemple : ajouter 1000 diamants au joueur
    gameData.finances.diamonds += 1000;
    saveGameData();
    updateAllDisplays();
    
    showNotification('🏆 Nouveau round !', '+1000 💎 de récompense');
}

// ===== NOTIFICATION =====
function showNotification(title, message) {
    // Créer une notification temporaire
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
        border: 2px solid var(--cadeau-or);
        border-radius: 16px;
        padding: 1rem;
        color: white;
        font-family: 'Cinzel', serif;
        z-index: 10000;
        box-shadow: 0 0 20px rgba(255,215,0,0.3);
        animation: slideIn 0.3s ease;
    `;
    
    notification.innerHTML = `
        <div style="font-size: 1.2rem; color: var(--cadeau-or); margin-bottom: 0.3rem;">${title}</div>
        <div style="font-size: 1rem;">${message}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== FONCTIONS DE MISE À JOUR SPÉCIFIQUES =====

// Ajouter des armes
function addWeapon(weaponType, quantity) {
    if (gameData.armes[weaponType] !== undefined) {
        gameData.armes[weaponType] += quantity;
        saveGameData();
        updateAllDisplays();
    }
}

// Retirer des armes
function removeWeapon(weaponType, quantity) {
    if (gameData.armes[weaponType] !== undefined && gameData.armes[weaponType] >= quantity) {
        gameData.armes[weaponType] -= quantity;
        saveGameData();
        updateAllDisplays();
        return true;
    }
    return false;
}

// Ajouter des hommes
function addMen(menType, quantity) {
    if (gameData.hommes[menType] !== undefined) {
        gameData.hommes[menType] += quantity;
        saveGameData();
        updateAllDisplays();
    }
}

// Retirer des hommes
function removeMen(menType, quantity) {
    if (gameData.hommes[menType] !== undefined && gameData.hommes[menType] >= quantity) {
        gameData.hommes[menType] -= quantity;
        saveGameData();
        updateAllDisplays();
        return true;
    }
    return false;
}

// Ajouter des travailleurs
function addWorker(workerType, quantity) {
    if (gameData.travailleurs[workerType] !== undefined) {
        gameData.travailleurs[workerType] += quantity;
        saveGameData();
        updateAllDisplays();
    }
}

// Retirer des travailleurs
function removeWorker(workerType, quantity) {
    if (gameData.travailleurs[workerType] !== undefined && gameData.travailleurs[workerType] >= quantity) {
        gameData.travailleurs[workerType] -= quantity;
        saveGameData();
        updateAllDisplays();
        return true;
    }
    return false;
}

// Ajouter des ressources
function addResource(resourceType, quantity) {
    if (gameData.ressources[resourceType] !== undefined) {
        gameData.ressources[resourceType] += quantity;
        saveGameData();
        updateAllDisplays();
    }
}

// Retirer des ressources
function removeResource(resourceType, quantity) {
    if (gameData.ressources[resourceType] !== undefined && gameData.ressources[resourceType] >= quantity) {
        gameData.ressources[resourceType] -= quantity;
        saveGameData();
        updateAllDisplays();
        return true;
    }
    return false;
}

// Changer de ville
function changeCity(newCity) {
    gameData.bonus.ville = newCity;
    saveGameData();
    updateAllDisplays();
}

// Changer de famille
function changeFamily(newFamily) {
    gameData.bonus.famille = newFamily;
    saveGameData();
    updateAllDisplays();
}

// ===== ÉCOUTEUR DE CHANGEMENTS =====
window.addEventListener('storage', function(e) {
    if (e.key === 'gameData') {
        // Recharger toutes les données
        loadGameData();
    } else {
        // Mettre à jour les données individuelles
        switch(e.key) {
            case 'currentVille':
                gameData.bonus.ville = e.newValue;
                break;
            case 'diamonds':
                gameData.finances.diamonds = parseInt(e.newValue);
                break;
            case 'money':
                gameData.finances.argent = parseInt(e.newValue);
                break;
            case 'vip':
                gameData.finances.vip = parseInt(e.newValue);
                break;
            case 'equipmentStocks':
                Object.assign(gameData.armes, JSON.parse(e.newValue));
                break;
            case 'hommeStocks':
                Object.assign(gameData.hommes, JSON.parse(e.newValue));
                break;
            case 'workerStocks':
                Object.assign(gameData.travailleurs, JSON.parse(e.newValue));
                break;
            case 'ressourceStocks':
                Object.assign(gameData.ressources, JSON.parse(e.newValue));
                break;
        }
        updateAllDisplays();
    }
});

// ===== INITIALISATION =====
window.addEventListener('load', function() {
    loadGameData();
    
    // Ajouter le style pour les animations de notification
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});