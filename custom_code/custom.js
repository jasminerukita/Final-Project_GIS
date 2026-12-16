(function () {
  function initUI() {
    if (document.querySelector('.webgis-title-badge')) return;

    // 1. Floating Glassmorphism Title & Identity Badge
    var badge = document.createElement('div');
    badge.className = 'webgis-title-badge';
    badge.innerHTML =
      '<div class="webgis-title-main">WebGIS Kerawanan Tanah Longsor &amp; Keterpaparan Fisik — Kab. Banjarnegara (UTM 49S)</div>' +
      '<div class="webgis-title-sub">Jasmine Agniezka Maheswari Rukita (25/574115/PTK/17073) &bull; Magister Teknik Geomatika FT UGM</div>';
    document.body.appendChild(badge);

    // 2. Bottom-Left Action Dock (Beranda + Plotly + User Guide + Reset View)
    var dock = document.createElement('div');
    dock.className = 'webgis-action-dock';

    var btnHome = document.createElement('a');
    btnHome.className = 'guide-fab-btn';
    btnHome.href = 'index.html';
    btnHome.style.textDecoration = 'none';
    btnHome.innerHTML = '&#127968; Beranda';

    var btnPlotly = document.createElement('button');
    btnPlotly.className = 'plotly-fab-btn';
    btnPlotly.type = 'button';
    btnPlotly.innerHTML = '<span>&#128202;</span><span>Dashboard Statistik Plotly</span>';

    var btnGuide = document.createElement('button');
    btnGuide.className = 'guide-fab-btn';
    btnGuide.type = 'button';
    btnGuide.innerHTML = '&#10067; Panduan Peta';

    var btnReset = document.createElement('button');
    btnReset.className = 'guide-fab-btn';
    btnReset.type = 'button';
    btnReset.innerHTML = '&#127919; Reset Zoom';

    dock.appendChild(btnHome);
    dock.appendChild(btnPlotly);
    dock.appendChild(btnGuide);
    dock.appendChild(btnReset);
    document.body.appendChild(dock);

    // 3. Interactive User Guide Card (only real active features!)
    var guideCard = document.createElement('div');
    guideCard.className = 'guide-card';
    guideCard.innerHTML =
      '<div class="guide-card-header">' +
        '<span>Panduan Interaktif WebGIS</span>' +
        '<button type="button" class="guide-card-close" id="closeGuideCard">&times;</button>' +
      '</div>' +
      '<div class="guide-item">&#128433;&#65039; <b>Klik Kecamatan / Jalan / Permukiman:</b> Menampilkan popup informasi detail (Ranking, Prioritas, Luas <i>ha</i>, Panjang <i>km</i>).</div>' +
      '<div class="guide-item">&#128207; <b>Ukur Jarak &amp; Luas (Kiri Atas):</b> Klik ikon penggaris untuk mengukur jarak atau luas area langsung di atas peta.</div>' +
      '<div class="guide-item">&#128194; <b>Kontrol Layer &amp; Legenda (Kanan Atas):</b> Centang/matikan layer tematik dan citra satelit sesuai kebutuhan analisis.</div>' +
      '<div class="guide-item">&#128202; <b>Dashboard Plotly:</b> Klik tombol biru untuk membuka grafik interaktif keterpaparan per kecamatan.</div>' +
      '<div class="guide-item">&#127919; <b>Reset Zoom:</b> Mengembalikan tampilan peta ke seluruh wilayah Kabupaten Banjarnegara.</div>';
    document.body.appendChild(guideCard);

    btnGuide.addEventListener('click', function () {
      guideCard.classList.toggle('open');
    });
    document.getElementById('closeGuideCard').addEventListener('click', function () {
      guideCard.classList.remove('open');
    });

    btnReset.addEventListener('click', function () {
      if (typeof setBounds === 'function') {
        setBounds();
      } else if (typeof map !== 'undefined') {
        map.setView([-7.36, 109.68], 11);
      }
    });

    // 4. Interactive Modal containing grafik_plotly_banjarnegara.html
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

    btnPlotly.addEventListener('click', function () {
      backdrop.classList.add('open');
    });

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.id === 'closePlotlyModal') {
        backdrop.classList.remove('open');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
