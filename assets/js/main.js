/**
 * Radome Technologies - Official AI Platform JavaScript Engine
 * Features:
 * 1. Neural Network Interactive Particle System
 * 2. Header ScrollSpy (Active Navigation Pill)
 * 3. AI Telemetry Radar Scope Simulator
 * 4. Animated Metric Counters
 * 5. Mobile Navigation & Contact Form Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initNeuralCanvas();
  initScrollSpy();
  initRadarCanvas();
  initTelemetryCounters();
  initLiveTelemetryTicker();
  initMobileMenu();
  initContactForm();
});

/* ==========================================================================
   01. Neural Network Interactive Particle System (AI Look & Feel)
   ========================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, maxDist: 120 };

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    // Density based on width
    const count = Math.floor((width * height) / 16000);
    const particleCount = Math.min(Math.max(count, 35), 75);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1.5,
        color: Math.random() > 0.4 ? 'rgba(0, 102, 204, ' : 'rgba(0, 180, 216, '
      });
    }
  }

  window.addEventListener('resize', resize);
  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  resize();

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Draw particle node
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.6)';
      ctx.fill();

      // Connect to mouse if close
      if (mouse.x !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.maxDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 102, 204, ${1 - dist / mouse.maxDist * 0.7})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect neighboring nodes
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 95) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 102, 204, ${(1 - dist / 95) * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   02. Header ScrollSpy (Active Pill State)
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!navLinks.length) return;

  function onScroll() {
    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (!currentId && window.scrollY < 200) {
      currentId = 'home';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   03. AI Telemetry Radar Scope Simulator
   ========================================================================== */
function initRadarCanvas() {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let angle = 0;

  const targets = [
    { id: 'VT-RDM-01', label: 'LCA Tejas Mk2', distance: 0.35, angle: 45, status: 'NOMINAL', egt: '645°C', vib: '0.11g' },
    { id: 'VT-AER-14', label: 'Commercial Fleet A320', distance: 0.65, angle: 120, status: 'OPTIMAL', egt: '612°C', vib: '0.08g' },
    { id: 'IN-DEF-09', label: 'Defense Airframe Su-30', distance: 0.50, angle: 210, status: 'ACTIVE_AHM', egt: '680°C', vib: '0.14g' },
    { id: 'VT-CGO-21', label: 'Cargo Jet 777F', distance: 0.80, angle: 295, status: 'FOQA_SYNC', egt: '630°C', vib: '0.09g' }
  ];

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const size = Math.min(rect.width, 380);
    canvas.width = size;
    canvas.height = size;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function drawRadar() {
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = width / 2 - 12;

    ctx.clearRect(0, 0, width, height);

    // Background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(240, 246, 255, 0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 102, 204, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Range Rings
    [0.25, 0.5, 0.75, 1.0].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * r, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 3 ? 'rgba(0, 102, 204, 0.35)' : 'rgba(12, 33, 63, 0.1)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '9px "Inter", sans-serif';
      ctx.fillStyle = 'rgba(12, 33, 63, 0.5)';
      ctx.fillText(`${(r * 200).toFixed(0)} NM`, centerX + 4, centerY - (radius * r) + 10);
    });

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(centerX - radius, centerY);
    ctx.lineTo(centerX + radius, centerY);
    ctx.moveTo(centerX, centerY - radius);
    ctx.lineTo(centerX, centerY + radius);
    ctx.strokeStyle = 'rgba(0, 102, 204, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Rotating Sweep Beam
    const sweepAngleRad = (angle * Math.PI) / 180;
    const gradient = ctx.createConicGradient(sweepAngleRad, centerX, centerY);
    gradient.addColorStop(0, 'rgba(0, 102, 204, 0.28)');
    gradient.addColorStop(0.12, 'rgba(0, 180, 216, 0.08)');
    gradient.addColorStop(0.25, 'transparent');
    gradient.addColorStop(1, 'transparent');

    ctx.save();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();

    // Leading sweep line
    const lineX = centerX + Math.cos(sweepAngleRad) * radius;
    const lineY = centerY + Math.sin(sweepAngleRad) * radius;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(lineX, lineY);
    ctx.strokeStyle = '#0066CC';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#00B4D8';
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Targets
    targets.forEach((target) => {
      const targetRad = (target.angle * Math.PI) / 180;
      const targetDist = radius * target.distance;
      const tx = centerX + Math.cos(targetRad) * targetDist;
      const ty = centerY + Math.sin(targetRad) * targetDist;

      const diffAngle = ((angle - target.angle + 360) % 360);
      const isSwept = diffAngle < 35;

      ctx.beginPath();
      ctx.arc(tx, ty, isSwept ? 5.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = isSwept ? '#0066CC' : '#0C213F';
      ctx.fill();

      if (isSwept) {
        ctx.beginPath();
        ctx.arc(tx, ty, 9, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(0, 102, 204, 0.6)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.font = '8px "Inter", sans-serif';
      ctx.fillStyle = isSwept ? '#004494' : '#64748B';
      ctx.textAlign = 'left';
      ctx.fillText(target.id, tx + 7, ty + 3);
    });

    // Center point
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0066CC';
    ctx.fill();

    angle = (angle + 1.2) % 360;
    requestAnimationFrame(drawRadar);
  }

  drawRadar();

  // Radar hover inspection
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 12;

    let nearest = null;
    let minDist = 25;

    targets.forEach((t) => {
      const targetRad = (t.angle * Math.PI) / 180;
      const targetDist = radius * t.distance;
      const tx = centerX + Math.cos(targetRad) * targetDist;
      const ty = centerY + Math.sin(targetRad) * targetDist;
      const dist = Math.hypot(x - tx, y - ty);
      if (dist < minDist) {
        minDist = dist;
        nearest = t;
      }
    });

    const readout = document.getElementById('radarTargetInfo');
    if (readout && nearest) {
      readout.innerHTML = `
        <div class="p-2 border border-blue-200 bg-white rounded-lg shadow-sm text-xs">
          <div class="text-[#0066CC] font-bold">${nearest.label} (${nearest.id})</div>
          <div class="text-slate-600 mt-0.5">Status: <span class="text-emerald-600 font-semibold">${nearest.status}</span> | EGT: <span class="text-amber-600 font-semibold">${nearest.egt}</span></div>
        </div>
      `;
    }
  });
}

