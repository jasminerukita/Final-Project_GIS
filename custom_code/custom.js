(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // 1. Floating Title Badge
    var badge = document.createElement('div');
    badge.className = 'webgis-title-badge';
    badge.textContent = 'WebGIS Kerawanan Tanah Longsor & Keterpaparan Fisik — Kab. Banjarnegara (UTM 49S)';
    document.body.appendChild(badge);

    // 2. Floating Action Button for Plotly Dashboard
    var btn = document.createElement('button');
    btn.className = 'plotly-fab-btn';
    btn.type = 'button';
    btn.innerHTML = '<span>&#128202;</span><span>Dashboard Statistik Plotly</span>';
    document.body.appendChild(btn);

    // 3. Interactive Modal containing grafik_plotly_banjarnegara.html
    var backdrop = document.createElement('div');
    backdrop.className = 'plotly-modal-backdrop';
    backdrop.innerHTML =
      '<div class="plotly-modal-box">' +
        '<div class="plotly-modal-header">' +
          '<span>Dashboard Statistik Keterpaparan Tanah Longsor — Kabupaten Banjarnegara</span>' +
          '<div class="plotly-modal-actions">' +
            '<a href="grafik_plotly_banjarnegara.html" target="_blank" rel="noopener">&#8599; Buka Tab Penuh</a>' +
            '<button type="button" id="closePlotlyModal">&times; Tutup</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="plotly-modal-iframe" src="grafik_plotly_banjarnegara.html" title="Statistik Plotly Banjarnegara"></iframe>' +
      '</div>';
    document.body.appendChild(backdrop);

    btn.addEventListener('click', function () {
      backdrop.classList.add('open');
    });

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.id === 'closePlotlyModal') {
        backdrop.classList.remove('open');
      }
    });
  });
})();
