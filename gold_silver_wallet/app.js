// Global Variables & State Management
let userState = {
    cashBalance: 5000.00,
    goldBalance: 12.500,
    silverBalance: 120.000,
    transactions: [],
    redemptions: []
};

// Market Price Configuration (base prices in USD per gram)
let marketPrices = {
    gold: 72.50,
    silver: 0.92,
    prevGold: 72.50,
    prevSilver: 0.92
};

// Historical Data for Charts (initially pre-populated)
let priceHistory = {
    gold: [71.80, 71.95, 72.10, 72.05, 72.25, 72.40, 72.35, 72.50],
    silver: [0.89, 0.90, 0.88, 0.91, 0.92, 0.90, 0.91, 0.92],
    labels: ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00']
};

// Active trade states
let currentTradeMode = 'buy'; // 'buy' or 'sell'
let currentTradeMetal = 'gold'; // 'gold' or 'silver'
let currentChartAsset = 'gold'; // 'gold' or 'silver'
let currentWalletMode = 'deposit'; // 'deposit' or 'withdraw'

// Redeem Product Catalog
const productCatalog = [
    {
        id: 'gold-coin-1g',
        title: 'Aura 24K Gold Coin (1g)',
        category: 'Gold Bullion',
        metal: 'gold',
        weight: 1.0,
        desc: 'Pure 24k (99.99%) physical investment gold coin minted with secure laser engraving. Sealed in certipack card.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" fill="url(#goldGrad)" stroke="#aa7c11" stroke-width="2"/>
            <circle cx="50" cy="50" r="32" fill="none" stroke="#FFE596" stroke-dasharray="4 2"/>
            <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14" fill="#6B4F00" text-anchor="middle">1g Au</text>
        </svg>`
    },
    {
        id: 'gold-coin-5g',
        title: 'Aura 24K Gold Coin (5g)',
        category: 'Gold Bullion',
        metal: 'gold',
        weight: 5.0,
        desc: 'Sovereign 24-karat investment grade gold coin. Perfect entry-level gold ownership token.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="url(#goldGrad)" stroke="#aa7c11" stroke-width="2"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="#FFE596" stroke-width="1"/>
            <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14" fill="#6B4F00" text-anchor="middle">5g Au</text>
        </svg>`
    },
    {
        id: 'gold-bar-10g',
        title: 'Aura 24K Ingot Bar (10g)',
        category: 'Gold Bullion',
        metal: 'gold',
        weight: 10.0,
        desc: 'Individually serialized 24-karat poured gold ingot. Accompanied by analytical authenticity certificate.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="15" width="50" height="70" rx="4" fill="url(#goldGrad)" stroke="#aa7c11" stroke-width="2"/>
            <rect x="30" y="20" width="40" height="60" rx="2" fill="none" stroke="#FFE596" stroke-width="1"/>
            <text x="50" y="53" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14" fill="#6B4F00" text-anchor="middle">10g Au</text>
        </svg>`
    },
    {
        id: 'gold-ring-classic',
        title: 'Classic 24K Gold Band (4g)',
        category: 'Jewelry',
        metal: 'gold',
        weight: 4.0,
        desc: 'Traditional high-purity flat-profile gold band ring, hand-polished to a radiant finish.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="30" fill="none" stroke="url(#goldGrad)" stroke-width="12"/>
            <ellipse cx="50" cy="30" rx="8" ry="4" fill="#FFF" opacity="0.3"/>
            <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="bold" font-size="11" fill="#aa7c11" text-anchor="middle">Classic 4g</text>
        </svg>`
    },
    {
        id: 'silver-bar-10g',
        title: 'Aura Fine Silver Ingot (10g)',
        category: 'Silver Bullion',
        metal: 'silver',
        weight: 10.0,
        desc: 'Aura Mint 99.9% fine silver bullion bar. Compact size featuring the iconic Aura seal print.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="15" width="50" height="70" rx="4" fill="url(#silverGrad)" stroke="#475569" stroke-width="2"/>
            <text x="50" y="53" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14" fill="#334155" text-anchor="middle">10g Ag</text>
        </svg>`
    },
    {
        id: 'silver-bar-50g',
        title: 'Aura Fine Silver Ingot (50g)',
        category: 'Silver Bullion',
        metal: 'silver',
        weight: 50.0,
        desc: 'Premium investment physical silver ingot (999 purity) cast directly in the Aura private foundry.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="15" width="60" height="70" rx="5" fill="url(#silverGrad)" stroke="#475569" stroke-width="2"/>
            <text x="50" y="53" font-family="'Outfit', sans-serif" font-weight="bold" font-size="14" fill="#334155" text-anchor="middle">50g Ag</text>
        </svg>`
    },
    {
        id: 'silver-bar-100g',
        title: 'Aura Fine Silver Ingot (100g)',
        category: 'Silver Bullion',
        metal: 'silver',
        weight: 100.0,
        desc: 'Substantial 100g master-cast fine silver brick (99.9% purity). Fully stamped with certificate.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="15" width="70" height="70" rx="6" fill="url(#silverGrad)" stroke="#475569" stroke-width="2"/>
            <text x="50" y="53" font-family="'Outfit', sans-serif" font-weight="bold" font-size="15" fill="#334155" text-anchor="middle">100g Ag</text>
        </svg>`
    },
    {
        id: 'silver-bracelet-mesh',
        title: 'Mesh Link Silver Bracelet (25g)',
        category: 'Jewelry',
        metal: 'silver',
        weight: 25.0,
        desc: 'Artisanal modern mesh chain bracelet handcrafted in solid 92.5% sterling silver.',
        placeholderSvg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 50 C20 30, 80 30, 80 50 C80 70, 20 70, 20 50" stroke="url(#silverGrad)" stroke-width="8" stroke-dasharray="6 3" fill="none"/>
            <text x="50" y="85" font-family="'Outfit', sans-serif" font-weight="bold" font-size="11" fill="#475569" text-anchor="middle">Mesh 25g</text>
        </svg>`
    }
];

