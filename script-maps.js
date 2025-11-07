// === LEAFLET.JS INTERACTIVE MAP ===
(function(){
  const mapEl = document.getElementById('map');
  if(!mapEl) return;

  // Reveal animation when section enters viewport
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        mapEl.classList.add('in');
        initMap(); // Initialize map only when visible
        io.unobserve(e.target);
      }
    });
  }, {threshold:.25});
  io.observe(mapEl);

  let map;
  const center = [35.7595, -5.83395];

  function initMap(){
    map = L.map(mapEl).setView(center, 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const POIS = [
      { title: 'Cap Spartel', lat: 35.7766, lng: -5.9368, desc: 'Phare et falaises du nord-ouest.' },
      { title: 'Grottes d’Hercule', lat: 35.7587, lng: -5.9391, desc: 'Grotte mythique ouverte sur la mer.' },
      { title: 'Kasbah Museum', lat: 35.7908, lng: -5.8123, desc: 'Forteresse historique surplombant la Méditerranée.' },
      { title: 'Stade Ibn Battouta', lat: 35.7107, lng: -5.9044, desc: 'Grand stade moderne de Tanger.' },
      { title: 'Aéroport Ibn Battouta', lat: 35.7265, lng: -5.9161, desc: 'Aéroport international de Tanger.' },
    ];

    POIS.forEach(poi=>{
      const marker = L.marker([poi.lat, poi.lng]).addTo(map);
      marker.bindPopup(`
        <div style="max-width:240px">
          <h4 style="color:#1E5F8D;margin:0;font-weight:700">${poi.title}</h4>
          <p style="margin:6px 0 0">${poi.desc||''}</p>
        </div>
      `);
    });
  }

  // Since StreetView is removed, hide the pano panel and related buttons
  const panoEl = document.getElementById('pano');
  const openPanoBtn = document.getElementById('openPano');
  if (panoEl) panoEl.style.display = 'none';
  if (openPanoBtn) openPanoBtn.style.display = 'none';

})();
