// AetherFlow AI - Interactive Logic & Feature Implementation

import './style.css'

// ==========================================
// 0. Preloader Handler
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    // Add fade-out class to trigger 300ms CSS transition
    loader.classList.add('fade-out');
    setTimeout(() => {
      loader.remove(); // Clean up from DOM
    }, 300);
  }
});

// ==========================================
// 1. Feature 1: Pricing Matrix & Currency Selector
// ==========================================

// Multi-dimensional configuration object factoring in base rates, discount, and regional tariffs
const PRICING_MATRIX = {
  currencies: {
    USD: { symbol: '$', rate: 1.0 },
    INR: { symbol: '₹', rate: 83.0 }, // Regional tariff variable/conversion multiplier
    EUR: { symbol: '€', rate: 0.92 }
  },
  tiers: {
    starter: { baseMonthlyUSD: 19 },
    pro: { baseMonthlyUSD: 79 },
    enterprise: { baseMonthlyUSD: 199 }
  },
  discount: 0.20 // Flat 20% annual discount multiplier
};

// Target DOM nodes for isolated pricing text updates
const priceElements = {
  starter: document.getElementById('price-starter'),
  pro: document.getElementById('price-pro'),
  enterprise: document.getElementById('price-enterprise')
};

// Switcher Controls
const billingToggleBtn = document.getElementById('billing-cycle-toggle');
const currencySelect = document.getElementById('currency-select');
const labelMonthly = document.getElementById('label-monthly');
const labelAnnual = document.getElementById('label-annual');

// Function to calculate and update prices in isolated text nodes (No global re-renders)
function updatePricingText() {
  const currencyCode = currencySelect.value;
  const isAnnual = billingToggleBtn.classList.contains('checked');
  
  const currencyInfo = PRICING_MATRIX.currencies[currencyCode];
  const discountMultiplier = isAnnual ? (1.0 - PRICING_MATRIX.discount) : 1.0;
  
  // Directly update only the textContent of target pricing elements (Strict State Isolation)
  for (const [tierKey, element] of Object.entries(priceElements)) {
    if (element) {
      const baseVal = PRICING_MATRIX.tiers[tierKey].baseMonthlyUSD;
      const computedPrice = Math.round(baseVal * discountMultiplier * currencyInfo.rate);
      element.textContent = `${currencyInfo.symbol}${computedPrice}`;
    }
  }
}

// Event Listeners for Pricing Switchers
if (billingToggleBtn) {
  billingToggleBtn.addEventListener('click', () => {
    const isChecked = billingToggleBtn.classList.toggle('checked');
    billingToggleBtn.setAttribute('aria-checked', isChecked ? 'true' : 'false');
    
    // Update label highlighting
    if (isChecked) {
      labelAnnual.classList.add('active');
      labelMonthly.classList.remove('active');
    } else {
      labelMonthly.classList.add('active');
      labelAnnual.classList.remove('active');
    }
    
    updatePricingText();
  });
}

if (currencySelect) {
  currencySelect.addEventListener('change', updatePricingText);
}

// Initialize pricing display
updatePricingText();


// ==========================================
// 2. Feature 2: Bento-to-Accordion & Context Lock
// ==========================================

let activeIndex = 0; // State index tracker
let isMobileMode = window.innerWidth < 768; // Initial breakpoint check

const bentoCards = document.querySelectorAll('.bento-card');
const accordionItems = document.querySelectorAll('.accordion-item');