// Active Checkout Session
let activeCheckoutProduct = null;

// Chart Instance
let marketChart = null;

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    setupNavigation();
    initChart();
    renderShopProducts('all');
    updateUI();
    
    // Start Live Price Tickers
    startLiveRatesSimulator();
});

// Load & Save State Functions
function loadStateFromStorage() {
    const savedState = localStorage.getItem("aura_wallet_state");
    if (savedState) {
        try {
            userState = JSON.parse(savedState);
            if (!userState.transactions) userState.transactions = [];
            if (!userState.redemptions) userState.redemptions = [];
        } catch (e) {
            console.error("Error parsing user state, resetting to default", e);
        }
    } else {
        // Pre-populate with initial transactions
        userState.transactions = [
            { id: 'TX-1001', type: 'deposit', asset: 'cash', amount: 5000.0, cashEquivalent: 5000.0, date: new Date(Date.now() - 86400000 * 2).toISOString() },
            { id: 'TX-1002', type: 'buy', asset: 'gold', amount: 10.0, rate: 72.10, cashEquivalent: 721.0, date: new Date(Date.now() - 86400000).toISOString() },
            { id: 'TX-1003', type: 'buy', asset: 'silver', amount: 100.0, rate: 0.90, cashEquivalent: 90.0, date: new Date(Date.now() - 3600000 * 4).toISOString() }
        ];
        saveStateToStorage();
    }
}

function saveStateToStorage() {
    localStorage.setItem("aura_wallet_state", JSON.stringify(userState));
}

// Navigation Tabs Switch
function setupNavigation() {
    const navItems = document.querySelectorAll(".nav-tab");
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            const targetView = item.getAttribute("data-view");
            switchView(targetView);
        });
    });
}

function switchView(viewId) {
    // Update navigation active state
    document.querySelectorAll(".nav-tab").forEach(nav => {
        nav.classList.remove("active");
        if (nav.getAttribute("data-view") === viewId) {
            nav.classList.add("active");
        }
    });

    // Update views active state
    document.querySelectorAll(".view-panel").forEach(panel => {
        panel.classList.remove("active");
    });
    
    const targetPanel = document.getElementById(`view-${viewId}`);
    if (targetPanel) {
        targetPanel.classList.add("active");
    }

    // View-specific initializations
    if (viewId === 'marketplace') {
        initTradePanel();
    } else if (viewId === 'shop') {
        updateShopAvails();
    } else if (viewId === 'orders') {
        renderOrdersTable();
    } else if (viewId === 'dashboard') {
        setTimeout(() => { if (marketChart) marketChart.update(); }, 100);
    }
}

// Live Rates Simulator (Random Walk)
function startLiveRatesSimulator() {
    setInterval(() => {
        marketPrices.prevGold = marketPrices.gold;
        marketPrices.prevSilver = marketPrices.silver;
        
        const goldFluct = (Math.random() - 0.5) * 0.003;
        const silverFluct = (Math.random() - 0.5) * 0.005;
        
        marketPrices.gold = Number((marketPrices.gold * (1 + goldFluct)).toFixed(2));
        marketPrices.silver = Number((marketPrices.silver * (1 + silverFluct)).toFixed(4));
        
        updateRatesTickUI();
        updateBalancesUI();
        updateChartLiveTick();
    }, 4000);
}

function updateRatesTickUI() {
    const goldTicker = document.getElementById("gold-rate-ticker");
    const silverTicker = document.getElementById("silver-rate-ticker");
    const marketGoldRate = document.getElementById("trade-gold-rate");
    const marketSilverRate = document.getElementById("trade-silver-rate");
    
    if (goldTicker) {
        goldTicker.innerText = `$${marketPrices.gold.toFixed(2)}`;
        animateTick(goldTicker, marketPrices.gold >= marketPrices.prevGold);
    }
    if (marketGoldRate) {
        marketGoldRate.innerText = `$${marketPrices.gold.toFixed(2)}/g`;
    }
    
    if (silverTicker) {
        silverTicker.innerText = `$${marketPrices.silver.toFixed(2)}`;
        animateTick(silverTicker, marketPrices.silver >= marketPrices.prevSilver);
    }
    if (marketSilverRate) {
        marketSilverRate.innerText = `$${marketPrices.silver.toFixed(3)}/g`;
    }
    
    if (document.getElementById("view-marketplace").classList.contains("active")) {
        calculateTradeBreakdown();
    }
}

