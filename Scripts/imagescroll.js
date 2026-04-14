const swiper = new Swiper('.swiper-container', {
    loop: true,
    speed: 1300,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    spaceBetween: 0,
    allowTouchMove: true,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    on: {
      slideChangeTransitionEnd: () => updateHeroText()
    }
  });

  function updateHeroText() {
    document.querySelectorAll('.hero-text').forEach(el => el.classList.remove('active'));
    const activeSlide = document.querySelector('.swiper-slide-active .hero-text');
    if (activeSlide) {
      setTimeout(() => {
        activeSlide.classList.add('active');
      }, 700);
    }
  }

  window.addEventListener('load', updateHeroText);