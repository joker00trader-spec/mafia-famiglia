// js/sync.js - Gestionnaire de synchronisation globale

// Clés de stockage
const STORAGE_KEYS = {
    VILLE: 'currentVille',
    DIAMONDS: 'diamonds',
    MONEY: 'money',
    EQUIPMENT: 'equipmentStocks',
    WORKERS: 'workerStocks',
    MEN: 'hommeStocks',
    FAMILY: 'currentFamily',
    PLAYER: 'playerData',
    TIMERS: 'timersData'
};

// État global synchronisé
const AppState = {
    ville: 'Paris',
    diamonds: 3500,
    money: 1245000,
    family: 'noctera',
    
    stocks: {
        '9mm': 1000,
        'ak47': 540,
        'thompson': 820,
        'gilet-simple': 980,
        'gilet-renforce': 420,
        'vans': 24,
        'tabac': 1200,
        'alcool': 950
    },
    
    workerStocks: {
        'braqueurs': 890,
        'tricheurs': 450,
        'faussaires': 380
    },
    
    menStocks: {
        gardes: 2500,
        gangsters: 3200,
        tueurs: 1800
    },
    
    // Sauvegarder toutes les données
    saveAll() {
        localStorage.setItem(STORAGE_KEYS.VILLE, this.ville);
        localStorage.setItem(STORAGE_KEYS.DIAMONDS, this.diamonds);
        localStorage.setItem(STORAGE_KEYS.MONEY, this.money);
        localStorage.setItem(STORAGE_KEYS.FAMILY, this.family);
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(this.stocks));
        localStorage.setItem(STORAGE_KEYS.WORKERS, JSON.stringify(this.workerStocks));
        localStorage.setItem(STORAGE_KEYS.MEN, JSON.stringify(this.menStocks));
        
        // Déclencher un événement pour notifier les autres pages
        window.dispatchEvent(new CustomEvent('appStateChanged', {
            detail: {
                ville: this.ville,
                diamonds: this.diamonds,
                money: this.money
            }
        }));
    },
    
    // Charger toutes les données
    loadAll() {
        this.ville = localStorage.getItem(STORAGE_KEYS.VILLE) || 'Paris';
        this.diamonds = parseInt(localStorage.getItem(STORAGE_KEYS.DIAMONDS)) || 3500;
        this.money = parseInt(localStorage.getItem(STORAGE_KEYS.MONEY)) || 1245000;
        this.family = localStorage.getItem(STORAGE_KEYS.FAMILY) || 'noctera';
        
        const savedEquipment = localStorage.getItem(STORAGE_KEYS.EQUIPMENT);
        if (savedEquipment) Object.assign(this.stocks, JSON.parse(savedEquipment));
        
        const savedWorkers = localStorage.getItem(STORAGE_KEYS.WORKERS);
        if (savedWorkers) Object.assign(this.workerStocks, JSON.parse(savedWorkers));
        
        const savedMen = localStorage.getItem(STORAGE_KEYS.MEN);
        if (savedMen) Object.assign(this.menStocks, JSON.parse(savedMen));
    },
    
    // Mettre à jour un champ spécifique
    update(key, value) {
        switch(key) {
            case 'ville':
                this.ville = value;
                break;
            case 'diamonds':
                this.diamonds = value;
                break;
            case 'money':
                this.money = value;
                break;
            case 'family':
                this.family = value;
                break;
            default:
                if (key.startsWith('stock_')) {
                    const item = key.replace('stock_', '');
                    this.stocks[item] = value;
                } else if (key.startsWith('worker_')) {
                    const worker = key.replace('worker_', '');
                    this.workerStocks[worker] = value;
                }
        }
        this.saveAll();
    }
};

// Initialisation
AppState.loadAll();

// Écouter les changements depuis d'autres pages
window.addEventListener('storage', function(e) {
    switch(e.key) {
        case STORAGE_KEYS.VILLE:
            AppState.ville = e.newValue;
            updateUI();
            break;
        case STORAGE_KEYS.DIAMONDS:
            AppState.diamonds = parseInt(e.newValue);
            updateUI();
            break;
        case STORAGE_KEYS.MONEY:
            AppState.money = parseInt(e.newValue);
            updateUI();
            break;
        case STORAGE_KEYS.EQUIPMENT:
            AppState.stocks = JSON.parse(e.newValue);
            updateUI();
            break;
        case STORAGE_KEYS.WORKERS:
            AppState.workerStocks = JSON.parse(e.newValue);
            updateUI();
            break;
    }
});

// Fonction pour mettre à jour l'interface
function updateUI() {
    // Mettre à jour la ville
    const villeEl = document.getElementById('villeActuelle');
    if (villeEl) {
        const span = villeEl.querySelector('span');
        if (span) span.textContent = AppState.ville;
    }
    
    // Mettre à jour l'argent et diamants
    const moneyEl = document.getElementById('playerMoney');
    if (moneyEl) moneyEl.textContent = AppState.money.toLocaleString() + ' $';
    
    const diamondsEl = document.getElementById('playerDiamonds');
    if (diamondsEl) diamondsEl.textContent = AppState.diamonds.toLocaleString();
    
    // Mettre à jour tous les stocks
    updateAllStocks();
}

// Exporter pour utilisation dans d'autres fichiers
window.AppState = AppState;