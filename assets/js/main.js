(function(){
  const burger = document.getElementById('burger');
  const navlinks = document.getElementById('navlinks');
  if(burger){
    burger.addEventListener('click', () => {
      const open = navlinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    navlinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navlinks.classList.remove('open');
      burger.setAttribute('aria-expanded', false);
    }));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ revealEls.forEach(el => el.classList.add('in')); }
  else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.12});
  revealEls.forEach(el => io.observe(el));
  }

  const form = document.getElementById('devisForm');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Demande envoyée ✓';
      btn.style.opacity = '0.7';
      setTimeout(() => { btn.textContent = original; btn.style.opacity = '1'; form.reset(); }, 2400);
    });
  }

  // Gallery filter + lightbox (galerie.html only)
  const filterBtns = document.querySelectorAll('.gallery-filter button');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
  const lightbox = document.getElementById('lightbox');
  if(lightbox){
    const lbImg = document.getElementById('lightbox-img');
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lbImg.src = img.dataset.full || img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('open');
      });
    });
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox || e.target.closest('.lightbox-close')) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') lightbox.classList.remove('open'); });
  }
})();
