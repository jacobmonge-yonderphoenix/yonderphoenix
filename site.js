const toggle = document.querySelector("header button");
const menu = document.querySelector("#mobile-menu");
const icon = toggle.querySelector("svg");
const bars = icon.innerHTML;
function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  icon.innerHTML = open ? '<path d="M18 6 6 18 M6 6 18 18"/>' : bars;
}
toggle.onclick = () => setMenu(menu.hidden);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

const questions = document.querySelectorAll("main button[aria-expanded]");
for (const button of questions) {
  const panel = button.parentElement.nextElementSibling;
  button.setAttribute("aria-controls", panel.id);
  button.onclick = () => {
    const open = panel.hidden;
    for (const other of questions) {
      const visible = open && other === button;
      const answer = document.getElementById(
        other.getAttribute("aria-controls"),
      );
      answer.hidden = !visible;
      other.setAttribute("aria-expanded", String(visible));
      for (const node of [other, other.parentElement.parentElement, answer])
        node.dataset.state = visible ? "open" : "closed";
      if (visible)
        answer.style.setProperty(
          "--radix-collapsible-content-height",
          answer.firstElementChild.offsetHeight + "px",
        );
    }
  };
}
document
  .querySelector("#lovable-badge-close")
  ?.addEventListener("click", () =>
    document.querySelector("#lovable-badge").remove(),
  );
document.querySelector("form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  if (fields.get("website")) return;
  fields.delete("website");
  const body = Array.from(fields, ([key, value]) => key + ": " + value).join(
    "\n",
  );
  location.href =
    "mailto:jacob.monge@yonderphoenix.com?subject=Project%20inquiry&body=" +
    encodeURIComponent(body);
});