function animateTick(element, isUp) {
    const tickClass = isUp ? 'tick-up' : 'tick-down';
    element.classList.add(tickClass);
    setTimeout(() => {
        element.classList.remove('tick-up', 'tick-down');
    }, 1500);
}

// Chart.js Light-Theme Configuration
function initChart() {
    const canvas = document.getElementById('marketChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const goldGradient = ctx.createLinearGradient(0, 0, 0, 150);
    goldGradient.addColorStop(0, 'rgba(212, 175, 55, 0.15)');
    goldGradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
    
    marketChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: priceHistory.labels,
            datasets: [{
                label: 'Gold Price (USD/g)',
                data: priceHistory.gold,
                borderColor: '#d4af37',
                borderWidth: 2,
                pointBackgroundColor: '#d4af37',
                pointBorderColor: 'rgba(255, 255, 255, 0.8)',
                pointRadius: 3,
                pointHoverRadius: 5,
                fill: true,
                backgroundColor: goldGradient,
                tension: 0.35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(0, 0, 0, 0.03)' },
                    ticks: { color: '#64748b', font: { family: 'Inter', size: 9 } }
                },
                y: {
                    grid: { color: 'rgba(0, 0, 0, 0.03)' },
                    ticks: {
                        color: '#64748b', 
                        font: { family: 'Inter', size: 9 },
                        callback: function(value) { return '$' + value; }
                    }
                }
            }
        }
    });
}

