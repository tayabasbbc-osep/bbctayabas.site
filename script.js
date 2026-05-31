/* =========================
   IMAGE / SLIDER SCRIPT
========================= */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
  if (!slides.length) return;

  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

function changeSlide(direction) {
  if (!slides.length) return;

  currentSlide += direction;

  if (currentSlide >= slides.length) currentSlide = 0;
  if (currentSlide < 0) currentSlide = slides.length - 1;

  showSlide(currentSlide);
}

/* Auto slide (optional) */
if (slides.length) {
  showSlide(currentSlide);
  setInterval(() => changeSlide(1), 5000);
}

/* ===============================
   AUTO LATEST SERMON FROM YOUTUBE
   CLEAN WORKING VERSION
   =============================== */

document.addEventListener("DOMContentLoaded", () => {

  const API_KEY = "AIzaSyAQiKxUARMqkHLKHZzBORoFQZvqOkdtzyk";
  const CHANNEL_ID = "UCTzPeaW5SN-US7-mEvk4Y-Q";
  const MAX_RESULTS = 10;

  const featuredPlayer = document.getElementById("featuredPlayer");
  const featuredTitle = document.getElementById("featuredTitle");
  const featuredMeta = document.getElementById("featuredMeta");
  const featuredDescription = document.getElementById("featuredDescription");
  const sermonList = document.getElementById("sermonList");
  const searchInput = document.getElementById("searchInput");

  let allVideos = [];

  /* ===============================
    /* ===============================
   FETCH LATEST FROM PLAYLIST
   =============================== */

const PLAYLIST_ID = "UULVTzPeaW5SN-US7-mEvk4Y-Q"; // ← PUT YOUR PLAYLIST ID HERE

async function fetchVideos() {
  try {

    /* 1. Get videos from playlist */
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?key=${API_KEY}&playlistId=${PLAYLIST_ID}&part=snippet,contentDetails&maxResults=${MAX_RESULTS}`
    );

    const data = await res.json();

    if (!data.items) {
      console.error("Playlist Error", data);
      featuredTitle.textContent = "Failed to load sermons";
      return;
    }

    /* Convert playlist → video format (same as your system expects) */
    allVideos = data.items
      .filter(v => v.contentDetails.videoId)
      .map(v => ({
        id: { videoId: v.contentDetails.videoId },
        snippet: v.snippet
      }));

    if (allVideos.length === 0) return;

    /* Load latest video as featured */
    loadFeatured(allVideos[0]);

    /* Load rest to list */
    displaySermons(allVideos.slice(1));

  } catch (err) {
    console.error(err);
    featuredTitle.textContent = "Failed to load sermons";
  }
}
  /* ===============================
     FEATURED VIDEO PLAYER
     =============================== */
  function loadFeatured(video) {
    const id = video.id.videoId;

    featuredPlayer.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${id}"
        allowfullscreen>
      </iframe>
    `;

    featuredTitle.textContent = video.snippet.title;
    featuredMeta.textContent =
      new Date(video.snippet.publishedAt).toDateString();

    featuredDescription.textContent =
      video.snippet.description.substring(0, 200) + "...";
  }

  /* ===============================
     BUILD SERMON LIST
     =============================== */
  function displaySermons(videos) {
    sermonList.innerHTML = "";

    videos.forEach(video => {
      const id = video.id.videoId;

      const item = document.createElement("div");
      item.className = "sermon-item";

      item.innerHTML = `
        <div class="sermon-thumb">
          <img src="https://img.youtube.com/vi/${id}/mqdefault.jpg">
        </div>

        <div class="sermon-content">
          <h3>${video.snippet.title}</h3>

          <div class="sermon-meta">
            ${new Date(video.snippet.publishedAt).toDateString()}
          </div>

          <div class="sermon-description">
            ${video.snippet.description.substring(0, 150)}...
          </div>
        </div>
      `;

      /* Click → make featured */
      item.addEventListener("click", () => {
        loadFeatured(video);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      sermonList.appendChild(item);
    });
  }

  /* ===============================
     SEARCH FUNCTION
     =============================== */
  searchInput.addEventListener("input", function () {
    const term = this.value.toLowerCase();

    const filtered = allVideos.filter(video =>
      video.snippet.title.toLowerCase().includes(term)
    );

    if (filtered.length > 0) {
      loadFeatured(filtered[0]);
      displaySermons(filtered.slice(1));
    }
  });

  fetchVideos();
});


/* ===============================
   NAVBAR TOGGLE
   =============================== */
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

    /* Open fullscreen modal */
    card.addEventListener("click", () => {
      modal.style.display = "flex";
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&rel=0`;
    });

  /* Close modal */
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
      iframe.src = "";
    });
  }

  /* Close on background click */
  modal?.addEventListener("click", e => {
    if (e.target === modal) {
      modal.style.display = "none";
      iframe.src = "";
    }
  });

/* Animate divider when section appears */
document.querySelectorAll(".ministry-row").forEach(row => {
  observer.observe(row);

  const rowObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        row.classList.add("show-divider");
        rowObserver.unobserve(row);
      }
    });
  }, { threshold: 0.3 });

  rowObserver.observe(row);
});

/* ===================================== */
/* SERMONS SCROLL REVEAL                 */
/* ===================================== */

const sermonCards = document.querySelectorAll(".video-card");

const sermonObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

sermonCards.forEach(card => {
  sermonObserver.observe(card);
});

/* VIDEO MODAL PLAYER                    */
/* ===================================== */

const modal = document.getElementById("videoModal");
const videoContainer = document.getElementById("videoContainer");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".video-card").forEach(card => {
  card.addEventListener("click", () => {
    const id = card.dataset.id;

    videoContainer.innerHTML = `
      <iframe src="https://www.youtube.com/embed/${id}?autoplay=1"
      frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
    `;

    modal.style.display = "flex";
  });
});

closeModal.onclick = () => {
  modal.style.display = "none";
  videoContainer.innerHTML = "";
};

window.onclick = e => {
  if (e.target === modal) {
    modal.style.display = "none";
    videoContainer.innerHTML = "";
  }
};

/* ===================================== */
/* FEATURED SERMON PLAYER                */
/* ===================================== */

document.getElementById("featuredPlayer").addEventListener("click", () => {
  videoContainer.innerHTML = `
    <iframe width="1090" height="613" src="https://www.youtube.com/embed/aiANMHaDRCU" title="Wednesday Prayer Meeting | February 4, 2026" 
    frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  `;
  modal.style.display = "flex";
});

/* PREMIUM SCROLL REVEAL FOR GIVING */
const giveCards = document.querySelectorAll(".giving-card");

function revealGiving() {
  const windowHeight = window.innerHeight;

  giveCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      card.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealGiving);
revealGiving();


/* NAV BAR*/
function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("show");
}
/* ===== AUTO ACTIVE + SLIDING BAR ===== */

const links = document.querySelectorAll(".menu a");
const menu = document.querySelector(".menu");

const bar = document.createElement("div");
bar.className = "active-bar";
menu.appendChild(bar);

function moveBar(el){
  const rect = el.getBoundingClientRect();
  const parentRect = menu.getBoundingClientRect();
  bar.style.width = rect.width + "px";
  bar.style.left = (rect.left - parentRect.left) + "px";
}

const currentPage = window.location.pathname.split("/").pop();

links.forEach(link=>{
  const href = link.getAttribute("href");

  if(href === currentPage || (currentPage==="" && href==="index.html")){
    link.classList.add("active");
    moveBar(link);
  }

  link.addEventListener("mouseenter",()=>moveBar(link));
});

/* ===== NAVBAR SCROLL EFFECT ===== */

const header = document.querySelector(".main-header");

window.addEventListener("scroll", ()=>{
  if(window.scrollY > 50){
    header.classList.add("scrolled");
  }else{
    header.classList.remove("scrolled");
  }
});

/* ===== MOBILE MENU ===== */

function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("show");
}

/* ===== MOBILE DROPDOWN CLICK ===== */

document.querySelectorAll(".dropdown > a").forEach(drop=>{
  drop.addEventListener("click", function(e){
    if(window.innerWidth < 900){
      e.preventDefault();
      this.nextElementSibling.classList.toggle("show");
    }
  });
});



