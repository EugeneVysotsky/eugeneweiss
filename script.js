(() => {
  "use strict";

  /* ---------- mobile nav ---------- */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- lazy-load + autoplay looping videos ---------- */
  const lazyVideos = document.querySelectorAll("video.lazy-video");
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        if (!v.src && v.dataset.src) {
          v.src = v.dataset.src;
          v.load();
        }
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.25 });
  lazyVideos.forEach(v => videoObserver.observe(v));

  /* ---------- portfolio data ---------- */
  const GALLERIES = {
    "3d": {
      title: "3D-анимация",
      items: [
        { type: "video", src: "assets/video/3d-1.mp4", poster: "assets/img/work-3d-poster.jpg",
          caption: "3D-анимация для иконок продукта Icons8" },
        { type: "image", src: "assets/img/work-3d-poster.jpg",
          caption: "Набор 3D-иконок: единый стиль для продукта и партнёрских паков" }
      ]
    },
    "2d": {
      title: "2D-анимация",
      items: [
        { type: "video", src: "assets/video/2d-2.mp4", poster: "assets/img/work-2d-2-poster.jpg",
          caption: "Flat-иллюстрация и анимация для продуктовых сценариев" },
        { type: "video", src: "assets/video/2d-1.mp4", poster: "assets/img/work-2d-1-poster.jpg",
          caption: "Line-art анимация для UI и маркетинговых материалов" }
      ]
    },
    "unit": {
      title: "Авторский проект — UNIT",
      items: [
        { type: "video", src: "assets/video/unit-1.mp4", poster: "assets/img/work-unit-poster.jpg",
          caption: "UNIT — анимационный фильм, отобранный на Dumbo Film Festival" },
        { type: "image", src: "assets/img/unit-1.jpg", caption: "UNIT — кадр фильма" },
        { type: "image", src: "assets/img/unit-2.jpg", caption: "UNIT — кадр фильма" },
        { type: "image", src: "assets/img/unit-3.jpg", caption: "UNIT — кадр фильма" }
      ]
    }
  };

  /* ---------- lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const stage = document.getElementById("lbStage");
  const caption = document.getElementById("lbCaption");
  const dotsWrap = document.getElementById("lbDots");
  const btnPrev = document.getElementById("lbPrev");
  const btnNext = document.getElementById("lbNext");

  let currentCat = null;
  let currentIndex = 0;

  function renderStage() {
    const gallery = GALLERIES[currentCat];
    const item = gallery.items[currentIndex];
    stage.innerHTML = "";

    if (item.type === "video") {
      const v = document.createElement("video");
      v.src = item.src;
      v.poster = item.poster || "";
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.autoplay = true;
      v.controls = false;
      stage.appendChild(v);
      v.play().catch(() => {});
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || gallery.title;
      stage.appendChild(img);
    }

    caption.textContent = `${gallery.title} — ${item.caption || ""}`;

    dotsWrap.innerHTML = "";
    gallery.items.forEach((_, i) => {
      const dot = document.createElement("span");
      if (i === currentIndex) dot.classList.add("active");
      dot.addEventListener("click", () => { currentIndex = i; renderStage(); });
      dotsWrap.appendChild(dot);
    });

    const multi = gallery.items.length > 1;
    btnPrev.style.display = multi ? "flex" : "none";
    btnNext.style.display = multi ? "flex" : "none";
  }

  function openGallery(catKey) {
    currentCat = catKey;
    currentIndex = 0;
    renderStage();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeGallery() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    stage.innerHTML = "";
    document.body.style.overflow = "";
  }

  function step(dir) {
    const gallery = GALLERIES[currentCat];
    currentIndex = (currentIndex + dir + gallery.items.length) % gallery.items.length;
    renderStage();
  }

  document.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openGallery(btn.dataset.open));
  });
  document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeGallery));
  btnPrev.addEventListener("click", () => step(-1));
  btnNext.addEventListener("click", () => step(1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

})();
