// Replace this with the YouTube link for the song you want to dedicate.
const YOUTUBE_SONG_LINK = "https://www.youtube.com/";
document.getElementById("songLink").href = YOUTUBE_SONG_LINK;

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("surprise").scrollIntoView({ behavior: "smooth" });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".photo-card img").forEach((photo) => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightbox.classList.add("open");
  });
});
function closePhoto() {
  lightbox.classList.remove("open");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closePhoto);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePhoto();
});
