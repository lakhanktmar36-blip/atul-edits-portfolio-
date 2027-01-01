(() => {
  "use strict";

  // MOBILE NAVIGATION

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // PORTFOLIO FILTER

  const filterButtons =
    document.querySelectorAll(".filter-btn");

  const projectCards =
    document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

      const selected = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.toggle(
          "active",
          item === button
        );
      });

      projectCards.forEach((card) => {
        const matches =
          selected === "all" ||
          card.dataset.category === selected;

        card.classList.toggle(
          "is-hidden",
          !matches
        );
      });

    });
  });

  // CURRENT YEAR

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // SOCIAL MEDIA LINKS
  // Replace these with Atul's real profile URLs.

const socialUrls = {
  instagram: "https://www.instagram.com/atulflip.edits",
  youtube: "https://www.youtube.com/@atulflip.edits99",
  linkedin: "https://www.linkedin.com/in/atul-flip-3525b3423",
  whatsapp: "https://wa.me/919756348709"
};

  document.querySelectorAll("[data-social]").forEach((link) => {

    const url = socialUrls[link.dataset.social];

    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contact";
    }

  });

})();
// PORTFOLIO POPUP GALLERY

const galleryData = {
  reels: {
    title: "Reels Gallery",
    videos: [
      "https://ik.imagekit.io/Lakhan2kumar3/videos/reel-04.mp4?updatedAt=1798571021024",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/Color%20Matte_1.mp4?updatedAt=1798826204360",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/99-%20SUCCESSFUL%20People%20Think%20Like%20This%20-%20RICH%20Mindset%20ft.%20Sandeep%20Jethwani%20%20FO%2050%20-%20Raj%20Shamani_1080p_1.mp4?updatedAt=1798826274879",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/Short%20Podcast_2_prob%204.mp4?updatedAt=1798826275059",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/prob4.mp4?updatedAt=1798826293075",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/Sequence%2001.mp4?updatedAt=1798826301305",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/x%20ray%205.mp4?updatedAt=1798826305498",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/2026-08-20%2021-08-15-esv2-100p-bg-m-music-m_2.mp4?updatedAt=1798826365491",
    ]
  },
colorgrading: {
  title: "Color Grading Gallery",
  videos: [
    "https://ik.imagekit.io/Lakhan2kumar3/videos/color-01.mp4?updatedAt=1798570830687",
    "https://ik.imagekit.io/Lakhan2kumar3/videos/color-02.mp4?updatedAt=1798570818118",
    "https://ik.imagekit.io/Lakhan2kumar3/videos/color-03.mp4?updatedAt=1798570806639",
    "https://ik.imagekit.io/Lakhan2kumar3/videos/color-04.mp4?updatedAt=1798570806245",
  ]
},
documentary: {
  title: "YouTube Documentary Gallery",
  videos: [
    "https://ik.imagekit.io/Lakhan2kumar3/videos/documentary-01.mp4?updatedAt=1798571031685",
    "https://ik.imagekit.io/Lakhan2kumar3/videos/documentary-02.mp4?updatedAt=1798571037510",
  ]
},

  cinematic: {
    title: "Cinematic Gallery",
    videos: [
      "https://ik.imagekit.io/Lakhan2kumar3/videos/cinematic-01.mp4?updatedAt=1798570992320",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/cinematic-02.mp4?updatedAt=1798570979863",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/cinematic-03.mp4?updatedAt=1798570986351",
      "https://ik.imagekit.io/Lakhan2kumar3/videos/cinematic-04.mp4?updatedAt=1798570976300",
    ]
  },
gaming: {
  title: "Gaming Gallery",
  videos: [
    "https://ik.imagekit.io/Lakhan2kumar3/videos/gaming-01.mp4?updatedAt=1798570949878",
    "https://ik.imagekit.io/Lakhan2kumar3/videos/gaming-02.mp4?updatedAt=1798571028347",
  ]
}
};
const galleryModal = document.getElementById("galleryModal");
const galleryTitle = document.getElementById("galleryTitle");
const galleryGrid = document.getElementById("galleryGrid");
const closeGallery = document.getElementById("closeGallery");

closeGallery.addEventListener("click", () => {
  closeVideoGallery();
});

galleryModal.addEventListener("click", event => {
  if (event.target === galleryModal) {
    closeVideoGallery();
  }
});

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("video, a, button")) return;

    const category = card.dataset.category;
    const data = galleryData[category];

    if (!data) return;

    galleryTitle.textContent = data.title;
    galleryGrid.innerHTML = "";

    data.videos.forEach(src => {
      const video = document.createElement("video");
      video.src = src;
      video.load();
      video.controls = true;
      video.preload = "none";
      video.playsInline = true;

      galleryGrid.appendChild(video);
    });

    galleryModal.classList.add("active");
  });
});

function closeVideoGallery() {
  galleryModal.classList.add("closing");

  setTimeout(() => {
    galleryGrid.querySelectorAll("video").forEach(video => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });

    galleryGrid.innerHTML = "";
    galleryModal.classList.remove("active", "closing");
  }, 400);
}
function openGallery(category) {
  const data = galleryData[category];
  if (!data) return;

  galleryTitle.textContent = data.title;
  galleryGrid.innerHTML = "";

  data.videos.forEach((src, index) => {
  const video = document.createElement("video");

  video.controls = true;
  video.playsInline = true;
  video.preload = "none";
  video.classList.add("gallery-video");

  const source = document.createElement("source");
  source.src = src;
  source.type = "video/mp4";

  video.appendChild(source);
  galleryGrid.appendChild(video);
  video.load();

  setTimeout(() => {
    video.classList.add("show");
  }, 100 + index * 150);
});
galleryModal.classList.add("active");
}
// TOOLS SCROLL REVEAL

const toolCards = document.querySelectorAll(".tool-card");

const toolObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const index = [...toolCards].indexOf(entry.target);

    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${index * 0.12}s`;
      entry.target.classList.add("reveal");
    } else {
      entry.target.style.transitionDelay = "0s";
      entry.target.classList.remove("reveal");
    }
  });
}, {
  threshold: 0.15
});

toolCards.forEach(card => {
  toolObserver.observe(card);
});
// REPEAT HERO ANIMATION ON SCROLL

const heroTitle = document.querySelector(".hero-title");

if (heroTitle) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heroTitle.classList.add("animate");
      } else {
        heroTitle.classList.remove("animate");
      }
    });
  }, {
    threshold: 0.5
  });

  heroObserver.observe(heroTitle);
}
// CINEMATIC BLUR ZOOM REVEAL

const cinematicElements = document.querySelectorAll(
  "section h1, section h2, section h3, section .section-tag, section p"
);

const cinematicObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    } else {
      entry.target.classList.remove("visible");
    }
  });
}, {
  threshold: 0.25
});

cinematicElements.forEach(element => {
  element.classList.add("cinematic-reveal");
  cinematicObserver.observe(element);
});
