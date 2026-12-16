(function () {
  function initUI() {
    if (document.querySelector('.webgis-title-badge')) return;

    // 1. Clean Academic Header Badge
    var badge = document.createElement('div');
    badge.className = 'webgis-title-badge';
    badge.innerHTML =
      '<div class="webgis-title-main">WebGIS Kerawanan Tanah Longsor &amp; Keterpaparan — Kab. Banjarnegara</div>' +
      '<div class="webgis-title-sub">Jasmine Agniezka Maheswari Rukita (25/574115/PTK/17073) &middot; Magister Teknik Geomatika FT UGM</div>';
    document.body.appendChild(badge);

    // 2. Bottom-Left Toolbar
    var dock = document.createElement('div');
    dock.className = 'webgis-action-dock';

    var btnHome = document.createElement('a');
    btnHome.className = 'guide-fab-btn';
    btnHome.href = 'index.html';
    btnHome.style.textDecoration = 'none';
    btnHome.textContent = 'Beranda';

    var kecSelect = document.createElement('select');
    kecSelect.className = 'kec-search-select';
    kecSelect.innerHTML = '<option value="">Cari Kecamatan...</option>';

    var kecMap = {};
    if (typeof layer_Prioritas_Kecamatan_Banjarnegara_1 !== 'undefined') {
      var names = [];
      layer_Prioritas_Kecamatan_Banjarnegara_1.eachLayer(function (lyr) {
        if (lyr.feature && lyr.feature.properties && lyr.feature.properties.Kecamatan) {
          var nm = lyr.feature.properties.Kecamatan;
          if (!kecMap[nm]) {
            kecMap[nm] = lyr;
            names.push(nm);
          }
        }
      });
      names.sort().forEach(function (nm) {
        var opt = document.createElement('option');
        opt.value = nm;
        opt.textContent = nm;
        kecSelect.appendChild(opt);
      });
    }

    kecSelect.addEventListener('change', function () {
      var val = kecSelect.value;
      if (val && kecMap[val] && typeof map !== 'undefined') {
        var targetLayer = kecMap[val];
        map.fitBounds(targetLayer.getBounds(), { padding: [45, 45] });
        setTimeout(function () {
          targetLayer.openPopup();
        }, 350);
      }
    });

    var btnPlotly = document.createElement('button');
    btnPlotly.className = 'plotly-fab-btn';
    btnPlotly.type = 'button';
    btnPlotly.textContent = 'Statistik Plotly';

    var btnGuide = document.createElement('button');
    btnGuide.className = 'guide-fab-btn';
    btnGuide.type = 'button';
    btnGuide.textContent = 'Panduan';

    var btnReset = document.createElement('button');
    btnReset.className = 'guide-fab-btn';
    btnReset.type = 'button';
    btnReset.textContent = 'Reset Zoom';

    dock.appendChild(btnHome);
    dock.appendChild(kecSelect);
    dock.appendChild(btnPlotly);
    dock.appendChild(btnGuide);
    dock.appendChild(btnReset);
    document.body.appendChild(dock);

    // 3. User Guide Card
    var guideCard = document.createElement('div');
    guideCard.className = 'guide-card';
    guideCard.innerHTML =
      '<div class="guide-card-header">' +
        '<span>Panduan Penggunaan Peta</span>' +
        '<button type="button" class="guide-card-close" id="closeGuideCard">&times;</button>' +
      '</div>' +
      '<div class="guide-item"><b>Cari Kecamatan:</b> Pilih nama kecamatan pada menu bawah untuk langsung menuju wilayah tersebut.</div>' +
      '<div class="guide-item"><b>Popup Atribut:</b> Klik poligon kecamatan, jalan, atau titik untuk melihat data Ranking, Luas (ha), dan Panjang (km).</div>' +
      '<div class="guide-item"><b>Ukur Jarak/Luas:</b> Gunakan ikon penggaris di kiri atas peta untuk pengukuran metrik.</div>' +
      '<div class="guide-item"><b>Kontrol Layer:</b> Atur lapisan tematik dan citra satelit melalui panel kanan atas.</div>';
    document.body.appendChild(guideCard);

    btnGuide.addEventListener('click', function () {
      guideCard.classList.toggle('open');
    });
    document.getElementById('closeGuideCard').addEventListener('click', function () {
      guideCard.classList.remove('open');
    });

    btnReset.addEventListener('click', function () {
      kecSelect.value = '';
      if (typeof setBounds === 'function') {
        setBounds();
      } else if (typeof map !== 'undefined') {
        map.setView([-7.36, 109.68], 11);
      }
    });

    // 4. Modal Plotly
    var backdrop = document.createElement('div');
    backdrop.className = 'plotly-modal-backdrop';
    backdrop.innerHTML =
      '<div class="plotly-modal-box">' +
        '<div class="plotly-modal-header">' +
          '<span>Statistik Keterpaparan Tanah Longsor &mdash; Kabupaten Banjarnegara</span>' +
          '<div class="plotly-modal-actions">' +
            '<a href="grafik_plotly_banjarnegara.html" target="_blank" rel="noopener">Buka Tab Penuh</a>' +
            '<button type="button" id="closePlotlyModal">Tutup</button>' +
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
