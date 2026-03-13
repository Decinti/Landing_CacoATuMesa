const platosSwiper = new Swiper(".platos-swiper", {
  loop: true,
  speed: 700,
  spaceBetween: 20,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    700: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    }
  }
});
