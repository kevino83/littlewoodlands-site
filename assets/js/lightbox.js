export function initLightbox(images = [], title = "Galleria") {
  const dialog = document.querySelector("[data-lightbox]");
  if (!dialog || !images.length) return;

  const art = dialog.querySelector("[data-lightbox-art]");
  const caption = dialog.querySelector("[data-lightbox-caption]");
  const closeButton = dialog.querySelector("[data-lightbox-close]");
  const previousButton = dialog.querySelector("[data-lightbox-prev]");
  const nextButton = dialog.querySelector("[data-lightbox-next]");
  const items = [...document.querySelectorAll(".gallery-item")];
  let current = 0;
  let returnFocus = null;

  const show = (index) => {
    current = (index + images.length) % images.length;
    const item = images[current];
    art.style.backgroundImage = item.full ? `url("${item.full}")` : "";
    art.setAttribute("aria-label", item.alt || `${title}, immagine ${current + 1}`);
    caption.textContent = `${item.alt || title} · ${current + 1} / ${images.length}`;
  };
  const open = (index, trigger) => {
    returnFocus = trigger;
    show(index);
    dialog.classList.add("is-open");
    dialog.setAttribute("aria-hidden", "false");
    closeButton.focus();
  };
  const close = () => {
    dialog.classList.remove("is-open");
    dialog.setAttribute("aria-hidden", "true");
    returnFocus?.focus();
  };

  items.forEach((item, index) => item.addEventListener("click", () => open(index, item)));
  closeButton.onclick = close;
  previousButton.onclick = () => show(current - 1);
  nextButton.onclick = () => show(current + 1);
  dialog.onclick = (event) => { if (event.target === dialog) close(); };
  dialog.onkeydown = (event) => {
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
    if (event.key === "Tab") {
      const controls = [closeButton, previousButton, nextButton];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  };
}
