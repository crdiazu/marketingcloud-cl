// MarketingCloud Chile - Modern Executive Motion Engine 8.0
// 1. Live Santiago Timecode (UTC-3) & Chilean Indicators (USD / UF)
// 2. Modern Interactive Ambient Canvas (Fluid Aurora Orbs + Constellation Mesh)
// 3. 3D Interactive Moving Cards + Cursor Spotlight
// 4. Smooth Scroll-Reveal & Sticky Navigation

(function() {
  'use strict';

  var isMobile = (window.innerWidth <= 768) || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // 1. TIMECODE EN VIVO - SANTIAGO DE CHILE (UTC-3)
  // ==========================================================================
  function updateSantiagoTimecode() {
    var el = document.getElementById('live-timecode');
    if (!el) return;
    el.textContent = new Date().toLocaleTimeString('es-CL', {
      timeZone: 'America/Santiago',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
  updateSantiagoTimecode();
  setInterval(updateSantiagoTimecode, 1000);

  // ==========================================================================
  // 2. INDICADORES ECONÓMICOS DE CHILE (DÓLAR Y UF EN TIEMPO REAL)
  // ==========================================================================
  var valorDolarCache = '$972,60';
  var valorUfCache = '$41.252,94';

  function fetchChileIndicators() {
    var elDolar = document.getElementById('val-dolar');
    var elUf = document.getElementById('val-uf');
    fetch('https://mindicador.cl/api')
      .then(function(res) {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(function(data) {
        if (data.dolar && data.dolar.valor) {
          valorDolarCache = '$' + data.dolar.valor.toLocaleString('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
          if (elDolar) elDolar.textContent = valorDolarCache;
        }
        if (data.uf && data.uf.valor) {
          valorUfCache = '$' + data.uf.valor.toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          if (elUf) elUf.textContent = valorUfCache;
        }
      })
      .catch(function() {
        if (elDolar) elDolar.textContent = valorDolarCache;
        if (elUf) elUf.textContent = valorUfCache;
      });
  }
  fetchChileIndicators();
  setInterval(fetchChileIndicators, 300000);

  // ==========================================================================
  // 3. FONDO ANIMADO MODERNO (AURORA FLUIDA + MALLA DE CONSTELACIONES)
  // ==========================================================================
  var canvas = document.getElementById('nebula-canvas');
  if (canvas && !prefersReducedMotion) {
    var ctx = canvas.getContext('2d');
    var dpr = isMobile ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5);
    var width = window.innerWidth;
    var height = window.innerHeight;

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    var mouseX = width * 0.5;
    var mouseY = height * 0.4;
    var targetX = mouseX;
    var targetY = mouseY;

    window.addEventListener('mousemove', function(e) {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    // Orbes atmosféricos suaves que fluyen lentamente
    var orbs = [
      { x: 0.22, y: 0.25, r: 420, color: 'rgba(56, 189, 248, 0.055)', speed: 0.00045, phase: 0 },
      { x: 0.78, y: 0.35, r: 460, color: 'rgba(245, 158, 11, 0.05)',  speed: 0.00038, phase: 2.1 },
      { x: 0.50, y: 0.78, r: 440, color: 'rgba(99, 102, 241, 0.055)', speed: 0.00032, phase: 4.2 }
    ];

    // Nodos geométricos sutiles
    var NODE_COUNT = isMobile ? 24 : 52;
    var nodes = [];
    for (var i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.35 + 0.14
      });
    }

    var t = 0;
    function renderBackground() {
      t += 1;
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // 1. Aurora atmosférica fluida
      for (var o = 0; o < orbs.length; o++) {
        var orb = orbs[o];
        var ox = width * orb.x + Math.sin(t * orb.speed + orb.phase) * 90;
        var oy = height * orb.y + Math.cos(t * orb.speed * 0.8 + orb.phase) * 70;
        var grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(9, 11, 15, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Halo interactivo sutil alrededor del cursor
      if (!isMobile) {
        var cGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 280);
        cGrad.addColorStop(0, 'rgba(245, 158, 11, 0.045)');
        cGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.025)');
        cGrad.addColorStop(1, 'rgba(9, 11, 15, 0)');
        ctx.fillStyle = cGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Red de nodos conectados
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = width;
        else if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        else if (n.y > height) n.y = 0;

        // Interacción suave con el cursor
        if (!isMobile) {
          var mdx = mouseX - n.x;
          var mdy = mouseY - n.y;
          var mdist = Math.hypot(mdx, mdy);
          if (mdist < 160 && mdist > 1) {
            ctx.strokeStyle = 'rgba(245, 158, 11, ' + ((1 - mdist / 160) * 0.14) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(226, 232, 240, ' + n.alpha + ')';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x;
          var dy = n.y - m.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.strokeStyle = 'rgba(148, 163, 184, ' + ((1 - dist / 135) * 0.08) + ')';
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(renderBackground);
    }
    requestAnimationFrame(renderBackground);
  }

  // ==========================================================================
  // 4. TARJETAS INTERACTIVAS CON MOVIMIENTO 3D & REFLEJO AL CURSOR
  // ==========================================================================
  if (!isMobile && !prefersReducedMotion) {
    var interactiveCards = document.querySelectorAll('.service-card, .tile, .project-giant-item, .card');
    interactiveCards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;

        // Spotlight siguiendo el cursor
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');

        // Inclinación 3D fluida
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -4.2;
        var rotateY = ((x - centerX) / centerX) * 4.2;
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-3px)';
      });

      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  // ==========================================================================
  // 5. ANIMACIÓN SUAVE AL HACER SCROLL (INTERSECTION OBSERVER)
  // ==========================================================================
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealTargets = document.querySelectorAll('.service-card, .project-giant-item, section > .tile');
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(function(el) {
      el.classList.add('reveal-item');
      observer.observe(el);
    });
  }

  // ==========================================================================
  // 6. CABECERA STICKY
  // ==========================================================================
  var mainNav = document.querySelector('nav.main-nav');
  if (mainNav) {
    function handleNavScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      mainNav.classList.toggle('is-scrolled', y > 35);
    }
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }
})();
