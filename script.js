/* ==========================================================================
   SLATEFORGE — Site Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- STICKY NAVIGATION ---------- */
  const siteHeader = document.getElementById('siteHeader');

  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('is-scrolled');
    } else {
      siteHeader.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  /* ---------- MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');

      navMenu.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  /* ---------- FADE-UP SCROLL ANIMATIONS ---------- */
  const fadeEls = document.querySelectorAll('.fade-up');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => fadeObserver.observe(el));

  /* ---------- SKILLS PROGRESS BARS ---------- */
  const progressBars = document.querySelectorAll('.progress-bar__fill');

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute('data-width');
        fill.style.width = width + '%';
        progressObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  progressBars.forEach(bar => progressObserver.observe(bar));

  /* ---------- BACK TO TOP BUTTON ---------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.classList.add('is-visible');
    } else {
      backToTop.classList.remove('is-visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- HERO "WATCH HOW IT WORKS" BUTTON ---------- */
  const playBtn = document.getElementById('playBtn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- HERO SIDE ARROWS (cycle featured background images) ---------- */
  const heroImages = [
    'https://images.unsplash.com/photo-1635424824800-692767998d07?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1633759593085-1eaeb724fc88?auto=format&fit=crop&w=1600&q=80'
  ];
  let heroIndex = 0;
  const heroSection = document.querySelector('.hero');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');

  const setHeroImage = (index) => {
    heroSection.style.backgroundImage = `url('${heroImages[index]}')`;
  };

  if (heroPrev && heroNext) {
    heroNext.addEventListener('click', () => {
      heroIndex = (heroIndex + 1) % heroImages.length;
      setHeroImage(heroIndex);
    });
    heroPrev.addEventListener('click', () => {
      heroIndex = (heroIndex - 1 + heroImages.length) % heroImages.length;
      setHeroImage(heroIndex);
    });
  }

  /* ---------- PROJECT SLIDER ---------- */
  const projectSlides = [
    {
      side1: 'https://images.unsplash.com/photo-1489514354504-1653aa90e34e?auto=format&fit=crop&w=500&q=80',
      main: 'https://images.unsplash.com/photo-1654848232800-20fbc9cdbc10?auto=format&fit=crop&w=1000&q=80',
      side2: 'https://images.unsplash.com/photo-1718366323886-2e8561a9f69f?auto=format&fit=crop&w=500&q=80',
      title: 'Maple Ridge Residence',
      desc: 'Full asphalt shingle replacement & storm-proofing upgrade.'
    },
    {
      side1: 'https://images.unsplash.com/photo-1718366323886-2e8561a9f69f?auto=format&fit=crop&w=500&q=80',
      main: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1000&q=80',
      side2: 'https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?auto=format&fit=crop&w=500&q=80',
      title: 'Harrison Commercial Complex',
      desc: 'Large-scale metal roofing installation completed ahead of schedule.'
    },
    {
      side1: 'https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?auto=format&fit=crop&w=500&q=80',
      main: 'https://images.unsplash.com/photo-1635424824800-692767998d07?auto=format&fit=crop&w=1000&q=80',
      side2: 'https://images.unsplash.com/photo-1489514354504-1653aa90e34e?auto=format&fit=crop&w=500&q=80',
      title: 'Birchwood Family Home',
      desc: 'Emergency storm repair and preventive maintenance package.'
    }
  ];

  let projectIndex = 0;
  const projectTrack = document.getElementById('projectTrack');
  const projectDotsWrap = document.getElementById('projectDots');
  const projPrev = document.getElementById('projPrev');
  const projNext = document.getElementById('projNext');

  const renderProjectSlide = (index) => {
    const slide = projectSlides[index];
    const sideImgs = projectTrack.querySelectorAll('.project-slide--side img');
    const mainImg = projectTrack.querySelector('.project-slide--main img');
    const cardTitle = projectTrack.querySelector('.project-card h3');
    const cardDesc = projectTrack.querySelector('.project-card p');

    sideImgs[0].src = slide.side1;
    mainImg.src = slide.main;
    sideImgs[1].src = slide.side2;
    cardTitle.textContent = slide.title;
    cardDesc.textContent = slide.desc;

    if (projectDotsWrap) {
      projectDotsWrap.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    }
  };

  const buildProjectDots = () => {
    if (!projectDotsWrap) return;
    projectDotsWrap.innerHTML = '';
    projectSlides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot';
      dot.setAttribute('aria-label', `Go to project ${i + 1}`);
      dot.addEventListener('click', () => {
        projectIndex = i;
        renderProjectSlide(projectIndex);
      });
      projectDotsWrap.appendChild(dot);
    });
    renderProjectSlide(projectIndex);
  };

  if (projectTrack) {
    buildProjectDots();

    projNext.addEventListener('click', () => {
      projectIndex = (projectIndex + 1) % projectSlides.length;
      renderProjectSlide(projectIndex);
    });

    projPrev.addEventListener('click', () => {
      projectIndex = (projectIndex - 1 + projectSlides.length) % projectSlides.length;
      renderProjectSlide(projectIndex);
    });
  }

  /* ---------- TEAM SLIDER ARROWS (scroll grid on mobile / cycle highlight) ---------- */
  const teamGrid = document.querySelector('.team__grid');
  const teamPrev = document.getElementById('teamPrev');
  const teamNext = document.getElementById('teamNext');

  const scrollTeam = (direction) => {
    if (!teamGrid) return;
    const cardWidth = teamGrid.querySelector('.team-card')?.offsetWidth || 280;
    teamGrid.scrollBy({ left: direction * (cardWidth + 28), behavior: 'smooth' });
  };

  if (teamPrev && teamNext) {
    teamPrev.addEventListener('click', () => scrollTeam(-1));
    teamNext.addEventListener('click', () => scrollTeam(1));
  }

  /* ---------- TESTIMONIAL DOTS ---------- */
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDotsWrap = document.getElementById('testimonialDots');

  if (testimonialDotsWrap && testimonialCards.length) {
    testimonialCards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => {
        testimonialCards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        testimonialDotsWrap.querySelectorAll('.dot').forEach((d, di) => d.classList.toggle('active', di === i));
      });
      testimonialDotsWrap.appendChild(dot);
    });
  }

});
