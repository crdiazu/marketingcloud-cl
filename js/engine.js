// MarketingCloud Chile - Executive Runtime
// Live Santiago Timecode (UTC-3), Chilean Indicators (USD / UF), Sticky Navigation

(function() {
  'use strict';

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
