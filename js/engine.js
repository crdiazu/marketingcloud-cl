// MarketingCloud Studio - Executive Engine 7.0
// 1. Live Santiago Timecode (UTC-3) & Chilean Indicators (USD / UF)
// 2. Smooth Reticle Cursor
// 3. Subtle Ambient Constellation Mesh (Executive Dark Theme)
// 4. Subtle 3D Card Tilt & Sticky Navigation

(function() {
  'use strict';

  var isMobile = (window.innerWidth <= 768) || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  // ==========================================================================
  // 1. TIMECODE EN VIVO - SANTIAGO DE CHILE (UTC-3)
  // ==========================================================================
  function updateSantiagoTimecode() {
    var el = document.getElementById('live-timecode');
    if (!el) return;
    var now = new Date();
    el.textContent = now.toLocaleTimeString('es-CL', {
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
  // 3. CANVAS AMBIENTAL SUTIL & CURSOR RETICULAR
  // ==========================================================================
  var dot = document.getElementById('cursor-dot');
  var ring = document.getElementById('cursor-ring');
  var canvas = document.getElementById('nebula-canvas');
  if (!canvas) return;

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

  var mouseX = width / 2;
  var mouseY = height * 0.45;
  var targetMouseX = mouseX;
  var targetMouseY = mouseY;
  var ringX = mouseX;
  var ringY = mouseY;

  window.addEventListener('mousemove', function(e) {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;
    if (dot) {
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    }
  });

  if (!isMobile && ring) {
    var hoverTargets = document.querySelectorAll('a, button, .service-card, .tile, .project-giant-item');
    hoverTargets.forEach(function(el) {
      el.addEventListener('mouseenter', function() { ring.classList.add('active'); });
      el.addEventListener('mouseleave', function() { ring.classList.remove('active'); });
    });
  }

  // Nodos sutiles de red corporativa (estilo minimalista)
  var NODE_COUNT = isMobile ? 22 : 46;
  var nodes = [];
  for (var i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.3 + 0.6,
      alpha: Math.random() * 0.32 + 0.12
    });
  }

  function loop() {
    mouseX += (targetMouseX - mouseX) * 0.14;
    mouseY += (targetMouseY - mouseY) * 0.14;
    ringX += (targetMouseX - ringX) * 0.18;
    ringY += (targetMouseY - ringY) * 0.18;

    if (ring) {
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
    }

    ctx.clearRect(0, 0, width, height);

    // Resplandor radial muy sutil siguiendo al cursor
    if (!isMobile) {
      var glow = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 260);
      glow.addColorStop(0, 'rgba(56, 189, 248, 0.045)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
    }

    // Actualizar y dibujar nodos + conexiones sutiles
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0) n.x = width;
      else if (n.x > width) n.x = 0;
      if (n.y < 0) n.y = height;
      else if (n.y > height) n.y = 0;

      ctx.fillStyle = 'rgba(203, 213, 225, ' + n.alpha + ')';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();

      for (var j = i + 1; j < nodes.length; j++) {
        var m = nodes[j];
        var dx = n.x - m.x;
        var dy = n.y - m.y;
        var dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.strokeStyle = 'rgba(148, 163, 184, ' + ((1 - dist / 130) * 0.07) + ')';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // ==========================================================================
  // 4. INCLINACIÓN 3D SUTIL EN TARJETAS
  // ==========================================================================
  if (!isMobile) {
    var tiltCards = document.querySelectorAll('.service-card, .tile, .project-giant-item');
    tiltCards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -3;
        var rotateY = ((x - centerX) / centerX) * 3;
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) scale3d(1.01, 1.01, 1.01)';
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  // ==========================================================================
  // 5. CABECERA STICKY
  // ==========================================================================
  var mainNav = document.querySelector('nav.main-nav');
  if (mainNav) {
    var scrollThreshold = 35;
    function handleNavScroll() {
      var currentY = window.pageYOffset || document.documentElement.scrollTop;
      if (currentY > scrollThreshold) {
        mainNav.classList.add('is-scrolled');
      } else {
        mainNav.classList.remove('is-scrolled');
      }
    }
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }
})();
