// ===== ÉTAT GLOBAL DU JEU =====
const GameState = {
    // Joueur actuel
    currentPlayer: null,
    
    // Base de données des joueurs (simulée)
    players: {},
    
    // Villes disponibles
    villes: ['Paris', 'New York', 'Las Vegas', 'Sicile'],
    
    // Bonus par ville
    villeBonus: {
        'Paris': { 
            gardes: 0.05, gangsters: 0, tueurs: 0,
            braqueurs: 0, tricheurs: 0, faussaires: 0.10,
            desc: { fr: '+5% Gardes, +10% Faussaires', en: '+5% Bodyguards, +10% Forgers', de: '+5% Leibwächter, +10% Fälscher' }
        },
        'New York': { 
            gardes: 0, gangsters: 0.08, tueurs: 0,
            braqueurs: 0.12, tricheurs: 0, faussaires: 0,
            desc: { fr: '+8% Gangsters, +12% Braqueurs', en: '+8% Gangsters, +12% Robbers', de: '+8% Gangster, +12% Räuber' }
        },
        'Las Vegas': { 
            gardes: 0, gangsters: 0, tueurs: 0.05,
            braqueurs: 0, tricheurs: 0.15, faussaires: 0,
            desc: { fr: '+5% Tueurs, +15% Tricheurs', en: '+5% Hitmen, +15% Cheaters', de: '+5% Killer, +15% Betrüger' }
        },
        'Sicile': { 
            gardes: 0.05, gangsters: 0, tueurs: 0.10,
            braqueurs: 0, tricheurs: 0, faussaires: 0.05,
            desc: { fr: '+5% Gardes, +10% Tueurs, +5% Faussaires', en: '+5% Bodyguards, +10% Hitmen, +5% Forgers', de: '+5% Leibwächter, +10% Killer, +5% Fälscher' }
        }
    },
    
    // Familles disponibles
    familles: ['Noctera', 'Dravello', 'Bellarco', 'Valtorio', 'Montelaro'],
    
    // Bonus par famille
    familleBonus: {
        'Noctera': {
            gardes: 0.10, gangsters: 0.05, tueurs: 0,
            braqueurs: 0, tricheurs: 0.05, faussaires: 0.10,
            desc: { fr: '+10% Gardes, +5% Gangsters, +5% Tricheurs, +10% Faussaires', en: '+10% Bodyguards, +5% Gangsters, +5% Cheaters, +10% Forgers', de: '+10% Leibwächter, +5% Gangster, +5% Betrüger, +10% Fälscher' }
        },
        'Dravello': {
            gardes: 0, gangsters: 0.10, tueurs: 0.15,
            braqueurs: 0.10, tricheurs: 0, faussaires: 0,
            desc: { fr: '+10% Gangsters, +15% Tueurs, +10% Braqueurs', en: '+10% Gangsters, +15% Hitmen, +10% Robbers', de: '+10% Gangster, +15% Killer, +10% Räuber' }
        },
        'Bellarco': {
            gardes: 0.05, gangsters: 0, tueurs: 0.05,
            braqueurs: 0.15, tricheurs: 0.10, faussaires: 0,
            desc: { fr: '+5% Gardes, +5% Tueurs, +15% Braqueurs, +10% Tricheurs', en: '+5% Bodyguards, +5% Hitmen, +15% Robbers, +10% Cheaters', de: '+5% Leibwächter, +5% Killer, +15% Räuber, +10% Betrüger' }
        },
        'Valtorio': {
            gardes: 0.15, gangsters: 0.10, tueurs: 0,
            braqueurs: 0, tricheurs: 0, faussaires: 0.05,
            desc: { fr: '+15% Gardes, +10% Gangsters, +5% Faussaires', en: '+15% Bodyguards, +10% Gangsters, +5% Forgers', de: '+15% Leibwächter, +10% Gangster, +5% Fälscher' }
        },
        'Montelaro': {
            gardes: 0, gangsters: 0.05, tueurs: 0.10,
            braqueurs: 0.05, tricheurs: 0.15, faussaires: 0,
            desc: { fr: '+5% Gangsters, +10% Tueurs, +5% Braqueurs, +15% Tricheurs', en: '+5% Gangsters, +10% Hitmen, +5% Robbers, +15% Cheaters', de: '+5% Gangster, +10% Killer, +5% Räuber, +15% Betrüger' }
        }
    },
    
    // Grades
    grades: ['Soldat', 'Capo', 'Sous-Chef', 'Chef', 'Parrain'],
    
    // Initialiser un nouveau joueur
    createNewPlayer: function(username) {
        const randomFamille = this.familles[Math.floor(Math.random() * this.familles.length)];
        const randomVille = this.villes[Math.floor(Math.random() * this.villes.length)];
        const randomGrade = this.grades[Math.floor(Math.random() * this.grades.length)];
        const randomLevel = Math.floor(Math.random() * 20) + 10; // 10-30
        
        return {
            username: username,
            avatar: username.substring(0, 2).toUpperCase(),
            famille: randomFamille,
            ville: randomVille,
            grade: randomGrade,
            niveau: randomLevel,
            money: 1245000,
            diamonds: 3500,
            vip: 1200,
            stocks: {
                '9mm': 1000,
                'ak47': 540,
                'thompson': 820,
                'gilet-simple': 980,
                'gilet-renforce': 420,
                'gardes': 2500,
                'gangsters': 3200,
                'tueurs': 1800,
                'braqueurs': 890,
                'tricheurs': 450,
                'faussaires': 380,
                'vans': 24,
                'tabac': 1200,
                'alcool': 950
            },
            lastLogin: new Date().toISOString(),
            createdAt: new Date().toISOString()
        };
    },
    
    // Charger ou créer un joueur
    loadPlayer: function(username) {
        // Nettoyer le username
        username = username.trim();
        if (!username) return null;
        
        // Charger tous les joueurs
        const savedPlayers = localStorage.getItem('mafia_players');
        if (savedPlayers) {
            this.players = JSON.parse(savedPlayers);
        }
        
        // Vérifier si le joueur existe
        if (!this.players[username]) {
            // Créer nouveau joueur
            this.players[username] = this.createNewPlayer(username);
        }
        
        // Mettre à jour la date de connexion
        this.players[username].lastLogin = new Date().toISOString();
        
        // Sauvegarder
        this.savePlayers();
        
        // Définir comme joueur actuel
        this.currentPlayer = username;
        localStorage.setItem('mafia_current_player', username);
        
        return this.players[username];
    },
    
    // Sauvegarder tous les joueurs
    savePlayers: function() {
        localStorage.setItem('mafia_players', JSON.stringify(this.players));
    },
    
    // Récupérer le joueur actuel
    getCurrentPlayer: function() {
        const username = localStorage.getItem('mafia_current_player');
        if (!username) return null;
        
        const savedPlayers = localStorage.getItem('mafia_players');
        if (savedPlayers) {
            this.players = JSON.parse(savedPlayers);
        }
        
        this.currentPlayer = username;
        return this.players[username] || null;
    },
    
    // Mettre à jour les données du joueur
    updatePlayer: function(data) {
        if (!this.currentPlayer) return false;
        
        if (!this.players[this.currentPlayer]) {
            this.players[this.currentPlayer] = {};
        }
        
        Object.assign(this.players[this.currentPlayer], data);
        this.savePlayers();
        
        // Déclencher un événement pour les autres pages
        window.dispatchEvent(new CustomEvent('playerDataUpdated', { 
            detail: this.players[this.currentPlayer] 
        }));
        
        return true;
    },
    
    // Obtenir le bonus total pour un type d'unité
    getTotalBonus: function(unitType) {
        const player = this.getCurrentPlayer();
        if (!player) return 1.0;
        
        let bonus = 1.0;
        
        // Bonus de la ville
        if (this.villeBonus[player.ville] && this.villeBonus[player.ville][unitType]) {
            bonus += this.villeBonus[player.ville][unitType];
        }
        
        // Bonus de la famille
        if (this.familleBonus[player.famille] && this.familleBonus[player.famille][unitType]) {
            bonus += this.familleBonus[player.famille][unitType];
        }
        
        return bonus;
    },
    
    // Calculer la perte pour une production
    calculateLoss: function(unitType, qty) {
        const player = this.getCurrentPlayer();
        if (!player) return 0;
        
        let lossPercent = 2.0; // Base 2%
        
        // Réduction selon bonus
        const villeBonus = this.villeBonus[player.ville]?.[unitType] || 0;
        const familleBonus = this.familleBonus[player.famille]?.[unitType] || 0;
        
        lossPercent -= (villeBonus + familleBonus) * 5; // Chaque 10% de bonus réduit de 0.5% la perte
        
        // Minimum 0.5%, maximum 5%
        lossPercent = Math.max(0.5, Math.min(5, lossPercent));
        
        const currentStock = player.stocks[unitType] || 0;
        return Math.floor(currentStock * (lossPercent / 100) * qty);
    }
};

