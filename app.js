/* FS22 AgroPlanner v2.0 - Lógica Completa com 12 Módulos */

// ─── DADOS BASE ─────────────────────────────────────────────────────────────

const CROPS = [
    { id:'wheat',     name:'Trigo',              emoji:'🌾', price:1010, peak:1,  plantMonths:[9,10],   harvestMonths:[7,8]   },
    { id:'barley',    name:'Cevada',             emoji:'🌾', price:940,  peak:1,  plantMonths:[9,10],   harvestMonths:[6,7]   },
    { id:'oat',       name:'Aveia',              emoji:'🥣', price:1590, peak:1,  plantMonths:[9,10],   harvestMonths:[7,8]   },
    { id:'canola',    name:'Canola',             emoji:'🟡', price:1890, peak:12, plantMonths:[9,10],   harvestMonths:[6,7]   },
    { id:'sorghum',   name:'Sorgo',              emoji:'🌾', price:1290, peak:1,  plantMonths:[4,5],    harvestMonths:[9,10]  },
    { id:'corn',      name:'Milho',              emoji:'🌽', price:1140, peak:7,  plantMonths:[4,5],    harvestMonths:[9,10]  },
    { id:'sunflower', name:'Girassol',           emoji:'🌻', price:1500, peak:3,  plantMonths:[4,5],    harvestMonths:[9,10]  },
    { id:'soybean',   name:'Soja',               emoji:'🫘', price:2330, peak:7,  plantMonths:[4,5,6],  harvestMonths:[9,10]  },
    { id:'potato',    name:'Batata',             emoji:'🥔', price:510,  peak:1,  plantMonths:[3,4],    harvestMonths:[8,9]   },
    { id:'sugarbeet', name:'Beterraba',          emoji:'🍠', price:360,  peak:1,  plantMonths:[3,4],    harvestMonths:[10,11] },
    { id:'grape',     name:'Uva',                emoji:'🍇', price:1600, peak:5,  plantMonths:[],       harvestMonths:[9,10]  },
    { id:'olive',     name:'Azeitona',           emoji:'🫒', price:1700, peak:6,  plantMonths:[],       harvestMonths:[10,11] },
    { id:'cotton',    name:'Algodão',            emoji:'☁️', price:2600, peak:2,  plantMonths:[4,5],    harvestMonths:[8,9]   },
    { id:'sugarcane', name:'Cana-de-Açúcar',     emoji:'🎋', price:320,  peak:7,  plantMonths:[3,4],    harvestMonths:[10,11] },
    { id:'silage',    name:'Silagem',            emoji:'🌿', price:450,  peak:1,  plantMonths:[4,5],    harvestMonths:[9,10]  },
    { id:'hay',       name:'Feno',               emoji:'🌱', price:110,  peak:12, plantMonths:[4,5],    harvestMonths:[6,7]   },
    { id:'grass',     name:'Capim',              emoji:'🍀', price:60,   peak:12, plantMonths:[3,4],    harvestMonths:[5,6,7,8]},
    { id:'straw',     name:'Palha',              emoji:'🍂', price:80,   peak:12, plantMonths:[9,10],   harvestMonths:[7,8]   },
    { id:'woodchips', name:'Cavacos de Madeira', emoji:'🪵', price:200,  peak:1,  plantMonths:[],       harvestMonths:[]      },
];

const FACTORIES = [
    { id:'flour_wheat',    name:'Trigo → Farinha',         inputId:'wheat',     inputName:'Trigo',           outputName:'Farinha',          outputEmoji:'🛍️', ratio:1.25, price:1850, peak:11 },
    { id:'bread_flour',    name:'Trigo → Pão (via Farinha)',inputId:'wheat',     inputName:'Trigo (via Farinha)',outputName:'Pão Fresco',      outputEmoji:'🍞', ratio:1.04, price:3250, peak:12 },
    { id:'oil_canola',     name:'Canola → Óleo',           inputId:'canola',    inputName:'Canola',          outputName:'Óleo de Canola',    outputEmoji:'🍾', ratio:2.0,  price:3550, peak:6  },
    { id:'oil_sunflower',  name:'Girassol → Óleo',         inputId:'sunflower', inputName:'Girassol',        outputName:'Óleo de Girassol',  outputEmoji:'🍾', ratio:2.0,  price:3200, peak:6  },
    { id:'raisins_grapes', name:'Uva → Passas',            inputId:'grape',     inputName:'Uva',             outputName:'Passas de Uva',     outputEmoji:'🍇', ratio:1.05, price:2900, peak:12 },
    { id:'juice_grapes',   name:'Uva → Suco',              inputId:'grape',     inputName:'Uva',             outputName:'Suco de Uva',       outputEmoji:'🧃', ratio:1.2,  price:2600, peak:12 },
    { id:'oil_olive',      name:'Azeitona → Azeite',       inputId:'olive',     inputName:'Azeitona',        outputName:'Azeite de Oliva',   outputEmoji:'🍾', ratio:1.5,  price:4200, peak:6  },
    { id:'sugar_beet',     name:'Beterraba → Açúcar',      inputId:'sugarbeet', inputName:'Beterraba',       outputName:'Açúcar Refinado',   outputEmoji:'🧂', ratio:2.0,  price:1200, peak:10 },
    { id:'fabric_cotton',  name:'Algodão → Tecido',        inputId:'cotton',    inputName:'Algodão',         outputName:'Tecido',            outputEmoji:'🧶', ratio:2.0,  price:5200, peak:11 },
    { id:'clothes_fabric', name:'Algodão → Roupas',        inputId:'cotton',    inputName:'Algodão',         outputName:'Roupas de Grife',   outputEmoji:'👕', ratio:1.0,  price:14500,peak:10 },
];

const ANIMALS = [
    { species:'cows',     name:'Vacas Leiteiras', emoji:'🐄', feedId:'silage',  feedName:'Silagem/TMR/Feno', feedPerMonth:750,  subName:'Leite',  subEmoji:'🥛', subPerMonth:400, subPrice:1450, subPeak:12 },
    { species:'sheep',    name:'Ovelhas',         emoji:'🐑', feedId:'grass',   feedName:'Capim ou Feno',    feedPerMonth:150,  subName:'Lã',     subEmoji:'🧶', subPerMonth:60,  subPrice:2100, subPeak:11 },
    { species:'chickens', name:'Galinhas',        emoji:'🐔', feedId:'wheat',   feedName:'Trigo/Cevada/Sorgo',feedPerMonth:5,  subName:'Ovos',   subEmoji:'🥚', subPerMonth:4.5, subPrice:2400, subPeak:11 },
    { species:'pigs',     name:'Porcos',          emoji:'🐖', feedId:'corn',    feedName:'Milho/Ração',      feedPerMonth:250,  subName:'Esterco',subEmoji:'💩', subPerMonth:120, subPrice:80,   subPeak:1  },
];

const IMPLEMENTS = [
    { id: 'mower', name: 'Segadeira', cost: 25000 },
    { id: 'baler', name: 'Enfardadeira', cost: 55000 },
    { id: 'wrapper', name: 'Empacotadora', cost: 40000 },
    { id: 'planter_pf', name: 'Plantadeira de Precisão', cost: 110000 },
    { id: 'harvester', name: 'Colheitadeira Avançada', cost: 300000 },
    { id: 'bga_plant', name: 'Usina BGA', cost: 1500000 }
];

const FIELDS = {
    wheat:     { yield:9600,   seeds:150, fert:300, lime:100 },
    barley:    { yield:10800,  seeds:150, fert:300, lime:100 },
    oat:       { yield:8000,   seeds:150, fert:300, lime:100 },
    canola:    { yield:5800,   seeds:150, fert:300, lime:100 },
    sorghum:   { yield:8200,   seeds:150, fert:300, lime:100 },
    corn:      { yield:11200,  seeds:150, fert:300, lime:100 },
    sunflower: { yield:5200,   seeds:150, fert:300, lime:100 },
    soybean:   { yield:4500,   seeds:150, fert:300, lime:100 },
    potato:    { yield:41000,  seeds:250, fert:350, lime:100 },
    sugarbeet: { yield:58000,  seeds:200, fert:350, lime:100 },
    grape:     { yield:12000,  seeds:80,  fert:200, lime:50  },
    olive:     { yield:10000,  seeds:80,  fert:200, lime:50  },
    cotton:    { yield:4950,   seeds:120, fert:250, lime:100 },
    sugarcane: { yield:113000, seeds:300, fert:300, lime:100 },
};

