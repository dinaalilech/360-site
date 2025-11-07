// Parallax hero background
const heroBg = document.querySelector('[data-parallax]');
window.addEventListener('scroll', () => {
  const y = window.scrollY * 0.25;
  if(heroBg) heroBg.style.transform = `translateY(${y}px)`;
});

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, {threshold: 0.18});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Hover tilt for featured image
const tilt = document.querySelector('.tilt');
if(tilt){
  const img = tilt.querySelector('img');
  const onMove = (e)=>{
    const rect = tilt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (y - 0.5) * -6;
    const ry = (x - 0.5) * 10;
    tilt.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    img.style.transform = 'scale(1.05)';
  };
  const reset = ()=>{
    tilt.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
    img.style.transform = 'scale(1)';
  };
  tilt.addEventListener('mousemove', onMove);
  tilt.addEventListener('mouseleave', reset);
}

// Fake open 360 panel (demo only)
document.getElementById('openPano')?.addEventListener('click', ()=>{
  alert('Demo: ici tu ouvriras le panneau Street View 360° ou tu navigueras vers la page Explorer 360°.');
});

// === Google Maps in Feature Section (animated) ===
(function(){
  const mapEl = document.getElementById('map');
  if(!mapEl) return;

  window.__initFeatureMap = function initMap(){
    const center = { lat: 35.7595, lng: -5.83395 };
    const map = new google.maps.Map(mapEl, {
      center, zoom: 12, mapTypeId: 'hybrid', streetViewControl: false
    });

    const sv = new google.maps.StreetViewService();
    const panoEl = document.getElementById('pano');
    const pano = new google.maps.StreetViewPanorama(panoEl, { pov:{heading:0,pitch:0}, visible:false });
    map.setStreetView(pano);

    const POIS = [
      { t:'Cap Spartel', d:'Phare et falaises du nord-ouest.', p:{lat:35.7766,lng:-5.9368}, s:true },
      { t:'Grottes d’Hercule', d:'Grotte mythique ouverte sur la mer.', p:{lat:35.7587,lng:-5.9391}, s:true },
      { t:'Musée de la Kasbah', d:'Forteresse historique surplombant la Méditerranée.', p:{lat:35.7908,lng:-5.8123}, s:true },
      { t:'Stade Ibn Battouta', d:'Grand stade moderne de Tanger.', p:{lat:35.7107,lng:-5.9044}, s:false },
      { t:'Aéroport Ibn Battouta', d:'Aéroport international de Tanger.', p:{lat:35.7265,lng:-5.9161}, s:true },
    ];

    const info = new google.maps.InfoWindow();
    POIS.forEach(p=>{
      const m = new google.maps.Marker({ position:p.p, map, title:p.t });
      m.addListener('click', ()=>{
        info.setContent(`
          <div style="max-width:240px">
            <h4 style="color:#1E5F8D;margin:0">${p.t}</h4>
            <p style="margin:6px 0 8px">${p.d}</p>
            ${p.s ? `<button id="go360" style="background:#00B3B3;color:#fff;border:0;padding:6px 10px;border-radius:8px;cursor:pointer">Voir en 360°</button>`
                  : `<small style="color:#6B7280">360° indisponible</small>`}
          </div>
        `);
        info.open({ anchor:m, map });
        google.maps.event.addListenerOnce(info, 'domready', ()=>{
          const b = document.getElementById('go360');
          if(b){
            b.addEventListener('click', ()=>{
              sv.getPanorama({location:p.p, radius:75}, (data,status)=>{
                if(status==='OK'){
                  pano.setPano(data.location.pano);
                  pano.setVisible(true);
                  panoEl.classList.add('pano-visible');
                }else{
                  alert('Aucune vue 360° proche.');
                }
              });
            });
          }
        });
      });
    });

    // Close button for Street View
    document.getElementById('closePano')?.addEventListener('click', ()=>{
      pano.setVisible(false);
      panoEl.classList.remove('pano-visible');
    });
  };

  // Lazy-load Google Maps API when section is near viewport
  const loadMaps = () => {
    if (window.__mapsLoaded) return;
    window.__mapsLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://maps.googleapis.com/maps/api/js?key=TA_CLE_API&callback=__initFeatureMap';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  };

  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        document.getElementById('mapWrap')?.classList.add('map-zoom-in');
        loadMaps();
        obs.disconnect();
      }
    });
  }, { rootMargin: '200px 0px' });
  const card = document.getElementById('feature-map-card');
  if(card) obs.observe(card);
})();
