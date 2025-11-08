// === GOOGLE MAPS INTERACTIVE (with animations & Street View transitions) ===
(function(){
  const wrap = document.querySelector('.feature-card'); // Changed from .feature-map-wrap to match HTML
  const mapEl = document.getElementById('map');
  if(!wrap || !mapEl) return;

  // Reveal animation when section enters viewport
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        mapEl.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold:.25});
  io.observe(mapEl);

  let map, pano, svService, info;
  const center = { lat: 35.7595, lng: -5.83395 };

  window.initMap = function(){
    map = new google.maps.Map(mapEl, {
      center, zoom: 12, mapTypeId: 'hybrid', streetViewControl: false
    });
    svService = new google.maps.StreetViewService();
    pano = new google.maps.StreetViewPanorama(document.getElementById('pano'), { visible: false }); // Use pano element
    info = new google.maps.InfoWindow();

    const POIS = [
      { title: 'Cap Spartel', lat: 35.7766, lng: -5.9368, desc: 'Phare et falaises du nord-ouest.', has360: true },
      { title: 'Grottes d’Hercule', lat: 35.7587, lng: -5.9391, desc: 'Grotte mythique ouverte sur la mer.', has360: true },
      { title: 'Kasbah Museum', lat: 35.7908, lng: -5.8123, desc: 'Forteresse historique surplombant la Méditerranée.', has360: true },
      { title: 'Stade Ibn Battouta', lat: 35.7107, lng: -5.9044, desc: 'Grand stade moderne de Tanger.', has360: false },
      { title: 'Aéroport Ibn Battouta', lat: 35.7265, lng: -5.9161, desc: 'Aéroport international de Tanger.', has360: true },
    ];

    POIS.forEach(poi=>{
      const m = new google.maps.Marker({ position:{lat:poi.lat,lng:poi.lng}, map, title: poi.title });
      m.addListener('click', ()=>{
        info.setContent(`
          <div style="max-width:240px">
            <h4 style="color:#1E5F8D;margin:0;font-weight:700">${poi.title}</h4>
            <p style="margin:6px 0 10px">${poi.desc||''}</p>
            ${poi.has360
              ? `<button class="gm-btn" onclick="__showSV(${poi.lat},${poi.lng})">Voir en 360°</button>`
              : `<small style="color:#6B7280">Pas de vue 360°</small>`}
          </div>`);
        info.open({ anchor: m, map });
      });
    });
  };

  // Styled button inside InfoWindow
  const style = document.createElement('style');
  style.textContent = `.gm-btn{background:#00B3B3;color:#fff;border:0;padding:6px 10px;border-radius:8px;cursor:pointer;font-weight:700}`;
  document.head.appendChild(style);

  window.__showSV = function(lat,lng){
    wrap.classList.add('streetview-active');
    svService.getPanorama({ location:{lat,lng}, radius:75 }, (data,status)=>{
      if(status==='OK'){
        pano.setPano(data.location.pano);
        pano.setPov({ heading:0, pitch:0 });
        pano.setVisible(true);
      }else{
        alert('Aucune vue 360° trouvée à cet endroit.');
        wrap.classList.remove('streetview-active');
      }
    });
  };

  document.getElementById('closePano')?.addEventListener('click', ()=>{
    pano && pano.setVisible(false);
    wrap.classList.remove('streetview-active');
  });

  // Load Google Maps
  const s = document.createElement('script');
  s.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyAq_geAs1NLu4E1BPlhe7lRuCD2Eyqg5us&callback=initMap';
  s.async = true;
  document.head.appendChild(s);
})();
