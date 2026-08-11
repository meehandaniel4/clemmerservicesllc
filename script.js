const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector(".primary-nav");
const estimateForm = document.querySelector("#estimate-form");
const formNote = document.querySelector("#form-note");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (estimateForm && formNote) {
  estimateForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(estimateForm);
    const name = data.get("name") || "";
    const contact = data.get("contact") || "";
    const project = data.get("project") || "";
    const message = data.get("message") || "";
    const body = [
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Project type: ${project}`,
      "",
      `Project notes: ${message}`
    ].join("\n");

    window.location.href = `mailto:clemmerservices@gmail.com?subject=${encodeURIComponent("Project inquiry")}&body=${encodeURIComponent(body)}`;
    formNote.textContent = "Opening an email draft with your project details.";
  });
}