const MONTHS = {1:'Janeiro',2:'Fevereiro',3:'Março',4:'Abril',5:'Maio',6:'Junho',7:'Julho',8:'Agosto',9:'Setembro',10:'Outubro',11:'Novembro',12:'Dezembro'};
const MONTHS_SHORT = {1:'JAN',2:'FEV',3:'MAR',4:'ABR',5:'MAI',6:'JUN',7:'JUL',8:'AGO',9:'SET',10:'OUT',11:'NOV',12:'DEZ'};

// ─── ESTADO GLOBAL ──────────────────────────────────────────────────────────

let S = {
    difficulty: 'normal',
    envScore: 50,
    activeTab: 'stocks',
    searchQuery: '',
    stocks: {},
    wishlist: [],
    factory:   { selectedId: 'flour_wheat', inputVolume: 10000 },
    animals:   { species: 'cows', qty: 0 },
    fields:    { cropId: 'soybean', ha: 5 },
    contract:  { cropId: 'wheat', expectedYield: 50000, surplusPercent: 20 },
    bga:       { silage: 50000, manure: 0, slurry: 0, price: 0.35 },
    logistics: { cropId: 'wheat', capacity: 25000, distance: 2.5 },
    costs:     { loan: 0, interest: 1.5, maintenance: 0 },
    sale:      { cropId: 'wheat', qty: 0, price: 1010, month: 1, place: '' },
    transactions: [],
    strategyOrders: [],
    ownedFactories: [],
    ownedAnimals: [],
    ownedImplements: [],
    ownedItemsList: [],
};

// ─── INICIALIZAÇÃO ──────────────────────────────────────────────────────────

async function init() {
    await loadState();
    setupSidebar();
    setupTabs();
    setupControls();
    populateSelects();
    renderAll();
}

async function loadState() {
    let loadedFromServer = false;

    try {
        const response = await fetch('/api/state', { cache: 'no-store' });
        if (response.ok) {
            const data = await response.json();
            if (data.state) {
                S = { ...S, ...data.state };
                loadedFromServer = true;
            }
        }
    } catch(e) {}

    try {
        const saved = localStorage.getItem('fs22_v2');
        if (saved && !loadedFromServer) {
            S = { ...S, ...JSON.parse(saved) };
            save();
        }
    } catch(e) {}

    CROPS.forEach(c => {
        if (!S.stocks[c.id]) S.stocks[c.id] = { qty: 0, price: c.price };
    });
    if (!S.sale) S.sale = { cropId: 'wheat', qty: 0, price: CROPS[0].price, month: 1, place: '' };
    if (!Array.isArray(S.transactions)) S.transactions = [];
    if (!S.sale.cropId || !S.stocks[S.sale.cropId]) S.sale.cropId = 'wheat';
    if (!S.sale.price) S.sale.price = S.stocks[S.sale.cropId]?.price || CROPS[0].price;
    if (!Array.isArray(S.strategyOrders)) S.strategyOrders = [];
    if (!Array.isArray(S.ownedFactories)) S.ownedFactories = [];
    // Ensure no owned animals and zero quantity on load
    S.ownedAnimals = [];
    S.animals.qty = 0;
    if (!Array.isArray(S.ownedImplements)) S.ownedImplements = [];
    if (!Array.isArray(S.ownedItemsList)) S.ownedItemsList = [];
    setSaveStatus(loadedFromServer ? 'Salvo no banco' : 'Pronto');
}

function save() {
    try {
        localStorage.setItem('fs22_v2', JSON.stringify(S));
    } catch(e) {}

    setSaveStatus('Salvando...');
    queueServerSave();
}

let saveTimer = null;

function queueServerSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
        try {
            await fetch('/api/state', {
                method: 'PUT',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ state: S })
            });
            setSaveStatus('Salvo agora');
        } catch(e) {
            setSaveStatus('Erro ao salvar');
        }
    }, 250);
}

function setSaveStatus(text) {
    const el = document.getElementById('save-status');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('save-error', text.toLowerCase().includes('erro'));
}

// ─── ABAS E SIDEBAR ─────────────────────────────────────────────────────────

function setupSidebar() {
    const overlay = document.getElementById('sidebar-overlay');
    const sidebar = document.getElementById('app-sidebar');
    const toggleBtn = document.getElementById('menu-toggle-btn');
    const closeBtn = document.getElementById('close-menu-btn');

    function openMenu() {
        if(sidebar) sidebar.classList.add('open');
        if(overlay) overlay.classList.add('open');
    }
    function closeMenu() {
        if(sidebar) sidebar.classList.remove('open');
        if(overlay) overlay.classList.remove('open');
    }

    toggleBtn?.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    overlay?.addEventListener('click', closeMenu);
}

function setupTabs() {
    const tabs = document.querySelectorAll('.sidebar-nav .tab-btn');
    const views = ['dashboard','strategy','stocks','operations','industry','trade','finances','calendar','system'];

    if (!views.includes(S.activeTab)) S.activeTab = 'dashboard';

    tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === S.activeTab);
        const view = document.getElementById(`${tab.dataset.tab}-view`);
        if (view) view.classList.toggle('hidden', tab.dataset.tab !== S.activeTab);
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            S.activeTab = tab.dataset.tab;
            save();
            views.forEach(v => {
                const el = document.getElementById(`${v}-view`);
                if (el) el.classList.toggle('hidden', v !== S.activeTab);
            });
            if (window.innerWidth <= 900) {
                document.getElementById('app-sidebar')?.classList.remove('open');
                document.getElementById('sidebar-overlay')?.classList.remove('open');
            }
            renderAll();
        });
    });
}

function switchTab(tabId) {
    const tab = document.querySelector(`.sidebar-nav .tab-btn[data-tab="${tabId}"]`);
    if (tab) tab.click();
    else {
        const fallback = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
        if (fallback) fallback.click();
    }
}

// ─── CONTROLES GLOBAIS ──────────────────────────────────────────────────────

function setupControls() {
    const diff = document.getElementById('difficulty-select');
    if (diff) {
        diff.value = S.difficulty;
        diff.addEventListener('change', e => { S.difficulty = e.target.value; save(); renderAll(); });
    }

    const slider = document.getElementById('env-score-slider');
    const scoreEl = document.getElementById('score-display');
    if (slider && scoreEl) {
        slider.value = S.envScore;
        scoreEl.textContent = S.envScore;
        slider.addEventListener('input', e => {
            S.envScore = +e.target.value;
            scoreEl.textContent = S.envScore;
            updateEnvLabel();
            save();
            renderAll();
        });
        updateEnvLabel();
    }

    const search = document.getElementById('search-input');
    if (search) {
        search.value = S.searchQuery;
        search.addEventListener('input', e => { S.searchQuery = e.target.value.toLowerCase(); renderSilo(); });
    }

    document.querySelectorAll('[data-jump-tab]').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
    });

    const clearBtn = document.getElementById('clear-storage-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Zerar todos os estoques do silo?')) {
                CROPS.forEach(c => S.stocks[c.id].qty = 0);
                save(); renderAll();
            }
        });
    }

    bindInput('factory-volume', v => { S.factory.inputVolume = +v; renderFactories(); });
    bindSelect('factory-select', v => { S.factory.selectedId = v; renderFactories(); });

    document.getElementById('factory-owned-check')?.addEventListener('change', (e) => {
        if(e.target.checked) {
            if(!S.ownedFactories.includes(S.factory.selectedId)) S.ownedFactories.push(S.factory.selectedId);
        } else {
            S.ownedFactories = S.ownedFactories.filter(x => x !== S.factory.selectedId);
        }
        save(); renderStrategy();
    });

    bindSelect('animal-select', v => { S.animals.species = v; renderAnimals(); });
    bindInput('animal-qty', v => { S.animals.qty = +v; renderAnimals(); });

    document.getElementById('animal-owned-check')?.addEventListener('change', (e) => {
        if(e.target.checked) {
            if(!S.ownedAnimals.includes(S.animals.species)) S.ownedAnimals.push(S.animals.species);
        } else {
            S.ownedAnimals = S.ownedAnimals.filter(x => x !== S.animals.species);
        }
        save(); renderStrategy();
    });

    bindSelect('field-crop-select', v => { S.fields.cropId = v; renderFields(); });
    bindInput('field-hectares', v => { S.fields.ha = +v; renderFields(); });
    document.getElementById('add-harvest-btn')?.addEventListener('click', addHarvestToSilo);

    bindSelect('contract-crop', v => { S.contract.cropId = v; renderContracts(); });
    bindInput('contract-yield', v => { S.contract.expectedYield = +v; renderContracts(); });
    bindInput('contract-surplus', v => { S.contract.surplusPercent = +v; renderContracts(); });
    document.getElementById('add-surplus-btn')?.addEventListener('click', addSurplusToSilo);

    bindInput('bga-silage', v => { S.bga.silage = +v; renderBGA(); });
    bindInput('bga-manure', v => { S.bga.manure = +v; renderBGA(); });
    bindInput('bga-slurry', v => { S.bga.slurry = +v; renderBGA(); });
    bindInput('bga-price', v => { S.bga.price = +v; renderBGA(); });

    bindSelect('logistics-crop', v => { S.logistics.cropId = v; renderLogistics(); });
    bindInput('logistics-capacity', v => { S.logistics.capacity = +v; renderLogistics(); });
    bindInput('logistics-distance', v => { S.logistics.distance = +v; renderLogistics(); });

    bindSelect('sale-crop-select', v => {
        S.sale.cropId = v;
        S.sale.price = S.stocks[v]?.price || CROPS.find(c => c.id === v)?.price || 0;
        setVal('sale-price', S.sale.price);
        renderSale();
    });
    bindInput('sale-qty', v => { S.sale.qty = +v; renderSale(); });
    bindInput('sale-price', v => { S.sale.price = +v; renderSale(); });
    bindSelect('sale-month', v => { S.sale.month = +v; renderSale(); });
    bindInput('sale-place', v => { S.sale.place = v; });
    document.getElementById('confirm-sale-btn')?.addEventListener('click', confirmSale);

    bindInput('costs-loan', v => { S.costs.loan = +v; renderCosts(); });
    bindInput('costs-interest', v => { S.costs.interest = +v; renderCosts(); });
    bindInput('costs-maintenance', v => { S.costs.maintenance = +v; renderCosts(); });

    document.getElementById('add-wish-btn')?.addEventListener('click', addWish);
    document.getElementById('add-strategy-btn')?.addEventListener('click', addStrategyOrder);

    document.getElementById('clear-history-btn')?.addEventListener('click', clearHistory);
    document.getElementById('export-data-btn')?.addEventListener('click', exportData);
    document.getElementById('import-data-input')?.addEventListener('change', importData);
    document.getElementById('copy-link-btn')?.addEventListener('click', copyCurrentLink);

    preloadInputs();
    loadNetworkInfo();
    setupServiceWorker();
}

