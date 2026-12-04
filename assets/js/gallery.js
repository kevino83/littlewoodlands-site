import { initLightbox } from "./lightbox.js";

const galleriesUrl = "/assets/data/galleries.json";

export async function initGalleries() {
  const categoryLinks = [...document.querySelectorAll("[data-gallery]")];
  if (!categoryLinks.length) return;

  const categoryGrid = document.querySelector("[data-gallery-categories]");
  const galleryView = document.querySelector(".gallery-view");
  const galleryItems = document.querySelector("[data-gallery-items]");
  const galleryTitle = document.querySelector("#gallery-title");
  const backButton = document.querySelector("[data-gallery-back]");

  let manifest;
  try {
    const response = await fetch(galleriesUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    manifest = await response.json();
  } catch (error) {
    console.error("Impossibile caricare il manifest delle gallerie.", error);
    return;
  }

  const openGallery = (id, updateHistory = true) => {
    const category = manifest.categories.find((item) => item.id === id);
    if (!category) return;
    galleryTitle.textContent = category.title;
    galleryItems.replaceChildren();
    galleryItems.style.setProperty("--placeholder-bg", category.placeholder);
    if (!category.images.length) {
      const empty = document.createElement("p");
      empty.className = "empty-gallery";
      empty.textContent = "Le fotografie di questa galleria saranno inserite dopo la selezione e la verifica dei consensi.";
      galleryItems.append(empty);
    } else {
      category.images.forEach((image, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-item";
        button.dataset.index = String(index);
        button.dataset.label = image.alt;
        button.style.setProperty("--placeholder-bg", category.placeholder);
        if (image.thumbnail) {
          const img = document.createElement("img");
          img.src = image.thumbnail;
          img.alt = image.alt;
          img.loading = "lazy";
          img.width = 720;
          img.height = 540;
          button.append(img);
        }
        galleryItems.append(button);
      });
    }
    categoryGrid.hidden = true;
    galleryView.classList.add("is-active");
    galleryView.focus({ preventScroll: true });
    galleryView.scrollIntoView({ behavior: "smooth", block: "start" });
    if (updateHistory) history.pushState({ gallery: id }, "", `?gallery=${encodeURIComponent(id)}#visualizza-galleria`);
    initLightbox(category.images, category.title);
  };

  const closeGallery = (updateHistory = true) => {
    galleryView.classList.remove("is-active");
    categoryGrid.hidden = false;
    if (updateHistory && location.search) history.pushState({}, "", location.pathname);
    categoryGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  categoryLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    openGallery(link.dataset.gallery);
  }));
  backButton.addEventListener("click", () => closeGallery());
  window.addEventListener("popstate", () => {
    const id = new URLSearchParams(location.search).get("gallery");
    if (id) openGallery(id, false);
    else closeGallery(false);
  });

  const initialId = new URLSearchParams(location.search).get("gallery");
  if (initialId) openGallery(initialId, false);
}
