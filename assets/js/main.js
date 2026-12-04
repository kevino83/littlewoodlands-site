import { initNavigation } from "./navigation.js?v=2";
import { initGalleries } from "./gallery.js";
import { initServices } from "./services.js";

initNavigation();
initGalleries();
initServices();

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
