document.addEventListener("DOMContentLoaded", function () {
  const html = document.documentElement;

  const themeButtons = document.querySelectorAll(".themeToggle");
  const rtlButtons = document.querySelectorAll(".rtlToggle");

  /* Load saved settings */
  const savedTheme = localStorage.getItem("theme");
  const savedDir = localStorage.getItem("direction");

  if (savedTheme === "dark") {
    html.setAttribute("data-theme", "dark");
    themeButtons.forEach(btn => btn.textContent = "☀️");
  }

  if (savedDir === "rtl") {
    html.setAttribute("dir", "rtl");
  }

  /* Theme toggle */
  themeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const isDark = html.getAttribute("data-theme") === "dark";

      if (isDark) {
        html.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeButtons.forEach(b => b.textContent = "🌙");
      } else {
        html.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeButtons.forEach(b => b.textContent = "☀️");
      }
    });
  });

 function applySetBg() {
  document.querySelectorAll(".set-bg").forEach(el => {
    const bg = el.getAttribute("data-setbg");
    el.style.backgroundImage = `url(${bg})`;
  });
}

/* ================= HERO SLIDER INIT ================= */
/* ================================
   SET BACKGROUND IMAGE
================================ */
function applySetBg() {
  document.querySelectorAll(".set-bg").forEach(el => {
    const bg = el.getAttribute("data-setbg");
    if (bg) {
      el.style.backgroundImage = `url(${bg})`;
    }
  });
}

/* ================================
   HERO SLIDER
================================ */
function initHeroSlider(isRTL) {
  $('.hero__slider').owlCarousel({
    items: 1,
    loop: true,
    autoplay: true,
    smartSpeed: 1500,
    rtl: isRTL,
    dots: true,
    nav: false
  });

  applySetBg(); // IMPORTANT
}

/* ================================
   BLOG SLIDER
================================ */
function initLatestSlider(isRTL) {
  $('.latest__slider').owlCarousel({
    loop: true,
    margin: 30,
    autoplay: true,
    smartSpeed: 1000,
    rtl: isRTL,
    dots: true,
    nav: false,
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      992: { items: 3 }
    }
  });
}
function initTestimonialSlider(isRTL) {
  $('.testimonial__slider').owlCarousel({
    loop: true,
    margin: 30,
    autoplay: true,
    smartSpeed: 1000,
    rtl: isRTL,
    dots: true,
    nav: false,
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      992: { items: 3 }
    }
  });
}
/* ================================
   DOCUMENT READY
================================ */
$(document).ready(function () {

  const html = document.documentElement;
  const rtlButtons = document.querySelectorAll(".rtlToggle");

  /* Restore direction */
  const dir = localStorage.getItem("direction") || "ltr";
  html.setAttribute("dir", dir);
  const isRTL = dir === "rtl";

  /* Init sliders */
  initHeroSlider(isRTL);
  initLatestSlider(isRTL);
  initTestimonialSlider(isRTL);

  /* RTL Toggle */
  rtlButtons.forEach(btn => {
    btn.addEventListener("click", () => {

      const currentlyRTL = html.getAttribute("dir") === "rtl";

      /* Destroy sliders */
      $('.hero__slider').trigger('destroy.owl.carousel');
      $('.latest__slider').trigger('destroy.owl.carousel');
      $('.testimonial__slider').trigger('destroy.owl.carousel');

      $('.hero__slider, .latest__slider, .testimonial__slider')
        .removeClass('owl-loaded owl-hidden');

      if (currentlyRTL) {
        html.setAttribute("dir", "ltr");
        localStorage.setItem("direction", "ltr");
        initHeroSlider(false);
        initLatestSlider(false);
        initTestimonialSlider(false);
      } else {
        html.setAttribute("dir", "rtl");
        localStorage.setItem("direction", "rtl");
        initHeroSlider(true);
        initLatestSlider(true);
        initTestimonialSlider(true);
      }
    });
  });

});

})

  window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
      header.classList.add("sticky-active");
    } else {
      header.classList.remove("sticky-active");
    }
  });