// ===== CHRONO GLOBAL =====
const GameTimers = {
    roundEnd: null,
    bonusTimer: null,
    interval: null,
    
    init: function() {
        // Initialiser les timers
        const now = new Date();
        
        // Fin du round (14 jours)
        const savedRoundEnd = localStorage.getItem('mafia_round_end');
        if (savedRoundEnd) {
            this.roundEnd = new Date(savedRoundEnd);
        } else {
            this.roundEnd = new Date(now);
            this.roundEnd.setDate(this.roundEnd.getDate() + 14);
            this.roundEnd.setHours(12, 20, 0);
            localStorage.setItem('mafia_round_end', this.roundEnd.toISOString());
        }
        
        // Bonus timer (prochaine heure)
        const savedBonus = localStorage.getItem('mafia_bonus_time');
        if (savedBonus) {
            this.bonusTimer = new Date(savedBonus);
        } else {
            this.bonusTimer = new Date(now);
            this.bonusTimer.setHours(this.bonusTimer.getHours() + 1);
            this.bonusTimer.setMinutes(0, 0, 0);
            localStorage.setItem('mafia_bonus_time', this.bonusTimer.toISOString());
        }
        
        // Démarrer la mise à jour
        this.start();
    },
    
    start: function() {
        if (this.interval) clearInterval(this.interval);
        
        this.interval = setInterval(() => {
            this.update();
        }, 1000);
    },
    
    update: function() {
        const now = new Date();
        
        // Timer round
        const roundDiff = this.roundEnd - now;
        if (roundDiff > 0) {
            const d = Math.floor(roundDiff / (1000 * 60 * 60 * 24));
            const h = Math.floor((roundDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((roundDiff % (1000 * 60 * 60)) / (1000 * 60));
            const roundTimer = `${d}j ${h}h ${m}m`;
            
            // Mettre à jour tous les éléments avec la classe round-timer
            document.querySelectorAll('.round-timer').forEach(el => {
                el.textContent = roundTimer;
            });
        }
        
        // Timer bonus
        const bonusDiff = this.bonusTimer - now;
        if (bonusDiff <= 0) {
            // Nouveau bonus toutes les heures
            this.bonusTimer = new Date(now);
            this.bonusTimer.setHours(this.bonusTimer.getHours() + 1);
            this.bonusTimer.setMinutes(0, 0, 0);
            localStorage.setItem('mafia_bonus_time', this.bonusTimer.toISOString());
            
            // Distribuer le bonus si joueur connecté
            this.distributeBonus();
        }
        
        const bonusMinutes = Math.floor(Math.max(0, bonusDiff) / (1000 * 60));
        const bonusSeconds = Math.floor((Math.max(0, bonusDiff) % (1000 * 60)) / 1000);
        const bonusTimer = `${bonusMinutes.toString().padStart(2, '0')}:${bonusSeconds.toString().padStart(2, '0')}`;
        
        document.querySelectorAll('.bonus-timer').forEach(el => {
            el.textContent = bonusTimer;
        });
    },
    
    distributeBonus: function() {
        const player = GameState.getCurrentPlayer();
        if (player) {
            // Ajouter 100 diamonds de bonus
            player.diamonds += 100;
            GameState.updatePlayer({ diamonds: player.diamonds });
            
            // Notification
            this.showNotification('🎁 Bonus horaire: +100 💎');
        }
    },
    
    showNotification: function(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--gris-anthracite);
            border: 2px solid var(--cadeau-or);
            border-radius: 10px;
            padding: 1rem;
            color: var(--jaune-pale);
            font-family: 'Cinzel', serif;
            z-index: 9999;
            animation: slideIn 0.3s ease;
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
};

// ===== FONCTIONS D'AFFICHAGE COMMUNES =====
const DisplayUtils = {
    // Mettre à jour la fiche joueur
    updatePlayerCard: function() {
        const player = GameState.getCurrentPlayer();
        if (!player) return;
        
        // Infos générales
        const nameEl = document.getElementById('playerName');
        if (nameEl) nameEl.textContent = player.username;
        
        const avatarEl = document.getElementById('playerAvatar');
        if (avatarEl) avatarEl.textContent = player.avatar;
        
        const familyEl = document.getElementById('playerFamily');
        if (familyEl) familyEl.textContent = `Famiglia ${player.famille}`;
        
        const gradeEl = document.getElementById('playerGrade');
        if (gradeEl) gradeEl.textContent = `${player.grade} • P${player.niveau}`;
        
        // Argent et diamonds
        const moneyEl = document.getElementById('playerMoney');
        if (moneyEl) moneyEl.textContent = player.money.toLocaleString() + ' $';
        
        const diamondsEl = document.getElementById('playerDiamonds');
        if (diamondsEl) diamondsEl.textContent = player.diamonds.toLocaleString();
        
        const vipEl = document.getElementById('playerVip');
        if (vipEl) vipEl.textContent = player.vip.toLocaleString();
        
        // Stocks d'armes
        const stock9mm = document.getElementById('stock9mm');
        if (stock9mm) stock9mm.textContent = (player.stocks['9mm'] || 0).toLocaleString();
        
        const stockAK47 = document.getElementById('stockAK47');
        if (stockAK47) stockAK47.textContent = (player.stocks['ak47'] || 0).toLocaleString();
        
        const stockThompson = document.getElementById('stockThompson');
        if (stockThompson) stockThompson.textContent = (player.stocks['thompson'] || 0).toLocaleString();
        
        const stockGiletsSimples = document.getElementById('stockGiletsSimples');
        if (stockGiletsSimples) stockGiletsSimples.textContent = (player.stocks['gilet-simple'] || 0).toLocaleString();
        
        const stockGiletsRenforces = document.getElementById('stockGiletsRenforces');
        if (stockGiletsRenforces) stockGiletsRenforces.textContent = (player.stocks['gilet-renforce'] || 0).toLocaleString();
        
        // Hommes
        const stockGardes = document.getElementById('stockGardes');
        if (stockGardes) stockGardes.textContent = (player.stocks['gardes'] || 0).toLocaleString();
        
        const stockGangsters = document.getElementById('stockGangsters');
        if (stockGangsters) stockGangsters.textContent = (player.stocks['gangsters'] || 0).toLocaleString();
        
        const stockTueurs = document.getElementById('stockTueurs');
        if (stockTueurs) stockTueurs.textContent = (player.stocks['tueurs'] || 0).toLocaleString();
        
        // Travailleurs
        const stockBraqueurs = document.getElementById('stockBraqueurs');
        if (stockBraqueurs) stockBraqueurs.textContent = (player.stocks['braqueurs'] || 0).toLocaleString();
        
        const stockTricheurs = document.getElementById('stockTricheurs');
        if (stockTricheurs) stockTricheurs.textContent = (player.stocks['tricheurs'] || 0).toLocaleString();
        
        const stockFaussaires = document.getElementById('stockFaussaires');
        if (stockFaussaires) stockFaussaires.textContent = (player.stocks['faussaires'] || 0).toLocaleString();
        
        // Ressources
        const stockVans = document.getElementById('stockVans');
        if (stockVans) stockVans.textContent = (player.stocks['vans'] || 0).toLocaleString();
        
        const stockTabac = document.getElementById('stockTabac');
        if (stockTabac) stockTabac.textContent = (player.stocks['tabac'] || 0).toLocaleString();
        
        const stockAlcool = document.getElementById('stockAlcool');
        if (stockAlcool) stockAlcool.textContent = (player.stocks['alcool'] || 0).toLocaleString();
        
        // Ville actuelle
        const villeActuelle = document.getElementById('villeActuelle');
        if (villeActuelle) {
            const span = villeActuelle.querySelector('span');
            if (span) span.textContent = player.ville;
        }
        
        // Revenu horaire
        this.updateHourlyIncome();
    },
    
    // Calculer et mettre à jour le revenu horaire
    updateHourlyIncome: function() {
        const player = GameState.getCurrentPlayer();
        if (!player) return;
        
        let total = 0;
        
        // Revenus des travailleurs (estimés)
        total += (player.stocks['braqueurs'] || 0) * 150;
        total += (player.stocks['tricheurs'] || 0) * 120;
        total += (player.stocks['faussaires'] || 0) * 200;
        
        // Revenus des ressources
        total += (player.stocks['tabac'] || 0) * 5;
        total += (player.stocks['alcool'] || 0) * 8;
        
        // Revenus des armes (revente)
        total += (player.stocks['9mm'] || 0) * 400;
        total += (player.stocks['ak47'] || 0) * 1000;
        total += (player.stocks['thompson'] || 0) * 2000;
        
        const revenuEl = document.getElementById('revenuHoraire');
        if (revenuEl) {
            revenuEl.textContent = `+ ${Math.floor(total / 24).toLocaleString()} $`;
        }
    },
    
    // Afficher une transaction
    showTransaction: function(type, title, details) {
        const popup = document.getElementById('resultPopup');
        if (!popup) return;
        
        const titleEl = document.getElementById('popupTitle');
        if (titleEl) titleEl.textContent = title;
        
        const messageEl = document.getElementById('popupMessage');
        if (messageEl) messageEl.textContent = type === 'success' ? '✅ Opération réussie !' : '❌ Opération impossible';
        
        const detailsEl = document.getElementById('popupDetails');
        if (detailsEl) {
            let html = '';
            for (let [key, value] of Object.entries(details)) {
                html += `<div class="detail-row"><span class="detail-label">${key}</span><span class="detail-value">${value}</span></div>`;
            }
            detailsEl.innerHTML = html;
        }
        
        popup.classList.add('show');
        
        // Auto-hide après 3 secondes
        setTimeout(() => {
            popup.classList.remove('show');
        }, 3000);
    }
};

// ===== AUDIO GLOBAL =====
const AudioManager = {
    audio: null,
    isPlaying: false,
    
    init: function() {
        this.audio = document.getElementById('bgMusic');
        if (!this.audio) return;
        
        this.audio.volume = 0.2;
        
        // Vérifier l'état sauvegardé
        const savedState = localStorage.getItem('mafia_music');
        if (savedState === 'playing') {
            this.play();
        }
        
        // Bouton de contrôle
        const playBtn = document.getElementById('playMusicBtn');
        if (playBtn) {
            playBtn.addEventListener('click', () => this.toggle());
        }
        
        // Écouter les changements sur d'autres pages
        window.addEventListener('storage', (e) => {
            if (e.key === 'mafia_music') {
                if (e.newValue === 'playing' && !this.isPlaying) {
                    this.play();
                } else if (e.newValue === 'paused' && this.isPlaying) {
                    this.pause();
                }
            }
        });
    },
    
    play: function() {
        if (!this.audio) return;
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            localStorage.setItem('mafia_music', 'playing');
            
            const playBtn = document.getElementById('playMusicBtn');
            if (playBtn) {
                playBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                playBtn.classList.add('playing');
            }
        }).catch(() => {});
    },
    
    pause: function() {
        if (!this.audio) return;
        
        this.audio.pause();
        this.isPlaying = false;
        localStorage.setItem('mafia_music', 'paused');
        
        const playBtn = document.getElementById('playMusicBtn');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.classList.remove('playing');
        }
    },
    
    toggle: function() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
};

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Ajouter les animations CSS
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
    
    // Initialiser les chronos
    GameTimers.init();
    
    // Initialiser l'audio
    AudioManager.init();
    
    // Mettre à jour la fiche joueur si connecté
    const player = GameState.getCurrentPlayer();
    if (player) {
        DisplayUtils.updatePlayerCard();
    }
    
    // Écouter les mises à jour
    window.addEventListener('playerDataUpdated', function(e) {
        DisplayUtils.updatePlayerCard();
    });
});// ===== ÉTAT GLOBAL DU JEU - VERSION CORRIGÉE =====
const GameState = {
    villes: ['Paris', 'New York', 'Las Vegas', 'Sicile'],
    familles: ['Noctera', 'Dravello', 'Bellarco', 'Valtorio', 'Montelaro'],
    grades: ['Soldat', 'Capo', 'Sous-Chef', 'Chef', 'Parrain'],
    
    // Créer un nouveau joueur avec des données différentes pour chaque pseudo
    createNewPlayer: function(username) {
        // Utiliser le username comme seed pour générer des données différentes
        let seed = 0;
        for (let i = 0; i < username.length; i++) {
            seed += username.charCodeAt(i);
        }
        
        // Fonction pour générer un nombre aléatoire basé sur le seed
        const random = (min, max) => {
            seed = (seed * 9301 + 49297) % 233280;
            const rnd = seed / 233280;
            return Math.floor(min + rnd * (max - min + 1));
        };
        
        // Différentes combinaisons selon le pseudo
        const familleIndex = random(0, this.familles.length - 1);
        const villeIndex = random(0, this.villes.length - 1);
        const gradeIndex = random(0, this.grades.length - 1);
        const niveau = random(5, 50);
        
        // Argent différent selon le pseudo (entre 500k et 5M)
        const money = random(500000, 5000000);
        
        // Diamants différents (entre 1000 et 10000)
        const diamonds = random(1000, 10000);
        
        // Stocks différents selon le pseudo
        const stocks = {
            '9mm': random(200, 3000),
            'ak47': random(100, 2000),
            'thompson': random(100, 1500),
            'gilet-simple': random(200, 2500),
            'gilet-renforce': random(50, 1000),
            'gardes': random(500, 5000),
            'gangsters': random(500, 6000),
            'tueurs': random(100, 3000),
            'braqueurs': random(100, 2000),
            'tricheurs': random(50, 1500),
            'faussaires': random(50, 1000),
            'vans': random(5, 50),
            'tabac': random(200, 3000),
            'alcool': random(200, 2500)
        };
        
        return {
            username: username,
            avatar: username.substring(0, 2).toUpperCase(),
            famille: this.familles[familleIndex],
            ville: this.villes[villeIndex],
            grade: this.grades[gradeIndex],
            niveau: niveau,
            money: money,
            diamonds: diamonds,
            vip: Math.floor(diamonds / 3),
            stocks: stocks,
            lastLogin: new Date().toISOString(),
            createdAt: new Date().toISOString()
        };
    },
    
    // Charger OU créer un joueur
    loadPlayer: function(username) {
        username = username.trim();
        if (!username) return null;
        
        // Charger tous les joueurs
        const savedPlayers = localStorage.getItem('mafia_players');
        let players = savedPlayers ? JSON.parse(savedPlayers) : {};
        
        // Vérifier si le joueur existe déjà
        if (!players[username]) {
            // Créer un NOUVEAU joueur avec des données UNIQUES pour ce pseudo
            players[username] = this.createNewPlayer(username);
            console.log(`🎮 Nouveau joueur créé: ${username}`);
        } else {
            console.log(`👤 Joueur existant: ${username}`);
        }
        
        // Mettre à jour la date de connexion
        players[username].lastLogin = new Date().toISOString();
        
        // Sauvegarder dans localStorage
        localStorage.setItem('mafia_players', JSON.stringify(players));
        
        // Définir comme joueur actuel
        localStorage.setItem('mafia_current_player', username);
        
        return players[username];
    },
    
    // Récupérer le joueur actuel
    getCurrentPlayer: function() {
        const username = localStorage.getItem('mafia_current_player');
        if (!username) return null;
        
        const savedPlayers = localStorage.getItem('mafia_players');
        if (!savedPlayers) return null;
        
        const players = JSON.parse(savedPlayers);
        return players[username] || null;
    },
    
    // Mettre à jour les données du joueur
    updatePlayer: function(data) {
        const username = localStorage.getItem('mafia_current_player');
        if (!username) return false;
        
        const savedPlayers = localStorage.getItem('mafia_players');
        if (!savedPlayers) return false;
        
        const players = JSON.parse(savedPlayers);
        
        if (!players[username]) return false;
        
        // Mettre à jour les données
        Object.assign(players[username], data);
        
        // Sauvegarder
        localStorage.setItem('mafia_players', JSON.stringify(players));
        
        return true;
    }
};