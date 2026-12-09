// Click a picture to see it full size; click again or press Escape to close.
const zoom = document.getElementById("zoom");
const big = zoom.querySelector("img");
document.addEventListener("click", (e) => {
  const img = e.target.closest("img[data-zoom]");
  if (img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    zoom.showModal();
  } else if (zoom.open) {
    zoom.close();
  }
});
