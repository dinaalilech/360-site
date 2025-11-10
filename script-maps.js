// === LEAFLET.JS (OPENSTREETMAP) INTERACTIVE MAP ===
document.addEventListener('DOMContentLoaded', function() {
  const mapEl = document.getElementById('map');
  if(!mapEl) return;

  // Create and append a single modal element
  const modalHTML = `
    <div class="modal-overlay" id="streetViewModal">
      <div class="modal-container">
        <button class="modal-close" aria-label="Close">&times;</button>
        <div style="position:absolute; inset:0;">
          <iframe
          id="streetViewIframe"
          src="https://www.google.com/maps/embed?pb=!4v1699566900000!6m8!1m7!1sCAoSLEFGMVFpcE5uLVh1N0d3V0V0RFFjY051bVd0OHpNTGZ6Z3VjT3dKdWU1b1M.!2m2!1d35.789116!2d-5.816656!3f150!4f10!5f0.7820865974627469"
          loading="lazy"
          allowfullscreen
          referrerpolicy="no-referrer-when-downgrade"
          style="border:0; width:100%; height:100%; border-radius:16px;">
        </iframe>
        </div>
        <a id="openExtern" target="_blank" rel="noopener" style="position:absolute;right:22px;top:20px;background:rgba(0,0,0,.6);color:#fff;padding:8px 12px;border-radius:8px;text-decoration:none;z-index:1002;display:none">Open in Google Maps</a>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const modal = document.getElementById('streetViewModal');
  const iframe = document.getElementById('streetViewIframe');
  const closeBtn = modal.querySelector('.modal-close');

  const DEFAULT_IFRAME_SRC = "https://www.google.com/maps/embed?pb=!4v1699566900000!6m8!1m7!1sCAoSLEFGMVFpcE5uLVh1N0d3V0V0RFFjY051bVd0OHpNTGZ6Z3VjT3dKdWU1b1M.!2m2!1d35.789116!2d-5.816656!3f150!4f10!5f0.7820865974627469";

  const openModal = (src) => {
    try {
      const newSrc = src || DEFAULT_IFRAME_SRC;
      // assign src to force reload when opening
      iframe.src = newSrc;
      console.log('[Map360] Opening Street View modal, iframe src:', newSrc);
      modal.classList.add('active');
    } catch (err) {
      console.error('[Map360] Failed to open modal', err);
    }
  };
  const closeModal = () => modal.classList.remove('active');

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  // Reveal animation when section enters viewport
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ mapEl.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:.25});
  io.observe(mapEl);

  const center = [35.7595, -5.83395];
  const map = L.map(mapEl).setView(center, 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const POIS = [
    { title: 'Cap Spartel', lat: 35.7766, lng: -5.9368, desc: 'Phare et falaises du nord-ouest.' },
    { title: 'Grottes d\'Hercule', lat: 35.7587, lng: -5.9391, desc: 'Grotte mythique ouverte sur la mer.' },
    { title: 'Kasbah Museum', lat: 35.7908, lng: -5.8123, desc: 'Forteresse historique surplombant la Méditerranée.' },
    { title: 'Stade Ibn Battouta', lat: 35.7107, lng: -5.9044, desc: 'Grand stade moderne de Tanger.' },
    { title: 'Aéroport Ibn Battouta', lat: 35.7265, lng: -5.9161, desc: 'Aéroport international de Tanger.' },
  ];

  POIS.forEach(poi => {
    const marker = L.marker([poi.lat, poi.lng]).addTo(map);
    const popupContent = document.createElement('div');
    popupContent.style.maxWidth = '240px';
    popupContent.innerHTML = `
      <div>
        <h4 style="color:#1E5F8D;margin:0;font-weight:700">${poi.title}</h4>
        <p style="margin:6px 0 10px">${poi.desc||''}</p>
        <button type="button" class="open-360" data-lat="${poi.lat}" data-lng="${poi.lng}" style="background:#00B3B3;color:#fff;border:0;padding:6px 10px;border-radius:8px;cursor:pointer;font-family:inherit">Voir en 360°</button>
      </div>
    `;
    marker.bindPopup(popupContent);
  });

  // Delegate click from document to open modal when popup button is clicked
  const openExternLink = document.getElementById('openExtern');
  document.addEventListener('click', function (e) {
    if (e.target && e.target.matches('.open-360')) {
      const lat = e.target.dataset.lat;
      const lng = e.target.dataset.lng;
      // Build a Google Maps pano link as fallback
      const externUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`;
      if (openExternLink) {
        openExternLink.href = externUrl;
        openExternLink.style.display = 'inline-block';
      }
      openModal();
    }
  });
});
