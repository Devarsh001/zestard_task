// ----------------------
// Swiper Initialization
// ----------------------
const productsSwiper = new Swiper('.products-slider', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// ----------------------
// AOS Initialization
// ----------------------
AOS.init({
  duration: 800,
  once: true,
  offset: 100,
  easing: 'ease-out-cubic',
});

// ----------------------
// Smooth Scroll
// ----------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ----------------------
// Mobile Menu Toggle
// ----------------------
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const body = document.body;

function toggleMobileMenu() {
  mobileMenu.classList.toggle('active');
  mobileMenuOverlay.classList.toggle('active');
  body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

if (mobileMenuBtn && mobileMenu && mobileMenuOverlay) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  mobileMenuOverlay.addEventListener('click', toggleMobileMenu);
}

// Submenu Toggle
document.querySelectorAll('.mobile-menu-header').forEach(header => {
  header.addEventListener('click', () => {
    const parent = header.parentElement;
    const isActive = parent.classList.contains('active');
    document.querySelectorAll('.mobile-menu-item.active').forEach(item => item.classList.remove('active'));
    if (!isActive) parent.classList.add('active');
  });
});

// Close Menu on Link Click
document.querySelectorAll('.mobile-submenu a, .mobile-menu-link').forEach(link => {
  link.addEventListener('click', toggleMobileMenu);
});

// ----------------------
// General Slider Handler
// ----------------------
function initSimpleSlider({ sliderSelector, dotsSelector, slideWidthFactor = 0.85, autoSlideDelay = 4000 }) {
  const slider = document.querySelector(sliderSelector);
  const dots = document.querySelectorAll(dotsSelector);

  if (!slider || window.innerWidth > 768) return;

  const slideWidth = slider.clientWidth * slideWidthFactor;
  let index = 0;

  function updateDots(newIndex) {
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[newIndex]) dots[newIndex].classList.add('active');
  }

  slider.addEventListener('scroll', () => {
    const newIndex = Math.round(slider.scrollLeft / slideWidth);
    if (newIndex !== index) {
      index = newIndex;
      updateDots(index);
    }
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      slider.scrollTo({ left: i * slideWidth, behavior: 'smooth' });
      updateDots(i);
    });
  });

  setInterval(() => {
    index = (index + 1) % dots.length;
    slider.scrollTo({ left: index * slideWidth, behavior: 'smooth' });
    updateDots(index);
  }, autoSlideDelay);
}

// ----------------------
// Initialize All Sliders
// ----------------------
document.addEventListener('DOMContentLoaded', () => {
  initSimpleSlider({
    sliderSelector: '.features-slider',
    dotsSelector: '.feature-dots .dot',
    slideWidthFactor: 0.85,
    autoSlideDelay: 4000,
  });

  initSimpleSlider({
    sliderSelector: '.collections-slider',
    dotsSelector: '.slider-dots .dot',
    slideWidthFactor: 0.8,
    autoSlideDelay: 3000,
  });

  initSimpleSlider({
    sliderSelector: '.greenery-slider',
    dotsSelector: '.greenery-dots .dot',
    slideWidthFactor: 0.85,
    autoSlideDelay: 4000,
  });
});

// ----------------------
// Product Details
// ----------------------
function increaseQuantity() {
  const quantityEl = document.getElementById('quantity');
  quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
}

function decreaseQuantity() {
  const quantityEl = document.getElementById('quantity');
  const quantity = parseInt(quantityEl.textContent);
  if (quantity > 1) quantityEl.textContent = quantity - 1;
}

function changeImage(thumbnail, imageUrl) {
  document.getElementById('mainProductImage').src = imageUrl;
  document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
  thumbnail.classList.add('active');
}

// ----------------------
// Tabs
// ----------------------
function switchTab(event, tabName) {
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(tabName).classList.add('active');
  event.currentTarget.classList.add('active');
}
