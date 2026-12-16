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
document.querySelector("form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = form.querySelector('[type="submit"]');
  const status = form.querySelector("[data-form-status]");
  const fields = new FormData(form);

  submit.disabled = true;
  submit.textContent = "Sending...";
  status.textContent = "";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fields)),
    });
    const result = await response.json();

    if (!response.ok) throw new Error(result.error || "Message could not be sent.");

    form.reset();
    status.textContent = "Your message was sent. We’ll be in touch soon.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
    submit.textContent = "Send message";
  }
});
