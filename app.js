/**
 * ShopLytix - Enterprise Retail Intelligence Platform
 * Core Application Engine, State Management, View Routing, and Account Management
 * Supports strict separation between Demo Account and Original Business Accounts
 */

(function () {
  'use strict';

  // LocalStorage Keys for Enterprise Prototype
  const STORAGE_KEYS = {
    REGISTERED_ACCOUNTS: 'shoplytix_registered_accounts',
    ACTIVE_SESSION: 'shoplytix_active_session',
    DEMO_STATUS: 'shoplytix_demo_status',
    DEMO_STORE: 'shoplytix_demo_store'
  };

  // Pre-seeded Demo Accounts
  const DEMO_ACCOUNTS = {
    'director@shoplytix.com': {
      id: 'demo_director',
      email: 'director@shoplytix.com',
      password: 'ShopLytix2026!',
      ownerName: 'Eleanor Vance',
      role: 'Enterprise Retail Director',
      orgName: 'ShopLytix Retail Group (Demo)',
      businessType: 'Supermarket',
      branchesCount: '12 Active Branches',
      isDemo: true,
      storeSetupComplete: true,
      store: {
        id: 'branch-1',
        name: 'ShopLytix Flagship Downtown (Demo)',
        orgName: 'ShopLytix Retail Group (Demo)',
        type: 'Supermarket',
        branchName: 'Central Mall Branch - Floor 1 & 2',
        location: 'Metropolis Downtown Commercial District',
        branchesCount: '12 Active Branches',
        image: 'assets/img/store-supermarket.jpg',
        metrics: {
          todaySales: '$38,420',
          salesLift: '+14.8%',
          footfall: '3,840',
          footfallLift: '+9.2%',
          avgDwell: '24.6 min',
          dwellLift: '+3.4%',
          conversion: '28.4%',
          conversionLift: '+2.1%',
          queueAvg: '1.9 min',
          inventoryHealth: '96.4%',
          activeStaff: 18,
          sensorsOnline: '28 / 28'
        }
      }
    },
    'fashion.lead@shoplytix.com': {
      id: 'demo_fashion',
      email: 'fashion.lead@shoplytix.com',
      password: 'ShopLytix2026!',
      ownerName: 'Sarah Jenkins',
      role: 'Fashion Store Manager',
      orgName: 'ShopLytix Fashion Concept (Demo)',
      businessType: 'Fashion Store',
      branchesCount: '12 Active Branches',
      isDemo: true,
      storeSetupComplete: true,
      store: {
        id: 'branch-2',
        name: 'Metro Galleria Concept Store (Demo)',
        orgName: 'ShopLytix Fashion Concept (Demo)',
        type: 'Fashion Store',
        branchName: 'Galleria West Wing, Suite 104',
        location: 'Galleria West Wing, Suite 104',
        branchesCount: '12 Active Branches',
        image: 'assets/img/store-fashion.jpg',
        metrics: {
          todaySales: '$29,150',
          salesLift: '+18.2%',
          footfall: '2,140',
          footfallLift: '+12.5%',
          avgDwell: '36.2 min',
          dwellLift: '+5.1%',
          conversion: '23.8%',
          conversionLift: '+3.5%',
          queueAvg: '2.4 min',
          inventoryHealth: '94.8%',
          activeStaff: 14,
          sensorsOnline: '22 / 22'
        }
      }
    },
    'analyst@shoplytix.com': {
      id: 'demo_analyst',
      email: 'analyst@shoplytix.com',
      password: 'ShopLytix2026!',
      ownerName: 'David Marcus',
      role: 'Chain Analyst',
      orgName: 'ShopLytix Tech Labs (Demo)',
      businessType: 'Electronics Store',
      branchesCount: '12 Active Branches',
      isDemo: true,
      storeSetupComplete: true,
      store: {
        id: 'branch-3',
        name: 'North Point Tech Pavilion (Demo)',
        orgName: 'ShopLytix Tech Labs (Demo)',
        type: 'Electronics Store',
        branchName: 'Innovation Arcade, Level 3',
        location: 'Innovation Arcade, Level 3',
        branchesCount: '12 Active Branches',
        image: 'assets/img/store-electronics.jpg',
        metrics: {
          todaySales: '$52,900',
          salesLift: '+22.4%',
          footfall: '1,890',
          footfallLift: '+7.6%',
          avgDwell: '39.8 min',
          dwellLift: '+4.0%',
          conversion: '19.4%',
          conversionLift: '+1.8%',
          queueAvg: '1.5 min',
          inventoryHealth: '98.1%',
          activeStaff: 16,
          sensorsOnline: '32 / 32'
        }
      }
    }
  };

  // Helper: Retrieve all registered original accounts
  function getRegisteredAccounts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.REGISTERED_ACCOUNTS);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      console.warn('Could not read registered accounts from localStorage', e);
      return {};
    }
  }

  // Helper: Save registered accounts
  function saveRegisteredAccounts(accounts) {
    try {
      localStorage.setItem(STORAGE_KEYS.REGISTERED_ACCOUNTS, JSON.stringify(accounts));
    } catch (e) {
      console.error('Failed to save registered accounts', e);
    }
  }

  // Helper: Get Demo Status (whether deleted or active)
  function getDemoStatus() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DEMO_STATUS);
      return raw ? JSON.parse(raw) : { isDeleted: false };
    } catch (e) {
      return { isDeleted: false };
    }
  }

  // Helper: Save Demo Status
  function setDemoStatus(status) {
    try {
      localStorage.setItem(STORAGE_KEYS.DEMO_STATUS, JSON.stringify(status));
    } catch (e) {}
  }

  // Global Application State
  const state = {
    currentRoute: 'page-login',
    dashboardSubView: 'overview',
    isAuthenticated: false,
    currentUser: {
      name: 'Eleanor Vance',
      ownerName: 'Eleanor Vance',
      email: 'director@shoplytix.com',
      role: 'Enterprise Retail Director',
      orgName: 'ShopLytix Retail Group (Demo)',
      businessType: 'Supermarket',
      isDemo: true
    },
    currentStore: DEMO_ACCOUNTS['director@shoplytix.com'].store,
    filterDateRange: 'Today (Live)',
    heatmapMode: 'traffic',
    inventorySearch: '',
    inventoryFilterCategory: 'All',
    wasteSearch: '',
    wasteCategoryFilter: 'All',
    wasteStatusFilter: 'All',
    wasteTimeWindow: 'all',
    wasteSortOrder: 'days-asc',
    wasteTimeframe: 'weekly',
    activeMarkdownProduct: null,
    notifications: [
      { id: 1, title: 'Queue Surge at Counter 04', text: 'Avg wait time 4.8 min; AI recommendation generated.', time: '2m ago', unread: true },
      { id: 2, title: 'Low Stock Alert', text: 'Organic Hass Avocado reached critical threshold (6 units).', time: '8m ago', unread: true },
      { id: 3, title: 'Sensor Stream Healthy', text: 'All 28 retail LiDAR and optical sensors synchronized.', time: '25m ago', unread: false }
    ]
  };

  // Toast Notification Helper
  function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-alert');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-alert';
    
    let iconName = 'check-circle';
    let borderColor = '#62B895';
    if (type === 'warning') {
      iconName = 'alert-triangle';
      borderColor = '#F59E0B';
    } else if (type === 'error') {
      iconName = 'alert-octagon';
      borderColor = '#EF4444';
    }

    toast.style.borderLeftColor = borderColor;
    toast.innerHTML = `
      <i data-lucide="${iconName}" style="color:${borderColor}; width:20px; height:20px;"></i>
      <span style="font-weight:600; font-size:0.9rem; color:#174C3C;">${message}</span>
      <button onclick="this.parentElement.remove()" style="background:none; border:none; margin-left:12px; cursor:pointer; color:#638477;">
        <i data-lucide="x" style="width:16px; height:16px;"></i>
      </button>
    `;
    document.body.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      if (toast && toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }
    }, 4500);
  }

  // Switch Primary Page Route
  function navigateTo(routeId) {
    state.currentRoute = routeId;
    const views = document.querySelectorAll('.page-view');
    views.forEach(v => {
      v.classList.add('hidden');
      v.setAttribute('aria-hidden', 'true');
    });

    const target = document.getElementById(routeId);
    if (target) {
      target.classList.remove('hidden');
      target.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Refresh icons
    if (window.lucide) window.lucide.createIcons();

    // Trigger dashboard charts if entering dashboard
    if (routeId === 'page-dashboard') {
      renderDashboardSubView(state.dashboardSubView);
      updateDashboardStoreInfo();
      updateAccountUIIndicators();
    }
  }

  // Switch dashboard internal sub-views
  function switchDashboardSubView(subViewId) {
    state.dashboardSubView = subViewId;
    
    // Update active tab buttons in sidebar & topbar
    const tabLinks = document.querySelectorAll('[data-dash-tab]');
    tabLinks.forEach(link => {
      if (link.getAttribute('data-dash-tab') === subViewId) {
        link.classList.add('active');
        link.classList.remove('text-secondary-green');
      } else {
        link.classList.remove('active');
        link.classList.add('text-secondary-green');
      }
    });

    // Toggle sub-sections
    const sections = document.querySelectorAll('.dashboard-subview-section');
    sections.forEach(s => s.classList.add('hidden'));

    const activeSec = document.getElementById(`subview-${subViewId}`);
    if (activeSec) {
      activeSec.classList.remove('hidden');
    }

    // Re-render subview specific charts / heatmaps
    renderDashboardSubView(subViewId);
    if (subViewId === 'settings') {
      updateSettingsAccountCard();
    }
    if (window.lucide) window.lucide.createIcons();
  }

  function renderDashboardSubView(subViewId) {
    setTimeout(() => {
      if (subViewId === 'overview') {
        window.SHOPLYTIX_CHARTS.renderFootfallChart('chart-overview-footfall');
        window.SHOPLYTIX_CHARTS.renderCategoryDonut('chart-overview-categories');
      } else if (subViewId === 'behaviour') {
        window.SHOPLYTIX_CHARTS.renderFootfallChart('chart-behaviour-footfall');
      } else if (subViewId === 'checkout') {
        window.SHOPLYTIX_CHARTS.renderQueueTrendChart('chart-queue-trend');
      } else if (subViewId === 'chains') {
        window.SHOPLYTIX_CHARTS.renderBranchBenchmarkChart('chart-chain-benchmark');
      } else if (subViewId === 'waste') {
        renderExpiryWasteView();
      }
    }, 100);
  }

  // Update store display throughout the platform
  function updateDashboardStoreInfo() {
    const banner = document.getElementById('dash-store-banner');
    if (banner) {
      banner.style.backgroundImage = `linear-gradient(rgba(23, 76, 60, 0.78), rgba(15, 52, 41, 0.88)), url('${state.currentStore.image}')`;
      banner.style.backgroundSize = 'cover';
      banner.style.backgroundPosition = 'center';
    }

    const titleElem = document.getElementById('dash-store-title');
    if (titleElem) titleElem.textContent = state.currentStore.name;

    const locElem = document.getElementById('dash-store-location');
    if (locElem) locElem.textContent = state.currentStore.location || 'Store Location Configured';

    const typeElem = document.getElementById('dash-store-type-badge');
    if (typeElem) typeElem.textContent = state.currentStore.type;

    const orgElem = document.getElementById('dash-store-org');
    if (orgElem) orgElem.textContent = state.currentStore.orgName;

    const branchesCountElem = document.getElementById('dash-store-branches-count');
    if (branchesCountElem) branchesCountElem.textContent = state.currentStore.branchesCount || '1 Active Branch';

    // Small avatar preview in top header
    const topThumb = document.getElementById('dash-header-store-thumb');
    if (topThumb) topThumb.src = state.currentStore.image;
  }

  // Set the active account session
  function setCurrentAccount(account) {
    state.isAuthenticated = true;
    state.currentUser = {
      id: account.id,
      name: account.ownerName || account.name,
      ownerName: account.ownerName || account.name,
      email: account.email,
      role: account.role || (account.isDemo ? 'Demo Retail Director' : 'Business Owner & Director'),
      orgName: account.orgName,
      businessType: account.businessType,
      isDemo: !!account.isDemo
    };

    if (account.store) {
      state.currentStore = account.store;
    }

    try {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify({
        email: account.email,
        isDemo: !!account.isDemo
      }));
    } catch (e) {}

    updateAccountUIIndicators();
  }

  // Update Visual Indicators for Demo vs Original Business Account
  function updateAccountUIIndicators() {
    const isDemo = state.currentUser.isDemo;

    // 1. Header Account Type Badge
    const headerBadge = document.getElementById('dash-account-type-badge');
    if (headerBadge) {
      if (isDemo) {
        headerBadge.className = 'badge-mint border-amber-300 bg-amber-50 text-amber-900 font-bold flex items-center gap-1.5 py-1 px-2.5';
        headerBadge.innerHTML = `
          <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          <span>DEMO ACCOUNT (SANDBOX)</span>
        `;
      } else {
        headerBadge.className = 'badge-forest bg-forest text-white font-bold flex items-center gap-1.5 py-1 px-2.5';
        headerBadge.innerHTML = `
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-mint"></i>
          <span>ORIGINAL BUSINESS ACCOUNT</span>
        `;
      }
    }

    // 2. Demo Notice Banner in Store Overview
    const demoBanner = document.getElementById('demo-account-notice-banner');
    if (demoBanner) {
      if (isDemo) {
        demoBanner.classList.remove('hidden');
      } else {
        demoBanner.classList.add('hidden');
      }
    }

    // 3. User Profile Pill
    const initialsElem = document.getElementById('dash-user-initials');
    const nameElem = document.getElementById('dash-user-name');
    const roleElem = document.getElementById('dash-user-role');

    const displayName = state.currentUser.ownerName || state.currentUser.name || 'User';
    const initials = displayName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'SL';

    if (initialsElem) initialsElem.textContent = initials;
    if (nameElem) nameElem.textContent = isDemo ? `${displayName} (Demo)` : displayName;
    if (roleElem) roleElem.textContent = state.currentUser.orgName || state.currentUser.role;

    // 4. Update Settings Card
    updateSettingsAccountCard();

    if (window.lucide) window.lucide.createIcons();
  }

  // Update Settings View Account Card
  function updateSettingsAccountCard() {
    const isDemo = state.currentUser.isDemo;
    const demoStatus = getDemoStatus();

    const badgeContainer = document.getElementById('settings-account-badge-container');
    if (badgeContainer) {
      if (isDemo) {
        badgeContainer.innerHTML = `
          <span class="badge-mint border-amber-300 bg-amber-50 text-amber-900 font-bold flex items-center gap-1">
            <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span> DEMO ACCOUNT (SANDBOX)
          </span>
        `;
      } else {
        badgeContainer.innerHTML = `
          <span class="badge-forest bg-forest text-white font-bold flex items-center gap-1">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-mint"></i> ORIGINAL BUSINESS ACCOUNT (ACTIVE PRODUCTION)
          </span>
        `;
      }
    }

    const orgElem = document.getElementById('settings-acc-org');
    if (orgElem) orgElem.textContent = state.currentUser.orgName || 'N/A';

    const ownerElem = document.getElementById('settings-acc-owner');
    if (ownerElem) ownerElem.textContent = state.currentUser.ownerName || state.currentUser.name || 'N/A';

    const emailElem = document.getElementById('settings-acc-email');
    if (emailElem) emailElem.textContent = state.currentUser.email || 'N/A';

    // Demo Lifecycle Box in Settings
    const demoBox = document.getElementById('settings-demo-controls-box');
    if (demoBox) {
      if (isDemo) {
        demoBox.className = 'p-4 rounded-xl border border-amber-200 bg-amber-50/60';
        demoBox.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="text-xs font-bold text-amber-950 flex items-center gap-2">
                <i data-lucide="info" class="w-4 h-4 text-amber-600"></i>
                <span>Demo Sandbox Management</span>
              </div>
              <p class="text-[11px] text-amber-800 mt-1 leading-relaxed">
                This demo account uses sample retail telemetry. When you are ready to manage your real store, register an original business account. You can delete this demo account at any time without affecting any original accounts.
              </p>
            </div>
            <button type="button" id="btn-settings-delete-demo" class="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs py-2 px-3.5 rounded-xl transition-colors shadow shrink-0 flex items-center gap-1.5 self-start sm:self-auto">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Delete Demo Account
            </button>
          </div>
        `;
      } else {
        demoBox.className = 'p-4 rounded-xl border border-emerald-200 bg-emerald-50/50';
        const demoStatusText = demoStatus.isDeleted 
          ? `<span class="text-secondary-green">Demo Sandbox: <strong class="text-rose-600">Deleted / Inactive</strong></span>`
          : `<span class="text-secondary-green">Demo Sandbox: <strong class="text-emerald-700">Active (director@shoplytix.com)</strong></span>`;

        const demoActionBtn = demoStatus.isDeleted
          ? `<button type="button" id="btn-settings-restore-demo" class="btn-secondary text-xs py-1.5 px-3">Restore Demo Sandbox</button>`
          : `<button type="button" id="btn-settings-delete-demo" class="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs py-1.5 px-3 rounded-lg font-semibold transition-colors">Delete Demo Account</button>`;

        demoBox.innerHTML = `
          <div class="space-y-3">
            <div class="flex items-center gap-2 text-xs font-bold text-forest">
              <i data-lucide="lock" class="w-4 h-4 text-mint"></i>
              <span>Original Business Isolation Guarantee</span>
            </div>
            <p class="text-[11px] text-secondary-green leading-relaxed">
              Your original registered business data is saved in isolated production storage. It will never be overwritten, reset, or modified by demo operations.
            </p>
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-border text-xs">
              <div>${demoStatusText}</div>
              <div>${demoActionBtn}</div>
            </div>
          </div>
        `;
      }
    }

    // Bind dynamic buttons in settings
    const delBtn = document.getElementById('btn-settings-delete-demo');
    if (delBtn) {
      delBtn.addEventListener('click', openDeleteDemoModal);
    }
    const restoreBtn = document.getElementById('btn-settings-restore-demo');
    if (restoreBtn) {
      restoreBtn.addEventListener('click', () => {
        restoreDemoAccount();
      });
    }

    if (window.lucide) window.lucide.createIcons();
  }

  // Delete Demo Account Confirmation Modal
  function openDeleteDemoModal() {
    const modal = document.getElementById('modal-delete-demo');
    if (modal) modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeDeleteDemoModal() {
    const modal = document.getElementById('modal-delete-demo');
    if (modal) modal.classList.add('hidden');
  }

  // Delete Demo Account Logic
  function deleteDemoAccount() {
    setDemoStatus({ isDeleted: true, deletedAt: new Date().toISOString() });
    closeDeleteDemoModal();

    // If currently logged into Demo Account, sign out
    if (state.currentUser.isDemo) {
      state.isAuthenticated = false;
      try {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
      } catch (e) {}
      showToast('Demo Account deleted successfully. Original business accounts are completely unaffected.', 'info');
      navigateTo('page-login');
    } else {
      showToast('Demo Account removed. Original business account is untouched.', 'info');
      updateAccountUIIndicators();
    }

    updateLoginDemoButtonsState();
  }

  // Restore Demo Account Logic
  function restoreDemoAccount() {
    setDemoStatus({ isDeleted: false });
    showToast('Demo Account restored! You can now use demo credentials again.', 'info');
    updateAccountUIIndicators();
    updateLoginDemoButtonsState();
  }

  // Update Login Page Demo Buttons Visual State (if Demo is deleted)
  function updateLoginDemoButtonsState() {
    const demoStatus = getDemoStatus();
    const demoButtons = document.querySelectorAll('.btn-demo-login');
    demoButtons.forEach(btn => {
      if (demoStatus.isDeleted) {
        btn.classList.add('opacity-60', 'line-through');
        btn.title = 'Demo account deleted. Click to restore.';
      } else {
        btn.classList.remove('opacity-60', 'line-through');
        btn.title = '1-Click fill demo credentials';
      }
    });
  }

  // Initialize Event Listeners
  function initializeEventListeners() {
    
    // ------------------------------------------------------------------------
    // PAGE 1: LOGIN FORM & AUTHENTICATION
    // ------------------------------------------------------------------------
    const loginForm = document.getElementById('form-login');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const togglePasswordBtn = document.getElementById('btn-toggle-password');
    const eyeIcon = document.getElementById('eye-icon-login');
    const loginSubmitBtn = document.getElementById('btn-submit-login');
    const loginErrorAlert = document.getElementById('login-error-alert');

    // Password visibility toggle
    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        if (eyeIcon) {
          eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
          if (window.lucide) window.lucide.createIcons();
        }
      });
    }

    // Demo Account 1-Click Fill Buttons
    const demoButtons = document.querySelectorAll('.btn-demo-login');
    demoButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const demoStatus = getDemoStatus();
        const email = e.currentTarget.getAttribute('data-email') || 'director@shoplytix.com';
        const role = e.currentTarget.getAttribute('data-role') || 'Enterprise Director';

        if (demoStatus.isDeleted) {
          if (confirm('The Demo Account is currently deleted. Would you like to restore it?')) {
            restoreDemoAccount();
            if (emailInput) emailInput.value = email;
            if (passwordInput) passwordInput.value = 'ShopLytix2026!';
            loginErrorAlert.classList.add('hidden');
          }
          return;
        }

        if (emailInput) emailInput.value = email;
        if (passwordInput) passwordInput.value = 'ShopLytix2026!';
        showToast(`Filled credentials for ${role} (Demo)`, 'info');
      });
    });

    // Form submission & authentication logic
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loginErrorAlert.classList.add('hidden');

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Basic format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
          emailInput.classList.add('is-invalid');
          loginErrorAlert.textContent = 'Please enter a valid business email address.';
          loginErrorAlert.classList.remove('hidden');
          emailInput.focus();
          return;
        } else {
          emailInput.classList.remove('is-invalid');
        }

        if (!password) {
          passwordInput.classList.add('is-invalid');
          loginErrorAlert.textContent = 'Please enter your account password.';
          loginErrorAlert.classList.remove('hidden');
          passwordInput.focus();
          return;
        } else {
          passwordInput.classList.remove('is-invalid');
        }

        // Authentication evaluation
        loginSubmitBtn.disabled = true;
        loginSubmitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          Verifying Credentials...
        `;

        setTimeout(() => {
          loginSubmitBtn.disabled = false;
          loginSubmitBtn.innerHTML = `<span>Sign In to ShopLytix</span> <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>`;

          const emailLower = email.toLowerCase();
          const registeredAccounts = getRegisteredAccounts();
          const demoStatus = getDemoStatus();

          // 1. Check if it matches an Original Registered Business Account
          if (registeredAccounts[emailLower]) {
            const originalAccount = registeredAccounts[emailLower];
            if (originalAccount.password !== password) {
              loginErrorAlert.textContent = 'Incorrect password for this business account. Please verify credentials.';
              loginErrorAlert.classList.remove('hidden');
              passwordInput.classList.add('is-invalid');
              passwordInput.focus();
              return;
            }

            // Successful Login for Original Business Account
            setCurrentAccount(originalAccount);
            showToast(`Welcome back, ${originalAccount.ownerName}! Original Business Account active.`, 'info');

            if (originalAccount.storeSetupComplete) {
              navigateTo('page-dashboard');
            } else {
              // Pre-populate store setup
              const setupOrg = document.getElementById('setup-org-name');
              if (setupOrg) setupOrg.value = originalAccount.orgName;
              const setupType = document.getElementById('setup-store-type');
              if (setupType) setupType.value = originalAccount.businessType;
              const setupBranches = document.getElementById('setup-branches-count');
              if (setupBranches) setupBranches.value = originalAccount.branchesCount;
              navigateTo('page-setup');
            }
            return;
          }

          // 2. Check if it matches a Demo Account
          if (DEMO_ACCOUNTS[emailLower]) {
            if (demoStatus.isDeleted) {
              loginErrorAlert.innerHTML = `
                <div class="flex flex-col gap-1">
                  <span>The Demo Account has been removed by user.</span>
                  <a href="#" id="btn-restore-from-alert" class="underline font-bold text-forest">Click here to restore demo account</a>
                  <span>Or log in with your registered original business email.</span>
                </div>
              `;
              loginErrorAlert.classList.remove('hidden');
              document.getElementById('btn-restore-from-alert')?.addEventListener('click', (ev) => {
                ev.preventDefault();
                restoreDemoAccount();
                loginErrorAlert.classList.add('hidden');
              });
              return;
            }

            if (password !== 'ShopLytix2026!') {
              loginErrorAlert.textContent = 'Incorrect password for Demo Account. (Demo default: ShopLytix2026!)';
              loginErrorAlert.classList.remove('hidden');
              passwordInput.classList.add('is-invalid');
              passwordInput.focus();
              return;
            }

            // Successful Login for Demo Account
            const demoUser = DEMO_ACCOUNTS[emailLower];
            setCurrentAccount(demoUser);
            showToast('Signed in to Demo Store Overview (Simulated Data).', 'info');
            navigateTo('page-dashboard');
            return;
          }

          // 3. Email not found in registered accounts or demo accounts
          loginErrorAlert.textContent = 'No account found with this business email. Please register your business or use demo credentials.';
          loginErrorAlert.classList.remove('hidden');
          emailInput.classList.add('is-invalid');
          emailInput.focus();
        }, 600);
      });
    }

    // Forgot password trigger
    const forgotBtn = document.getElementById('btn-forgot-password');
    if (forgotBtn) {
      forgotBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailInput ? emailInput.value.trim() : '';
        if (email) {
          showToast(`Password recovery instructions dispatched to ${email}`, 'info');
        } else {
          showToast('Please type your business email above to receive password recovery link.', 'warning');
          if (emailInput) emailInput.focus();
        }
      });
    }

    // Navigation links between Login, Register, Setup
    document.querySelectorAll('[data-nav-target]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.currentTarget.getAttribute('data-nav-target');
        navigateTo(target);
      });
    });

    // ------------------------------------------------------------------------
    // PAGE 2: ORIGINAL BUSINESS REGISTRATION
    // ------------------------------------------------------------------------
    const regForm = document.getElementById('form-register');
    const regErrorAlert = document.getElementById('register-error-alert');
    const regSubmitBtn = document.getElementById('btn-submit-register');

    if (regForm) {
      regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        regErrorAlert.classList.add('hidden');

        const orgName = document.getElementById('reg-org-name').value.trim();
        const ownerName = document.getElementById('reg-owner-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        const phone = document.getElementById('reg-phone').value.trim();
        const businessType = document.getElementById('reg-business-type').value;
        const branches = document.getElementById('reg-branches').value;

        if (!orgName || !ownerName || !email || !password || !phone) {
          regErrorAlert.textContent = 'Please complete all required fields.';
          regErrorAlert.classList.remove('hidden');
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          regErrorAlert.textContent = 'Please enter a valid enterprise email format.';
          regErrorAlert.classList.remove('hidden');
          return;
        }

        if (password.length < 8) {
          regErrorAlert.textContent = 'Password must be at least 8 characters with enterprise complexity.';
          regErrorAlert.classList.remove('hidden');
          return;
        }

        const emailLower = email.toLowerCase();
        const registeredAccounts = getRegisteredAccounts();
        const demoStatus = getDemoStatus();

        // DUPLICATE EMAIL CHECK: Check against existing original accounts
        if (registeredAccounts[emailLower]) {
          regErrorAlert.textContent = 'An original business account with this email address already exists. Please sign in or use another email.';
          regErrorAlert.classList.remove('hidden');
          document.getElementById('reg-email').focus();
          return;
        }

        // DUPLICATE CHECK: Prevent registering with active demo emails
        if (DEMO_ACCOUNTS[emailLower] && !demoStatus.isDeleted) {
          regErrorAlert.textContent = 'This email address is reserved for the Demo Account. Please provide your business email.';
          regErrorAlert.classList.remove('hidden');
          document.getElementById('reg-email').focus();
          return;
        }

        // Loading
        regSubmitBtn.disabled = true;
        regSubmitBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          Registering Original Business...
        `;

        setTimeout(() => {
          regSubmitBtn.disabled = false;
          regSubmitBtn.innerHTML = `<span>Create Account & Continue to Store Setup</span> <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>`;

          // Construct new original account object
          const newOriginalAccount = {
            id: 'org_' + Date.now(),
            orgName,
            ownerName,
            email,
            password,
            phone,
            businessType,
            branchesCount: branches,
            isDemo: false,
            createdAt: new Date().toISOString(),
            storeSetupComplete: false,
            store: {
              id: 'store_' + Date.now(),
              name: `${orgName} - Flagship`,
              orgName: orgName,
              type: businessType,
              branchName: 'Main Store Branch',
              location: '',
              branchesCount: branches,
              image: 'assets/img/store-supermarket.jpg',
              metrics: {
                todaySales: '$28,450',
                salesLift: '+12.4%',
                footfall: '2,940',
                footfallLift: '+8.1%',
                avgDwell: '26.2 min',
                dwellLift: '+4.0%',
                conversion: '27.8%',
                conversionLift: '+2.5%',
                queueAvg: '1.8 min',
                inventoryHealth: '97.2%',
                activeStaff: 14,
                sensorsOnline: '24 / 24'
              }
            }
          };

          // Save into registered original accounts in localStorage
          registeredAccounts[emailLower] = newOriginalAccount;
          saveRegisteredAccounts(registeredAccounts);

          // Set active session to this new original account
          setCurrentAccount(newOriginalAccount);

          // Pre-populate Store Setup Page
          const setupName = document.getElementById('setup-store-name');
          if (setupName) setupName.value = `${orgName} - Main Store`;
          const setupOrg = document.getElementById('setup-org-name');
          if (setupOrg) setupOrg.value = orgName;
          const setupType = document.getElementById('setup-store-type');
          if (setupType) setupType.value = businessType;
          const setupBranches = document.getElementById('setup-branches-count');
          if (setupBranches) setupBranches.value = branches;

          showToast('Original Business Account registered! Please calibrate your store.', 'info');
          navigateTo('page-setup');
        }, 750);
      });
    }

    // ------------------------------------------------------------------------
    // PAGE 3: STORE SETUP & CALIBRATION
    // ------------------------------------------------------------------------
    const setupForm = document.getElementById('form-setup');
    const storeImageUploadInput = document.getElementById('setup-image-input');
    const storeImagePreview = document.getElementById('setup-image-preview');
    const storeImagePreviewImg = document.getElementById('setup-image-preview-img');
    const storeImageDropzone = document.getElementById('setup-image-dropzone');
    const removeImageBtn = document.getElementById('btn-remove-preview-image');
    const setupSaveBtn = document.getElementById('btn-save-store');
    let selectedImageDataUrl = state.currentStore.image;

    // Preset cards selection
    const presetCards = document.querySelectorAll('.preset-store-card');
    presetCards.forEach(card => {
      card.addEventListener('click', (e) => {
        presetCards.forEach(c => c.classList.remove('border-forest', 'ring-2', 'ring-mint'));
        card.classList.add('border-forest', 'ring-2', 'ring-mint');

        const imgUrl = card.getAttribute('data-img');
        const storeType = card.getAttribute('data-type');
        const storeTitle = card.getAttribute('data-title');

        selectedImageDataUrl = imgUrl;
        if (storeImagePreviewImg) storeImagePreviewImg.src = imgUrl;
        if (storeImagePreview) storeImagePreview.classList.remove('hidden');
        if (storeImageDropzone) storeImageDropzone.classList.add('hidden');

        const typeSelect = document.getElementById('setup-store-type');
        if (typeSelect && storeType) typeSelect.value = storeType;

        showToast(`Selected photo preset: ${storeTitle}`, 'info');
      });
    });

    // Custom File Upload
    if (storeImageUploadInput) {
      storeImageUploadInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
          const file = this.files[0];
          const reader = new FileReader();
          reader.onload = function (event) {
            selectedImageDataUrl = event.target.result;
            if (storeImagePreviewImg) storeImagePreviewImg.src = selectedImageDataUrl;
            if (storeImagePreview) storeImagePreview.classList.remove('hidden');
            if (storeImageDropzone) storeImageDropzone.classList.add('hidden');
            showToast('Custom store photograph loaded!', 'info');
          };
          reader.readAsDataURL(file);
        }
      });
    }

    if (removeImageBtn) {
      removeImageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        selectedImageDataUrl = 'assets/img/store-supermarket.jpg';
        if (storeImagePreview) storeImagePreview.classList.add('hidden');
        if (storeImageDropzone) storeImageDropzone.classList.remove('hidden');
        if (storeImageUploadInput) storeImageUploadInput.value = '';
      });
    }

    // Save Store Button
    if (setupForm) {
      setupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const storeName = document.getElementById('setup-store-name').value.trim();
        const orgName = document.getElementById('setup-org-name').value.trim();
        const storeType = document.getElementById('setup-store-type').value;
        const branchName = document.getElementById('setup-branch-name').value.trim();
        const location = document.getElementById('setup-location').value.trim();
        const branches = document.getElementById('setup-branches-count').value;

        if (!storeName || !location) {
          showToast('Please provide Store Name and Physical Location.', 'warning');
          return;
        }

        setupSaveBtn.disabled = true;
        setupSaveBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          Saving Store Calibration...
        `;

        setTimeout(() => {
          setupSaveBtn.disabled = false;
          setupSaveBtn.innerHTML = `<span>Save Store & Launch Intelligence</span> <i data-lucide="check" class="w-4 h-4 ml-1"></i>`;

          // If current user is an Original Account, save store into their account
          if (!state.currentUser.isDemo) {
            const registeredAccounts = getRegisteredAccounts();
            const emailKey = state.currentUser.email.toLowerCase();

            if (registeredAccounts[emailKey]) {
              registeredAccounts[emailKey].storeSetupComplete = true;
              registeredAccounts[emailKey].store = {
                ...registeredAccounts[emailKey].store,
                name: storeName,
                orgName: orgName || registeredAccounts[emailKey].orgName,
                type: storeType,
                branchName: branchName || 'Main Store Branch',
                location: location,
                branchesCount: branches,
                image: selectedImageDataUrl
              };
              saveRegisteredAccounts(registeredAccounts);
              state.currentStore = registeredAccounts[emailKey].store;
            }
          } else {
            // Demo account store update (in-memory / demo sandbox only)
            state.currentStore.name = storeName;
            state.currentStore.orgName = orgName || state.currentUser.orgName;
            state.currentStore.type = storeType;
            state.currentStore.branchName = branchName || 'Main Store Branch';
            state.currentStore.location = location;
            state.currentStore.branchesCount = branches;
            state.currentStore.image = selectedImageDataUrl;
          }

          updateDashboardStoreInfo();
          updateAccountUIIndicators();
          showToast(`Store calibrated: "${storeName}". Launching Overview!`, 'info');
          navigateTo('page-dashboard');
        }, 750);
      });
    }

    // ------------------------------------------------------------------------
    // DASHBOARD & ACCOUNT MANAGEMENT CONTROLS
    // ------------------------------------------------------------------------
    // Subview Tabs
    document.querySelectorAll('[data-dash-tab]').forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const subview = e.currentTarget.getAttribute('data-dash-tab');
        switchDashboardSubView(subview);
      });
    });

    // Delete Demo modal buttons
    const bannerDelDemo = document.getElementById('btn-banner-delete-demo');
    if (bannerDelDemo) bannerDelDemo.addEventListener('click', openDeleteDemoModal);

    const cancelDelDemo = document.getElementById('btn-cancel-delete-demo');
    if (cancelDelDemo) cancelDelDemo.addEventListener('click', closeDeleteDemoModal);

    const confirmDelDemo = document.getElementById('btn-confirm-delete-demo');
    if (confirmDelDemo) confirmDelDemo.addEventListener('click', deleteDemoAccount);

    // Store Branch Switcher dropdown
    const branchSelector = document.getElementById('dash-branch-selector');
    if (branchSelector) {
      branchSelector.addEventListener('change', (e) => {
        const branchId = e.target.value;
        const found = window.SHOPLYTIX_DATA.branches.find(b => b.id === branchId);
        if (found) {
          state.currentStore = {
            ...state.currentStore,
            id: found.id,
            name: found.name,
            type: found.type,
            location: found.location,
            image: found.image,
            metrics: found.metrics
          };
          updateDashboardStoreInfo();
          renderDashboardSubView(state.dashboardSubView);
          showToast(`Switched active store view to "${found.name}"`, 'info');
        }
      });
    }

    // Date range filter
    const dateRangeFilter = document.getElementById('dash-date-filter');
    if (dateRangeFilter) {
      dateRangeFilter.addEventListener('change', (e) => {
        state.filterDateRange = e.target.value;
        showToast(`Data refreshed for: ${e.target.value}`, 'info');
        renderDashboardSubView(state.dashboardSubView);
      });
    }

    // Floorplan Heatmap Mode Toggles
    const heatmapModeBtns = document.querySelectorAll('.btn-heatmap-mode');
    heatmapModeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        heatmapModeBtns.forEach(b => {
          b.classList.remove('bg-forest', 'text-white');
          b.classList.add('bg-white', 'text-forest');
        });
        e.currentTarget.classList.add('bg-forest', 'text-white');
        e.currentTarget.classList.remove('bg-white', 'text-forest');

        const mode = e.currentTarget.getAttribute('data-mode');
        state.heatmapMode = mode;
        updateFloorplanHeatmap(mode);
      });
    });

    // Floorplan Zone details click
    document.querySelectorAll('.heatmap-zone').forEach(zone => {
      zone.addEventListener('click', (e) => {
        const zoneId = e.currentTarget.getAttribute('data-zone-id');
        const zoneData = window.SHOPLYTIX_DATA.storeZones.find(z => z.id === zoneId);
        if (zoneData) {
          openZoneModal(zoneData);
        }
      });
    });

    // AI Prescriptive Recommendations
    document.querySelectorAll('.btn-apply-insight').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.currentTarget.disabled = true;
        e.currentTarget.classList.remove('btn-primary');
        e.currentTarget.classList.add('bg-emerald-600', 'text-white');
        e.currentTarget.innerHTML = `<i data-lucide="check" class="w-4 h-4 mr-1"></i> Strategy Active`;
        if (window.lucide) window.lucide.createIcons();
        showToast('AI Strategy executed! Staff & counters dispatched.', 'info');
      });
    });

    // Queue Counter Action Buttons
    document.querySelectorAll('.btn-toggle-counter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const counterId = e.currentTarget.getAttribute('data-counter-id');
        const currentText = e.currentTarget.textContent.trim();
        if (currentText.includes('Close')) {
          e.currentTarget.innerHTML = `<i data-lucide="play" class="w-3.5 h-3.5 mr-1"></i> Open`;
          e.currentTarget.classList.replace('text-rose-700', 'text-emerald-700');
          showToast(`Counter 0${counterId} paused for sanitization`, 'warning');
        } else {
          e.currentTarget.innerHTML = `<i data-lucide="pause" class="w-3.5 h-3.5 mr-1"></i> Close`;
          e.currentTarget.classList.replace('text-emerald-700', 'text-rose-700');
          showToast(`Counter 0${counterId} opened & ready for transactions`, 'info');
        }
        if (window.lucide) window.lucide.createIcons();
      });
    });

    // Inventory Search & Category Filter
    const invSearchInput = document.getElementById('inv-search-input');
    const invCatFilter = document.getElementById('inv-category-filter');
    if (invSearchInput) {
      invSearchInput.addEventListener('input', (e) => {
        state.inventorySearch = e.target.value.toLowerCase();
        filterInventoryTable();
      });
    }
    if (invCatFilter) {
      invCatFilter.addEventListener('change', (e) => {
        state.inventoryFilterCategory = e.target.value;
        filterInventoryTable();
      });
    }

    // Export Reports to CSV
    const exportCsvBtn = document.getElementById('btn-export-csv');
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => {
        generateCsvExport();
      });
    }

    // Export Reports to Print/PDF
    const exportPrintBtn = document.getElementById('btn-export-pdf');
    if (exportPrintBtn) {
      exportPrintBtn.addEventListener('click', () => {
        window.print();
      });
    }

    // ------------------------------------------------------------------------
    // EXPIRY & WASTE INTELLIGENCE CONTROLS
    // ------------------------------------------------------------------------
    const wasteSearchInput = document.getElementById('waste-search-input');
    if (wasteSearchInput) {
      wasteSearchInput.addEventListener('input', (e) => {
        state.wasteSearch = e.target.value.toLowerCase();
        renderExpiryTable();
      });
    }

    const wasteCatFilter = document.getElementById('waste-category-filter');
    if (wasteCatFilter) {
      wasteCatFilter.addEventListener('change', (e) => {
        state.wasteCategoryFilter = e.target.value;
        renderExpiryTable();
      });
    }

    const wasteStatusFilter = document.getElementById('waste-status-filter');
    if (wasteStatusFilter) {
      wasteStatusFilter.addEventListener('change', (e) => {
        state.wasteStatusFilter = e.target.value;
        renderExpiryTable();
      });
    }

    const wasteTimeWindowSelect = document.getElementById('waste-time-window-select');
    if (wasteTimeWindowSelect) {
      wasteTimeWindowSelect.addEventListener('change', (e) => {
        state.wasteTimeWindow = e.target.value;
        renderExpiryTable();
      });
    }

    const wasteSortSelect = document.getElementById('waste-sort-select');
    if (wasteSortSelect) {
      wasteSortSelect.addEventListener('change', (e) => {
        state.wasteSortOrder = e.target.value;
        renderExpiryTable();
      });
    }

    const btnWasteResetFilters = document.getElementById('btn-waste-reset-filters');
    if (btnWasteResetFilters) {
      btnWasteResetFilters.addEventListener('click', () => {
        state.wasteSearch = '';
        state.wasteCategoryFilter = 'All';
        state.wasteStatusFilter = 'All';
        state.wasteTimeWindow = 'all';
        state.wasteSortOrder = 'days-asc';

        if (wasteSearchInput) wasteSearchInput.value = '';
        if (wasteCatFilter) wasteCatFilter.value = 'All';
        if (wasteStatusFilter) wasteStatusFilter.value = 'All';
        if (wasteTimeWindowSelect) wasteTimeWindowSelect.value = 'all';
        if (wasteSortSelect) wasteSortSelect.value = 'days-asc';

        renderExpiryTable();
        showToast('Expiry filters reset to default.', 'info');
      });
    }

    // Waste Timeframe Toggles (Daily, Weekly, Monthly)
    document.querySelectorAll('.btn-waste-time-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tf = e.currentTarget.getAttribute('data-timeframe');
        state.wasteTimeframe = tf;

        document.querySelectorAll('.btn-waste-time-toggle').forEach(b => {
          b.classList.remove('bg-[#6B1D2F]', 'text-white', 'shadow-sm');
          b.classList.add('text-[#6E6454]');
        });
        e.currentTarget.classList.add('bg-[#6B1D2F]', 'text-white', 'shadow-sm');
        e.currentTarget.classList.remove('text-[#6E6454]');

        if (window.SHOPLYTIX_CHARTS) {
          window.SHOPLYTIX_CHARTS.renderWasteTrendChart('chart-waste-trend', tf);
        }
        showToast(`Waste Analytics timeframe switched to: ${tf.toUpperCase()}`, 'info');
      });
    });

    // Run AI Batch Audit button
    const btnRunAudit = document.getElementById('btn-waste-run-audit');
    if (btnRunAudit) {
      btnRunAudit.addEventListener('click', () => {
        btnRunAudit.disabled = true;
        btnRunAudit.innerHTML = '<span class="animate-spin inline-block mr-1">&#9696;</span> Scanning Shelf Cameras...';
        showToast('Optical LiDAR & Planogram scanning initiated across 12 aisles...', 'info');

        setTimeout(() => {
          btnRunAudit.disabled = false;
          btnRunAudit.innerHTML = '<i data-lucide="scan" class="w-3.5 h-3.5 mr-1"></i> Run AI Batch Audit';
          showToast('AI Batch Audit complete: 10 batches recalibrated, 0 critical discrepancies.', 'success');
          renderExpiryTable();
          renderFefoDirectives();
          if (window.lucide) window.lucide.createIcons();
        }, 1200);
      });
    }

    // Export Waste Ledger CSV
    const btnExportLedger = document.getElementById('btn-waste-export-ledger');
    if (btnExportLedger) {
      btnExportLedger.addEventListener('click', () => {
        exportWasteLedger();
      });
    }

    // Interactive Markdown Simulator Slider
    const simSlider = document.getElementById('simulator-slider');
    const simDiscountLabel = document.getElementById('simulator-discount-label');
    const simVelocityLift = document.getElementById('sim-velocity-lift');
    const simSellThrough = document.getElementById('sim-sell-through');
    const simRevenueSaved = document.getElementById('sim-revenue-saved');

    if (simSlider) {
      simSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (simDiscountLabel) simDiscountLabel.textContent = `-${val}% Discount`;

        // Elasticity simulation calculation
        const liftPct = Math.round(val * 5.14);
        const sellThrough = Math.min(99.2, (52 + val * 1.05)).toFixed(1);
        const savedDollars = Math.round(val * 25.54 + 180);

        if (simVelocityLift) simVelocityLift.textContent = `+${liftPct}%`;
        if (simSellThrough) simSellThrough.textContent = `${sellThrough}%`;
        if (simRevenueSaved) simRevenueSaved.textContent = `+$${savedDollars}.00`;
      });
    }

    // Confirm Markdown in Modal
    const btnConfirmMarkdown = document.getElementById('btn-confirm-markdown-apply');
    if (btnConfirmMarkdown) {
      btnConfirmMarkdown.addEventListener('click', () => {
        confirmMarkdownApply();
      });
    }

    // AI Copilot natural language chat
    const aiQueryForm = document.getElementById('form-ai-query');
    const aiQueryInput = document.getElementById('ai-query-input');
    const aiResponseArea = document.getElementById('ai-response-area');
    if (aiQueryForm && aiQueryInput && aiResponseArea) {
      aiQueryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = aiQueryInput.value.trim();
        if (!query) return;

        aiResponseArea.innerHTML = `
          <div class="flex items-center gap-2 text-forest py-2">
            <svg class="animate-spin h-4 w-4 text-forest" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            <span class="text-sm font-medium">ShopLytix Copilot analyzing live camera sensors & POS feeds...</span>
          </div>
        `;

        setTimeout(() => {
          let answer = '';
          const q = query.toLowerCase();
          if (q.includes('traffic') || q.includes('footfall') || q.includes('crowd')) {
            answer = `Footfall today is currently at <strong>3,840 visitors (+9.2%)</strong>. Peak hour was recorded between 18:00 - 19:00 with 1,020 shoppers in-store. Atrium ingress is running at normal transit speed.`;
          } else if (q.includes('queue') || q.includes('checkout') || q.includes('wait')) {
            answer = `Average checkout wait across all 6 counters is currently <strong>1.9 minutes</strong>. Counter 04 experienced a minor queue surge (6 customers), and Counter 01 Express handled 28 items/min. Recommended: Divert 5-item baskets to Self-Checkout.`;
          } else if (q.includes('stock') || q.includes('inventory') || q.includes('avocado')) {
            answer = `Overall inventory health score is <strong>96.4%</strong>. Urgent alert: <em>Organic Hass Avocado</em> is at 6 units (depletion velocity: 24/hr). Automated PO has already been created for warehouse restock.`;
          } else if (q.includes('sales') || q.includes('revenue') || q.includes('conversion')) {
            answer = `Today's net sales are <strong>$38,420 (+14.8%)</strong>. Conversion rate stands at <strong>28.4%</strong>, led by Produce & Fresh (34% revenue share) and Chilled & Dairy.`;
          } else {
            answer = `Based on current multi-camera LiDAR analytics for <strong>${state.currentStore.name}</strong>, customer dwell time is 24.6 mins, overall floor sentiment is optimal, and all 28 sensors are synchronized. Recommendation: Maintain current staff distribution until the 20:30 evening wrap-up.`;
          }

          aiResponseArea.innerHTML = `
            <div class="bg-card p-4 rounded-xl border border-theme text-forest text-sm leading-relaxed animate-fade-in">
              <div class="flex items-center gap-2 mb-2 text-forest font-semibold">
                <i data-lucide="sparkles" class="w-4 h-4 text-mint"></i>
                ShopLytix Intelligence Response:
              </div>
              <div>${answer}</div>
            </div>
          `;
          if (window.lucide) window.lucide.createIcons();
          aiQueryInput.value = '';
        }, 600);
      });
    }

    // Logout action
    const logoutBtns = document.querySelectorAll('.btn-logout-action');
    logoutBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        state.isAuthenticated = false;
        try {
          localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
        } catch (err) {}
        showToast('Logged out securely from ShopLytix.', 'info');
        navigateTo('page-login');
      });
    });

    // Clickable KPI Cards -> Open KPI Detail Modal with Store Camera View
    const kpiCards = document.querySelectorAll('.kpi-card-interactive');
    kpiCards.forEach(card => {
      card.addEventListener('click', (e) => {
        const kpiId = card.getAttribute('data-kpi-id');
        if (kpiId) {
          openKpiDetailModal(kpiId);
        }
      });
    });

    // Close KPI Detail Modal Button
    const closeKpiModalBtn = document.getElementById('btn-close-kpi-modal');
    if (closeKpiModalBtn) {
      closeKpiModalBtn.addEventListener('click', () => {
        closeKpiDetailModal();
      });
    }

    // Toggle Lens Angle in CCTV Feed
    const toggleLensBtn = document.getElementById('btn-cctv-toggle-lens');
    if (toggleLensBtn) {
      toggleLensBtn.addEventListener('click', () => {
        toggleCctvLens();
      });
    }

    // Close modal on backdrop click
    const kpiModal = document.getElementById('modal-kpi-detail');
    if (kpiModal) {
      kpiModal.addEventListener('click', (e) => {
        if (e.target === kpiModal) {
          closeKpiDetailModal();
        }
      });
    }

    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeKpiDetailModal();
        closeZoneModal();
        closeDeleteDemoModal();
      }
    });
  }

  // =========================================================================
  // KPI DETAIL MODAL WITH STORE CAMERA INTELLIGENCE & TELEMETRY
  // =========================================================================
  let cctvTimestampTimer = null;
  let currentActiveKpiId = null;
  let currentCctvLensIndex = 0; // 0: primary, 1: alternate

  // Update CCTV Camera Viewfinder Image & Text
  function updateCctvFeed(data) {
    const imgElem = document.getElementById('kpi-modal-camera-img');
    const camIdElem = document.getElementById('kpi-modal-cam-id');
    const camNameElem = document.getElementById('kpi-modal-cam-name');
    const camZoneElem = document.getElementById('kpi-modal-cam-zone');
    const camStatusElem = document.getElementById('kpi-modal-cam-status');

    if (!imgElem || !data) return;

    if (currentCctvLensIndex === 0) {
      imgElem.src = data.cameraImage;
      if (camIdElem) camIdElem.textContent = data.cameraId;
      if (camNameElem) camNameElem.textContent = data.cameraName;
    } else {
      imgElem.src = data.altCameraImage || data.cameraImage;
      if (camIdElem) camIdElem.textContent = data.altCameraId || data.cameraId;
      if (camNameElem) camNameElem.textContent = data.altCameraName || data.cameraName;
    }

    if (camZoneElem) camZoneElem.textContent = data.zone;
    if (camStatusElem) camStatusElem.textContent = data.status;
  }

  // Toggle between Primary and Alternate CCTV Camera Angles
  function toggleCctvLens() {
    if (!currentActiveKpiId || !window.SHOPLYTIX_DATA.kpiCameraDetails) return;
    const data = window.SHOPLYTIX_DATA.kpiCameraDetails[currentActiveKpiId];
    if (!data) return;

    currentCctvLensIndex = currentCctvLensIndex === 0 ? 1 : 0;
    updateCctvFeed(data);

    const activeLensTitle = currentCctvLensIndex === 0 
      ? data.cameraName 
      : (data.altCameraName || 'Alternate Lens');
    showToast(`Switched optical stream: ${activeLensTitle}`, 'info');
  }

  // Live CCTV Timestamp Ticker (HUD Clock)
  function startCctvTimestampTicker() {
    if (cctvTimestampTimer) clearInterval(cctvTimestampTimer);
    const tsElem = document.getElementById('cctv-hud-timestamp');
    const updateTime = () => {
      if (!tsElem) return;
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const formatted = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      tsElem.textContent = formatted;
    };
    updateTime();
    cctvTimestampTimer = setInterval(updateTime, 1000);
  }

  // Open KPI Detail Modal with Store Camera View & Deep-Dive Telemetry
  function openKpiDetailModal(kpiId) {
    if (!window.SHOPLYTIX_DATA || !window.SHOPLYTIX_DATA.kpiCameraDetails) return;
    const data = window.SHOPLYTIX_DATA.kpiCameraDetails[kpiId];
    if (!data) return;

    currentActiveKpiId = kpiId;
    currentCctvLensIndex = 0;

    const modal = document.getElementById('modal-kpi-detail');
    if (!modal) return;

    // 1. Update TOP Header Information
    const titleElem = document.getElementById('kpi-modal-title');
    const branchElem = document.getElementById('kpi-modal-branch');
    const metricElem = document.getElementById('kpi-modal-metric');
    const trendElem = document.getElementById('kpi-modal-trend');
    const activityElem = document.getElementById('kpi-modal-activity-text');

    if (titleElem) titleElem.textContent = data.kpiTitle;
    if (branchElem) branchElem.textContent = state.currentStore ? state.currentStore.name : 'ShopLytix Flagship Downtown';
    if (metricElem) metricElem.textContent = data.metricValue;
    if (trendElem) {
      trendElem.innerHTML = `
        <i data-lucide="${data.trendPositive ? 'trending-up' : 'trending-down'}" class="w-3.5 h-3.5"></i>
        <span>${data.trendText}</span>
      `;
    }
    if (activityElem) activityElem.textContent = data.currentActivity;

    // 2. Update CCTV Camera Viewfinder
    updateCctvFeed(data);
    startCctvTimestampTicker();

    // 3. Inject Dynamic KPI-Specific Content (Charts, Tables, Metrics)
    const contentContainer = document.getElementById('kpi-modal-specific-content');
    if (contentContainer) {
      contentContainer.innerHTML = generateKpiDetailHtml(kpiId, data);
    }

    // 4. Show Modal
    modal.classList.remove('hidden');

    // 5. Render Chart.js visual after DOM repaint
    setTimeout(() => {
      if (window.SHOPLYTIX_CHARTS) {
        if (kpiId === 'sales') {
          window.SHOPLYTIX_CHARTS.renderKpiHourlySales('kpi-chart-sales');
        } else if (kpiId === 'footfall') {
          window.SHOPLYTIX_CHARTS.renderFootfallChart('kpi-chart-footfall');
        } else if (kpiId === 'dwell') {
          window.SHOPLYTIX_CHARTS.renderKpiDwellChart('kpi-chart-dwell');
        } else if (kpiId === 'conversion') {
          window.SHOPLYTIX_CHARTS.renderKpiConversionTrend('kpi-chart-conversion');
        } else if (kpiId === 'checkout') {
          window.SHOPLYTIX_CHARTS.renderKpiLaneComparison('kpi-chart-lanes');
        }
      }
      if (window.lucide) window.lucide.createIcons();
    }, 60);

    if (window.lucide) window.lucide.createIcons();
  }

  // Close KPI Detail Modal
  function closeKpiDetailModal() {
    const modal = document.getElementById('modal-kpi-detail');
    if (modal) modal.classList.add('hidden');

    if (cctvTimestampTimer) {
      clearInterval(cctvTimestampTimer);
      cctvTimestampTimer = null;
    }

    // Destroy active modal chart instances
    if (window.SHOPLYTIX_CHARTS && window.SHOPLYTIX_CHARTS.destroyChart) {
      ['kpi-chart-sales', 'kpi-chart-footfall', 'kpi-chart-dwell', 'kpi-chart-conversion', 'kpi-chart-lanes'].forEach(id => {
        window.SHOPLYTIX_CHARTS.destroyChart(id);
      });
    }
  }

  // Generate Dynamic HTML for each of the 6 KPI Detail Views
  function generateKpiDetailHtml(kpiId, data) {
    if (kpiId === 'sales') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Total Net Sales</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.totalSales}</span>
            <span class="text-[10px] text-mint font-semibold flex items-center gap-0.5 mt-1">
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i> +14.8% vs yesterday
            </span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Settled Transactions</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.transactionsCount}</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">Live Settlement Concourse</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Avg Ticket Value</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.avgTicket}</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">+$3.10 vs 30d Baseline</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Cashless Velocity</span>
            <span class="text-xl font-black text-forest mt-0.5 block">74.2%</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">NFC / Tap / QR Fleet</span>
          </div>
        </div>

        <!-- Sales Chart & Category Breakdown Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Sales by Hour Line Chart -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Sales by Hour & POS Throughput</h4>
                <p class="text-[10px] text-secondary-green">Hourly dollar volume aggregated across all 6 lanes</p>
              </div>
              <span class="badge-forest text-[10px]">Peak: 18:00 ($6.8k)</span>
            </div>
            <div class="h-56 relative w-full">
              <canvas id="kpi-chart-sales"></canvas>
            </div>
          </div>

          <!-- Best Performing Categories -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Best-Performing Product Categories</h4>
                <span class="text-[10px] text-secondary-green font-medium">Revenue Contribution</span>
              </div>
              <div class="space-y-2.5">
                ${data.categories.map((cat, idx) => `
                  <div class="p-2 rounded-lg bg-secondary-theme border border-border flex items-center justify-between text-xs">
                    <div class="flex items-center gap-2">
                      <span class="w-5 h-5 rounded-md bg-forest text-white text-[10px] font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
                      <span class="font-semibold text-forest">${cat.name}</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span class="font-bold text-forest">${cat.sales}</span>
                      <span class="badge-mint text-[10px]">${cat.share} share</span>
                      <span class="text-[10px] text-mint font-semibold">${cat.lift}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="mt-3 pt-2.5 border-t border-border flex items-center justify-between text-[11px] text-secondary-green">
              <span>Sales Trend: <strong class="text-forest">${data.salesTrend}</strong></span>
            </div>
          </div>
        </div>

        <!-- Live Transaction & Billing Activity Stream -->
        <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <i data-lucide="receipt" class="w-4 h-4 text-mint"></i>
              <h4 class="text-xs font-bold text-forest">Live Checkout Counter Billing & Transaction Activity</h4>
            </div>
            <span class="badge-forest text-[10px]">Real-Time POS Feed</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-secondary-theme text-forest font-semibold border-b border-border">
                <tr>
                  <th class="py-2 px-3">Transaction ID</th>
                  <th class="py-2 px-3">Timestamp</th>
                  <th class="py-2 px-3">Checkout Counter</th>
                  <th class="py-2 px-3">Basket Size</th>
                  <th class="py-2 px-3">Payment Type</th>
                  <th class="py-2 px-3 text-right">Settled Amount</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                ${data.recentTransactions.map(tx => `
                  <tr class="hover:bg-secondary-theme/60 transition-colors">
                    <td class="py-2 px-3 font-mono font-bold text-forest">${tx.id}</td>
                    <td class="py-2 px-3 text-secondary-green">${tx.time}</td>
                    <td class="py-2 px-3 font-medium text-forest">${tx.counter}</td>
                    <td class="py-2 px-3 text-secondary-green">${tx.items}</td>
                    <td class="py-2 px-3">
                      <span class="px-2 py-0.5 rounded text-[10px] font-medium bg-card text-forest border border-border">${tx.type}</span>
                    </td>
                    <td class="py-2 px-3 font-bold text-forest text-right">${tx.total}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (kpiId === 'footfall') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Current Shoppers</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.currentShoppers.split(' ')[0]} Active</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">In-Store LiDAR Count</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Total Visitors Today</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.totalVisitors.split(' ')[0]}</span>
            <span class="text-[10px] text-mint font-semibold flex items-center gap-0.5 mt-1">
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i> +9.2% vs 7-day avg
            </span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Peak Shopping Time</span>
            <span class="text-sm font-bold text-forest mt-1 block">18:00 – 19:30</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">1,020 visitors / hour</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Turnstile Transit</span>
            <span class="text-xl font-black text-forest mt-0.5 block">1.4s / person</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">Zero Ingress Queue</span>
          </div>
        </div>

        <!-- Footfall Chart & Entrance Camera Telemetry -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Hourly Footfall Chart -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Hourly Footfall & Traffic Dynamics</h4>
                <p class="text-[10px] text-secondary-green">Compared against rolling 7-day baseline traffic</p>
              </div>
              <span class="badge-mint text-[10px]">Peak 18:00</span>
            </div>
            <div class="h-56 relative w-full">
              <canvas id="kpi-chart-footfall"></canvas>
            </div>
          </div>

          <!-- Shopper Traffic Activity & Sensor Status -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Entrance Ingress & Optical Stream Telemetry</h4>
                <span class="badge-forest text-[10px]">LiDAR Online</span>
              </div>
              <div class="space-y-3">
                <div class="p-3 rounded-xl bg-card border border-border">
                  <div class="flex items-center justify-between text-xs font-semibold text-forest mb-1">
                    <span>Main Atrium Entrance Pace</span>
                    <span class="text-mint">42 Shoppers / 15m</span>
                  </div>
                  <p class="text-[11px] text-secondary-green leading-relaxed">
                    Pedestrian inflow is smooth across Turnstiles 1 through 4. Optical LiDAR tracking confirms no bottleneck at security checkpoints.
                  </p>
                </div>
                <div class="p-3 rounded-xl bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs font-semibold text-forest mb-1">
                    <span>Aisle Spillover Dynamics</span>
                    <span class="text-forest">76.0% Reach</span>
                  </div>
                  <p class="text-[11px] text-secondary-green leading-relaxed">
                    Shoppers entering through Main Entrance transition into Zone 2 Seasonal Promotions within 48 seconds on average.
                  </p>
                </div>
              </div>
            </div>
            <div class="mt-3 pt-2.5 border-t border-border flex items-center justify-between text-[11px]">
              <span class="text-secondary-green">Peak Window: <strong class="text-forest">${data.peakTime}</strong></span>
              <button type="button" onclick="window.SHOPLYTIX_APP.switchDashboardSubView('heatmap'); window.SHOPLYTIX_APP.closeKpiDetailModal();" class="text-mint font-bold hover:underline flex items-center gap-1">
                View Heatmap <i data-lucide="chevron-right" class="w-3 h-3"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Zone-Wise Visitor Distribution -->
        <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <i data-lucide="map" class="w-4 h-4 text-mint"></i>
              <h4 class="text-xs font-bold text-forest">Zone-Wise Visitor Distribution & Penetration Rate</h4>
            </div>
            <span class="badge-forest text-[10px]">6 Zones Active</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-secondary-theme text-forest font-semibold border-b border-border">
                <tr>
                  <th class="py-2 px-3">Store Zone</th>
                  <th class="py-2 px-3">Daily Visitors</th>
                  <th class="py-2 px-3">Store Penetration</th>
                  <th class="py-2 px-3">Activity Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                ${data.zones.map(z => `
                  <tr class="hover:bg-secondary-theme/60 transition-colors">
                    <td class="py-2 px-3 font-semibold text-forest">${z.name}</td>
                    <td class="py-2 px-3 font-bold text-forest">${z.visitors}</td>
                    <td class="py-2 px-3">
                      <div class="flex items-center gap-2">
                        <div class="w-24 bg-border rounded-full h-1.5 overflow-hidden">
                          <div class="bg-mint h-1.5 rounded-full" style="width: ${z.share}"></div>
                        </div>
                        <span class="text-secondary-green font-medium text-[11px]">${z.share}</span>
                      </div>
                    </td>
                    <td class="py-2 px-3">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${z.status.includes('Peak') ? 'badge-forest' : z.status.includes('High') ? 'badge-mint' : 'bg-card text-forest border border-border'}">${z.status}</span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (kpiId === 'dwell') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Average Dwell Time</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.metricValue}</span>
            <span class="text-[10px] text-mint font-semibold flex items-center gap-0.5 mt-1">
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i> +3.4% engagement lift
            </span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Highest Dwell Section</span>
            <span class="text-sm font-bold text-forest mt-1 block">Fitting & Consultation</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">14.5 min avg time</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Product Pickup Index</span>
            <span class="text-xl font-black text-forest mt-0.5 block">68%</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">Browse-to-touch conversion</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Optical Gaze AI</span>
            <span class="text-xl font-black text-forest mt-0.5 block">ACTIVE</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">End-Cap Tracking Live</span>
          </div>
        </div>

        <!-- Dwell Histogram & Most Visited Sections -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Shopper Dwell Histogram Chart -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Shopper Dwell Time Duration Histogram</h4>
                <p class="text-[10px] text-secondary-green">Percentage of visitors segmented by in-store duration</p>
              </div>
              <span class="badge-mint text-[10px]">15-30m Dominant</span>
            </div>
            <div class="h-56 relative w-full">
              <canvas id="kpi-chart-dwell"></canvas>
            </div>
          </div>

          <!-- Most Visited Sections -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Most Visited Store Sections</h4>
                <span class="text-[10px] text-secondary-green font-medium">Ranked by Engagement</span>
              </div>
              <div class="space-y-2">
                ${data.mostVisitedSections.map(sec => `
                  <div class="p-2.5 rounded-lg bg-secondary-theme border border-border flex items-center justify-between text-xs">
                    <div>
                      <span class="font-bold text-forest block">${sec.section}</span>
                      <span class="text-[11px] text-secondary-green">${sec.footfall}</span>
                    </div>
                    <div class="text-right">
                      <span class="badge-mint font-bold text-xs">${sec.dwell}</span>
                      <span class="text-[10px] text-secondary-green block mt-0.5">Avg Dwell</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="mt-3 pt-2 border-t border-border flex items-center justify-between text-[11px] text-secondary-green">
              <span>Sensor CAM-08 Optical Gaze Calibrated</span>
              <span class="text-forest font-semibold">98.4% Confidence</span>
            </div>
          </div>
        </div>

        <!-- Zone-Wise Dwell Times Table -->
        <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <i data-lucide="clock" class="w-4 h-4 text-mint"></i>
              <h4 class="text-xs font-bold text-forest">Average Time Spent in Each Store Zone</h4>
            </div>
            <span class="badge-forest text-[10px]">Zone Engagement Telemetry</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-secondary-theme text-forest font-semibold border-b border-border">
                <tr>
                  <th class="py-2 px-3">Store Zone</th>
                  <th class="py-2 px-3">Average Dwell</th>
                  <th class="py-2 px-3">Traffic Level</th>
                  <th class="py-2 px-3">Engagement Score</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                ${data.zoneDwellTimes.map(z => `
                  <tr class="hover:bg-secondary-theme/60 transition-colors">
                    <td class="py-2 px-3 font-semibold text-forest">${z.zone}</td>
                    <td class="py-2 px-3 font-bold text-forest">${z.avgTime}</td>
                    <td class="py-2 px-3 text-secondary-green font-medium">${z.traffic}</td>
                    <td class="py-2 px-3">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${z.engagement.includes('Very High') ? 'badge-forest' : z.engagement.includes('High') ? 'badge-mint' : 'bg-card text-forest border border-border'}">${z.engagement}</span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (kpiId === 'conversion') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Conversion Rate</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.metricValue}</span>
            <span class="text-[10px] text-mint font-semibold flex items-center gap-0.5 mt-1">
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i> +2.1% basket closes
            </span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Total Store Entrants</span>
            <span class="text-xl font-black text-forest mt-0.5 block">3,840</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">Entrance Camera Ingress</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Completed Purchases</span>
            <span class="text-xl font-black text-forest mt-0.5 block">1,090</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">Settled POS Receipts</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Cart Abandonment</span>
            <span class="text-xl font-black text-forest mt-0.5 block">11.2%</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">-3.8% via Queue SLA</span>
          </div>
        </div>

        <!-- Conversion Trend Chart & Funnel Breakdown -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Conversion Trend Chart -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Conversion Rate Trend by Hour</h4>
                <p class="text-[10px] text-secondary-green">Transaction closes vs 25% enterprise baseline</p>
              </div>
              <span class="badge-mint text-[10px]">Peak: 34.6% (18:00)</span>
            </div>
            <div class="h-56 relative w-full">
              <canvas id="kpi-chart-conversion"></canvas>
            </div>
          </div>

          <!-- Retail Conversion Funnel -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Store Shopper-to-Purchase Funnel</h4>
                <span class="badge-forest text-[10px]">End-to-End Tracking</span>
              </div>
              <div class="space-y-2">
                <div class="p-2.5 rounded-lg bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-secondary-green">1. Concourse Passersby</span>
                    <strong class="text-forest">8,940</strong>
                  </div>
                  <div class="w-full bg-border rounded-full h-1.5"><div class="bg-forest h-1.5 rounded-full" style="width: 100%"></div></div>
                </div>
                <div class="p-2.5 rounded-lg bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-secondary-green">2. Store Ingress Entrants</span>
                    <strong class="text-forest">3,840 (42.9%)</strong>
                  </div>
                  <div class="w-full bg-border rounded-full h-1.5"><div class="bg-mint h-1.5 rounded-full" style="width: 42.9%"></div></div>
                </div>
                <div class="p-2.5 rounded-lg bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-secondary-green">3. Engaged Product Browsers</span>
                    <strong class="text-forest">2,920 (76.0%)</strong>
                  </div>
                  <div class="w-full bg-border rounded-full h-1.5"><div class="bg-mint h-1.5 rounded-full" style="width: 32.6%"></div></div>
                </div>
                <div class="p-2.5 rounded-lg bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="text-secondary-green font-bold text-forest">4. Settled Transactions</span>
                    <strong class="text-forest font-black">1,090 (28.4%)</strong>
                  </div>
                  <div class="w-full bg-border rounded-full h-1.5"><div class="bg-forest h-1.5 rounded-full" style="width: 28.4%"></div></div>
                </div>
              </div>
            </div>
            <div class="mt-3 pt-2 border-t border-border flex items-center justify-between text-[11px] text-secondary-green">
              <span>Checkout exit camera vision verified</span>
              <span class="text-mint font-bold">+2.1% net conversion lift</span>
            </div>
          </div>
        </div>

        <!-- Time of Day Breakdown & Conversion Factors -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <h4 class="text-xs font-bold text-forest mb-2.5 flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3.5 h-3.5 text-mint"></i> Time-of-Day Conversion Performance
            </h4>
            <div class="space-y-2 text-xs">
              ${data.timeOfDayConversion.map(t => `
                <div class="flex items-center justify-between p-2 rounded-lg bg-secondary-theme border border-border">
                  <span class="font-medium text-forest">${t.time}</span>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-forest">${t.rate}</span>
                    <span class="px-2 py-0.5 rounded text-[10px] font-semibold badge-mint">${t.status}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <h4 class="text-xs font-bold text-forest mb-2.5 flex items-center gap-1.5">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-mint"></i> AI Conversion Lift Drivers
            </h4>
            <div class="space-y-2 text-xs">
              ${data.conversionFactors.map(f => `
                <div class="p-2 rounded-lg bg-card border border-border flex items-center justify-between">
                  <span class="text-forest font-medium">${f.factor}</span>
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-forest">${f.impact}</span>
                    <span class="badge-forest text-[10px]">${f.score}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    if (kpiId === 'checkout') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Average Checkout Wait</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.metricValue}</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">Target SLA < 3.0 min (Optimal)</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Active Checkout Lanes</span>
            <span class="text-xl font-black text-forest mt-0.5 block">6 of 6 Active</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">100% Lane Availability</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Peak Queue Length</span>
            <span class="text-xl font-black text-forest mt-0.5 block">6 Shoppers</span>
            <span class="text-[10px] text-amber-600 font-semibold mt-1 block">Lane 04 Surge Alert</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Scanning Velocity</span>
            <span class="text-xl font-black text-forest mt-0.5 block">25.4 items/min</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">POS Clearance Pacing</span>
          </div>
        </div>

        <!-- Lane Comparison Chart & Active Bottleneck Alert -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Lane-Wise Queue Comparison Chart -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Lane-by-Lane Average Wait Comparison</h4>
                <p class="text-[10px] text-secondary-green">Live queue waiting time per active counter (Target &lt; 3m)</p>
              </div>
              <span class="badge-mint text-[10px]">Real-Time LiDAR</span>
            </div>
            <div class="h-56 relative w-full">
              <canvas id="kpi-chart-lanes"></canvas>
            </div>
          </div>

          <!-- Bottleneck Alert & Multi-Lane Summary -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Queue Management & Bottleneck Engine</h4>
                <span class="badge-forest text-[10px]">Auto-Balancing</span>
              </div>
              
              <!-- Amber Bottleneck Warning Box -->
              <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 mb-3">
                <div class="flex items-center gap-2 text-xs font-bold text-amber-900 mb-1">
                  <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-600 shrink-0"></i>
                  <span>Active Queue Surge Alert: Lane 04</span>
                </div>
                <p class="text-[11px] text-amber-800 leading-relaxed">
                  ${data.bottleneckAlert}
                </p>
                <div class="mt-2.5 flex items-center gap-2">
                  <button type="button" onclick="window.SHOPLYTIX_APP.showToast('Supervisor alerted: Roaming express bagging opened at Lane 04', 'info')" class="px-2.5 py-1 rounded bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-700 transition-colors">
                    Deploy Roaming Cashier
                  </button>
                  <span class="text-[10px] text-amber-700">Estimated queue relief: 2 mins</span>
                </div>
              </div>

              <div class="p-3 rounded-xl bg-card border border-border text-xs text-forest">
                <span class="font-bold block mb-1">Self-Checkout AI Terminals (Lanes 05 & 06)</span>
                <span class="text-secondary-green text-[11px]">Operating at 1.4m & 1.7m average wait times. Handling 48% of quick-basket transactions (&lt;10 items).</span>
              </div>
            </div>

            <div class="mt-3 pt-2 border-t border-border flex items-center justify-between text-[11px] text-secondary-green">
              <span>Sensor CAM-05 Queue Depth Matrix</span>
              <span class="text-forest font-semibold">Optical AI 60 FPS</span>
            </div>
          </div>
        </div>

        <!-- Real-Time Checkout Lane Table -->
        <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <i data-lucide="users" class="w-4 h-4 text-mint"></i>
              <h4 class="text-xs font-bold text-forest">Active Checkout Lanes & Operator Performance</h4>
            </div>
            <span class="badge-forest text-[10px]">6 Active Counters</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-secondary-theme text-forest font-semibold border-b border-border">
                <tr>
                  <th class="py-2 px-3">Checkout Lane</th>
                  <th class="py-2 px-3">Cashier / System</th>
                  <th class="py-2 px-3">Queue Length</th>
                  <th class="py-2 px-3">Current Wait</th>
                  <th class="py-2 px-3">Scanning Speed</th>
                  <th class="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                ${data.lanes.map(l => `
                  <tr class="hover:bg-secondary-theme/60 transition-colors">
                    <td class="py-2 px-3 font-bold text-forest">${l.lane}</td>
                    <td class="py-2 px-3 text-secondary-green font-medium">${l.cashier}</td>
                    <td class="py-2 px-3 font-semibold text-forest">${l.queue} shoppers</td>
                    <td class="py-2 px-3 font-black ${parseFloat(l.wait) > 4 ? 'text-rose-600' : parseFloat(l.wait) > 2.5 ? 'text-amber-600' : 'text-forest'}">${l.wait}</td>
                    <td class="py-2 px-3 text-secondary-green">${l.scans}</td>
                    <td class="py-2 px-3">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${l.badgeClass}">${l.status}</span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (kpiId === 'inventory') {
      return `
        <!-- Top Metrics Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Shelf Stock Availability</span>
            <span class="text-xl font-black text-forest mt-0.5 block">${data.metricValue}</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">Optimal Planogram SLA</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Empty Shelf Gaps</span>
            <span class="text-xl font-black text-forest mt-0.5 block">0 Gaps</span>
            <span class="text-[10px] text-mint font-semibold mt-1 block">Auto-Facing Vision Online</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Low-Stock Alerts</span>
            <span class="text-xl font-black text-forest mt-0.5 block">1 Product</span>
            <span class="text-[10px] text-rose-600 font-semibold mt-1 block">Organic Hass Avocado (6 units)</span>
          </div>
          <div class="p-3.5 bg-secondary-theme rounded-xl border border-border">
            <span class="text-[11px] text-secondary-green font-medium block">Auto-Restock PO</span>
            <span class="text-xl font-black text-forest mt-0.5 block">DISPATCHED</span>
            <span class="text-[10px] text-secondary-green font-semibold mt-1 block">Warehouse Transit: 45 min</span>
          </div>
        </div>

        <!-- Category Stock Status & Planogram Vision -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- Category-Wise Stock Status Progress Bars -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
            <div class="flex items-center justify-between mb-3">
              <div>
                <h4 class="text-xs font-bold text-forest">Category Planogram & Shelf Fill Status</h4>
                <p class="text-[10px] text-secondary-green">Real-time shelf facing analysis across grocery aisles</p>
              </div>
              <span class="badge-forest text-[10px]">Vision Active</span>
            </div>
            <div class="space-y-3 pt-1">
              ${data.categoryStatus.map(cat => `
                <div>
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class="font-semibold text-forest">${cat.category}</span>
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-forest">${cat.health}</span>
                      <span class="px-2 py-0.5 rounded text-[10px] font-semibold ${cat.progress < 95 ? 'bg-amber-100 text-amber-800' : 'badge-mint'}">${cat.status}</span>
                    </div>
                  </div>
                  <div class="w-full bg-border rounded-full h-2 overflow-hidden">
                    <div class="h-2 rounded-full ${cat.progress < 95 ? 'bg-amber-500' : 'bg-mint'}" style="width: ${cat.progress}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Computer Vision Planogram & Shelf Facing Telemetry -->
          <div class="p-4 bg-white rounded-xl border border-border shadow-xs flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-xs font-bold text-forest">Product Shelf Optical Vision Telemetry</h4>
                <span class="badge-mint text-[10px]">CAM-11 Calibrated</span>
              </div>
              <div class="space-y-3">
                <div class="p-3 rounded-xl bg-card border border-border">
                  <div class="flex items-center justify-between text-xs font-semibold text-forest mb-1">
                    <span>Planogram Compliance Score</span>
                    <span class="text-mint font-bold">98.2% Optimal</span>
                  </div>
                  <p class="text-[11px] text-secondary-green leading-relaxed">
                    Overhead optical cameras match real-time facing counts with SKU planograms. Misplaced items automatically flagged to floor merchandisers.
                  </p>
                </div>
                <div class="p-3 rounded-xl bg-secondary-theme border border-border">
                  <div class="flex items-center justify-between text-xs font-semibold text-forest mb-1">
                    <span>Empty Shelf Gap Detection</span>
                    <span class="text-forest font-bold">Zero Continuous Voids</span>
                  </div>
                  <p class="text-[11px] text-secondary-green leading-relaxed">
                    AI optical facing sensors scan depths up to 48cm behind rack facings to predict product exhaustion before empty voids occur.
                  </p>
                </div>
              </div>
            </div>
            <div class="mt-3 pt-2.5 border-t border-border flex items-center justify-between text-[11px]">
              <span class="text-secondary-green">Next sync: <strong class="text-forest">60 seconds</strong></span>
              <button type="button" onclick="window.SHOPLYTIX_APP.switchDashboardSubView('inventory'); window.SHOPLYTIX_APP.closeKpiDetailModal();" class="text-mint font-bold hover:underline flex items-center gap-1">
                Full Inventory Table <i data-lucide="chevron-right" class="w-3 h-3"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Low Stock Products Table -->
        <div class="p-4 bg-white rounded-xl border border-border shadow-xs">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <i data-lucide="alert-octagon" class="w-4 h-4 text-rose-500"></i>
              <h4 class="text-xs font-bold text-forest">Priority Low-Stock Alerts & Replenishment Queue</h4>
            </div>
            <span class="badge-forest text-[10px]">Real-Time Optical Stock</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-secondary-theme text-forest font-semibold border-b border-border">
                <tr>
                  <th class="py-2 px-3">Product Name</th>
                  <th class="py-2 px-3">SKU</th>
                  <th class="py-2 px-3">Current / Max Stock</th>
                  <th class="py-2 px-3">Depletion Velocity</th>
                  <th class="py-2 px-3">Stock Alert Level</th>
                  <th class="py-2 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-border">
                ${data.lowStockList.map(prod => `
                  <tr class="hover:bg-secondary-theme/60 transition-colors">
                    <td class="py-2 px-3 font-semibold text-forest">${prod.item}</td>
                    <td class="py-2 px-3 font-mono text-secondary-green">${prod.sku}</td>
                    <td class="py-2 px-3 font-bold text-forest">${prod.stock}</td>
                    <td class="py-2 px-3 text-secondary-green">${prod.velocity}</td>
                    <td class="py-2 px-3">
                      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${prod.badge}">${prod.status}</span>
                    </td>
                    <td class="py-2 px-3 text-right">
                      <button type="button" onclick="window.SHOPLYTIX_APP.showToast('Instant Purchase Order #PO-8821 dispatched for ${prod.item}', 'info')" class="px-2.5 py-1 rounded-lg bg-forest hover:bg-forest/90 text-white font-semibold text-[10px] transition-colors inline-flex items-center gap-1">
                        <i data-lucide="truck" class="w-3 h-3 text-mint"></i> Generate PO
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return '<div class="p-4 text-center text-secondary-green">No additional telemetry available for this metric.</div>';
  }

  // Zone Details Modal
  function openZoneModal(zone) {
    const modal = document.getElementById('modal-zone-details');
    if (!modal) return;

    document.getElementById('modal-zone-title').textContent = zone.name;
    document.getElementById('modal-zone-traffic').textContent = zone.traffic;
    document.getElementById('modal-zone-footfall').textContent = zone.footfall;
    document.getElementById('modal-zone-dwell').textContent = zone.dwell;
    document.getElementById('modal-zone-conversion').textContent = zone.conversionContribution;
    document.getElementById('modal-zone-alert').textContent = zone.alert;

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  window.closeZoneModal = function () {
    const modal = document.getElementById('modal-zone-details');
    if (modal) modal.classList.add('hidden');
  };

  // Update Floorplan Heatmap Visual Mode
  function updateFloorplanHeatmap(mode) {
    const zones = document.querySelectorAll('.heatmap-zone');
    zones.forEach(z => {
      const zoneId = z.getAttribute('data-zone-id');
      const valElem = z.querySelector('.zone-dynamic-metric');
      const data = window.SHOPLYTIX_DATA.storeZones.find(item => item.id === zoneId);
      if (!data || !valElem) return;

      if (mode === 'traffic') {
        valElem.textContent = data.footfall;
      } else if (mode === 'dwell') {
        valElem.textContent = `Dwell: ${data.dwell}`;
      } else if (mode === 'conversion') {
        valElem.textContent = data.conversionContribution;
      }
    });
    showToast(`Floorplan overlay set to: ${mode.toUpperCase()}`, 'info');
  }

  // Filter Inventory Table Rows
  function filterInventoryTable() {
    const rows = document.querySelectorAll('#inventory-table-body tr');
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      const cat = row.getAttribute('data-category');

      const matchesSearch = !state.inventorySearch || text.includes(state.inventorySearch);
      const matchesCategory = state.inventoryFilterCategory === 'All' || cat === state.inventoryFilterCategory;

      if (matchesSearch && matchesCategory) {
        row.classList.remove('hidden');
      } else {
        row.classList.add('hidden');
      }
    });
  }

  // Generate CSV Export
  function generateCsvExport() {
    const headers = ['SKU', 'Product Name', 'Category', 'Shelf Location', 'Current Stock', 'Threshold', 'Status', 'Velocity'];
    const rows = window.SHOPLYTIX_DATA.inventoryItems.map(i => [
      i.sku,
      `"${i.name}"`,
      `"${i.category}"`,
      `"${i.shelf}"`,
      i.stock,
      i.threshold,
      i.status,
      `"${i.velocity}"`
    ]);

    let csvContent = 'data:text/csv;charset=utf-8,' + headers.join(',') + '\n' + rows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ShopLytix_Intelligence_Export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Export manifest generated & downloaded (CSV).', 'info');
  }

  // --------------------------------------------------------------------------
  // EXPIRY & WASTE INTELLIGENCE CONTROLLER
  // --------------------------------------------------------------------------
  function renderExpiryWasteView() {
    // 1. Render charts
    if (window.SHOPLYTIX_CHARTS) {
      window.SHOPLYTIX_CHARTS.renderWasteTrendChart('chart-waste-trend', state.wasteTimeframe);
      window.SHOPLYTIX_CHARTS.renderWasteCategoryChart('chart-waste-categories');
    }
    // 2. Render components
    renderExpiryTable();
    renderFefoDirectives();
    renderAiWasteRecommendations();
  }

  function renderExpiryTable() {
    const tbody = document.getElementById('waste-table-body');
    if (!tbody) return;

    const data = window.SHOPLYTIX_DATA.expiryWaste;
    if (!data || !data.products) return;

    let items = [...data.products];

    // Filter by search
    if (state.wasteSearch) {
      const q = state.wasteSearch.toLowerCase();
      items = items.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.batchId.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (state.wasteCategoryFilter && state.wasteCategoryFilter !== 'All') {
      items = items.filter(p => p.category === state.wasteCategoryFilter);
    }

    // Filter by Status
    if (state.wasteStatusFilter && state.wasteStatusFilter !== 'All') {
      items = items.filter(p => p.status === state.wasteStatusFilter);
    }

    // Filter by Time Window
    if (state.wasteTimeWindow && state.wasteTimeWindow !== 'all') {
      if (state.wasteTimeWindow === 'critical') items = items.filter(p => p.daysRemaining <= 1);
      else if (state.wasteTimeWindow === 'warning') items = items.filter(p => p.daysRemaining >= 2 && p.daysRemaining <= 3);
      else if (state.wasteTimeWindow === 'safe') items = items.filter(p => p.daysRemaining >= 4);
      else if (state.wasteTimeWindow === 'expired') items = items.filter(p => p.daysRemaining <= 0);
    }

    // Sort items
    if (state.wasteSortOrder === 'days-asc') {
      items.sort((a, b) => a.daysRemaining - b.daysRemaining);
    } else if (state.wasteSortOrder === 'risk-desc') {
      items.sort((a, b) => b.wasteRiskScore - a.wasteRiskScore);
    } else if (state.wasteSortOrder === 'qty-desc') {
      items.sort((a, b) => b.quantity - a.quantity);
    } else if (state.wasteSortOrder === 'value-desc') {
      items.sort((a, b) => (b.quantity * b.retailPrice) - (a.quantity * a.retailPrice));
    }

    // Update count badge
    const countBadge = document.getElementById('waste-table-count-badge');
    if (countBadge) {
      countBadge.textContent = `${items.length} Batches Filtered`;
    }

    if (items.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="p-8 text-center text-[#6E6454]">
            <i data-lucide="package-search" class="w-8 h-8 mx-auto mb-2 text-[#6B1D2F]"></i>
            <div class="font-bold text-sm text-[#1F2421]">No expiry records matching current filter</div>
            <p class="text-xs mt-1">Try resetting search keywords or category filters.</p>
          </td>
        </tr>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    tbody.innerHTML = items.map(p => {
      // Days badge
      let daysBadgeClass = 'badge-expiry-safe';
      let daysLabel = `${p.daysRemaining} Days Left`;
      let meterWidth = Math.max(10, Math.min(100, (p.daysRemaining / 7) * 100));

      if (p.daysRemaining <= 0) {
        daysBadgeClass = 'badge-expiry-critical';
        daysLabel = 'Expired / Today';
        meterWidth = 100;
      } else if (p.daysRemaining === 1) {
        daysBadgeClass = 'badge-expiry-critical';
        daysLabel = '1 Day Left';
        meterWidth = 85;
      } else if (p.daysRemaining <= 3) {
        daysBadgeClass = 'badge-expiry-warning';
        daysLabel = `${p.daysRemaining} Days Left`;
        meterWidth = 50;
      }

      // Status badge
      let statusBadge = '';
      if (p.status === 'critical') {
        statusBadge = '<span class="badge-expiry-critical"><span class="w-1.5 h-1.5 rounded-full bg-[#8E2B40] animate-pulse"></span>Critical</span>';
      } else if (p.status === 'warning') {
        statusBadge = '<span class="badge-expiry-warning"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Warning</span>';
      } else {
        statusBadge = '<span class="badge-expiry-safe"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Safe</span>';
      }

      const totalVal = (p.quantity * p.retailPrice).toFixed(2);

      return `
        <tr class="hover:bg-[#FAF8F5] transition-colors">
          <!-- Product Name & Thumbnail -->
          <td class="p-4">
            <div class="flex items-center gap-3">
              <img src="${p.image}" alt="${p.name}" class="w-10 h-10 rounded-xl object-cover border border-[#E8DFC8] shrink-0" onerror="this.src='assets/img/store-supermarket.jpg'" />
              <div>
                <div class="font-bold text-[#1F2421] text-xs leading-snug">${p.name}</div>
                <div class="flex items-center gap-1.5 text-[10px] text-[#6E6454] mt-0.5">
                  <span class="font-mono bg-[#F4EFE6] px-1 py-0.5 rounded text-[#1F2421] font-semibold">${p.sku}</span>
                  <span>•</span>
                  <span class="font-mono text-[#8E2B40] font-semibold">${p.batchId}</span>
                </div>
              </div>
            </div>
          </td>

          <!-- Category & Location -->
          <td class="p-4">
            <div class="font-semibold text-[#1F2421]">${p.category}</div>
            <div class="text-[11px] text-[#6E6454] flex items-center gap-1 mt-0.5">
              <i data-lucide="map-pin" class="w-3 h-3 text-[#6B1D2F]"></i>
              <span>${p.location}</span>
            </div>
          </td>

          <!-- Stock & Value -->
          <td class="p-4">
            <div class="font-bold text-[#1F2421]">${p.quantity} ${p.unit}</div>
            <div class="text-[11px] text-[#8E2B40] font-semibold">$${totalVal} Batch Value</div>
          </td>

          <!-- Expiry Date -->
          <td class="p-4 font-mono text-xs font-semibold text-[#1F2421]">
            ${p.expiryDate}
          </td>

          <!-- Days Remaining Meter -->
          <td class="p-4">
            <span class="${daysBadgeClass} text-[11px] mb-1.5">
              ${daysLabel}
            </span>
            <div class="w-24 bg-[#E8DFC8] h-1.5 rounded-full overflow-hidden mt-1">
              <div class="${p.status === 'critical' ? 'bg-[#8E2B40]' : p.status === 'warning' ? 'bg-[#D97706]' : 'bg-[#174C3C]'} h-full rounded-full" style="width: ${meterWidth}%"></div>
            </div>
          </td>

          <!-- Alert Status -->
          <td class="p-4">
            ${statusBadge}
          </td>

          <!-- AI Waste Risk Index -->
          <td class="p-4">
            <div class="flex items-center justify-between text-[11px] font-bold mb-1">
              <span class="text-[#1F2421]">${p.wasteRiskScore}% Risk</span>
              <span class="text-[#6E6454] text-[10px]">${p.salesVelocity} u/day</span>
            </div>
            <div class="w-24 bg-[#E8DFC8] h-1.5 rounded-full overflow-hidden">
              <div class="${p.wasteRiskScore > 75 ? 'bg-[#8E2B40]' : p.wasteRiskScore > 45 ? 'bg-[#D97706]' : 'bg-[#174C3C]'} h-full rounded-full" style="width: ${p.wasteRiskScore}%"></div>
            </div>
            <span class="text-[10px] text-[#8E2B40] font-medium block mt-1">Proj. Loss: ${p.projectedWaste} ${p.unit}</span>
          </td>

          <!-- Action Button -->
          <td class="p-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" onclick="window.SHOPLYTIX_APP.openWasteMarkdownModal('${p.id}')" class="px-2.5 py-1.5 bg-[#6B1D2F] text-white hover:bg-[#4A121F] rounded-lg font-bold text-[11px] flex items-center gap-1 transition-colors shadow-sm">
                <i data-lucide="tag" class="w-3 h-3"></i>
                <span>Markdown</span>
              </button>
              <button type="button" onclick="window.SHOPLYTIX_APP.quickFefoRotate('${p.name}')" title="Quick Rotate FEFO" class="p-1.5 bg-white border border-[#E8DFC8] text-[#1F2421] hover:bg-[#F4EFE6] rounded-lg text-[11px] transition-colors">
                <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-[#174C3C]"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function renderFefoDirectives() {
    const container = document.getElementById('fefo-directives-container');
    if (!container) return;

    const data = window.SHOPLYTIX_DATA.expiryWaste;
    if (!data || !data.fefoDirectives) return;

    container.innerHTML = data.fefoDirectives.map(d => {
      const isCompleted = d.status === 'completed';

      return `
        <div class="fefo-directive-card p-4 ${isCompleted ? 'bg-[#FAF8F5] opacity-75' : 'bg-white'}" id="fefo-card-${d.id}">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div>
              <div class="font-bold text-xs text-[#1F2421] flex items-center gap-1.5">
                <span>${d.product}</span>
                <span class="text-[10px] font-mono font-normal text-[#6E6454]">(${d.category})</span>
              </div>
              <div class="text-[11px] text-[#6E6454] mt-0.5 flex items-center gap-1">
                <i data-lucide="map-pin" class="w-3 h-3 text-[#6B1D2F]"></i>
                <span>${d.zone}</span>
              </div>
            </div>

            <span class="${isCompleted ? 'badge-expiry-safe' : (d.severity === 'Immediate' ? 'badge-expiry-critical' : 'badge-expiry-warning')} text-[10px]">
              ${isCompleted ? 'Completed' : d.severity}
            </span>
          </div>

          <!-- Batch Comparison Grid -->
          <div class="grid grid-cols-2 gap-2 my-2.5 p-2.5 bg-[#FAF8F5] rounded-xl border border-[#E8DFC8] text-[11px]">
            <div class="border-r border-[#E8DFC8] pr-2">
              <span class="text-[10px] font-bold text-[#8E2B40] block uppercase tracking-wider">&bull; Move to Front (FEFO)</span>
              <div class="font-mono font-bold text-[#1F2421] mt-0.5">${d.frontBatch.lot}</div>
              <div class="text-[#6E6454] text-[10px]">Exp: <strong class="text-[#8E2B40]">${d.frontBatch.exp}</strong> (${d.frontBatch.qty} units)</div>
            </div>
            <div class="pl-2">
              <span class="text-[10px] font-bold text-[#174C3C] block uppercase tracking-wider">&bull; Move Behind</span>
              <div class="font-mono font-bold text-[#1F2421] mt-0.5">${d.rearBatch.lot}</div>
              <div class="text-[#6E6454] text-[10px]">Exp: ${d.rearBatch.exp} (${d.rearBatch.qty} units)</div>
            </div>
          </div>

          <p class="text-[11px] text-[#1F2421] font-medium leading-relaxed mb-3">
            ${d.action}
          </p>

          <div class="flex items-center justify-between text-[11px] pt-2 border-t border-[#E8DFC8]">
            <span class="text-[#6E6454]">Assignee: <strong>${d.assignedTo}</strong></span>
            ${isCompleted
              ? `<span class="text-[#174C3C] font-bold flex items-center gap-1"><i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Rotated</span>`
              : `<button type="button" onclick="window.SHOPLYTIX_APP.markFefoRotated('${d.id}')" class="px-2.5 py-1 bg-[#174C3C] text-white hover:bg-[#0f3429] rounded-lg font-bold text-[11px] transition-colors">
                  Confirm Rotation &check;
                </button>`
            }
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function renderAiWasteRecommendations() {
    const grid = document.getElementById('ai-waste-recommendations-grid');
    if (!grid) return;

    const data = window.SHOPLYTIX_DATA.expiryWaste;
    if (!data || !data.aiRecommendations) return;

    grid.innerHTML = data.aiRecommendations.map(r => {
      let icon = 'tag';
      let btnLabel = 'Execute Markdown';
      let btnBg = 'bg-[#6B1D2F] hover:bg-[#4A121F]';
      if (r.type === 'fefo') {
        icon = 'refresh-cw';
        btnLabel = 'Dispatch Floor Task';
        btnBg = 'bg-[#174C3C] hover:bg-[#0f3429]';
      } else if (r.type === 'procurement') {
        icon = 'truck';
        btnLabel = 'Confirm PO Adjustment';
        btnBg = 'bg-[#1F2421] hover:bg-[#282D2A]';
      } else if (r.type === 'donation') {
        icon = 'heart-handshake';
        btnLabel = 'Schedule Donation';
        btnBg = 'bg-amber-800 hover:bg-amber-900';
      }

      return `
        <div class="waste-card-ivory p-5 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div>
            <div class="flex items-center justify-between text-xs mb-2">
              <span class="text-[10px] font-bold text-[#8E2B40] uppercase tracking-wider bg-[#FDF2F4] px-2 py-0.5 rounded border border-[#E8CCD2]">${r.badge}</span>
              <div class="w-7 h-7 rounded-lg bg-[#FAF8F5] border border-[#E8DFC8] flex items-center justify-center text-[#6B1D2F]">
                <i data-lucide="${icon}" class="w-3.5 h-3.5"></i>
              </div>
            </div>

            <h4 class="font-bold text-sm text-[#1F2421] mt-1 mb-1">${r.title}</h4>
            <div class="text-[10px] font-semibold text-[#6E6454] uppercase tracking-wider mb-2">${r.department}</div>
            
            <p class="text-xs text-[#6E6454] leading-relaxed mb-3">
              ${r.description}
            </p>
          </div>

          <div>
            <div class="p-2.5 bg-[#FAF8F5] rounded-xl border border-[#E8DFC8] mb-3 text-xs">
              <div class="text-[10px] text-[#6E6454] uppercase font-semibold">Projected Impact</div>
              <div class="font-bold text-[#174C3C] text-xs mt-0.5">${r.impact}</div>
              <div class="text-[10px] text-[#6E6454] mt-0.5">${r.feasibility}</div>
            </div>

            <button type="button" onclick="window.SHOPLYTIX_APP.executeAiWasteAction('${r.id}', '${r.title}')" class="w-full py-2 px-3 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5 ${btnBg}">
              <span>${btnLabel}</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function openWasteMarkdownModal(productId) {
    const modal = document.getElementById('modal-waste-markdown');
    const body = document.getElementById('waste-markdown-modal-body');
    if (!modal || !body) return;

    const data = window.SHOPLYTIX_DATA.expiryWaste;
    const prod = data.products.find(p => p.id === productId) || data.products[0];
    state.activeMarkdownProduct = prod;

    const currentPrice = prod.retailPrice;
    const discountedPrice = (currentPrice * 0.65).toFixed(2);
    const savingsPerUnit = (currentPrice - discountedPrice).toFixed(2);
    const totalBatchRecovered = (discountedPrice * prod.quantity).toFixed(2);

    body.innerHTML = `
      <div class="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-2xl border border-[#E8DFC8]">
        <img src="${prod.image}" alt="${prod.name}" class="w-14 h-14 rounded-xl object-cover border border-[#E8DFC8]" onerror="this.src='assets/img/store-supermarket.jpg'" />
        <div>
          <h4 class="font-bold text-sm text-[#1F2421]">${prod.name}</h4>
          <div class="text-[11px] text-[#6E6454]">${prod.category} • SKU: <span class="font-mono">${prod.sku}</span> • Lot: <span class="font-mono font-bold text-[#8E2B40]">${prod.batchId}</span></div>
          <div class="text-[11px] text-[#8E2B40] font-semibold mt-0.5">Expiring in ${prod.daysRemaining} days (${prod.expiryDate}) • ${prod.quantity} units available</div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-3 text-center">
        <div class="p-3 bg-white rounded-xl border border-[#E8DFC8]">
          <span class="text-[10px] text-[#6E6454] block uppercase font-semibold">Current Retail</span>
          <span class="text-base font-bold text-[#1F2421] line-through">$${currentPrice.toFixed(2)}</span>
        </div>
        <div class="p-3 bg-[#FDF2F4] rounded-xl border border-[#E8CCD2]">
          <span class="text-[10px] text-[#8E2B40] block uppercase font-semibold">Markdown Price (-35%)</span>
          <span class="text-base font-extrabold text-[#8E2B40]">$${discountedPrice}</span>
        </div>
        <div class="p-3 bg-[#EDF8F3] rounded-xl border border-[#DCECE3]">
          <span class="text-[10px] text-[#174C3C] block uppercase font-semibold">Batch Revenue Saved</span>
          <span class="text-base font-bold text-[#174C3C]">+$${totalBatchRecovered}</span>
        </div>
      </div>

      <div class="p-3 bg-[#F4EFE6] rounded-xl border border-[#E8DFC8] space-y-2">
        <div class="font-bold text-[#1F2421] flex items-center gap-1.5">
          <i data-lucide="radio" class="w-3.5 h-3.5 text-[#6B1D2F] animate-pulse"></i>
          <span>Automated Label & Register Broadcaster</span>
        </div>
        <ul class="text-[11px] text-[#6E6454] space-y-1 pl-4 list-disc">
          <li>Instantly overwrites barcode pricing across all 6 checkout registers.</li>
          <li>Transmits digital price update to aisle Electronic Shelf Labels (ESL).</li>
          <li>Adds product to mobile app "Today's Flash Deals" feed for local shoppers.</li>
        </ul>
      </div>
    `;

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  function closeWasteMarkdownModal() {
    const modal = document.getElementById('modal-waste-markdown');
    if (modal) modal.classList.add('hidden');
    state.activeMarkdownProduct = null;
  }

  function confirmMarkdownApply() {
    if (state.activeMarkdownProduct) {
      showToast(`Dynamic 35% markdown active for "${state.activeMarkdownProduct.name}"! Electronic shelf labels synced.`, 'success');
    } else {
      showToast('Dynamic markdown broadcasted to electronic shelf labels and POS!', 'success');
    }
    closeWasteMarkdownModal();
  }

  function markFefoRotated(fefoId) {
    const data = window.SHOPLYTIX_DATA.expiryWaste;
    const item = data.fefoDirectives.find(d => d.id === fefoId);
    if (item) {
      item.status = 'completed';
      showToast(`FEFO stock rotation confirmed for "${item.product}". Compliance score updated!`, 'success');
      renderFefoDirectives();
    }
  }

  function markAllFefoRotated() {
    const data = window.SHOPLYTIX_DATA.expiryWaste;
    data.fefoDirectives.forEach(d => d.status = 'completed');
    showToast('All active FEFO directives marked completed. Store floor rotation verified!', 'success');
    renderFefoDirectives();
  }

  function quickFefoRotate(productName) {
    showToast(`Quick FEFO directive logged: older lot prioritized to front shelf for "${productName}".`, 'info');
  }

  function executeAiWasteAction(recId, title) {
    showToast(`Executed Action Plan: "${title}". Notification dispatched to store supervisor.`, 'success');
  }

  function exportWasteLedger() {
    const data = window.SHOPLYTIX_DATA.expiryWaste;
    const headers = ['Product ID', 'Product Name', 'Category', 'SKU', 'Batch Lot', 'Location', 'Quantity', 'Unit', 'Retail Price', 'Expiry Date', 'Days Left', 'Status', 'Risk Index %', 'Sales Velocity'];
    const rows = data.products.map(p => [
      p.id,
      `"${p.name}"`,
      `"${p.category}"`,
      p.sku,
      p.batchId,
      `"${p.location}"`,
      p.quantity,
      p.unit,
      p.retailPrice,
      p.expiryDate,
      p.daysRemaining,
      p.status,
      p.wasteRiskScore,
      p.salesVelocity
    ]);

    let csvContent = 'data:text/csv;charset=utf-8,' + headers.join(',') + '\n' + rows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ShopLytix_Expiry_Waste_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Expiry & Waste Ledger exported successfully (CSV).', 'info');
  }

  // Restore Active Session On Load
  function restoreSessionOnLoad() {
    try {
      const rawSession = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
      if (rawSession) {
        const session = JSON.parse(rawSession);
        const emailLower = session.email ? session.email.toLowerCase() : '';

        if (!session.isDemo) {
          const registered = getRegisteredAccounts();
          if (registered[emailLower]) {
            setCurrentAccount(registered[emailLower]);
            return;
          }
        } else {
          const demoStatus = getDemoStatus();
          if (!demoStatus.isDeleted && DEMO_ACCOUNTS[emailLower]) {
            setCurrentAccount(DEMO_ACCOUNTS[emailLower]);
            return;
          }
        }
      }
    } catch (e) {}

    // Default: Show login page with demo pre-fill
    updateLoginDemoButtonsState();
  }

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    restoreSessionOnLoad();
    updateDashboardStoreInfo();
    updateLoginDemoButtonsState();
    if (window.lucide) window.lucide.createIcons();
  });

  // Expose global app object
  window.SHOPLYTIX_APP = {
    state,
    navigateTo,
    switchDashboardSubView,
    showToast,
    closeZoneModal,
    openKpiDetailModal,
    closeKpiDetailModal,
    toggleCctvLens,
    openDeleteDemoModal,
    closeDeleteDemoModal,
    deleteDemoAccount,
    restoreDemoAccount,
    getRegisteredAccounts,
    getDemoStatus,
    renderExpiryWasteView,
    renderExpiryTable,
    renderFefoDirectives,
    renderAiWasteRecommendations,
    openWasteMarkdownModal,
    closeWasteMarkdownModal,
    confirmMarkdownApply,
    markFefoRotated,
    markAllFefoRotated,
    quickFefoRotate,
    executeAiWasteAction,
    exportWasteLedger
  };

  // Direct window bindings for inline actions
  window.openKpiDetailModal = openKpiDetailModal;
  window.closeKpiDetailModal = closeKpiDetailModal;
  window.toggleCctvLens = toggleCctvLens;
  window.openWasteMarkdownModal = openWasteMarkdownModal;
  window.closeWasteMarkdownModal = closeWasteMarkdownModal;
  window.confirmMarkdownApply = confirmMarkdownApply;
  window.markFefoRotated = markFefoRotated;
  window.markAllFefoRotated = markAllFefoRotated;
  window.quickFefoRotate = quickFefoRotate;
  window.executeAiWasteAction = executeAiWasteAction;
  window.exportWasteLedger = exportWasteLedger;

})();