/* ==========================================================================
   04. Live Telemetry Simulators
   ========================================================================== */
function initLiveTelemetryTicker() {
  const egtVal = document.getElementById('telemetryEGT');
  const hydVal = document.getElementById('telemetryHyd');
  const vibVal = document.getElementById('telemetryVib');
  const scoreVal = document.getElementById('telemetryScore');

  if (!egtVal) return;

  setInterval(() => {
    const baseEGT = 642 + (Math.random() * 6 - 3);
    const baseHyd = 3020 + Math.floor(Math.random() * 14 - 7);
    const baseVib = (0.11 + (Math.random() * 0.02 - 0.01)).toFixed(2);
    const baseScore = (99.85 + (Math.random() * 0.1 - 0.05)).toFixed(2);

    egtVal.innerText = `${baseEGT.toFixed(1)}°C`;
    if (hydVal) hydVal.innerText = `${baseHyd} PSI`;
    if (vibVal) vibVal.innerText = `${baseVib} IPS`;
    if (scoreVal) scoreVal.innerText = `${baseScore}%`;
  }, 2200);
}

/* ==========================================================================
   05. Animated Metric Counters (150+, 2, 2, 21)
   ========================================================================== */
function initTelemetryCounters() {
  const counters = document.querySelectorAll('.counter-val');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const currentVal = Math.floor(target * easeOut);

          el.innerText = `${currentVal}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.innerText = `${target}${suffix}`;
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   06. Mobile Menu Drawer Controller
   ========================================================================== */
function initMobileMenu() {
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const closeBtn = document.getElementById('mobileNavClose');

  if (!menuToggle || !mobileNav) return;

  function toggleMenu() {
    mobileNav.classList.toggle('hidden');
    document.body.classList.toggle('overflow-hidden');
  }

  menuToggle.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', toggleMenu);

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    });
  });
}

/* ==========================================================================
   07. Contact Form Controller
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      if (feedback) {
        feedback.innerHTML = `
          <div class="p-3 border border-red-300 bg-red-50 text-red-700 text-xs rounded-lg">
            Please fill in all required fields.
          </div>
        `;
      }
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
      <span class="inline-block animate-spin mr-2">⟳</span> Sending...
    `;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      form.reset();

      if (feedback) {
        feedback.innerHTML = `
          <div class="p-4 border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs rounded-lg">
            <strong>Thank you, ${name}!</strong> Your message has been received. Our team will reach out to you shortly.
          </div>
        `;
      }
    }, 1200);
  });
}