function toggleChartAsset(asset, button) {
    currentChartAsset = asset;
    
    document.querySelectorAll(".chart-tab-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    
    const ctx = document.getElementById('marketChart').getContext('2d');
    
    const goldGradient = ctx.createLinearGradient(0, 0, 0, 150);
    goldGradient.addColorStop(0, 'rgba(212, 175, 55, 0.15)');
    goldGradient.addColorStop(1, 'rgba(212, 175, 55, 0)');
    
    const silverGradient = ctx.createLinearGradient(0, 0, 0, 150);
    silverGradient.addColorStop(0, 'rgba(148, 163, 184, 0.15)');
    silverGradient.addColorStop(1, 'rgba(148, 163, 184, 0)');
    
    if (asset === 'gold') {
        marketChart.data.datasets[0] = {
            label: 'Gold Price (USD/g)',
            data: priceHistory.gold,
            borderColor: '#d4af37',
            borderWidth: 2,
            pointBackgroundColor: '#d4af37',
            pointBorderColor: 'rgba(255, 255, 255, 0.8)',
            pointRadius: 3,
            pointHoverRadius: 5,
            fill: true,
            backgroundColor: goldGradient,
            tension: 0.35
        };
    } else {
        marketChart.data.datasets[0] = {
            label: 'Silver Price (USD/g)',
            data: priceHistory.silver,
            borderColor: '#94a3b8',
            borderWidth: 2,
            pointBackgroundColor: '#94a3b8',
            pointBorderColor: 'rgba(255, 255, 255, 0.8)',
            pointRadius: 3,
            pointHoverRadius: 5,
            fill: true,
            backgroundColor: silverGradient,
            tension: 0.35
        };
    }
    
    marketChart.update();
}

function updateChartLiveTick() {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    priceHistory.gold.push(marketPrices.gold);
    priceHistory.silver.push(marketPrices.silver);
    priceHistory.labels.push(timeNow);
    
    if (priceHistory.gold.length > 8) {
        priceHistory.gold.shift();
        priceHistory.silver.shift();
        priceHistory.labels.shift();
    }
    
    if (marketChart) {
        marketChart.data.labels = priceHistory.labels;
        if (currentChartAsset === 'gold') {
            marketChart.data.datasets[0].data = priceHistory.gold;
        } else {
            marketChart.data.datasets[0].data = priceHistory.silver;
        }
        marketChart.update();
    }
}

// Master UI Synchronization
function updateUI() {
    updateBalancesUI();
    renderRecentTransactions();
}

function updateBalancesUI() {
    const goldValue = userState.goldBalance * marketPrices.gold;
    const silverValue = userState.silverBalance * marketPrices.silver;
    const totalValuation = userState.cashBalance + goldValue + silverValue;
    
    let goldPct = 0;
    let silverPct = 0;
    let cashPct = 0;
    if (totalValuation > 0) {
        goldPct = Math.round((goldValue / totalValuation) * 100);
        silverPct = Math.round((silverValue / totalValuation) * 100);
        cashPct = 100 - (goldPct + silverPct);
    }
    
    // Set Total Portfolio Card
    const portfolioTotalEl = document.getElementById("portfolio-total-val");
    if (portfolioTotalEl) {
        portfolioTotalEl.innerText = `$${totalValuation.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    
    // Set Breakdown metrics
    const bgPct = document.getElementById("breakdown-gold-pct");
    const bsPct = document.getElementById("breakdown-silver-pct");
    const bcPct = document.getElementById("breakdown-cash-pct");
    if (bgPct) bgPct.innerText = `${goldPct}%`;
    if (bsPct) bsPct.innerText = `${silverPct}%`;
    if (bcPct) bcPct.innerText = `${cashPct}%`;
    
    // Set Gold balance card info
    const gQty = document.getElementById("gold-balance-qty");
    const gVal = document.getElementById("gold-balance-value");
    const gTick = document.getElementById("gold-rate-ticker");
    if (gQty) gQty.innerText = userState.goldBalance.toFixed(3);
    if (gVal) gVal.innerText = `$${goldValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (gTick) gTick.innerText = `$${marketPrices.gold.toFixed(2)}`;
    
    // Set Silver balance card info
    const sQty = document.getElementById("silver-balance-qty");
    const sVal = document.getElementById("silver-balance-value");
    const sTick = document.getElementById("silver-rate-ticker");
    if (sQty) sQty.innerText = userState.silverBalance.toFixed(3);
    if (sVal) sVal.innerText = `$${silverValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (sTick) sTick.innerText = `$${marketPrices.silver.toFixed(2)}`;
    
    // Fill sliders
    const gMeter = document.getElementById("gold-meter-fill");
    const sMeter = document.getElementById("silver-meter-fill");
    if (gMeter) gMeter.style.width = totalValuation > 0 ? `${(goldValue / totalValuation) * 100}%` : '0%';
    if (sMeter) sMeter.style.width = totalValuation > 0 ? `${(silverValue / totalValuation) * 100}%` : '0%';
    
    // Marketplace tab updates
    const tgRate = document.getElementById("trade-gold-rate");
    const tsRate = document.getElementById("trade-silver-rate");
    if (tgRate) tgRate.innerText = `$${marketPrices.gold.toFixed(2)}/g`;
    if (tsRate) tsRate.innerText = `$${marketPrices.silver.toFixed(3)}/g`;
    
    // Cash Wallet screen updates
    const wCash = document.getElementById("wallet-cash-amount");
    if (wCash) wCash.innerText = `$${userState.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    
    // Shop Balance tracker update
    const shopGoldLabel = document.getElementById("shop-gold-avail");
    const shopSilverLabel = document.getElementById("shop-silver-avail");
    if (shopGoldLabel) shopGoldLabel.innerText = `${userState.goldBalance.toFixed(3)}g`;
    if (shopSilverLabel) shopSilverLabel.innerText = `${userState.silverBalance.toFixed(3)}g`;
    
    updateTradeAvailsLimit();
}

// Transaction Logging Builder
function renderRecentTransactions() {
    const listContainer = document.getElementById("recent-transactions-list");
    if (!listContainer) return;
    
    listContainer.innerHTML = '';
    
    if (userState.transactions.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                </svg>
                <p>No transactions yet.</p>
            </div>
        `;
        return;
    }
    
    const latestTx = [...userState.transactions]
        .sort((a,b) => new Date(b.date) - new Date(a.date))
        .slice(0, 4);
        
    latestTx.forEach(tx => {
        const itemDiv = document.createElement("div");
        itemDiv.className = "transaction-item";
        
        let typeIcon = '';
        let typeClass = '';
        let typeText = '';
        let assetDetails = '';
        let cashDetail = '';
        
        if (tx.type === 'buy') {
            typeIcon = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
            typeClass = 'tx-buy';
            typeText = `Buy ${tx.asset.toUpperCase()}`;
            assetDetails = `+${tx.amount.toFixed(3)} g`;
            cashDetail = `-$${tx.cashEquivalent.toFixed(2)}`;
        } else if (tx.type === 'sell') {
            typeIcon = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
            typeClass = 'tx-sell';
            typeText = `Sell ${tx.asset.toUpperCase()}`;
            assetDetails = `-${tx.amount.toFixed(3)} g`;
            cashDetail = `+$${tx.cashEquivalent.toFixed(2)}`;
        } else if (tx.type === 'redeem') {
            typeIcon = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" fill="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
            typeClass = 'tx-redeem';
            typeText = 'Redemption';
            assetDetails = `-${tx.amount.toFixed(1)} g ${tx.asset === 'gold' ? 'Au' : 'Ag'}`;
            cashDetail = 'Vault Shipped';
        } else if (tx.type === 'deposit') {
            typeIcon = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`;
            typeClass = 'tx-deposit';
            typeText = 'Fund Account';
            assetDetails = `+$${tx.amount.toFixed(2)}`;
            cashDetail = 'Cash Dep';
        } else if (tx.type === 'withdraw') {
            typeIcon = `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>`;
            typeClass = 'tx-sell';
            typeText = 'Cash Out';
            assetDetails = `-$${tx.amount.toFixed(2)}`;
            cashDetail = 'Withdrawal';
        }
        
        const dateStr = new Date(tx.date).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        
        itemDiv.innerHTML = `
            <div class="tx-info">
                <div class="tx-icon ${typeClass}">${typeIcon}</div>
                <div class="tx-details">
                    <div class="tx-type-label">${typeText}</div>
                    <div class="tx-date">${dateStr}</div>
                </div>
            </div>
            <div class="tx-amounts">
                <div class="tx-amount-asset">${assetDetails}</div>
                <div class="tx-amount-cash">${cashDetail}</div>
            </div>
        `;
        
        listContainer.appendChild(itemDiv);
    });
}

// Marketplace Trading Widgets
function initTradePanel() {
    const amtInput = document.getElementById("trade-amount-input");
    if (amtInput) amtInput.value = '';
    selectTradeMetal(currentTradeMetal);
    setTradeMode(currentTradeMode);
    calculateTradeBreakdown();
}

function setTradeMode(mode) {
    currentTradeMode = mode;
    
    const buyTab = document.getElementById("trade-buy-tab");
    const sellTab = document.getElementById("trade-sell-tab");
    const actionBtn = document.getElementById("trade-action-btn");
    const actionTxt = document.getElementById("trade-action-text");
    
    if (!buyTab || !sellTab) return;
    
    if (mode === 'buy') {
        buyTab.classList.add("active");
        sellTab.classList.remove("active");
        actionBtn.className = "trade-btn btn-buy";
        actionBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" fill="none"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span id="trade-action-text">Buy ${currentTradeMetal === 'gold' ? 'Gold' : 'Silver'}</span>
        `;
        document.getElementById("breakdown-total-label").innerText = "Total Cost (USD)";
    } else {
        buyTab.classList.remove("active");
        sellTab.classList.add("active");
        actionBtn.className = "trade-btn btn-sell";
        actionBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" fill="none"><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span id="trade-action-text">Sell ${currentTradeMetal === 'gold' ? 'Gold' : 'Silver'}</span>
        `;
        document.getElementById("breakdown-total-label").innerText = "Proceeds Credited";
    }
    
    updateTradeAvailsLimit();
    calculateTradeBreakdown();
}

function selectTradeMetal(metal) {
    currentTradeMetal = metal;
    
    const goldCard = document.getElementById("metal-opt-gold");
    const silverCard = document.getElementById("metal-opt-silver");
    const labelUnit = document.getElementById("trade-unit-label");
    const actionTxt = document.getElementById("trade-action-text");
    
    if (!goldCard || !silverCard) return;
    
    if (metal === 'gold') {
        goldCard.classList.add("active");
        silverCard.classList.remove("active");
        if (labelUnit) labelUnit.innerText = "Grams (Au)";
    } else {
        goldCard.classList.remove("active");
        silverCard.classList.add("active");
        if (labelUnit) labelUnit.innerText = "Grams (Ag)";
    }
    
    if (actionTxt) {
        actionTxt.innerText = `${currentTradeMode === 'buy' ? 'Buy' : 'Sell'} ${metal === 'gold' ? 'Gold' : 'Silver'}`;
    }
    
    updateTradeAvailsLimit();
    calculateTradeBreakdown();
}

function updateTradeAvailsLimit() {
    const limitLabel = document.getElementById("trade-avail-limit");
    if (!limitLabel) return;
    
    if (currentTradeMode === 'buy') {
        limitLabel.innerText = `Avail: $${userState.cashBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
        const bal = currentTradeMetal === 'gold' ? userState.goldBalance : userState.silverBalance;
        limitLabel.innerText = `Avail: ${bal.toFixed(3)} g`;
    }
}

function calculateTradeBreakdown() {
    const inputEl = document.getElementById("trade-amount-input");
    if (!inputEl) return;
    
    const inputVal = Number(inputEl.value);
    const rate = currentTradeMetal === 'gold' ? marketPrices.gold : marketPrices.silver;
    
    const subtotal = inputVal * rate;
    const fee = subtotal * 0.005;
    const total = currentTradeMode === 'buy' ? (subtotal + fee) : (subtotal - fee);
    
    const rateEl = document.getElementById("breakdown-rate");
    const subtotalEl = document.getElementById("breakdown-subtotal");
    const feeEl = document.getElementById("breakdown-fee");
    const totalEl = document.getElementById("breakdown-total");
    
    if (rateEl) rateEl.innerText = `$${rate.toFixed(currentTradeMetal === 'gold' ? 2 : 3)}/g`;
    if (subtotalEl) subtotalEl.innerText = `$${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (feeEl) feeEl.innerText = `$${fee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (totalEl) totalEl.innerText = `$${Math.max(0, total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function applyTradePreset(pct) {
    const rate = currentTradeMetal === 'gold' ? marketPrices.gold : marketPrices.silver;
    let grams = 0;
    
    if (currentTradeMode === 'buy') {
        const cashSpendable = userState.cashBalance * pct;
        const purchaseRateWithFee = rate * 1.005;
        grams = cashSpendable / purchaseRateWithFee;
    } else {
        const assetBal = currentTradeMetal === 'gold' ? userState.goldBalance : userState.silverBalance;
        grams = assetBal * pct;
    }
    
    const inputEl = document.getElementById("trade-amount-input");
    if (inputEl) inputEl.value = grams > 0 ? grams.toFixed(3) : '';
    calculateTradeBreakdown();
}

function executeTrade() {
    const grams = Number(document.getElementById("trade-amount-input").value);
    
    if (!grams || grams <= 0) {
        showNotificationToast("Enter a valid weight to trade.", "error");
        return;
    }
    
    const rate = currentTradeMetal === 'gold' ? marketPrices.gold : marketPrices.silver;
    const subtotal = grams * rate;
    const fee = subtotal * 0.005;
    const totalCost = subtotal + fee;
    const totalProceeds = subtotal - fee;
    
    if (currentTradeMode === 'buy') {
        if (totalCost > userState.cashBalance) {
            showNotificationToast("Insufficient cash balance.", "error");
            return;
        }
        
        userState.cashBalance = Number((userState.cashBalance - totalCost).toFixed(2));
        if (currentTradeMetal === 'gold') {
            userState.goldBalance = Number((userState.goldBalance + grams).toFixed(3));
        } else {
            userState.silverBalance = Number((userState.silverBalance + grams).toFixed(3));
        }
        
        const txId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
        userState.transactions.push({
            id: txId,
            type: 'buy',
            asset: currentTradeMetal,
            amount: grams,
            rate: rate,
            cashEquivalent: totalCost,
            date: new Date().toISOString()
        });
        
        showNotificationToast(`Bought ${grams.toFixed(3)}g of ${currentTradeMetal.toUpperCase()}!`, "success");
    } else {
        const assetBal = currentTradeMetal === 'gold' ? userState.goldBalance : userState.silverBalance;
        if (grams > assetBal) {
            showNotificationToast(`Insufficient metal balance in wallet.`, "error");
            return;
        }
        
        userState.cashBalance = Number((userState.cashBalance + totalProceeds).toFixed(2));
        if (currentTradeMetal === 'gold') {
            userState.goldBalance = Number((userState.goldBalance - grams).toFixed(3));
        } else {
            userState.silverBalance = Number((userState.silverBalance - grams).toFixed(3));
        }
        
        const txId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
        userState.transactions.push({
            id: txId,
            type: 'sell',
            asset: currentTradeMetal,
            amount: grams,
            rate: rate,
            cashEquivalent: totalProceeds,
            date: new Date().toISOString()
        });
        
        showNotificationToast(`Sold ${grams.toFixed(3)}g of ${currentTradeMetal.toUpperCase()}!`, "success");
    }
    
    saveStateToStorage();
    updateUI();
    document.getElementById("trade-amount-input").value = '';
    calculateTradeBreakdown();
}

// Cash Wallet deposits and withdrawals
function setWalletMode(mode) {
    currentWalletMode = mode;
    
    const depTab = document.getElementById("wallet-dep-tab");
    const wdTab = document.getElementById("wallet-wd-tab");
    const actionLabel = document.getElementById("wallet-action-label");
    const actionBtn = document.getElementById("wallet-submit-btn");
    
    if (!depTab || !wdTab) return;
    
    if (mode === 'deposit') {
        depTab.classList.add("active");
        wdTab.classList.remove("active");
        actionLabel.innerText = "Deposit Amount (USD)";
        actionBtn.innerText = "Add Funds";
        actionBtn.style.background = "var(--accent-emerald)";
    } else {
        depTab.classList.remove("active");
        wdTab.classList.add("active");
        actionLabel.innerText = "Withdrawal Amount (USD)";
        actionBtn.innerText = "Withdraw Funds";
        actionBtn.style.background = "var(--accent-rose)";
    }
    document.getElementById("wallet-amount-input").value = '';
}

function executeWalletAction() {
    const amount = Number(document.getElementById("wallet-amount-input").value);
    
    if (!amount || amount <= 0) {
        showNotificationToast("Please enter a valid dollar amount.", "error");
        return;
    }
    
    const txId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
    
    if (currentWalletMode === 'deposit') {
        userState.cashBalance = Number((userState.cashBalance + amount).toFixed(2));
        userState.transactions.push({
            id: txId,
            type: 'deposit',
            asset: 'cash',
            amount: amount,
            cashEquivalent: amount,
            date: new Date().toISOString()
        });
        
        showNotificationToast(`$${amount.toFixed(2)} deposited to checking account.`, "success");
    } else {
        if (amount > userState.cashBalance) {
            showNotificationToast("Insufficient checking account balance.", "error");
            return;
        }
        
        userState.cashBalance = Number((userState.cashBalance - amount).toFixed(2));
        userState.transactions.push({
            id: txId,
            type: 'withdraw',
            asset: 'cash',
            amount: amount,
            cashEquivalent: amount,
            date: new Date().toISOString()
        });
        
        showNotificationToast(`$${amount.toFixed(2)} withdrawn.`, "success");
    }
    
    saveStateToStorage();
    updateUI();
    document.getElementById("wallet-amount-input").value = '';
}

// Redeem Shop product rendering & filtering
function renderShopProducts(filter) {
    const grid = document.getElementById("shop-products-grid");
    if (!grid) return;
    
    grid.innerHTML = '';
    
    let svgDefs = `
        <svg style="width:0; height:0; position:absolute;">
            <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ffe596"/>
                    <stop offset="50%" stop-color="#d4af37"/>
                    <stop offset="100%" stop-color="#aa7c11"/>
                </linearGradient>
                <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f8fafc"/>
                    <stop offset="50%" stop-color="#cbd5e1"/>
                    <stop offset="100%" stop-color="#94a3b8"/>
                </linearGradient>
            </defs>
        </svg>
    `;
    grid.insertAdjacentHTML('afterbegin', svgDefs);
    
    const filteredProducts = productCatalog.filter(p => filter === 'all' || p.metal === filter);
    
    filteredProducts.forEach(product => {
        const cardDiv = document.createElement("div");
        cardDiv.className = "glass-card product-card";
        
        const badgeClass = product.metal === 'gold' ? 'badge-gold' : 'badge-silver';
        const costClass = product.metal === 'gold' ? 'cost-gold' : 'cost-silver';
        const metalLabel = product.metal === 'gold' ? 'g Gold' : 'g Silver';
        
        cardDiv.innerHTML = `
            <div class="product-image-container">
                <div class="product-badge ${badgeClass}">${product.category}</div>
                <div style="width: 58px; height: 58px; display: flex; align-items: center; justify-content: center;">
                    ${product.placeholderSvg}
                </div>
            </div>
            <div class="product-details">
                <div class="product-category">${product.metal.toUpperCase()} VERIFIED</div>
                <h4 class="product-title">${product.title}</h4>
                <p class="product-desc">${product.desc}</p>
                <div class="product-pricing-footer">
                    <div class="product-cost">
                        <span class="cost-label">Redeem Weight</span>
                        <span class="cost-amount-label ${costClass}">${product.weight.toFixed(1)}${metalLabel}</span>
                    </div>
                    <button class="redeem-btn" onclick="openCheckoutModal('${product.id}')">Redeem</button>
                </div>
            </div>
        `;
        
        grid.appendChild(cardDiv);
    });
}

function filterShop(category) {
    document.getElementById("filter-all").classList.remove("active");
    document.getElementById("filter-gold").classList.remove("active");
    document.getElementById("filter-silver").classList.remove("active");
    
    document.getElementById(`filter-${category}`).classList.add("active");
    
    renderShopProducts(category);
}

function updateShopAvails() {
    const shopGoldLabel = document.getElementById("shop-gold-avail");
    const shopSilverLabel = document.getElementById("shop-silver-avail");
    
    if (shopGoldLabel) shopGoldLabel.innerText = `${userState.goldBalance.toFixed(3)}g`;
    if (shopSilverLabel) shopSilverLabel.innerText = `${userState.silverBalance.toFixed(3)}g`;
}

// Multistep checkout bottom sheet drawer wizard logic
function openCheckoutModal(productId) {
    const product = productCatalog.find(p => p.id === productId);
    if (!product) return;
    
    activeCheckoutProduct = product;
    
    document.getElementById("checkout-title").innerText = `Redeem ${product.title}`;
    
    document.getElementById("shipping-name").value = 'John Doe';
    document.getElementById("shipping-address").value = '123 Financial Avenue, New York, NY 10005';
    document.getElementById("shipping-phone").value = '+1 (555) 019-2834';
    
    showCheckoutStep(1);
    document.getElementById("checkout-modal").classList.add("active");
}

function closeCheckoutModal() {
    document.getElementById("checkout-modal").classList.remove("active");
    activeCheckoutProduct = null;
}

function showCheckoutStep(stepNumber) {
    document.querySelectorAll(".checkout-view-step").forEach((view, idx) => {
        if (idx === (stepNumber - 1)) {
            view.classList.add("active");
        } else {
            view.classList.remove("active");
        }
    });
    
    document.querySelectorAll(".checkout-step-indicator").forEach((dot, idx) => {
        dot.className = "checkout-step-indicator";
        if (idx < (stepNumber - 1)) {
            dot.classList.add("completed");
            dot.innerText = '✓';
        } else if (idx === (stepNumber - 1)) {
            dot.classList.add("active");
            dot.innerText = stepNumber;
        } else {
            dot.innerText = idx + 1;
        }
    });
}

function proceedToCheckoutStep2() {
    if (!activeCheckoutProduct) return;
    
    const name = document.getElementById("shipping-name").value.trim();
    const address = document.getElementById("shipping-address").value.trim();
    const phone = document.getElementById("shipping-phone").value.trim();
    
    if (!name || !address || !phone) {
        showNotificationToast("All shipping fields are required.", "error");
        return;
    }
    
    const assetBal = activeCheckoutProduct.metal === 'gold' ? userState.goldBalance : userState.silverBalance;
    const isSufficient = assetBal >= activeCheckoutProduct.weight;
    
    const metalLabel = activeCheckoutProduct.metal === 'gold' ? 'g Gold' : 'g Silver';
    document.getElementById("summary-product-name").innerText = activeCheckoutProduct.title;
    document.getElementById("summary-product-weight").innerText = `${activeCheckoutProduct.weight.toFixed(1)}${metalLabel}`;
    document.getElementById("summary-user-balance").innerText = `${assetBal.toFixed(3)}${metalLabel}`;
    
    const rem = assetBal - activeCheckoutProduct.weight;
    const remLabel = document.getElementById("summary-user-remaining");
    remLabel.innerText = `${rem.toFixed(3)}${metalLabel}`;
    
    const confirmBtn = document.getElementById("confirm-redeem-btn");
    if (isSufficient) {
        remLabel.style.color = "var(--text-primary)";
        confirmBtn.disabled = false;
        confirmBtn.style.opacity = '1';
        confirmBtn.style.cursor = 'pointer';
        confirmBtn.innerText = "Confirm & Redeem";
    } else {
        remLabel.style.color = "var(--accent-rose)";
        confirmBtn.disabled = true;
        confirmBtn.style.opacity = '0.4';
        confirmBtn.style.cursor = 'not-allowed';
        confirmBtn.innerText = "Insufficient Balance";
    }
    
    showCheckoutStep(2);
}

function goBackToCheckoutStep1() {
    showCheckoutStep(1);
}

function executeRedemption() {
    if (!activeCheckoutProduct) return;
    
    const weight = activeCheckoutProduct.weight;
    const metal = activeCheckoutProduct.metal;
    const assetBal = metal === 'gold' ? userState.goldBalance : userState.silverBalance;
    
    if (assetBal < weight) {
        showNotificationToast("Insufficient vault balance.", "error");
        return;
    }
    
    if (metal === 'gold') {
        userState.goldBalance = Number((userState.goldBalance - weight).toFixed(3));
    } else {
        userState.silverBalance = Number((userState.silverBalance - weight).toFixed(3));
    }
    
    const txId = `TX-${Math.floor(1000 + Math.random() * 9000)}`;
    const metalRate = metal === 'gold' ? marketPrices.gold : marketPrices.silver;
    userState.transactions.push({
        id: txId,
        type: 'redeem',
        asset: metal,
        amount: weight,
        rate: metalRate,
        cashEquivalent: weight * metalRate,
        date: new Date().toISOString()
    });
    
    const orderId = `AU-${Math.floor(50000 + Math.random() * 49999)}`;
    const address = document.getElementById("shipping-address").value.trim();
    userState.redemptions.push({
        id: orderId,
        title: activeCheckoutProduct.title,
        weight: weight,
        metal: metal,
        address: address,
        status: 'Processing',
        date: new Date().toISOString()
    });
    
    saveStateToStorage();
    updateUI();
    
    document.getElementById("success-checkout-message").innerText = `Your physical order ${orderId} (${activeCheckoutProduct.title}) has been verified. Processing shipment delivery.`;
    showCheckoutStep(3);
    
    showNotificationToast(`Redeemed ${weight}g item successfully!`, "success");
}

// Order History Tracking Table Listing
function renderOrdersTable() {
    const tableBody = document.getElementById("orders-table-body");
    const countLabel = document.getElementById("orders-count-label");
    
    if (!tableBody) return;
    
    if (userState.redemptions.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <rect x="1" y="3" width="15" height="13" />
                            <polygon points="16 8 20 8 23 11 23 16 16 16" />
                            <circle cx="5.5" cy="18.5" r="2.5" />
                            <circle cx="18.5" cy="18.5" r="2.5" />
                        </svg>
                        <p>No redemption orders yet.</p>
                    </div>
                </td>
            </tr>
        `;
        if (countLabel) countLabel.innerText = "0 Shipments";
        return;
    }
    
    if (countLabel) {
        countLabel.innerText = `${userState.redemptions.length} Shipment${userState.redemptions.length > 1 ? 's' : ''}`;
    }
    
    tableBody.innerHTML = '';
    
    const sortedOrders = [...userState.redemptions].sort((a,b) => new Date(b.date) - new Date(a.date));
    
    sortedOrders.forEach(order => {
        const row = document.createElement("tr");
        const dateStr = new Date(order.date).toLocaleDateString([], { month: 'short', day: 'numeric' });
        
        let badgeColorClass = '';
        if (order.status === 'Processing') badgeColorClass = 'status-processing';
        else if (order.status === 'Shipped') badgeColorClass = 'status-shipped';
        else badgeColorClass = 'status-completed';
        
        row.innerHTML = `
            <td>
                <span class="order-product-name" style="font-family: monospace; font-size:11px; color: var(--gold-secondary);">${order.id}</span>
                <div class="order-date">${dateStr}</div>
            </td>
            <td>
                <span class="order-product-name">${order.title}</span>
            </td>
            <td>
                <span>${order.weight.toFixed(1)}g</span>
            </td>
            <td>
                <span class="status-badge ${badgeColorClass}">
                    ${order.status}
                </span>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Toast Notifications System Helper
function showNotificationToast(message, type = 'info') {
    const container = document.getElementById("toast-container");
    if (!container) return;
    
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let icon = '';
    if (type === 'success') {
        icon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald)" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (type === 'error') {
        icon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-rose)" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
    } else {
        icon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" stroke-width="3"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }
    
    toast.innerHTML = `
        ${icon}
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3500);
}
