// *** LIGHTBOX ***

const lightBox = document.querySelector("#lightbox");
const lightBoxImg = document.querySelector("#lightbox img");

lightBoxImg.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!(evt.target instanceof HTMLImageElement)) return;
  const fullImg = evt.target.dataset.fullImg;
  if (!fullImg) return;

  lightBoxImg.src = fullImg;
  lightBox.showModal();
});