function preloadInputs() {
    setVal('factory-volume', S.factory.inputVolume);
    setVal('animal-qty', S.animals.qty);
    setVal('field-hectares', S.fields.ha);
    setVal('contract-yield', S.contract.expectedYield);
    setVal('contract-surplus', S.contract.surplusPercent);
    setVal('bga-silage', S.bga.silage);
    setVal('bga-manure', S.bga.manure);
    setVal('bga-slurry', S.bga.slurry);
    setVal('bga-price', S.bga.price);
    setVal('logistics-capacity', S.logistics.capacity);
    setVal('logistics-distance', S.logistics.distance);
    setVal('sale-qty', S.sale.qty);
    setVal('sale-price', S.sale.price);
    setVal('sale-place', S.sale.place);
    setVal('costs-loan', S.costs.loan);
    setVal('costs-interest', S.costs.interest);
    setVal('costs-maintenance', S.costs.maintenance);
}

function setVal(id, val) { const el = document.getElementById(id); if (el) el.value = val; }
function bindInput(id, fn) { document.getElementById(id)?.addEventListener('input', e => fn(e.target.value)); }
function bindSelect(id, fn) { document.getElementById(id)?.addEventListener('change', e => fn(e.target.value)); }

function populateSelects() {
    const factSel = document.getElementById('factory-select');
    if (factSel) {
        factSel.innerHTML = FACTORIES.map(f => `<option value="${f.id}">${f.outputEmoji} ${f.name}</option>`).join('');
        factSel.value = S.factory.selectedId;
    }

    const fieldSel = document.getElementById('field-crop-select');
    if (fieldSel) {
        fieldSel.innerHTML = Object.keys(FIELDS).map(k => {
            const c = CROPS.find(cr => cr.id === k);
            return `<option value="${k}">${c?.emoji || ''} ${c?.name || k}</option>`;
        }).join('');
        fieldSel.value = S.fields.cropId;
    }

    const contractSel = document.getElementById('contract-crop');
    if (contractSel) {
        contractSel.innerHTML = CROPS.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
        contractSel.value = S.contract.cropId;
    }

    const logSel = document.getElementById('logistics-crop');
    if (logSel) {
        logSel.innerHTML = CROPS.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
        logSel.value = S.logistics.cropId;
    }

    const saleSel = document.getElementById('sale-crop-select');
    if (saleSel) {
        saleSel.innerHTML = CROPS.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
        saleSel.value = S.sale.cropId;
    }

    const saleMonth = document.getElementById('sale-month');
    if (saleMonth) {
        saleMonth.innerHTML = Object.entries(MONTHS).map(([m, name]) => `<option value="${m}">${name}</option>`).join('');
        saleMonth.value = S.sale.month || 1;
    }
    
    const stratSel = document.getElementById('strategy-crop-select');
    if (stratSel) {
        stratSel.innerHTML = CROPS.map(c => `<option value="${c.id}">${c.emoji} ${c.name}</option>`).join('');
    }

    const wishCat = document.getElementById('wish-category');
    const wishItemContainer = document.getElementById('wish-item-container');
    const wishCustomContainer = document.getElementById('wish-custom-name-container');
    const wishItemSel = document.getElementById('wish-item-select');
    const wishCost = document.getElementById('wish-cost');

    function updateWishlistOptions() {
        if(!wishCat || !wishItemSel) return;
        const cat = wishCat.value;
        if(cat === 'custom') {
            wishItemContainer.classList.add('hidden');
            wishCustomContainer.classList.remove('hidden');
            wishCost.value = '';
        } else {
            wishItemContainer.classList.remove('hidden');
            wishCustomContainer.classList.add('hidden');
            
            let options = [];
            if(cat === 'factory') options = FACTORIES.map(f => ({id: f.id, name: f.outputName + ' (Fábrica)', cost: 150000}));
            if(cat === 'animal') options = ANIMALS.map(a => ({id: a.species, name: 'Pasto/Galinheiro: ' + a.name, cost: 50000}));
            if(cat === 'implement') options = IMPLEMENTS.map(i => ({id: i.id, name: i.name, cost: i.cost}));
            
            wishItemSel.innerHTML = options.map(o => `<option value="${o.id}" data-cost="${o.cost}">${o.name}</option>`).join('');
            if(options.length) wishCost.value = options[0].cost;
        }
    }

    if(wishCat) {
        wishCat.addEventListener('change', updateWishlistOptions);
        updateWishlistOptions();
    }
    if(wishItemSel) {
        wishItemSel.addEventListener('change', (e) => {
            const opt = e.target.options[e.target.selectedIndex];
            wishCost.value = opt.dataset.cost;
        });
    }
}

// ─── FÓRMULAS BASE ──────────────────────────────────────────────────────────

function diffMult() {
    return S.difficulty === 'easy' ? 1.5 : S.difficulty === 'hard' ? 0.5 : 1.0;
}

function envMult() {
    return 1 + ((S.envScore - 50) * 0.3) / 100;
}

function finalPrice(basePrice) {
    return Math.round(basePrice * diffMult() * envMult());
}

function revenue(litres, basePrice) {
    if (litres <= 0) return 0;
    return Math.round((litres / 1000) * finalPrice(basePrice));
}

function updateEnvLabel() {
    const bonus = ((S.envScore - 50) * 0.3).toFixed(1);
    const el = document.getElementById('env-bonus-pct-label');
    if (!el) return;
    if (bonus > 0) { el.textContent = `(+${bonus}%)`; el.style.color = 'var(--neon)'; }
    else if (bonus < 0) { el.textContent = `(${bonus}%)`; el.style.color = 'var(--red)'; }
    else { el.textContent = '(neutro)'; el.style.color = 'var(--muted)'; }
}

function R$(val) { return `R$ ${Math.round(val).toLocaleString('pt-BR')}`; }
function L(val)  { return `${Math.round(val).toLocaleString('pt-BR')} L`; }

// ─── RENDER CENTRAL ─────────────────────────────────────────────────────────

function renderAll() {
    updateDashboard();
    renderSilo();
    renderWealthChart();
    renderSale();
    renderFactories();
    renderAnimals();
    renderFields();
    renderBGA();
    renderContracts();
    renderLogistics();
    renderCosts();
    renderProfitability();
    renderSchedule();
    renderWishlist();
    renderHistory();
    renderSeasonality();
    renderStrategy();
}

