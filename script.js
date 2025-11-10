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

// Google Maps block removed to avoid conflict with Leaflet-based map.
// If you want Google Maps instead of Leaflet, re-enable this block and remove the Leaflet map.
