export function initServices() {
  const root = document.querySelector("[data-services]");
  if (!root) return;

  const panel = root.querySelector("#services-detail");
  const triggers = [...root.querySelectorAll("[data-service]")];
  const details = [...root.querySelectorAll("[data-service-detail]")];
  const open = (trigger) => {
    const id = trigger.dataset.service;
    const detail = details.find((item) => item.dataset.serviceDetail === id);
    if (!detail) return;

    details.forEach((item) => { item.hidden = item !== detail; });
    triggers.forEach((item) => item.setAttribute("aria-expanded", String(item === trigger)));
    panel.hidden = false;
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") open(trigger);
    });
    trigger.addEventListener("focus", () => open(trigger));
    trigger.addEventListener("click", () => open(trigger));
  });

  if (triggers[0]) open(triggers[0]);
}
