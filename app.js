const modal = document.getElementById("videoModal");
const modalTitle = document.getElementById("modalTitle");
const modalVideo = document.getElementById("modalVideo");
const closeBtn = document.getElementById("closeModal");
const backdrop = document.querySelector(".modal-backdrop");

function openVideo(src, title) {
  modalTitle.textContent = title;
  modalVideo.src = src;
  modal.classList.remove("hidden");
  modalVideo.play().catch(() => {});
}

function closeVideo() {
  modalVideo.pause();
  modalVideo.src = "";
  modal.classList.add("hidden");
}

document.querySelectorAll("[data-video]").forEach((el) => {
  el.addEventListener("click", () => {
    openVideo(el.getAttribute("data-video"), el.getAttribute("data-title"));
  });
});

closeBtn.addEventListener("click", closeVideo);
backdrop.addEventListener("click", closeVideo);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeVideo();
});
