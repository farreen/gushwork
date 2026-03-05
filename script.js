// Images for the carousel. Using royalty-free demo images.
const imageSources = [
  "https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8961064/pexels-photo-8961064.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8961067/pexels-photo-8961067.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8961068/pexels-photo-8961068.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8961069/pexels-photo-8961069.jpeg?auto=compress&cs=tinysrgb&w=800",
  "https://images.pexels.com/photos/8961070/pexels-photo-8961070.jpeg?auto=compress&cs=tinysrgb&w=800"
];

const mainImage = document.getElementById("mainImage");
const zoomImage = document.getElementById("zoomImage");
const zoomPreview = document.querySelector(".zoom-preview");
const thumbsContainer = document.querySelector(".carousel-thumbs");
const prevBtn = document.querySelector(".carousel-control.prev");
const nextBtn = document.querySelector(".carousel-control.next");

let currentIndex = 0;

/**
 * Utility to update the main image and zoom image sources
 */
function setActiveImage(index) {
  currentIndex = (index + imageSources.length) % imageSources.length;
  const src = imageSources[currentIndex];
  mainImage.src = src;

  // Higher resolution version for zoom
  const highResSrc = src.replace("w=800", "w=1600");
  zoomImage.src = highResSrc;

  // Update active class on thumbnails
  Array.from(thumbsContainer.children).forEach((thumb, idx) => {
    thumb.classList.toggle("active", idx === currentIndex);
  });
}

/**
 * Initialize thumbnails
 */
imageSources.forEach((src, index) => {
  const thumb = document.createElement("button");
  thumb.type = "button";
  thumb.className = "carousel-thumb";
  thumb.setAttribute("role", "listitem");
  thumb.setAttribute("aria-label", `View image ${index + 1}`);

  const img = document.createElement("img");
  img.src = src;
  img.alt = `HDPE pipes image ${index + 1}`;

  thumb.appendChild(img);

  thumb.addEventListener("click", () => {
    setActiveImage(index);
  });

  thumbsContainer.appendChild(thumb);
});

// Set initial active image
setActiveImage(0);

// Carousel button handlers
prevBtn.addEventListener("click", () => {
  setActiveImage(currentIndex - 1);
});

nextBtn.addEventListener("click", () => {
  setActiveImage(currentIndex + 1);
});

/**
 * Zoom behavior – tracks mouse position over main image
 * and maps it to transform on the zoom preview.
 */
const wrapper = document.querySelector(".carousel-image-wrapper");

if (wrapper && zoomPreview && zoomImage) {
  wrapper.addEventListener("mouseenter", () => {
    zoomPreview.classList.add("visible");
    mainImage.style.transform = "scale(1.03)";
    mainImage.style.filter = "brightness(0.95)";
  });

  wrapper.addEventListener("mouseleave", () => {
    zoomPreview.classList.remove("visible");
    mainImage.style.transform = "scale(1)";
    mainImage.style.filter = "none";
  });

  wrapper.addEventListener("mousemove", (event) => {
    const rect = wrapper.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const zoomLevel = 1.8;
    const translateX = (0.5 - x) * 100 * (zoomLevel - 1);
    const translateY = (0.5 - y) * 100 * (zoomLevel - 1);

    zoomImage.style.transform = `scale(${zoomLevel}) translate(${translateX / zoomLevel}%, ${translateY / zoomLevel}%)`;
  });
}

/**
 * Sticky header logic – reveal when user scrolls beyond hero section.
 */
const stickyHeader = document.querySelector(".sticky-header");
const heroSection = document.querySelector(".hero");

if (stickyHeader && heroSection) {
  const heroBottom = () => heroSection.getBoundingClientRect().bottom + window.scrollY;

  let heroThreshold = 0;

  function recalcThreshold() {
    heroThreshold = heroBottom() - 40; // a little above the fold
  }

  recalcThreshold();

  window.addEventListener("resize", () => {
    recalcThreshold();
  });

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const shouldShow = scrollY > heroThreshold;
    stickyHeader.classList.toggle("visible", shouldShow);
  });
}


