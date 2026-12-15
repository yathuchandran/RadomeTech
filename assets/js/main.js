/**
 * Radome Technologies - Interactive Page Engine
 * Handles: Home Slider, Video Modal, Counters, Blogs, Contact Form, and Solution Renderers
 */
document.addEventListener('DOMContentLoaded', () => {
  initWhyChooseSlider();
  initVideoModal();
  initMetricCounters();
  initContactForm();
  initBlogFilters();
  initProductPage();
  initCategoryProductsGrid();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/* ==========================================================================
   01. Why Choose Radome Carousel Slider
   ========================================================================== */
function initWhyChooseSlider() {
  const slides = document.querySelectorAll('.why-slide');
  const dots = document.querySelectorAll('.why-dot');
  const prevBtn = document.getElementById('whyPrevBtn');
  const nextBtn = document.getElementById('whyNextBtn');

  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => {
      if (i === current) {
        d.classList.add('bg-[#0066CC]', 'w-7');
        d.classList.remove('bg-slate-300', 'dark:bg-slate-600', 'w-2.5');
      } else {
        d.classList.remove('bg-[#0066CC]', 'w-7');
        d.classList.add('bg-slate-300', 'dark:bg-slate-600', 'w-2.5');
      }
    });
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), 5500);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(current + 1); startAuto(); });
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => { showSlide(idx); startAuto(); });
  });

  const sliderContainer = document.getElementById('whySliderContainer');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAuto);
    sliderContainer.addEventListener('mouseleave', startAuto);
  }

  showSlide(0);
  startAuto();
}

/* ==========================================================================
   02. Hero Video Modal
   ========================================================================== */
function initVideoModal() {
  const openBtn = document.getElementById('openHeroVideoBtn');
  const modal = document.getElementById('heroVideoModal');
  const closeBtn = document.getElementById('closeHeroVideoBtn');
  const backdrop = document.getElementById('heroVideoBackdrop');
  const videoEl = document.getElementById('heroModalVideo');

  if (!openBtn || !modal) return;

  function openModal() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (videoEl) {
      videoEl.play().catch(() => {});
    }
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (videoEl) {
      videoEl.pause();
    }
  }

  openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* ==========================================================================
   03. Animated Metric Counters
   ========================================================================== */
