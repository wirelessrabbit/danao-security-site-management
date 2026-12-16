// assets/header.js
document.addEventListener('DOMContentLoaded', () => {
  const placeholder = document.getElementById('global-header');
  if (!placeholder) return;

  // Toggle dropdown menus on/off per nav item.
  const NAV_DROPDOWNS = {
    home: true,
    whatwedo: true,
    sustainability: true,
    contact: false,
  };

  // Direct destination when a nav item's dropdown is disabled
  const DIRECT_LINKS = {
    home: 'index.html#site-proper-start',
    whatwedo: 'whatwedo.html',
    sustainability: 'sustainability.html',
    contact: 'careers.html#contact-form-section',
  };

  function renderDesktopNavItem(key, label, panelId) {
    if (NAV_DROPDOWNS[key]) {
      return `
        <button
          type="button"
          id="${key}Btn"
          data-nav="${key}"
          data-panel-trigger="${panelId}"
          aria-controls="${panelId}"
          class="nav-btn font-bebas text-white hover:text-gold-400 text-[16px] tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap"
          aria-expanded="false"
        >
          ${label}
        </button>
      `;
    }

    return `
      <a
        href="${DIRECT_LINKS[key]}"
        id="${key}Btn"
        data-nav="${key}"
        class="nav-btn font-bebas text-white hover:text-gold-400 text-[16px] tracking-wider uppercase transition-colors whitespace-nowrap"
      >
        ${label}
      </a>
    `;
  }

  placeholder.innerHTML = `
  <div id="siteHeaderWrapper" class="fixed top-0 inset-x-0 z-50 transition-all duration-300">
    <header id="mainHeader" class="bg-[#0b192c] border-b border-white/10 transition-all duration-300 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">

        <!-- Left: Logo + Brand Name -->
        <a href="index.html#site-proper-start" class="flex items-center gap-2.5 group focus:outline-none shrink-0">
          <img
            src="assets/logodssi1.png"
            alt="Danao Security Services Inc Logo"
            class="w-9 h-11 sm:w-10 sm:h-12 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span class="font-bebas text-gold-500 text-lg sm:text-xl md:text-[22px] tracking-wider uppercase leading-none whitespace-nowrap">
            DANAO SECURITY SERVICES INC
          </span>
        </a>

        <!-- Right: Desktop Navigation -->
        <nav id="desktopNav" class="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          ${renderDesktopNavItem('home', 'HOME', 'homeDropdownPanel')}
          ${renderDesktopNavItem('whatwedo', 'WHAT WE DO', 'whatWeDoMegaMenu')}
          ${renderDesktopNavItem('sustainability', 'SUSTAINABILITY', 'sustainabilityDropdownPanel')}
          ${renderDesktopNavItem('contact', 'CONTACT US', 'contactDropdownPanel')}
        </nav>

        <!-- Mobile Hamburger Button -->
        <button id="mobileMenuBtn" type="button" aria-label="Toggle Menu" aria-controls="mobileDrawer" aria-expanded="false" class="lg:hidden p-2 rounded-lg hover:bg-white/5 focus:outline-none">
          <div class="w-5 flex flex-col justify-between gap-[4px]">
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
          </div>
        </button>
      </div>

      <!-- 0. HOME SECTION DROPDOWN -->
      <div id="homeDropdownPanel" class="dropdown-panel hidden lg:block absolute inset-x-0 top-full bg-[#0b192c] border-t border-white/10 border-b-2 border-b-gold-500/40 shadow-[0_24px_48px_rgba(0,0,0,0.75)] z-50">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 py-6">
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <a href="index.html#site-proper-start" class="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-gold-450/60 hover:bg-white/10 transition-colors">
              <span class="block font-bebas text-lg tracking-wide">HOME</span>
              <span class="text-xs text-slate-300">Overview</span>
            </a>
            <a href="index.html#clients-section" class="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-gold-450/60 hover:bg-white/10 transition-colors">
              <span class="block font-bebas text-lg tracking-wide">CLIENTS</span>
              <span class="text-xs text-slate-300">Our trusted partners</span>
            </a>
            <a href="index.html#services-section" class="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-gold-450/60 hover:bg-white/10 transition-colors">
              <span class="block font-bebas text-lg tracking-wide">SERVICES</span>
              <span class="text-xs text-slate-300">Our security solutions</span>
            </a>
            <a href="index.html#locations-section" class="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-gold-450/60 hover:bg-white/10 transition-colors">
              <span class="block font-bebas text-lg tracking-wide">LOCATIONS</span>
              <span class="text-xs text-slate-300">Where we operate</span>
            </a>
            <a href="index.html#about-us" class="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white hover:border-gold-450/60 hover:bg-white/10 transition-colors">
              <span class="block font-bebas text-lg tracking-wide">ABOUT US</span>
              <span class="text-xs text-slate-300">Our company</span>
            </a>
          </div>
        </div>
      </div>

      <!-- 1. WHAT WE DO FULL-WIDTH MEGA-MENU PANEL -->
      <div id="whatWeDoMegaMenu" class="dropdown-panel hidden lg:block absolute inset-x-0 top-full bg-[#0b192c] border-t border-white/10 border-b-2 border-b-gold-500/40 shadow-[0_24px_48px_rgba(0,0,0,0.75)] z-50">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <div class="grid grid-cols-4 gap-5">
            <a href="whatwedo.html?service=armed-unarmed#services-provided" class="group relative h-52 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/securitycard.jpg" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1555952517-2e8e729e0b44?auto=format&fit=crop&w=600&q=80';" alt="Armed & Unarmed Security" class="w-full h-full object-cover object-center opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/45 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl leading-tight tracking-wide uppercase block transition-colors">
                  ARMED &amp; UNARMED<br />SECURITY
                </span>
              </div>
            </a>

            <a href="whatwedo.html?service=vehicle-patrol#services-provided" class="group relative h-52 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/patrolcarcard.jpeg" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80';" alt="Vehicle Patrol" class="w-full h-full object-cover object-center opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/45 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl leading-tight tracking-wide uppercase block transition-colors">
                  VEHICLE PATROL
                </span>
              </div>
            </a>

            <a href="whatwedo.html?service=emergency-response#services-provided" class="group relative h-52 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/emergencyresponsecard.jpg" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80';" alt="Emergency Response" class="w-full h-full object-cover object-center opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/45 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl leading-tight tracking-wide uppercase block transition-colors">
                  EMERGENCY RESPONSE
                </span>
              </div>
            </a>

            <a href="whatwedo.html?service=executive-protection#services-provided" class="group relative h-52 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/execprotectioncard.jpg" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80';" alt="Executive Protection" class="w-full h-full object-cover object-center opacity-65 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/45 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl leading-tight tracking-wide uppercase block transition-colors">
                  EXECUTIVE PROTECTION
                </span>
              </div>
            </a>
          </div>

          <div class="mt-6 pt-4 border-t border-white/15 flex items-center gap-8 text-xs font-semibold text-white">
            <a href="whatwedo.html" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>What We Do overview</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
            <a href="whatwedo.html#services-provided" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>All services</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
            <a href="whatwedo.html#industries" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>Industries</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
          </div>
        </div>
      </div>

      <!-- 2. SUSTAINABILITY FULL-WIDTH DROPDOWN PANEL -->
      <div id="sustainabilityDropdownPanel" class="dropdown-panel hidden lg:block absolute inset-x-0 top-full bg-[#0b192c] border-t border-white/10 border-b-2 border-b-gold-500/40 shadow-[0_24px_48px_rgba(0,0,0,0.75)] z-50">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 py-8">
          <div class="grid grid-cols-4 gap-5">
            <a href="sustainability.html#esg-commitment" class="group relative h-44 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/commandcenter.webp" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80';" alt="Our ESG Commitment" class="w-full h-full object-cover object-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/50 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl tracking-wide uppercase block transition-colors">ESG COMMITMENT</span>
              </div>
            </a>

            <a href="sustainability.html#safeguarding-integrity" class="group relative h-44 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/inspection.webp" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80';" alt="Safeguarding Integrity" class="w-full h-full object-cover object-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/50 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl tracking-wide uppercase block transition-colors">INTEGRITY &amp; ETHICS</span>
              </div>
            </a>

            <a href="sustainability.html#securing-people" class="group relative h-44 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/guardenforcement.webp" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80';" alt="Securing Our People" class="w-full h-full object-cover object-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/50 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl tracking-wide uppercase block transition-colors">SECURING PEOPLE</span>
              </div>
            </a>

            <a href="sustainability.html#securing-climate" class="group relative h-44 rounded-xl overflow-hidden bg-navy-850 border border-white/10 border-b-[3px] border-b-gold-450 shadow-lg block">
              <img src="assets/powerplant.jpg" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80';" alt="Climate & Communities" class="w-full h-full object-cover object-center opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0b192c] via-[#0b192c]/50 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <span class="font-bebas text-white group-hover:text-gold-450 text-2xl tracking-wide uppercase block transition-colors">CLIMATE &amp; COMMUNITIES</span>
              </div>
            </a>
          </div>

          <div class="mt-6 pt-4 border-t border-white/15 flex items-center gap-8 text-xs font-semibold text-white">
            <a href="sustainability.html" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>Sustainability overview</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
            <a href="sustainability.html#anti-trafficking-statement" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>Anti-Trafficking &amp; ESG Report</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
            <a href="sustainability.html#esg-pillars-section" class="hover:text-gold-450 transition-colors flex items-center gap-1.5">
              <span>ESG topics</span>
              <span class="text-gold-450">&rarr;</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Mobile Accordion Drawer -->
      <div id="mobileDrawer" class="hidden lg:hidden bg-[#0b192c] border-t border-white/10 px-6 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
        <div class="border-b border-white/10 pb-2">
          <button type="button" class="mobile-acc-btn w-full flex items-center justify-between font-bebas text-white text-lg tracking-wider uppercase py-1">
            <span>HOME</span>
            <span class="text-xs font-sans text-slate-400">+</span>
          </button>
          <div class="hidden pl-3 pt-1 pb-2 space-y-1.5 text-xs">
            <a href="${DIRECT_LINKS.home}" class="mobile-nav-link block text-gold-400 font-semibold uppercase">Home overview</a>
            <a href="index.html#clients-section" class="mobile-nav-link block text-slate-300 hover:text-white">Clients</a>
            <a href="index.html#services-section" class="mobile-nav-link block text-slate-300 hover:text-white">Services</a>
            <a href="index.html#locations-section" class="mobile-nav-link block text-slate-300 hover:text-white">Locations</a>
            <a href="index.html#about-us" class="mobile-nav-link block text-slate-300 hover:text-white">About us</a>
          </div>
        </div>

        <div class="border-b border-white/10 pb-2">
          <button type="button" class="mobile-acc-btn w-full flex items-center justify-between font-bebas text-white text-lg tracking-wider uppercase py-1">
            <span>WHAT WE DO</span>
            <span class="text-xs font-sans text-slate-400">+</span>
          </button>
          <div class="hidden pl-3 pt-1 pb-2 space-y-1.5 text-xs">
            <a href="whatwedo.html" class="mobile-nav-link block text-gold-400 font-semibold uppercase">What We Do Overview</a>
            <a href="whatwedo.html?service=armed-unarmed#services-provided" class="mobile-nav-link block text-slate-300 hover:text-white">Armed &amp; Unarmed Security</a>
            <a href="whatwedo.html?service=vehicle-patrol#services-provided" class="mobile-nav-link block text-slate-300 hover:text-white">Vehicle Patrol</a>
            <a href="whatwedo.html?service=emergency-response#services-provided" class="mobile-nav-link block text-slate-300 hover:text-white">Emergency Response</a>
            <a href="whatwedo.html?service=executive-protection#services-provided" class="mobile-nav-link block text-slate-300 hover:text-white">Executive Protection</a>
            <a href="whatwedo.html#services-provided" class="mobile-nav-link block text-gold-400/90 hover:text-white pt-1">All Services &rarr;</a>
          </div>
        </div>

        <div class="border-b border-white/10 pb-2">
          <button type="button" class="mobile-acc-btn w-full flex items-center justify-between font-bebas text-white text-lg tracking-wider uppercase py-1">
            <span>SUSTAINABILITY</span>
            <span class="text-xs font-sans text-slate-400">+</span>
          </button>
          <div class="hidden pl-3 pt-1 pb-2 space-y-1.5 text-xs">
            <a href="sustainability.html" class="mobile-nav-link block text-gold-400 font-semibold uppercase">SUSTAINABILITY</a>
            <a href="sustainability.html#esg-pillars-section" class="mobile-nav-link block text-slate-300 hover:text-white uppercase">ESG TOPICS</a>
          </div>
        </div>

        <div>
          <a href="${DIRECT_LINKS.contact}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">
            CONTACT US
          </a>
        </div>
      </div>
    </header>
  </div>
  `;

  const siteHeaderWrapper = document.getElementById('siteHeaderWrapper');
  const mainHeader = document.getElementById('mainHeader');

  function updateHeaderScroll() {
    if (!mainHeader) return;
    if (window.scrollY > 24) {
      mainHeader.classList.add('shadow-2xl');
    } else {
      mainHeader.classList.remove('shadow-2xl');
    }
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // Highlight active nav item based on current page filename
  const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  let activeNavKey = 'home';
  if (file.includes('whatwedo')) activeNavKey = 'whatwedo';
  else if (file.includes('sustainability') || file.includes('article')) activeNavKey = 'sustainability';
  else if (file.includes('contact') || file.includes('career') || file.includes('application')) activeNavKey = 'contact';

  const navButtons = placeholder.querySelectorAll('.nav-btn');
  const activeBtn = placeholder.querySelector(`.nav-btn[data-nav="${activeNavKey}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active', 'text-gold-400');
    activeBtn.classList.remove('text-white');
  }

  // Dropdown panel toggle behavior for enabled desktop menu buttons
  const panelTriggers = placeholder.querySelectorAll('[data-panel-trigger]');
  const dropdownPanels = placeholder.querySelectorAll('.dropdown-panel');

  function closeAllPanels() {
    dropdownPanels.forEach((panel) => panel.classList.remove('open'));
    panelTriggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  }

  panelTriggers.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('data-panel-trigger'));
    if (!panel) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = panel.classList.contains('open');
      closeAllPanels();
      navButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (!isOpen) {
        panel.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    panel.addEventListener('click', (e) => e.stopPropagation());
  });

  document.addEventListener('click', () => {
    closeAllPanels();
    if (mobileDrawer) {
      mobileDrawer.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllPanels();
      if (mobileDrawer) {
        mobileDrawer.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Mobile drawer & accordion toggles
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileDrawer.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!mobileDrawer.classList.contains('hidden')));
    });
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => e.stopPropagation());
  }

  placeholder.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.add('hidden');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  placeholder.querySelectorAll('.mobile-acc-btn').forEach((accBtn) => {
    accBtn.addEventListener('click', () => {
      const content = accBtn.nextElementSibling;
      const symbol = accBtn.querySelector('span:last-child');
      if (!content) return;
      content.classList.toggle('hidden');
      const isExpanded = !content.classList.contains('hidden');
      accBtn.setAttribute('aria-expanded', String(isExpanded));
      if (symbol) symbol.textContent = isExpanded ? '−' : '+';
    });
  });

  // Expose header height helper for anchor scrolling if needed
  window.getGlobalHeaderHeight = () => (siteHeaderWrapper ? siteHeaderWrapper.offsetHeight : 64);
});