// Update Bento active class on Desktop
function updateBentoActive(index) {
  activeIndex = index;
  bentoCards.forEach((card, i) => {
    if (i === index) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
}

// Update Accordion panel height on Mobile (fluid transition based on scrollHeight)
function updateAccordionActive(index) {
  activeIndex = index;
  accordionItems.forEach((item, i) => {
    const content = item.querySelector('.accordion-content');
    const trigger = item.querySelector('.accordion-trigger');
    
    if (i === index) {
      item.classList.add('active');
      content.style.maxHeight = `${content.scrollHeight}px`;
      trigger.setAttribute('aria-expanded', 'true');
    } else {
      item.classList.remove('active');
      content.style.maxHeight = '0px';
      trigger.setAttribute('aria-expanded', 'false');
    }
  });
}

// Desktop Bento Hover Interactions
bentoCards.forEach((card) => {
  const index = parseInt(card.dataset.index, 10);
  
  card.addEventListener('mouseenter', () => {
    if (!isMobileMode) {
      updateBentoActive(index);
    }
  });
  
  card.addEventListener('focus', () => {
    if (!isMobileMode) {
      updateBentoActive(index);
    }
  });
});

// Mobile Accordion Header Click Interactions
accordionItems.forEach((item) => {
  const index = parseInt(item.dataset.index, 10);
  const trigger = item.querySelector('.accordion-trigger');
  
  if (trigger) {
    trigger.addEventListener('click', () => {
      if (item.classList.contains('active')) {
        // Toggle close if clicked again
        const content = item.querySelector('.accordion-content');
        item.classList.remove('active');
        content.style.maxHeight = '0px';
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        updateAccordionActive(index);
      }
    });
  }
});

// Context Lock Constraint: Sync states seamlessly on layout resize transition
window.addEventListener('resize', () => {
  const currentIsMobile = window.innerWidth < 768;
  
  if (currentIsMobile !== isMobileMode) {
    isMobileMode = currentIsMobile;
    
    if (isMobileMode) {
      // Transitioning to mobile: open the corresponding accordion panel
      updateAccordionActive(activeIndex);
    } else {
      // Transitioning to desktop: highlight the corresponding bento card
      updateBentoActive(activeIndex);
      // Reset any height overrides from accordion
      accordionItems.forEach((item) => {
        item.querySelector('.accordion-content').style.maxHeight = '';
      });
    }
  } else if (isMobileMode) {
    // If resized within mobile, update active accordion's maxHeight to prevent content truncation
    const activeItem = document.querySelector('.accordion-item.active');
    if (activeItem) {
      const content = activeItem.querySelector('.accordion-content');
      content.style.maxHeight = `${content.scrollHeight}px`;
    }
  }
});

// Initial load check
if (isMobileMode) {
  updateAccordionActive(activeIndex);
} else {
  updateBentoActive(activeIndex);
}


// ==========================================
// 3. Interactive Terminal Log Stream Simulation
// ==========================================
function initTerminalLogSimulation() {
  const terminal = document.getElementById('terminal-body');
  if (!terminal) return;
  
  const logs = [
    '<span class="t-accent">[AI-PIPELINE]</span> Scanning event streams...',
    '<span class="t-success">[OK]</span> Model loaded: SchemaParser-v4.1.',
    '<span class="t-info">[INFO]</span> Webhook processed from Segment API.',
    '<span class="t-accent">[AI-ENGINE]</span> Generating dynamic map logic...',
    '<span class="t-success">[OK]</span> Webhook mapped to DB schema `user_events_v2`.',
    '<span class="t-info">[INFO]</span> Latency: 0.8ms | Optimization: 100% inline code.',
    '<span class="t-success">[OK]</span> Data synced to Snowflake cluster.',
    '<span class="t-warning">[MONITOR]</span> Outlier detected in batch 149A (Z-score: 3.4).',
    '<span class="t-accent">[AI-ENGINE]</span> Outlier filtered as non-malicious.',
    '<span class="t-info">[INFO]</span> Memory usage: 1.45 GB | Scaling: Workers stable.'
  ];
  
  let logIndex = 0;
  
  setInterval(() => {
    // Create new line
    const line = document.createElement('div');
    line.className = 'terminal-line';
    line.innerHTML = logs[logIndex];
    terminal.appendChild(line);
    
    // Scroll to bottom
    terminal.scrollTop = terminal.scrollHeight;
    
    // Keep DOM clean by capping log line count
    if (terminal.children.length > 10) {
      terminal.removeChild(terminal.firstChild);
    }
    
    logIndex = (logIndex + 1) % logs.length;
  }, 2200);
}

initTerminalLogSimulation();