function initMetricCounters() {
  const counters = document.querySelectorAll('.metric-counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = (el.getAttribute('data-target') || '').includes('.') ? 2 : 0;
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target + suffix;
        }
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.25 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   04. Contact Form Controller
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Sending Request...</span>';

    setTimeout(() => {
      feedback.innerHTML = `
        <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm flex items-start gap-3">
          <i data-lucide="check-circle-2" class="w-5 h-5 shrink-0 mt-0.5"></i>
          <div>
            <strong class="block font-semibold">Inquiry Received</strong>
            <span class="text-xs opacity-90">Thank you for contacting Radome Technologies. Our engineering solutions team will respond within 1 business day.</span>
          </div>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      form.reset();
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }, 650);
  });
}

/* ==========================================================================
   05. Blog Filters & Article Reader
   ========================================================================== */
function initBlogFilters() {
  const filterBtns = document.querySelectorAll('.blog-filter-btn');
  const cards = document.querySelectorAll('.blog-card');
  const modal = document.getElementById('blogReaderModal');
  const closeBtn = document.getElementById('closeBlogModal');
  const backdrop = document.getElementById('blogModalBackdrop');

  if (filterBtns.length && cards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach(b => {
          b.classList.remove('bg-[#0066CC]', 'text-white', 'border-[#0066CC]');
          b.classList.add('surface-card-static', 'text-body');
        });
        btn.classList.add('bg-[#0066CC]', 'text-white', 'border-[#0066CC]');
        btn.classList.remove('surface-card-static', 'text-body');

        cards.forEach(card => {
          const match = cat === 'all' || card.getAttribute('data-category') === cat;
          card.classList.toggle('hidden', !match);
        });
      });
    });
  }

  if (modal) {
    document.querySelectorAll('.read-blog-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('blogModalCategory').textContent = btn.getAttribute('data-cat') || '';
        document.getElementById('blogModalTitle').textContent = btn.getAttribute('data-title') || '';
        document.getElementById('blogModalMeta').textContent = btn.getAttribute('data-meta') || '';
        document.getElementById('blogModalImg').src = btn.getAttribute('data-img') || '';
        document.getElementById('blogModalBody').innerHTML = btn.getAttribute('data-body') || '';
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeReader() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
    if (closeBtn) closeBtn.addEventListener('click', closeReader);
    if (backdrop) backdrop.addEventListener('click', closeReader);
  }
}

/* ==========================================================================
   06. Category Page Dynamic Product Grid
   ========================================================================== */
function initCategoryProductsGrid() {
  const catSlug = document.body ? document.body.getAttribute('data-category') : '';
  const mount = document.getElementById('categoryProductsMount');
  if (!catSlug || !mount || !window.RADOME_SOLUTIONS) return;

  const cat = window.RADOME_SOLUTIONS.categories.find(c => c.id === catSlug);
  if (!cat) return;

  mount.innerHTML = cat.products.map((prod, idx) => `
    <a href="${prod.slug}.html" class="surface-card rounded-2xl overflow-hidden flex flex-col group text-decoration-none">
      <div class="relative h-52 overflow-hidden bg-slate-900">
        <img src="../${prod.image}" alt="${prod.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <div class="absolute inset-0 bg-gradient-to-t from-[#0C213F]/85 via-[#0C213F]/20 to-transparent"></div>
        <div class="absolute top-3 left-3">
          <span class="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 text-[#0C213F]">
            ${prod.badge}
          </span>
        </div>
        <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
          <span class="text-xs font-semibold opacity-85">${cat.code}.${idx + 1}</span>
          <span class="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 group-hover:translate-x-1 transition-transform">
            Explore <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </span>
        </div>
      </div>
      <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 class="text-lg font-bold text-heading group-hover:text-[#0066CC] dark:group-hover:text-sky-400 transition-colors">
            ${prod.title}
          </h3>
          <p class="text-sm text-body mt-2 leading-relaxed">
            ${prod.tagline}
          </p>
        </div>
        <div class="grid grid-cols-3 gap-2 pt-4 border-t border-theme">
          ${prod.metrics.map(m => `
            <div>
              <div class="text-sm font-extrabold text-[#0066CC] dark:text-sky-400">${m.value}</div>
              <div class="text-[11px] text-muted leading-tight">${m.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </a>
  `).join('');
}

/* ==========================================================================
   07. Individual Product Detail Page Renderer
   ========================================================================== */
function initProductPage() {
  const prodSlug = document.body ? document.body.getAttribute('data-product') : '';
  const mount = document.getElementById('productPageMount');
  if (!prodSlug || !mount || !window.RADOME_SOLUTIONS) return;

  let foundCat = null;
  let foundProd = null;
  for (const cat of window.RADOME_SOLUTIONS.categories) {
    const match = cat.products.find(p => p.slug === prodSlug);
    if (match) {
      foundCat = cat;
      foundProd = match;
      break;
    }
  }

  if (!foundCat || !foundProd) return;

  document.title = `${foundProd.title} | ${foundCat.title} | Radome Technologies`;

  const related = foundCat.products.filter(p => p.slug !== foundProd.slug);

  mount.innerHTML = `
    <!-- Hero Banner -->
    <section class="relative py-14 sm:py-20 bg-engineering-grid border-b border-theme">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb -->
        <nav class="flex flex-wrap items-center gap-2 text-xs text-muted mb-6">
          <a href="../index.html" class="hover:text-[#0066CC] dark:hover:text-sky-400">Home</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          <a href="index.html" class="hover:text-[#0066CC] dark:hover:text-sky-400">Products &amp; Solutions</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          <a href="${foundCat.id}.html" class="hover:text-[#0066CC] dark:hover:text-sky-400">${foundCat.code}. ${foundCat.shortTitle}</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
          <span class="text-heading font-semibold">${foundProd.title}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7 space-y-5">
            <div class="badge-theme">
              <i data-lucide="${foundProd.icon}" class="w-3.5 h-3.5"></i>
              <span>${foundCat.code}. ${foundCat.title} &bull; ${foundProd.badge}</span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-extrabold text-heading tracking-tight leading-tight">
              ${foundProd.title}
            </h1>
            <p class="text-lg text-body leading-relaxed">
              ${foundProd.tagline}
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <a href="../contact.html" class="btn-primary">
                <span>Request Solution Demo</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
              <a href="${foundCat.id}.html" class="btn-secondary">
                <i data-lucide="arrow-left" class="w-4 h-4"></i>
                <span>All ${foundCat.shortTitle}</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="surface-card-static rounded-2xl overflow-hidden p-2">
              <div class="relative rounded-xl overflow-hidden h-72 bg-slate-900">
                <img src="../${foundProd.image}" alt="${foundProd.title}" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-[#0C213F]/80 via-transparent to-transparent flex items-end p-5">
                  <div class="text-white">
                    <span class="text-[11px] uppercase tracking-wider text-sky-300 font-bold">Radome AI Platform</span>
                    <div class="text-base font-bold">${foundProd.title}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Key Metrics Strip -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
          ${foundProd.metrics.map(m => `
            <div class="surface-card-static rounded-xl p-6 border-l-4 border-l-[#0066CC]">
              <div class="text-3xl font-extrabold text-[#0066CC] dark:text-sky-400">${m.value}</div>
              <div class="text-sm font-semibold text-heading mt-1">${m.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Overview & Capabilities -->
    <section class="py-16 border-b border-theme">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div class="lg:col-span-7 space-y-6">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-heading">System Overview</h2>
          <p class="text-base text-body leading-relaxed">${foundProd.overview}</p>

          <h3 class="text-xl font-bold text-heading pt-4">Core Capabilities</h3>
          <div class="space-y-3">
            ${foundProd.capabilities.map(cap => `
              <div class="surface-card-static rounded-xl p-4 flex items-start gap-3">
                <i data-lucide="check-circle-2" class="w-5 h-5 text-[#0066CC] dark:text-sky-400 shrink-0 mt-0.5"></i>
                <span class="text-sm text-body leading-relaxed">${cap}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="surface-card-static rounded-2xl p-7 space-y-5">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold text-heading">Deployment Architecture</h3>
              <span class="badge-theme">3-Layer Stack</span>
            </div>
            <div class="space-y-3">
              ${foundProd.architecture.map((layer, idx) => `
                <div class="p-4 rounded-xl surface-alt border border-theme flex items-center gap-3.5">
                  <div class="w-8 h-8 rounded-lg bg-[#0066CC] text-white font-bold text-xs flex items-center justify-center shrink-0">
                    0${idx + 1}
                  </div>
                  <span class="text-sm font-semibold text-heading">${layer}</span>
                </div>
              `).join('')}
            </div>

            <div class="pt-4 border-t border-theme space-y-3">
              <div class="text-xs font-bold uppercase tracking-wider text-muted">Integration Ready</div>
              <p class="text-xs text-body leading-relaxed">
                Supports on-premise air-gapped servers, hybrid cloud, and industrial edge appliances tailored to your security and latency requirements.
              </p>
              <a href="../contact.html" class="btn-primary w-full justify-center">
                <span>Talk to Solution Architect</span>
                <i data-lucide="send" class="w-4 h-4"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Solutions in Vertical -->
    ${related.length ? `
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-[#0066CC] dark:text-sky-400">More in ${foundCat.title}</span>
            <h2 class="text-2xl font-extrabold text-heading mt-1">Related Solutions</h2>
          </div>
          <a href="${foundCat.id}.html" class="text-sm font-semibold text-[#0066CC] dark:text-sky-400 hover:underline inline-flex items-center gap-1">
            <span>View Full Category</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${related.map(rel => `
            <a href="${rel.slug}.html" class="surface-card rounded-2xl p-6 space-y-3 block text-decoration-none group">
              <div class="flex items-center justify-between">
                <div class="w-10 h-10 rounded-xl bg-blue-500/10 text-[#0066CC] dark:text-sky-400 flex items-center justify-center">
                  <i data-lucide="${rel.icon}" class="w-5 h-5"></i>
                </div>
                <span class="text-[11px] font-semibold text-muted">${rel.badge}</span>
              </div>
              <h3 class="text-base font-bold text-heading group-hover:text-[#0066CC] dark:group-hover:text-sky-400 transition-colors">${rel.title}</h3>
              <p class="text-xs text-body leading-relaxed">${rel.tagline}</p>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
    ` : ''}
  `;
}
