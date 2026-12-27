/**
 * ÖZ MURAT ALÜMİNYUM — Çoklu Site Navigasyon & Footer Bileşeni
 * Sade mimari görünümle 4 portal arasında geçiş sağlar.
 */

export const CONTACT_LINES = [
  { name: 'Yusuf Mert Mandıra', display: '0539 922 20 03', e164: '+905399222003', wa: '905399222003' },
  { name: 'Murat Mandıra', display: '0543 434 44 19', e164: '+905434344419', wa: '905434344419' },
  { name: 'Ahmet Akman', display: '0507 169 41 16', e164: '+905071694116', wa: '905071694116' }
];

export function mountSiteChrome({ activeSite = 'home', basePath = './' } = {}) {
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');

  const navItems = [
    { id: 'home', label: 'Ana Vitrin', href: `${basePath}index.html` },
    { id: 'catalog', label: 'Ürün Kataloğu', href: `${basePath}urunler/index.html` },
    { id: 'studio', label: '3D İnceleme Stüdyosu', href: `${basePath}3d-studyo/index.html` },
    { id: 'quote', label: 'Keşif & Teklif', href: `${basePath}teklif/index.html` }
  ];

  if (headerEl) {
    headerEl.className = 'site-header';
    headerEl.innerHTML = `
      <div style="background:var(--bg-page); border-bottom:1px solid var(--border-light); font-size:0.76rem; color:var(--ink-600);">
        <div class="container" style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-top:6px; padding-bottom:6px; flex-wrap:wrap;">
          <span style="font-weight:600; color:var(--ink-800); white-space:nowrap;">İmalattan Halka • Kendi Atölyemizden</span>
          <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
            ${CONTACT_LINES.map(
              (c) => `
              <span style="display:inline-flex; align-items:center; gap:5px;">
                <strong style="color:var(--ink-900);">${c.name}:</strong>
                <a href="tel:${c.e164}" style="color:var(--accent-primary); font-weight:600;">${c.display}</a>
                <a href="https://wa.me/${c.wa}" target="_blank" rel="noopener" style="color:var(--ink-600); text-decoration:underline;" title="${c.name} WhatsApp">WhatsApp</a>
              </span>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="container header-inner">
        <a href="${basePath}index.html" class="brand-logo" aria-label="Öz Murat Alüminyum Ana Sayfa">
          <div class="brand-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <line x1="12" y1="3" x2="12" y2="21"/>
            </svg>
          </div>
          <div class="brand-text">
            ÖZ MURAT ALÜMİNYUM
            <span>İMALATTAN HALKA • PVC, ALÜMİNYUM &amp; ÇELİK</span>
          </div>
        </a>

        <nav class="site-switcher" id="site-switcher" aria-label="Site Navigasyonu">
          ${navItems
            .map(
              (item) => `
            <a href="${item.href}" class="nav-pill ${activeSite === item.id ? 'active' : ''}">
              ${item.label}
            </a>`
            )
            .join('')}
        </nav>

        <div class="header-actions">
          <a href="${basePath}3d-studyo/index.html" class="btn btn-accent btn-sm">
            3D Stüdyo ↗
          </a>
          <button class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Menüyü Aç">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const switcher = document.getElementById('site-switcher');
    if (toggleBtn && switcher) {
      toggleBtn.addEventListener('click', () => {
        switcher.classList.toggle('open');
      });
    }
  }

  if (footerEl) {
    footerEl.className = 'site-footer';
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="brand-logo" style="color: #fff; margin-bottom: 12px;">
              <div class="brand-mark" style="background:#2A3441;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <line x1="12" y1="3" x2="12" y2="21"/>
                </svg>
              </div>
              <div class="brand-text">
                ÖZ MURAT ALÜMİNYUM
                <span style="color:#9CA3AF;">İMALATTAN HALKA • ÖZEL ÜRETİM</span>
              </div>
            </div>
            <p style="font-size: 0.86rem; color: #9CA3AF; max-width: 310px;">
              Aracı olmadan kendi atölyemizde Alüminyum Kapı &amp; Pencere İmalatı, PVC Pencere, Cam Balkon, Çelik Kapı ve Duşakabin üretimi yapıyoruz. İmalatımızda Pimapen, Akpa ve ASAŞ orijinal profillerini kullanıyoruz.
            </p>
          </div>

          <div class="footer-col">
            <h4>Hizmetlerimiz</h4>
            <ul class="footer-links">
              <li><a href="${basePath}urunler/index.html">Alüminyum Kapı &amp; Pencere İmalatı</a></li>
              <li><a href="${basePath}urunler/index.html">PVC Pencere Sistemleri</a></li>
              <li><a href="${basePath}urunler/index.html">Cam Balkon Sistemleri</a></li>
              <li><a href="${basePath}urunler/index.html">Çelik Kapı &amp; Doğrama</a></li>
              <li><a href="${basePath}urunler/index.html">Duşakabin Sistemleri</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>3D Hızlı İnceleme</h4>
            <ul class="footer-links">
              <li><a href="${basePath}3d-studyo/index.html?urun=aluminyum-kapi-pencere">Alüminyum Kapı &amp; Pencere 3D</a></li>
              <li><a href="${basePath}3d-studyo/index.html?urun=ozmurat-82-md">PVC Pencere 3D</a></li>
              <li><a href="${basePath}3d-studyo/index.html?urun=cam-balkon-katlanir">Cam Balkon 3D</a></li>
              <li><a href="${basePath}3d-studyo/index.html?urun=celik-kapi-monoblok">Çelik Kapı 3D</a></li>
              <li><a href="${basePath}3d-studyo/index.html?urun=dusakabin-temperli">Duşakabin 3D</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>İletişim &amp; WhatsApp</h4>
            <ul class="footer-links" style="color: #9CA3AF;">
              ${CONTACT_LINES.map(
                (c) => `
                <li>
                  <strong style="color:#fff;">${c.name}:</strong><br/>
                  <a href="tel:${c.e164}" style="color:#E5E7EB;">${c.display} (Ara)</a> ·
                  <a href="https://wa.me/${c.wa}" target="_blank" rel="noopener" style="color:#93C5FD;">WhatsApp</a>
                </li>`
              ).join('')}
              <li>E-posta: proje@ozmurataluminyum.com</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Öz Murat Alüminyum • İmalattan Halka PVC, Alüminyum &amp; Çelik Sistemleri.</span>
          <span>Kendi Atölyemizden Üretim • Pimapen, Akpa &amp; ASAŞ Orijinal Profilleri</span>
        </div>
      </div>
    `;
  }
}
