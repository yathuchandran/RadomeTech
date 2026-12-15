/**
 * Radome Technologies - Shared Navigation, Mega-Dropdown, Footer & Theme Switcher
 */
(function () {
  // 1. Apply saved theme immediately to prevent flash
  const savedTheme = localStorage.getItem('radome-theme');
  const initialTheme = savedTheme || 'light';
  if (initialTheme === 'dark') {
    document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.setAttribute('data-theme', 'light');
  }

  function getRootPrefix() {
    const bodyRoot = document.body ? document.body.getAttribute('data-root') : null;
    if (bodyRoot) return bodyRoot.endsWith('/') ? bodyRoot : bodyRoot + '/';
    const path = window.location.pathname.replace(/\\/g, '/');
    return path.includes('/solutions/') ? '../' : '';
  }

  function getActiveKey() {
    const pageKey = document.body ? document.body.getAttribute('data-page') : '';
    if (pageKey) return pageKey;
    const file = window.location.pathname.split('/').pop() || 'index.html';
    return file.replace('.html', '');
  }

  function buildHeader(root, activeKey, activeProduct) {
    const solutions = window.RADOME_SOLUTIONS ? window.RADOME_SOLUTIONS.categories : [];
    const isSolutionPage = activeKey === 'solutions' || solutions.some(c => c.id === activeKey) || !!activeProduct;

    const megaColumns = solutions.map(cat => {
      const itemsHtml = cat.products.map(prod => {
        const isProdActive = activeProduct === prod.slug;
        return `
          <a href="${root}solutions/${prod.slug}.html" class="mega-sub-link ${isProdActive ? 'active' : ''}">
            <span class="w-1.5 h-1.5 rounded-full bg-[#0066CC] dark:bg-sky-400 mt-1.5 shrink-0 opacity-75"></span>
            <span>${prod.title}</span>
          </a>
        `;
      }).join('');

      return `
        <div class="space-y-1.5">
          <a href="${root}${cat.url}" class="mega-cat-title">
            <span class="text-[11px] font-extrabold opacity-80">${cat.code}.</span>
            <span>${cat.title}</span>
          </a>
          <div class="space-y-0.5">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join('');

    const mobileSolutionsAccordion = solutions.map(cat => `
      <div class="border-b border-theme py-2.5">
        <a href="${root}${cat.url}" class="flex items-center justify-between text-xs font-bold text-[#0066CC] dark:text-sky-400 uppercase tracking-wide py-1">
          <span>${cat.code}. ${cat.title}</span>
          <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        </a>
        <div class="pl-2 mt-1 space-y-1">
          ${cat.products.map(p => `
            <a href="${root}solutions/${p.slug}.html" class="block py-1 text-sm text-body hover:text-[#0066CC] ${activeProduct === p.slug ? 'font-semibold text-[#0066CC]' : ''}">
              ${p.title}
            </a>
          `).join('')}
        </div>
      </div>
    `).join('');

    const isHomeOverlay = activeKey === 'home';

    return `
      <!-- Main Borderless Navigation (Wayve-Inspired Clean Overlay) -->
      <header id="mainSiteHeader" class="site-header ${isHomeOverlay ? 'site-header--overlay' : ''}">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          <!-- Borderless Brand Logo -->
          <a href="${root}index.html" class="flex items-center gap-2.5 shrink-0 group text-decoration-none">
            <svg class="w-9 h-9 shrink-0" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" stroke="#00B4D8" stroke-width="6" fill="none"/>
              <polygon points="32,14 48,23 48,41 32,50 16,41 16,23" stroke="#0066CC" stroke-width="4.5" fill="none"/>
            </svg>
            <span class="brand-wordmark font-extrabold text-lg sm:text-xl tracking-tight leading-none text-heading">
              RADOME
            </span>
          </a>

          <!-- Desktop Nav (Visible at >=1024px, Borderless) -->
          <nav class="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            <a href="${root}index.html" class="nav-item-link ${activeKey === 'home' ? 'active' : ''}">Home</a>
            <a href="${root}life-at-radome.html" class="nav-item-link ${activeKey === 'life-at-radome' ? 'active' : ''}">Life at Radome</a>
            <a href="${root}capabilities.html" class="nav-item-link ${activeKey === 'capabilities' ? 'active' : ''}">Our Capabilities</a>

            <!-- Products & Solutions Mega-Dropdown -->
            <div class="mega-dropdown-wrapper" id="solutionsDropdownWrapper">
              <button type="button" id="solutionsDropdownBtn" class="nav-item-link cursor-pointer ${isSolutionPage ? 'active' : ''}" aria-expanded="false" aria-haspopup="true">
                <span>Products &amp; Solutions</span>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5 transition-transform duration-200" id="solutionsChevron"></i>
              </button>

              <div class="mega-dropdown-panel" id="solutionsDropdownPanel">
                <div class="max-w-7xl mx-auto px-6 py-7">
                  <div class="flex items-center justify-between pb-4 mb-5 border-b border-theme">
                    <div>
                      <span class="text-xs font-bold uppercase tracking-wider text-[#0066CC] dark:text-sky-400">Solution Verticals</span>
                      <p class="text-xs text-muted mt-0.5">Select a domain or individual AI platform to explore architecture, metrics, and deployment.</p>
                    </div>
                    <a href="${root}solutions/index.html" class="text-xs font-semibold text-[#0066CC] dark:text-sky-400 hover:underline inline-flex items-center gap-1">
                      <span>View All Solutions</span>
                      <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </a>
                  </div>
                  <div class="grid grid-cols-5 gap-6">
                    ${megaColumns}
                  </div>
                </div>
              </div>
            </div>

            <a href="${root}research-labs.html" class="nav-item-link ${activeKey === 'research-labs' ? 'active' : ''}">Research &amp; Labs</a>
            <a href="${root}blogs.html" class="nav-item-link ${activeKey === 'blogs' ? 'active' : ''}">Blogs</a>
            <a href="${root}contact.html" class="nav-item-link ${activeKey === 'contact' ? 'active' : ''}">Contact Us</a>
          </nav>

          <!-- Right Actions: Borderless Theme Switch + Mobile Menu -->
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" id="themeToggleBtn" class="theme-toggle-btn" aria-label="Switch Dark or Light Theme" title="Toggle Dark / Light Theme">
              <i data-lucide="moon" class="w-4 h-4 block dark:hidden"></i>
              <i data-lucide="sun" class="w-4 h-4 hidden dark:block text-amber-400"></i>
            </button>

            <button type="button" id="mobileMenuBtn" class="lg:hidden theme-toggle-btn" aria-label="Open Navigation Menu">
              <i data-lucide="menu" class="w-5 h-5"></i>
            </button>
          </div>

        </div>
      </header>

      <!-- Mobile Drawer -->
      <div id="mobileDrawer" class="hidden fixed inset-0 z-[70] lg:hidden">
        <div id="mobileBackdrop" class="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"></div>
        <div class="relative ml-auto w-full max-w-sm h-full surface-page border-l border-theme flex flex-col justify-between overflow-y-auto p-6 shadow-2xl">
          <div>
            <div class="flex items-center justify-between pb-4 border-b border-theme">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-lg bg-white border border-theme p-1 flex items-center justify-center">
                  <img src="${root}assets/images/radomlogo.png" alt="Radome Logo" class="max-h-full max-w-full object-contain">
                </div>
                <span class="font-bold text-sm text-heading">RADOME TECHNOLOGIES</span>
              </div>
              <button type="button" id="mobileCloseBtn" class="theme-toggle-btn" aria-label="Close Menu">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>

            <nav class="mt-5 flex flex-col gap-1">
              <a href="${root}index.html" class="nav-item-link ${activeKey === 'home' ? 'active' : ''}">Home</a>
              <a href="${root}life-at-radome.html" class="nav-item-link ${activeKey === 'life-at-radome' ? 'active' : ''}">Life at Radome</a>
              <a href="${root}capabilities.html" class="nav-item-link ${activeKey === 'capabilities' ? 'active' : ''}">Our Capabilities</a>

              <div class="mt-1">
                <button type="button" id="mobileSolutionsToggle" class="nav-item-link w-full justify-between bg-transparent border-0 cursor-pointer ${isSolutionPage ? 'active' : ''}">
                  <span>Products &amp; Solutions</span>
                  <i data-lucide="chevron-down" class="w-4 h-4"></i>
                </button>
                <div id="mobileSolutionsList" class="${isSolutionPage ? '' : 'hidden'} pl-3 pr-1 py-2 space-y-1">
                  <a href="${root}solutions/index.html" class="block text-xs font-bold text-[#0066CC] dark:text-sky-400 pb-1">View All Verticals →</a>
                  ${mobileSolutionsAccordion}
                </div>
              </div>

              <a href="${root}research-labs.html" class="nav-item-link ${activeKey === 'research-labs' ? 'active' : ''}">Research &amp; Labs</a>
              <a href="${root}blogs.html" class="nav-item-link ${activeKey === 'blogs' ? 'active' : ''}">Blogs</a>
              <a href="${root}contact.html" class="nav-item-link ${activeKey === 'contact' ? 'active' : ''}">Contact Us</a>
            </nav>
          </div>

          <div class="pt-6 mt-6 border-t border-theme space-y-3">
            <a href="${root}contact.html" class="btn-primary w-full justify-center">
              <span>Schedule a Consultation</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function buildFooter(root) {
    const solutions = window.RADOME_SOLUTIONS ? window.RADOME_SOLUTIONS.categories : [];
    const solutionLinks = solutions.map(cat => `
      <li>
        <a href="${root}${cat.url}" class="hover:text-white transition-colors">${cat.code}. ${cat.title}</a>
      </li>
    `).join('');

    return `
      <footer class="bg-[#0C213F] text-slate-300 pt-16 pb-10 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <!-- Newsletter Bar -->
          <div class="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#00B4D8]">Stay Updated</span>
              <h3 class="text-xl sm:text-2xl font-bold text-white mt-1">
                Ready to build intelligent systems that deliver real results?
              </h3>
            </div>
            <form id="footerNewsletterForm" class="flex w-full lg:w-auto max-w-md gap-2">
              <input type="email" required placeholder="Enter your work email" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#00B4D8]">
              <button type="submit" class="bg-[#0066CC] hover:bg-[#0052A3] text-white px-5 py-2.5 rounded-lg font-semibold text-sm shrink-0 transition-colors cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>

          <!-- Columns -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10 text-xs">
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-white p-1 flex items-center justify-center">
                  <img src="${root}assets/images/radomlogo.png" alt="Radome Technologies" class="max-h-full max-w-full object-contain">
                </div>
                <div>
                  <span class="font-bold text-white text-sm block">RADOME TECHNOLOGIES</span>
                  <span class="text-[11px] text-slate-400">Engineering AI-Driven Systems</span>
                </div>
              </div>
              <p class="text-slate-400 leading-relaxed">
                "We don't innovate, We engineer AI-driven systems." Precision AI for Aerospace, Manufacturing, Automotive, Retail, and Digital Enterprise platforms.
              </p>
              <div class="flex items-center gap-2.5 pt-1">
                <a href="https://www.linkedin.com/company/radometech/" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[#0066CC] transition-colors" aria-label="LinkedIn">
                  <i data-lucide="linkedin" class="w-4 h-4"></i>
                </a>
                <a href="https://x.com/radometech" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[#0066CC] transition-colors" aria-label="X">
                  <i data-lucide="twitter" class="w-4 h-4"></i>
                </a>
                <a href="https://www.instagram.com/radome_technologies" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[#0066CC] transition-colors" aria-label="Instagram">
                  <i data-lucide="instagram" class="w-4 h-4"></i>
                </a>
                <a href="https://www.facebook.com/radometechnologies/" target="_blank" rel="noopener" class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-[#0066CC] transition-colors" aria-label="Facebook">
                  <i data-lucide="facebook" class="w-4 h-4"></i>
                </a>
              </div>
            </div>

            <div class="space-y-3">
              <span class="text-white font-bold text-sm block">Company</span>
              <ul class="space-y-2 text-slate-400">
                <li><a href="${root}index.html" class="hover:text-white transition-colors">Home</a></li>
                <li><a href="${root}life-at-radome.html" class="hover:text-white transition-colors">Life at Radome &amp; Team</a></li>
                <li><a href="${root}capabilities.html" class="hover:text-white transition-colors">Our Capabilities</a></li>
                <li><a href="${root}research-labs.html" class="hover:text-white transition-colors">Research &amp; Labs</a></li>
                <li><a href="${root}blogs.html" class="hover:text-white transition-colors">Blogs</a></li>
                <li><a href="${root}contact.html" class="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div class="space-y-3">
              <span class="text-white font-bold text-sm block">Products &amp; Solutions</span>
              <ul class="space-y-2 text-slate-400">
                ${solutionLinks}
              </ul>
            </div>

            <div class="space-y-3">
              <span class="text-white font-bold text-sm block">Bengaluru Headquarters</span>
              <p class="text-slate-400 leading-relaxed">
                Radome Technologies &amp; Services Pvt Ltd<br>
                #531, 2nd Floor, 14th Cross Rd, 2nd Stage,<br>
                ISRO Layout, Bengaluru – 560078
              </p>
              <div class="space-y-1 text-slate-400 pt-1">
                <div><strong class="text-slate-200">Hours:</strong> Mon – Fri, 9 AM – 6 PM IST</div>
                <div><strong class="text-slate-200">Phone:</strong> +91 87626 40093 / +91 91082 62004</div>
                <div><strong class="text-slate-200">Email:</strong> sales@radometech.com</div>
              </div>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>&copy; 2026 Radome Technologies &amp; Services Pvt Ltd. All Rights Reserved.</div>
            <div class="flex items-center gap-4">
              <a href="${root}solutions/index.html" class="hover:text-white transition-colors">Solutions Directory</a>
              <a href="${root}contact.html" class="hover:text-white transition-colors">Support &amp; Enquiries</a>
            </div>
          </div>

        </div>
      </footer>
    `;
  }

  function wireInteractions() {
    // Scroll state for overlay header on home page
    const headerEl = document.getElementById('mainSiteHeader');
    if (headerEl && headerEl.classList.contains('site-header--overlay')) {
      const updateHeaderScroll = () => {
        headerEl.classList.toggle('is-scrolled', window.scrollY > 36);
      };
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
      updateHeaderScroll();
    }

    // Theme toggle
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        const nextTheme = isDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('radome-theme', nextTheme);
      });
    }

    // Desktop mega-dropdown click + outside close
    const wrapper = document.getElementById('solutionsDropdownWrapper');
    const btn = document.getElementById('solutionsDropdownBtn');
    const chevron = document.getElementById('solutionsChevron');
    if (wrapper && btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = wrapper.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
        if (chevron) chevron.style.transform = isOpen ? 'rotate(180deg)' : '';
      });

      document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
          wrapper.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          if (chevron) chevron.style.transform = '';
        }
      });
    }

    // Mobile drawer
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileClose = document.getElementById('mobileCloseBtn');
    const mobileBackdrop = document.getElementById('mobileBackdrop');
    const mobileSolBtn = document.getElementById('mobileSolutionsToggle');
    const mobileSolList = document.getElementById('mobileSolutionsList');

    function closeDrawer() {
      if (mobileDrawer) mobileDrawer.classList.add('hidden');
      document.body.style.overflow = '';
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        mobileDrawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    }
    if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeDrawer);

    if (mobileSolBtn && mobileSolList) {
      mobileSolBtn.addEventListener('click', () => {
        mobileSolList.classList.toggle('hidden');
      });
    }

    // Newsletter demo handler
    const nlForm = document.getElementById('footerNewsletterForm');
    if (nlForm) {
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btnEl = nlForm.querySelector('button');
        const inputEl = nlForm.querySelector('input');
        if (btnEl && inputEl) {
          btnEl.textContent = 'Subscribed!';
          inputEl.value = '';
          setTimeout(() => { btnEl.textContent = 'Subscribe'; }, 3000);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = getRootPrefix();
    const activeKey = getActiveKey();
    const activeProduct = document.body ? document.body.getAttribute('data-product') : '';

    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');

    if (headerMount) headerMount.innerHTML = buildHeader(root, activeKey, activeProduct);
    if (footerMount) footerMount.innerHTML = buildFooter(root);

    wireInteractions();

    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
})();