// ─── DASHBOARD ──────────────────────────────────────────────────────────────

function updateDashboard() {
    let totalRev = 0, totalL = 0, count = 0;
    CROPS.forEach(c => {
        const st = S.stocks[c.id];
        if (st?.qty > 0) { totalRev += revenue(st.qty, st.price); totalL += st.qty; count++; }
    });

    setText('total-revenue', R$(totalRev));
    setText('total-litres', L(totalL));
    setText('active-crops-count', count);

    const mult = envMult();
    const bonusPct = ((mult - 1) * 100).toFixed(1);
    const envEl = document.getElementById('env-bonus-value');
    if (envEl) {
        envEl.textContent = `${bonusPct > 0 ? '+' : ''}${bonusPct}%`;
        envEl.style.color = mult > 1 ? 'var(--neon)' : mult < 1 ? 'var(--red)' : 'var(--text)';
    }

    const bgaRev = calcBGAMonthly();
    setText('bga-monthly-revenue', R$(bgaRev));

    const totalLogLitres = CROPS.reduce((a, c) => a + (S.stocks[c.id]?.qty || 0), 0);
    const cap = S.logistics.capacity || 25000;
    setText('total-trips', totalLogLitres > 0 ? Math.ceil(totalLogLitres / cap) : 0);
}

function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }

// ─── SILO ────────────────────────────────────────────────────────────────────

function renderSilo() {
    const grid = document.getElementById('crops-grid');
    if (!grid) return;

    const query = S.searchQuery;
    const list = query ? CROPS.filter(c => c.name.toLowerCase().includes(query) || c.id.includes(query)) : CROPS;

    if (!list.length) {
        grid.innerHTML = `<div style="color:var(--muted);padding:2rem;font-size:.9rem;">Nenhuma cultura encontrada para "${query}"</div>`;
        return;
    }

    grid.innerHTML = list.map(crop => {
        const st = S.stocks[crop.id];
        const qty  = st.qty;
        const prc  = st.price;
        const fp   = finalPrice(prc);
        const rev  = revenue(qty, prc);
        const active = qty > 0;

        const envBonus = (envMult() - 1) * 100;
        let bonusText = '', bonusClass = '';
        if (active && Math.abs(envBonus) > 0.01) {
            const bonusVal = Math.round((qty / 1000) * prc * diffMult() * (envBonus / 100));
            bonusText = bonusVal > 0 ? `+${R$(bonusVal)}` : `-${R$(Math.abs(bonusVal))}`;
            bonusClass = bonusVal > 0 ? 'bonus-positive' : 'bonus-negative';
        }

        return `
        <div class="crop-card ${active ? 'active-stock' : ''}" data-id="${crop.id}">
            <div class="crop-header">
                <div class="crop-emoji-box">${crop.emoji}</div>
                <div class="crop-title">
                    <h3>${crop.name}</h3>
                    <span class="peak-badge">🎯 Pico: ${MONTHS[crop.peak]}</span>
                </div>
            </div>
            <div class="crop-inputs">
                <div class="field">
                    <label>Estoque</label>
                    <div class="input-wrap">
                        <input type="number" id="qty-${crop.id}" min="0" placeholder="0" value="${qty || ''}"
                            oninput="onQtyChange('${crop.id}', this.value)">
                        <span class="unit">L</span>
                    </div>
                </div>
                <div class="field">
                    <label>Preço/1k L</label>
                    <div class="input-wrap">
                        <input type="number" id="prc-${crop.id}" min="0" placeholder="${crop.price}" value="${prc || ''}"
                            oninput="onPriceChange('${crop.id}', this.value)">
                        <span class="unit">R$</span>
                    </div>
                </div>
            </div>
            <div class="crop-result">
                <div style="display:flex;flex-direction:column;gap:.2rem;">
                    <span style="font-size:.78rem;color:var(--muted)">Preço final c/ mods: <strong style="color:var(--neon)">${R$(fp)}/1kL</strong></span>
                    ${bonusText ? `<span style="font-size:.78rem;" class="${bonusClass}">PF: ${bonusText}</span>` : ''}
                </div>
                <span class="crop-result-value">${R$(rev)}</span>
            </div>
        </div>`;
    }).join('');
}

window.onQtyChange = function(id, val) {
    S.stocks[id].qty = parseInt(val) || 0;
    save();
    updateDashboard();
    renderWealthChart();
    refreshCard(id);
};

window.onPriceChange = function(id, val) {
    const v = parseInt(val);
    S.stocks[id].price = (v && v > 0) ? v : CROPS.find(c => c.id === id).price;
    save();
    updateDashboard();
    renderWealthChart();
    refreshCard(id);
};

