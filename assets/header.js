// assets/header.js
document.addEventListener('DOMContentLoaded', () => {
  const placeholder = document.getElementById('global-header');
  if (!placeholder) return;

  const DIRECT_LINKS = {
    home: 'homepage.html',
    whatwedo: 'whatwedo.html',
    sustainability: 'sustainability.html',
    careers: 'careers.html',
    contact: 'contact-us.html',
  };

  function renderDesktopNavItem(key, label) {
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
    <header id="mainHeader" class="bg-[#06080d]/95 border-b border-white/10 transition-all duration-300 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <a href="homepage.html" class="flex items-center gap-2.5 group focus:outline-none shrink-0">
          <img
            src="assets/logodssi1.png"
            alt="Danao Security Services Inc Logo"
            class="w-9 h-11 sm:w-10 sm:h-12 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span class="font-bebas text-gold-500 text-lg sm:text-xl md:text-[22px] tracking-wider uppercase leading-none whitespace-nowrap">
            DANAO SECURITY SERVICES INC
          </span>
        </a>

        <nav id="desktopNav" class="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
          ${renderDesktopNavItem('home', 'HOME')}
          ${renderDesktopNavItem('whatwedo', 'WHAT WE DO')}
          ${renderDesktopNavItem('sustainability', 'SUSTAINABILITY')}
          ${renderDesktopNavItem('careers', 'CAREERS')}
          ${renderDesktopNavItem('contact', 'CONTACT US')}
        </nav>

        <button id="mobileMenuBtn" type="button" aria-label="Toggle Menu" aria-controls="mobileDrawer" aria-expanded="false" class="lg:hidden p-2 rounded-lg hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
          <div class="w-5 flex flex-col justify-between gap-[4px]">
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
            <span class="block h-[2px] w-full bg-gold-500 rounded-full"></span>
          </div>
        </button>
      </div>

      <nav id="mobileDrawer" aria-label="Mobile navigation" class="hidden lg:hidden border-t border-white/10 px-6 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
        <div class="border-b border-white/10 pb-2">
          <a href="${DIRECT_LINKS.home}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">HOME</a>
        </div>
        <div class="border-b border-white/10 pb-2">
          <a href="${DIRECT_LINKS.whatwedo}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">WHAT WE DO</a>
        </div>
        <div class="border-b border-white/10 pb-2">
          <a href="${DIRECT_LINKS.sustainability}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">SUSTAINABILITY</a>
        </div>
        <div class="border-b border-white/10 pb-2">
          <a href="${DIRECT_LINKS.careers}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">CAREERS</a>
        </div>
        <div>
          <a href="${DIRECT_LINKS.contact}" class="mobile-nav-link block font-bebas text-white hover:text-gold-400 text-lg tracking-wider uppercase py-1">CONTACT US</a>
        </div>
      </nav>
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

  const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  let activeNavKey = 'home';
  if (file.includes('whatwedo')) activeNavKey = 'whatwedo';
  else if (file.includes('sustainability') || file.includes('article')) activeNavKey = 'sustainability';
  else if (file.includes('career') || file.includes('application')) activeNavKey = 'careers';
  else if (file.includes('contact')) activeNavKey = 'contact';

  const activeBtn = placeholder.querySelector(`.nav-btn[data-nav="${activeNavKey}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active', 'text-gold-400');
    activeBtn.classList.remove('text-white');
  }

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileDrawer() {
    mobileDrawer.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileDrawer.classList.toggle('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', String(!mobileDrawer.classList.contains('hidden')));
  });
  mobileDrawer.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', closeMobileDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileDrawer();
  });
  placeholder.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  window.getGlobalHeaderHeight = () => (siteHeaderWrapper ? siteHeaderWrapper.offsetHeight : 64);
});
