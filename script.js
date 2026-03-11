const pre = document.querySelector(".preloader");
const hdr = document.querySelector(".header");
const topBtn = document.getElementById("top-btn");

const ttl = document.querySelector(".hero__content h1");
const txt = document.querySelector(".hero__content p");
const cta = document.querySelector(".hero__content .btn");
const pic = document.querySelector(".hero__image");

window.addEventListener("load", () => {
  setTimeout(() => {
    pre.style.transition = "opacity 0.3s";
    pre.style.opacity = "0";

    setTimeout(() => {
      pre.style.display = "none";

      ttl.style.animation = "fadeInLeft 0.5s ease forwards";
      txt.style.animation = "fadeInLeft 0.5s ease 0.3s forwards";
      cta.style.animation = "fadeInLeft 0.5s ease 0.6s forwards";
      pic.style.animation = "fadeInRight 0.5s ease forwards";
    }, 400);
  }, 1000);
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 440) {
    hdr.classList.add("fixed-bar");
  } else {
    hdr.classList.remove("fixed-bar");
  }
});

function fadeScroll(wrap, items, dur, gap) {
  const box = document.querySelector(wrap);
  const els = document.querySelectorAll(items);

  if (!box) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        els.forEach((el, i) => {
          el.style.animation = `fadeInUp ${dur}s ease ${i * gap}s forwards`;
        });
        obs.unobserve(box);
      }
    });
  });

  obs.observe(box);
}

fadeScroll(".offers", ".offers__item", 1.5, 0.4);
fadeScroll(".services", ".services__item", 1.2, 0.2);

const track = document.querySelector(".testimonials__container div");
const cards = document.querySelectorAll(".testimonials__card");
const rBtn = document.querySelector(".btn__right");
const lBtn = document.querySelector(".btn__left");
const dots = document.querySelectorAll(".slider-number");

const w = cards[0].clientWidth;
let idx = 1;

const cloneFirst = cards[0].cloneNode(true);
const cloneLast = cards[cards.length - 1].cloneNode(true);

track.appendChild(cloneFirst);
track.insertBefore(cloneLast, cards[0]);

track.style.transform = `translateX(${-w * idx}px)`;

function syncDots() {
  dots.forEach((d) => d.classList.remove("active"));

  let cur = idx - 1;
  if (cur < 0) cur = cards.length - 1;
  if (cur >= cards.length) cur = 0;

  dots[cur].classList.add("active");
}

function move() {
  track.style.transition = "transform 0.5s ease";
  track.style.transform = `translateX(${-w * idx}px)`;
  syncDots();
}

rBtn.addEventListener("click", () => {
  if (idx >= cards.length + 1) return;
  idx++;
  move();
});

lBtn.addEventListener("click", () => {
  if (idx <= 0) return;
  idx--;
  move();
});

track.addEventListener("transitionend", () => {
  const all = document.querySelectorAll(".testimonials__card");

  if (all[idx] === cloneFirst) {
    track.style.transition = "none";
    idx = 1;
    track.style.transform = `translateX(${-w * idx}px)`;
  }

  if (all[idx].isEqualNode(cloneLast)) {
    track.style.transition = "none";
    idx = cards.length;
    track.style.transform = `translateX(${-w * idx}px)`;
  }

  syncDots();
});

setInterval(() => rBtn.click(), 3000);

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
});