function refreshCard(cropId) {
    const card = document.querySelector(`.crop-card[data-id="${cropId}"]`);
    if (!card) return;
    const st = S.stocks[cropId];
    const qty = st.qty, prc = st.price;
    const fp = finalPrice(prc);
    const rev = revenue(qty, prc);
    const active = qty > 0;
    card.classList.toggle('active-stock', active);

    const envBonus = (envMult() - 1) * 100;
    let bonusText = '', bonusClass = '';
    if (active && Math.abs(envBonus) > 0.01) {
        const bonusVal = Math.round((qty / 1000) * prc * diffMult() * (envBonus / 100));
        bonusText = bonusVal > 0 ? `+${R$(bonusVal)}` : `-${R$(Math.abs(bonusVal))}`;
        bonusClass = bonusVal > 0 ? 'bonus-positive' : 'bonus-negative';
    }

    const res = card.querySelector('.crop-result');
    if (res) res.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:.2rem;">
            <span style="font-size:.78rem;color:var(--muted)">Preço final c/ mods: <strong style="color:var(--neon)">${R$(fp)}/1kL</strong></span>
            ${bonusText ? `<span style="font-size:.78rem;" class="${bonusClass}">PF: ${bonusText}</span>` : ''}
        </div>
        <span class="crop-result-value">${R$(rev)}</span>`;
}

// ─── GRÁFICO DE RIQUEZA ──────────────────────────────────────────────────────

function renderWealthChart() {
    const el = document.getElementById('chart-bars-list');
    if (!el) return;

    const list = CROPS
        .filter(c => S.stocks[c.id].qty > 0)
        .map(c => ({ name: c.name, emoji: c.emoji, rev: revenue(S.stocks[c.id].qty, S.stocks[c.id].price) }))
        .sort((a, b) => b.rev - a.rev);

    const total = list.reduce((s, x) => s + x.rev, 0);

    if (!total) {
        el.innerHTML = `<p class="muted-text small" style="padding:1rem 0;">Adicione estoques no silo para ver o gráfico de riqueza.</p>`;
        return;
    }

    el.innerHTML = list.map(item => {
        const pct = Math.round((item.rev / total) * 100);
        return `
        <div class="chart-row">
            <div class="chart-meta">
                <span>${item.emoji} ${item.name} (${pct}%)</span>
                <span class="gold-text">${R$(item.rev)}</span>
            </div>
            <div class="chart-bar-outer"><div class="chart-bar-inner" style="width:${pct}%"></div></div>
        </div>`;
    }).join('');
}

// ─── FÁBRICAS & VENDAS ──────────────────────────────────────────────────────

function renderSale() {
    const crop = CROPS.find(c => c.id === S.sale.cropId) || CROPS[0];
    const st = S.stocks[crop.id] || { qty: 0, price: crop.price };
    const qty = Number(S.sale.qty) || 0;
    const price = Number(S.sale.price) || 0;
    const total = Math.round((qty / 1000) * price);
    const remaining = Math.max(0, st.qty - qty);

    setText('sale-available-stock', L(st.qty));
    setText('sale-total-value', R$(total));
    setText('sale-remaining-stock', L(remaining));

    const saleSel = document.getElementById('sale-crop-select');
    if (saleSel && saleSel.value !== crop.id) saleSel.value = crop.id;
}

window.startSale = function(cropId) {
    const crop = CROPS.find(c => c.id === cropId);
    if (!crop) return;
    S.sale.cropId = crop.id;
    S.sale.qty = S.stocks[crop.id]?.qty || 0;
    S.sale.price = S.stocks[crop.id]?.price || crop.price;
    setVal('sale-qty', S.sale.qty);
    setVal('sale-price', S.sale.price);
    const saleSel = document.getElementById('sale-crop-select');
    if (saleSel) saleSel.value = crop.id;
    switchTab('sales');
    renderSale();
};

function confirmSale() {
    const crop = CROPS.find(c => c.id === S.sale.cropId);
    if (!crop) return alert('Selecione uma cultura valida.');
    const st = S.stocks[crop.id];
    const qty = Math.round(Number(S.sale.qty) || 0);
    const price = Math.round(Number(S.sale.price) || 0);
    const place = String(S.sale.place || '').trim();
    const month = Number(S.sale.month) || 1;

    if (qty <= 0) return alert('Informe a quantidade exata vendida no jogo.');
    if (price <= 0) return alert('Informe o preco do jogo por 1.000 L.');
    if (qty > st.qty) return alert(`Voce tem apenas ${L(st.qty)} no silo.`);

    const total = Math.round((qty / 1000) * price);
    const ok = confirm(`Confirmar venda de ${L(qty)} de ${crop.name} por ${R$(price)}/1.000 L?\n\nTotal: ${R$(total)}\nEstoque restante: ${L(st.qty - qty)}`);
    if (!ok) return;

    st.qty -= qty;
    addTransaction({ type: 'sale', cropId: crop.id, cropName: crop.name, qty: -qty, price, total, month, place });
    S.sale.qty = 0;
    setVal('sale-qty', 0);
    save();
    renderAll();
}

function addTransaction(data) {
    S.transactions.unshift({ id: Date.now().toString(), createdAt: new Date().toISOString(), ...data });
    S.transactions = S.transactions.slice(0, 500);
}

function renderHistory() {
    const summary = document.getElementById('history-summary');
    const list = document.getElementById('history-list');
    if (!summary || !list) return;

    const sales = S.transactions.filter(t => t.type === 'sale');
    const income = sales.reduce((sum, t) => sum + (t.total || 0), 0);
    const soldLitres = sales.reduce((sum, t) => sum + Math.abs(t.qty || 0), 0);

    summary.innerHTML = `
        <div class="summary-grid">
            <div class="summary-card"><span>Vendas</span><strong>${sales.length}</strong></div>
            <div class="summary-card"><span>Receita registrada</span><strong>${R$(income)}</strong></div>
            <div class="summary-card"><span>Volume vendido</span><strong>${L(soldLitres)}</strong></div>
        </div>`;

    if (!S.transactions.length) {
        list.innerHTML = `<p class="muted-text small">Nenhuma movimentacao registrada ainda.</p>`;
        return;
    }

    list.innerHTML = S.transactions.map(t => {
        const crop = CROPS.find(c => c.id === t.cropId);
        const title = t.type === 'sale' ? 'Venda' : 'Entrada';
        const qtyText = t.qty < 0 ? `-${L(Math.abs(t.qty))}` : `+${L(t.qty || 0)}`;
        const monthText = t.month ? MONTHS[t.month] : '';
        return `
        <div class="history-item">
            <div>
                <strong>${title}: ${crop?.emoji || ''} ${escapeHtml(t.cropName || crop?.name || 'Item')}</strong>
                <span>${qtyText}${monthText ? ` em ${monthText}` : ''}${t.place ? ` - ${escapeHtml(t.place)}` : ''}</span>
            </div>
            <div class="history-value">${t.total ? R$(t.total) : ''}</div>
        </div>`;
    }).join('');
}

function clearHistory() {
    if (!confirm('Limpar todo o historico de movimentacoes? O estoque atual nao sera alterado.')) return;
    S.transactions = [];
    save();
    renderHistory();
}

function exportData() {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), state: S }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fs22-agroplanner-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

function importData(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const parsed = JSON.parse(reader.result);
            const state = parsed.state || parsed;
            if (!state || typeof state !== 'object') throw new Error('Backup invalido');
            if (!confirm('Importar este backup e substituir os dados atuais?')) return;
            S = { ...S, ...state };
            save();
            location.reload();
        } catch {
            alert('Nao foi possivel importar este arquivo.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
}

async function loadNetworkInfo() {
    const el = document.getElementById('network-links');
    if (!el) return;
    try {
        const res = await fetch('/api/info', { cache: 'no-store' });
        const info = await res.json();
        const links = [location.href, ...(info.networkUrls || [])].filter((v, i, arr) => v && arr.indexOf(v) === i);
        el.innerHTML = links.map(url => `<a href="${url}" target="_blank" rel="noopener">${url}</a>`).join('');
    } catch {
        el.innerHTML = `<span class="muted-text small">${location.href}</span>`;
    }
}

async function copyCurrentLink() {
    try {
        await navigator.clipboard.writeText(location.href);
        alert('Link copiado.');
    } catch {
        alert(location.href);
    }
}

function setupServiceWorker() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function renderFactories() {
    const f = FACTORIES.find(x => x.id === S.factory.selectedId);
    if (!f) return;

    const cb = document.getElementById('factory-owned-check');
    if (cb) cb.checked = S.ownedFactories.includes(S.factory.selectedId);

    const vol  = S.factory.inputVolume;
    const st   = S.stocks[f.inputId];
    const rawRev = revenue(vol, st.price);
    const outVol = Math.round(vol / f.ratio);
    const procPrice = finalPrice(f.price);
    const procRev   = Math.round((outVol / 1000) * procPrice);
    const extra     = procRev - rawRev;

    setText('factory-available-stock', L(st.qty));
    setText('factory-raw-revenue', R$(rawRev));
    setText('factory-output-volume', L(outVol));
    setText('factory-rates', `${R$(procPrice)} / 1.000 L`);
    setText('factory-processed-revenue', R$(procRev));
    setText('flow-input', `${CROPS.find(c=>c.id===f.inputId)?.emoji || ''} ${L(vol)} de ${f.inputName}`);
    setText('flow-output', `${f.outputEmoji} ${L(outVol)} de ${f.outputName}`);
    setText('factory-ratio', `Taxa: ${f.ratio.toFixed(2)}:1 — ${f.ratio.toFixed(2)} L de ${f.inputName} → 1 L de ${f.outputName}`);

    const card = document.getElementById('factory-profit-comparison-card');
    if (card) {
        if (extra > 0) {
            card.style.cssText = 'background:rgba(245,158,11,.08);border-color:rgba(245,158,11,.3);border-radius:12px;padding:1.25rem;text-align:center;display:flex;flex-direction:column;gap:.35rem;box-shadow:var(--glow-gold);border:1px solid';
            card.innerHTML = `<span class="verdict-label gold-text">PROCESSAR É MAIS LUCRATIVO!</span><span class="verdict-value gold-text">${R$(extra)}</span><span class="muted-text small">+${Math.round((extra/rawRev)*100)}% a mais do que vender bruto</span>`;
        } else {
            card.style.cssText = 'background:rgba(239,68,68,.08);border-color:rgba(239,68,68,.3);border-radius:12px;padding:1.25rem;text-align:center;display:flex;flex-direction:column;gap:.35rem;border:1px solid';
            card.innerHTML = `<span class="verdict-label red-text">VENDER BRUTO É MELHOR</span><span class="verdict-value red-text">${R$(extra)}</span><span class="muted-text small">Nesta dificuldade, processar gera menos retorno</span>`;
        }
    }
}

// ─── ANIMAIS ─────────────────────────────────────────────────────────────────

function renderAnimals() {
    const grid = document.getElementById('animals-cards-container');
    if (!grid) return;

    const cb = document.getElementById('animal-owned-check');
    if (cb) cb.checked = S.ownedAnimals.includes(S.animals.species);

    const selectedQty = S.animals.qty;

    grid.innerHTML = ANIMALS.map(animal => {
        const isSelected = animal.species === S.animals.species;
        const qty = isSelected ? selectedQty : 10;
        const feedNeeded = animal.feedPerMonth * qty;
        const feedStock  = S.stocks[animal.feedId]?.qty || 0;
        const monthsCover = feedNeeded > 0 ? (feedStock / feedNeeded).toFixed(1) : '∞';

        let badgeClass = 'stock-danger', badgeText = `⚠️ ${monthsCover} meses (crítico!)`;
        if (monthsCover >= 6) { badgeClass = 'stock-ok'; badgeText = `✅ ${monthsCover} meses`; }
        else if (monthsCover >= 3) { badgeClass = 'stock-warn'; badgeText = `⚠️ ${monthsCover} meses`; }

        const subYield = animal.subPerMonth * qty;
        const subRev   = revenue(subYield, animal.subPrice);

        return `
        <div class="animal-card ${isSelected ? 'active-stock' : ''}">
            <div class="animal-header">
                <span class="animal-emoji">${animal.emoji}</span>
                <div>
                    <h3 style="font-size:1rem;font-weight:700;${isSelected ? 'color:var(--neon)' : ''}">${animal.name}</h3>
                    <span class="muted-text small">Rebanho: ${qty} animais</span>
                </div>
            </div>
            <div class="result-list">
                <div class="result-row"><span>Alimento Necessário/mês:</span><span class="neon-text">${L(feedNeeded)}</span></div>
                <div class="result-row"><span>Tipo de Alimento:</span><span>${animal.feedName}</span></div>
                <div class="result-row"><span>Estoque no Silo:</span><span>${L(feedStock)}</span></div>
                <div class="result-row"><span>Segurança Alimentar:</span><span class="stock-badge ${badgeClass}">${badgeText}</span></div>
                <div class="result-row" style="margin-top:.5rem;border-top:1px dashed rgba(255,255,255,.06);padding-top:.5rem"><span>${animal.subEmoji} ${animal.subName}/mês:</span><span>${L(subYield)}</span></div>
                <div class="result-row highlight"><span>Receita Mensal (${animal.subName}):</span><span class="gold-text">${R$(subRev)}</span></div>
            </div>
        </div>`;
    }).join('');
}

// ─── CAMPOS ───────────────────────────────────────────────────────────────────

function renderFields() {
    const cropId = S.fields.cropId;
    const ha     = S.fields.ha;
    const data   = FIELDS[cropId];
    const crop   = CROPS.find(c => c.id === cropId);
    if (!data || !crop) return;

    const pfMult  = envMult();
    const totalYield = Math.round(data.yield * ha * pfMult);
    const seedCost   = Math.round(data.seeds * ha);
    const fertCost   = Math.round(data.fert * ha);
    const limeCost   = Math.round(data.lime * ha);
    const totalCost  = seedCost + fertCost + limeCost;

    const st       = S.stocks[cropId];
    const grossRev = revenue(totalYield, st.price);
    const netProfit = grossRev - totalCost;

    setText('field-base-yield', `${data.yield.toLocaleString('pt-BR')} L/ha`);
    const ytEl = document.getElementById('field-yield-total');
    if (ytEl) {
        ytEl.innerHTML = L(totalYield) + (pfMult > 1 ? ` <span style="font-size:.75rem;color:var(--neon)">(+${Math.round((pfMult-1)*100)}% PF)</span>` : '');
    }
    setText('field-seeds-cost', R$(seedCost));
    setText('field-fert-cost', R$(fertCost));
    setText('field-lime-cost', R$(limeCost));
    setText('field-total-expenses', R$(totalCost));
    setText('field-gross-revenue', R$(grossRev));

    const card = document.getElementById('field-profit-comparison-card');
    if (card) {
        if (netProfit > 0) {
            card.className = 'verdict-card';
            card.style.cssText = 'background:rgba(0,255,136,.06);border-color:rgba(0,255,136,.3);border-radius:12px;padding:1.25rem;text-align:center;display:flex;flex-direction:column;gap:.35rem;border:1px solid;box-shadow:var(--glow-neon)';
            card.innerHTML = `<span class="verdict-label">LUCRO LÍQUIDO ESTIMADO</span><span class="verdict-value neon-text">${R$(netProfit)}</span><span class="muted-text small">Depois de pagar sementes, fertilizantes e calcário</span>`;
        } else {
            card.className = 'verdict-card';
            card.style.cssText = 'background:rgba(239,68,68,.08);border-color:rgba(239,68,68,.3);border-radius:12px;padding:1.25rem;text-align:center;display:flex;flex-direction:column;gap:.35rem;border:1px solid';
            card.innerHTML = `<span class="verdict-label red-text">CUSTO EXCEDE A RECEITA</span><span class="verdict-value red-text">${R$(netProfit)}</span><span class="muted-text small">Revise os preços do mercado para este cultivo</span>`;
        }
    }
}

function addHarvestToSilo() {
    const cropId = S.fields.cropId;
    const ha = S.fields.ha;
    if (ha <= 0) return alert('Informe um tamanho de campo válido.');
    const data = FIELDS[cropId];
    const harvested = Math.round(data.yield * ha * envMult());
    S.stocks[cropId].qty += harvested;
    addTransaction({
        type: 'harvest',
        cropId,
        cropName: CROPS.find(c=>c.id===cropId)?.name,
        qty: harvested,
        total: revenue(harvested, S.stocks[cropId].price),
        month: null,
        place: 'Colheita'
    });
    save();
    renderAll();
    alert(`✅ ${L(harvested)} de ${CROPS.find(c=>c.id===cropId)?.name} adicionados ao silo!`);
}

// ─── BGA ─────────────────────────────────────────────────────────────────────

function calcBGAMonthly() {
    const kwh = (S.bga.silage / 1000) * 120 + (S.bga.manure / 1000) * 60 + (S.bga.slurry / 1000) * 40;
    return kwh * (S.bga.price || 0.35);
}

function renderBGA() {
    const kwh   = (S.bga.silage / 1000) * 120 + (S.bga.manure / 1000) * 60 + (S.bga.slurry / 1000) * 40;
    const monthly = kwh * (S.bga.price || 0.35);
    const annual  = monthly * 12;
    const digestate = ((S.bga.silage || 0) + (S.bga.manure || 0) + (S.bga.slurry || 0)) * 0.3;

    setText('bga-energy', `${Math.round(kwh).toLocaleString('pt-BR')} kWh`);
    setText('bga-monthly', R$(monthly));
    setText('bga-annual', R$(annual));
    setText('bga-digestate', L(digestate));
    setText('bga-monthly-revenue', R$(monthly));
}

// ─── CONTRATOS ────────────────────────────────────────────────────────────────

function renderContracts() {
    const crop    = CROPS.find(c => c.id === S.contract.cropId);
    const st      = S.stocks[S.contract.cropId];
    if (!crop || !st) return;

    const surplusL = Math.round(S.contract.expectedYield * (S.contract.surplusPercent / 100));
    const prc     = finalPrice(st.price);
    const rev     = revenue(surplusL, st.price);

    setText('contract-crop-name', `${crop.emoji} ${crop.name}`);
    setText('contract-surplus-litres', L(surplusL));
    setText('contract-crop-rate', `${R$(prc)} / 1.000 L`);
    setText('contract-surplus-value', R$(rev));
}

function addSurplusToSilo() {
    const surplusL = Math.round(S.contract.expectedYield * (S.contract.surplusPercent / 100));
    if (surplusL <= 0) return alert('Configure um rendimento válido antes.');
    S.stocks[S.contract.cropId].qty += surplusL;
    addTransaction({
        type: 'contract',
        cropId: S.contract.cropId,
        cropName: CROPS.find(c => c.id === S.contract.cropId)?.name,
        qty: surplusL,
        total: revenue(surplusL, S.stocks[S.contract.cropId].price),
        month: null,
        place: 'Better Contracts'
    });
    save(); renderAll();
    const name = CROPS.find(c => c.id === S.contract.cropId)?.name;
    alert(`✅ ${L(surplusL)} de ${name} adicionados ao silo!`);
}

// ─── LOGÍSTICA ────────────────────────────────────────────────────────────────

function renderLogistics() {
    const crop  = CROPS.find(c => c.id === S.logistics.cropId);
    const st    = S.stocks[S.logistics.cropId];
    if (!crop || !st) return;

    const stockL   = st.qty;
    const cap      = S.logistics.capacity || 25000;
    const dist     = S.logistics.distance || 2.5;
    const trips    = stockL > 0 ? Math.ceil(stockL / cap) : 0;
    const totalKm  = trips * dist * 2;
    const revTrip  = revenue(Math.min(cap, stockL > 0 ? cap : 0), st.price);

    setText('logistics-stock', L(stockL));
    setText('logistics-trips', trips.toLocaleString('pt-BR'));
    setText('logistics-total-km', `${totalKm.toLocaleString('pt-BR')} km`);
    setText('logistics-revenue-per-trip', R$(revTrip));
}

// ─── CUSTOS FIXOS ─────────────────────────────────────────────────────────────

function renderCosts() {
    const dailyInterest = (S.costs.loan * (S.costs.interest / 100)) / 365;
    const dailyMaintenance = S.costs.maintenance || 0;
    const dailyTotal   = dailyInterest + dailyMaintenance;
    const monthlyTotal = dailyTotal * 30;
    const annualTotal  = dailyTotal * 365;

    let totalSiloRev = 0;
    CROPS.forEach(c => {
        const st = S.stocks[c.id];
        if (st?.qty > 0) totalSiloRev += revenue(st.qty, st.price);
    });
    const netProfit = totalSiloRev - annualTotal;

    setText('costs-daily-interest', R$(dailyInterest));
    setText('costs-daily-maintenance', R$(dailyMaintenance));
    setText('costs-daily-total', R$(dailyTotal));
    setText('costs-monthly-total', R$(monthlyTotal));
    setText('costs-annual-total', R$(annualTotal));
    setText('costs-net-profit', R$(netProfit));

    const netEl = document.getElementById('costs-net-profit');
    if (netEl) netEl.style.color = netProfit >= 0 ? 'var(--neon)' : 'var(--red)';
}

// ─── LUCRATIVIDADE POR HECTARE ────────────────────────────────────────────────

function renderProfitability() {
    const el = document.getElementById('profitability-chart');
    if (!el) return;

    const items = Object.keys(FIELDS).map(cropId => {
        const crop = CROPS.find(c => c.id === cropId);
        const data = FIELDS[cropId];
        const st   = S.stocks[cropId];
        const yieldPerHa = data.yield * envMult();
        const costPerHa  = data.seeds + data.fert + data.lime;
        const revPerHa   = revenue(yieldPerHa, st.price);
        const netPerHa   = revPerHa - costPerHa;
        return { name: crop?.name || cropId, emoji: crop?.emoji || '', net: netPerHa, rev: revPerHa };
    }).sort((a, b) => b.net - a.net);

    const maxNet = Math.max(...items.map(i => i.net), 1);
    const colors = ['#00ff88','#10b981','#fbbf24','#f59e0b','#0ea5e9','#818cf8','#f43f5e'];

    el.innerHTML = items.map((item, i) => {
        const pct  = Math.max(0, Math.round((item.net / maxNet) * 100));
        const color = colors[Math.min(i, colors.length - 1)];
        const isNeg = item.net < 0;
        return `
        <div class="profit-row">
            <div class="profit-meta">
                <span>${item.emoji} ${item.name}${i === 0 ? ' 🏆' : ''}</span>
                <span style="color:${isNeg ? 'var(--red)' : color}">Lucro: ${R$(item.net)}/ha &nbsp;|&nbsp; Receita: ${R$(item.rev)}/ha</span>
            </div>
            <div class="profit-bar-outer">
                <div class="profit-bar-inner" style="width:${pct}%;background:${isNeg ? 'var(--red)' : color};box-shadow:0 0 8px ${color}55"></div>
            </div>
        </div>`;
    }).join('');
}

// ─── WISH-LIST ────────────────────────────────────────────────────────────────

function addWish() {
    const cat = document.getElementById('wish-category')?.value || 'custom';
    let name = '', refId = '';
    
    if (cat === 'custom') {
        name = document.getElementById('wish-name').value.trim();
        refId = 'custom_' + Date.now();
        if (!name) return alert('Digite o nome do item!');
    } else {
        const sel = document.getElementById('wish-item-select');
        const opt = sel.options[sel.selectedIndex];
        name = opt.text;
        refId = opt.value;
    }

    const cost = +document.getElementById('wish-cost').value;
    if (cost <= 0) return alert('Digite um valor de aquisição válido!');
    
    S.wishlist.push({ id: Date.now().toString(), name, cost, type: cat, refId });
    save();
    if(cat === 'custom') document.getElementById('wish-name').value = '';
    renderWishlist();
}

window.removeWish = function(id) {
    S.wishlist = S.wishlist.filter(w => w.id !== id);
    save(); renderWishlist();
};

window.buyWish = function(id) {
    const item = S.wishlist.find(w => w.id === id);
    if(item) {
        if(item.type === 'factory') {
            if(!S.ownedFactories) S.ownedFactories = [];
            S.ownedFactories.push(item.refId);
        } else if(item.type === 'animal') {
            if(!S.ownedAnimals) S.ownedAnimals = [];
            S.ownedAnimals.push(item.refId);
        } else if(item.type === 'implement') {
            if(!S.ownedImplements) S.ownedImplements = [];
            S.ownedImplements.push(item.refId);
        }
        
        if(!S.ownedItemsList) S.ownedItemsList = [];
        S.ownedItemsList.push(item);

        S.wishlist = S.wishlist.filter(w => w.id !== id);
        save(); renderWishlist(); renderStrategy();
    }
};

window.removeOwned = function(id) {
    const item = S.ownedItemsList.find(w => w.id === id);
    if(item) {
        if(item.type === 'factory') S.ownedFactories = S.ownedFactories.filter(x => x !== item.refId);
        if(item.type === 'animal') S.ownedAnimals = S.ownedAnimals.filter(x => x !== item.refId);
        if(item.type === 'implement') S.ownedImplements = S.ownedImplements.filter(x => x !== item.refId);
        S.ownedItemsList = S.ownedItemsList.filter(w => w.id !== id);
        save(); renderWishlist(); renderStrategy();
    }
};

function renderWishlist() {
    const el = document.getElementById('wishlist-items-list');
    if (!el) return;

    el.innerHTML = S.wishlist.map(w => `
        <div class="wishlist-item-row">
            <div>
                <div class="item-name">${w.name}</div>
                <div class="item-cost">${R$(w.cost)}</div>
            </div>
            <div style="display:flex;gap:5px">
                <button class="btn-primary" style="padding:0.2rem 0.5rem;font-size:0.75rem" onclick="buyWish('${w.id}')">✔️ Adquirir</button>
                <button class="btn-danger-sm" onclick="removeWish('${w.id}')">✖</button>
            </div>
        </div>`).join('');

    const ownedEl = document.getElementById('owned-implements-list');
    if (ownedEl) {
        ownedEl.innerHTML = (S.ownedItemsList || []).map(w => `
            <div class="wishlist-item-row" style="background:rgba(255,255,255,0.02)">
                <div>
                    <div class="item-name" style="text-decoration:line-through;color:var(--muted)">${w.name}</div>
                    <div class="item-cost" style="color:var(--gold-bright);font-size:0.75rem">Adquirido</div>
                </div>
                <button class="btn-danger-sm" onclick="removeOwned('${w.id}')">✖</button>
            </div>
        `).join('');
    }

    const totalGoal = S.wishlist.reduce((s, w) => s + w.cost, 0);
    let totalRiches = 0;
    CROPS.forEach(c => { const st = S.stocks[c.id]; if (st?.qty > 0) totalRiches += revenue(st.qty, st.price); });

    updateWishlistProgress(totalRiches, totalGoal);
}

function updateWishlistProgress(riches, goal) {
    const pct = goal > 0 ? Math.min(Math.round((riches / goal) * 100), 100) : 0;
    const inner = document.getElementById('wishlist-progress-inner');
    if (inner) inner.style.width = `${pct}%`;
    const ratioEl = document.getElementById('wishlist-wealth-ratio');
    if (ratioEl) ratioEl.innerHTML = `${pct}% <span class="muted-text small">(${R$(riches)} acumulados)</span>`;
    setText('wishlist-total-goals-cost', R$(goal));
}

// ─── ESTRATÉGIA E ORDENS DE PLANTIO ───────────────────────────────────────────

function renderStrategy() {
    const insightsEl = document.getElementById('strategy-insights');
    const nextGoalEl = document.getElementById('next-goal-card');
    let bestAction = { title: 'Tudo Nos Conformes', desc: 'Sua fazenda está gerando resultados. Foque em escoar seus grãos nos picos de preço!', icon: '🌟' };
    
    const insights = [];

    // Lógica 1: Animais precisam de comida?
    let animalWarning = false;
    ANIMALS.forEach(a => {
        if (S.ownedAnimals.includes(a.species)) {
            const qty = a.species === S.animals.species ? S.animals.qty : 10;
            const need = a.feedPerMonth * qty;
            const stock = S.stocks[a.feedId]?.qty || 0;
            if (need > 0 && stock < need * 3) {
                animalWarning = true;
                insights.push({ icon:'⚠️', title:`Nutrição Crítica: ${a.name}`, desc:`Menos de 3 meses de ${a.feedName} (${L(stock)}). Plante rápido!` });
                if(bestAction.icon === '🌟') {
                    bestAction = { title: `Emergência: Plantar ${a.feedName}`, desc: `Seus animais vão passar fome no inverno. Foque no plantio de ${a.feedName}.`, icon: '🐄' };
                }
            }
        }
    });

    // Lógica 2: Fábricas paradas?
    FACTORIES.forEach(f => {
        if (S.ownedFactories.includes(f.id)) {
            const stock = S.stocks[f.inputId]?.qty || 0;
            if (stock < 5000) {
                insights.push({ icon:'🏭', title:`Indústria Ociosa: ${f.outputName}`, desc:`Baixo estoque de ${f.inputName} para processar.` });
                if(bestAction.icon === '🌟') {
                    bestAction = { title: `Foco Industrial: Plantar ${f.inputName}`, desc: `Abasteça sua cadeia produtiva de ${f.outputName}. O lucro compensa priorizar ${f.inputName}.`, icon: '🏭' };
                }
            }
        }
    });

    // Lógica 3: O que fazer com o estoque atual?
    Object.keys(S.stocks).forEach(cropId => {
        const stock = S.stocks[cropId].qty;
        if (stock > 5000) {
            const ownedFacs = FACTORIES.filter(f => f.inputId === cropId && S.ownedFactories.includes(f.id));
            const ownedAnims = ANIMALS.filter(a => a.feedId === cropId && S.ownedAnimals.includes(a.species));

            if (ownedFacs.length > 0) {
                insights.push({ icon:'🔄', title:`Processamento: ${CROPS.find(c=>c.id===cropId)?.name}`, desc:`Você possui fábrica. Processe esse estoque de ${L(stock)} para agregar valor!` });
            } else if (ownedAnims.length > 0) {
                insights.push({ icon:'🐄', title:`Ração: ${CROPS.find(c=>c.id===cropId)?.name}`, desc:`Você tem o rebanho. Guarde esse volume para a nutrição.` });
            } else {
                insights.push({ icon:'📈', title:`Venda Pura: ${CROPS.find(c=>c.id===cropId)?.name}`, desc:`Volume alto. Sem instalações ativas para consumir, venda direto no mês de pico.` });
            }
        }
    });

    // Lógica 4: Maior ROI
    if (!animalWarning && bestAction.icon === '🌟') {
        const topCrop = Object.keys(FIELDS).map(id => {
            const y = FIELDS[id].yield * envMult();
            const cost = FIELDS[id].seeds + FIELDS[id].fert + FIELDS[id].lime;
            const rev = revenue(y, S.stocks[id].price);
            return { id, name: CROPS.find(c=>c.id===id)?.name, net: rev - cost };
        }).sort((a,b)=>b.net-a.net)[0];

        if (topCrop) {
            insights.push({ icon:'💰', title:`Cultura Destaque: ${topCrop.name}`, desc:`Maior rentabilidade projetada por hectare: ${R$(topCrop.net)} / ha.` });
            bestAction = { title: `Visando Lucro: Plantar ${topCrop.name}`, desc: `Com as condições de mercado atuais, ${topCrop.name} tem o melhor Retorno Sobre Investimento (ROI) da fazenda.`, icon: '💰' };
        }
    }

    if(insightsEl) {
        insightsEl.innerHTML = insights.map(i => `
            <div class="strategy-insight-card">
                <div class="insight-icon">${i.icon}</div>
                <div class="insight-content">
                    <h4>${i.title}</h4>
                    <p>${i.desc}</p>
                </div>
            </div>
        `).join('');
        if(!insights.length) insightsEl.innerHTML = `<p class="muted-text small">Sem alertas no momento.</p>`;
    }

    if(nextGoalEl) {
        nextGoalEl.innerHTML = `
            <div class="goal-title">${bestAction.icon} ${bestAction.title}</div>
            <div class="goal-desc">${bestAction.desc}</div>
        `;
    }

    // Lista de Ordens Pessoais
    const listEl = document.getElementById('strategy-list');
    if (!listEl) return;
    
    if (!S.strategyOrders || !S.strategyOrders.length) {
        listEl.innerHTML = `<p class="muted-text small">Nenhuma ordem configurada.</p>`;
        return;
    }

    listEl.innerHTML = S.strategyOrders.map(o => `
        <div class="wishlist-item-row" style="border-left: 4px solid var(--neon);">
            <div>
                <div class="item-name">${CROPS.find(c=>c.id===o.cropId)?.emoji || ''} ${CROPS.find(c=>c.id===o.cropId)?.name || o.cropId}</div>
                <div class="item-cost" style="color:var(--text);font-weight:400;font-size:0.85rem">${escapeHtml(o.desc)}</div>
            </div>
            <button class="btn-primary" style="padding:0.4rem 0.6rem;font-size:0.8rem;width:auto;margin-left:10px" onclick="completeStrategyOrder('${o.id}')">Concluído</button>
        </div>
    `).join('');
}

window.completeStrategyOrder = function(id) {
    if(!S.strategyOrders) return;
    S.strategyOrders = S.strategyOrders.filter(o => o.id !== id);
    save();
    renderStrategy();
};

function addStrategyOrder() {
    const cropId = document.getElementById('strategy-crop-select')?.value;
    const desc = document.getElementById('strategy-desc')?.value.trim();
    if (!cropId || !desc) return alert('Selecione a cultura e descreva o motivo do plantio!');
    if (!S.strategyOrders) S.strategyOrders = [];
    S.strategyOrders.push({ id: Date.now().toString(), cropId, desc });
    save();
    document.getElementById('strategy-desc').value = '';
    renderStrategy();
}

// ─── SAZONALIDADE ─────────────────────────────────────────────────────────────

function renderSeasonality() {
    const el = document.getElementById('seasonality-view-content');
    if (!el) return;

    const byMonth = {};
    for (let m = 1; m <= 12; m++) byMonth[m] = [];
    CROPS.forEach(c => {
        if (c.peak >= 1 && c.peak <= 12) {
            byMonth[c.peak].push(c);
        }
    });

    const calendar = `<div class="season-scroll">` + Object.entries(byMonth).map(([m, crops]) => {
        const mo = parseInt(m);
        const hasStock = crops.some(c => S.stocks[c.id]?.qty > 0);
        const isCurrent = false;
        const badges = crops.map(c => {
            const stored = S.stocks[c.id]?.qty > 0;
            return `<span class="season-badge ${stored ? 'stocked' : ''}" title="${c.name}">${c.emoji} ${c.name}</span>`;
        }).join('');
        return `
        <div class="month-col ${isCurrent ? 'active-month' : ''} ${hasStock && !isCurrent ? 'has-stock' : ''}">
            <span class="month-col-name">${MONTHS_SHORT[mo]}</span>
            <div class="month-badges">${badges || '<span class="muted-text small">—</span>'}</div>
        </div>`;
    }).join('') + `</div>`;

    // Recomendações de venda
    const stored = CROPS.filter(c => S.stocks[c.id]?.qty > 0).sort((a, b) => a.peak - b.peak);
    let recs = `<h3 style="font-size:1rem;font-weight:700;margin-bottom:.85rem;color:var(--gold)">📋 O Que Vender e Quando</h3>`;
    if (!stored.length) {
        recs += `<p class="muted-text small">Adicione estoques no silo para receber recomendações personalizadas.</p>`;
    } else {
        recs += `<div class="sell-recs">` + stored.map(crop => {
            const st = S.stocks[crop.id];
            const rev = revenue(st.qty, st.price);
            const fp  = finalPrice(st.price);
            
            const fact = FACTORIES.find(f => f.inputId === crop.id);
            let factTip = '';
            if (fact) {
                const outVol = Math.round(st.qty / fact.ratio);
                const fRev = Math.round((outVol / 1000) * finalPrice(fact.price));
                if (fRev > rev) {
                    factTip = `<div style="margin-top:0.75rem;font-size:0.8rem;color:var(--neon);background:rgba(0,255,136,0.1);padding:0.5rem;border-radius:4px;border:1px solid rgba(0,255,136,0.2)">💡 Dica: Processe em ${fact.outputName} para lucrar <strong style="color:var(--gold-bright)">${R$(fRev)}</strong>!</div>`;
                }
            }

            return `
            <div class="sell-rec-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem">
                    <strong>${crop.emoji} ${crop.name}</strong>
                    <span style="font-size:.78rem;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.25);color:var(--gold-bright);padding:.1rem .4rem;border-radius:4px;font-weight:700">Vender no mês ${MONTHS[crop.peak]}</span>
                </div>
                <div class="result-list">
                    <div class="result-row"><span>Volume:</span><span>${L(st.qty)}</span></div>
                    <div class="result-row"><span>Preço no Pico:</span><span>${R$(fp)}/1kL</span></div>
                    <div class="result-row highlight"><span>Lucro Estimado:</span><span class="neon-text">${R$(rev)}</span></div>
                </div>
                ${factTip}
            </div>`;
        }).join('') + `</div>`;
    }

    el.innerHTML = `
        <p class="muted-text">Culturas com estoque no silo aparecem destacadas. Venda-as no mês indicado para máximo lucro.</p>
        ${calendar}
        <div style="margin-top:1.5rem;">${recs}</div>
    `;
}

// ─── START ───────────────────────────────────────────────────────────────────

window.addEventListener('DOMContentLoaded', init);
