document.addEventListener("DOMContentLoaded", () => {
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const grid = document.getElementById("projectGrid");
  const projects = window.portfolioProjects || [];
  grid.innerHTML = projects.map(project => `
    <article class="project-card${project.image ? " project-card-has-image" : ""}">
      ${project.image ? `<a class="project-image-link" href="${escapeHTML(project.url)}" target="_blank" rel="noopener" aria-label="Open ${escapeHTML(project.title)} project"><img class="project-image" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)} project preview" loading="lazy"></a>` : ""}
      <div class="project-card-body">
        <div class="project-card-top"><span class="project-category">${escapeHTML(project.category)}</span><span class="project-arrow">↗</span></div>
        <h3>${project.titleUrl ? `<a href="${escapeHTML(project.titleUrl)}" target="_blank" rel="noopener">${escapeHTML(project.title)}</a>` : escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="project-card-foot"><span>${escapeHTML(project.stack)}</span><a href="${escapeHTML(project.url)}" target="_blank" rel="noopener">VIEW PROJECT ↗</a></div>
      </div>
    </article>`).join("");

  // Recommendations are only shown once real recommendation text has been added.
  const recommendationSection = document.getElementById("recommendations");
  const recommendationTrack = document.getElementById("recommendationTrack");
  const recommendations = window.portfolioRecommendations || [];
  if (recommendations.length) {
    recommendationSection.hidden = false;
    recommendationTrack.innerHTML = recommendations.map((item, index) => `
      <article class="recommendation-card" aria-roledescription="slide" aria-label="Recommendation ${index + 1} of ${recommendations.length}">
        <span class="recommendation-mark" aria-hidden="true">“</span>
        <blockquote>${escapeHTML(item.text)}</blockquote>
        <div class="recommendation-person">
          <div><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.role)}</span>
            ${item.date ? `<span class="recommendation-date">${escapeHTML(item.date)} · ${escapeHTML(item.context || "")}</span>` : ""}
          </div>
          ${item.url ? `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener" aria-label="View ${escapeHTML(item.name)} on LinkedIn">VIEW PROFILE ↗</a>` : ""}
        </div>
      </article>`).join("");

    let activeSlide = 0;
    const slides = Array.from(recommendationTrack.children);
    const dots = document.getElementById("recommendationDots");
    const previous = document.getElementById("recommendationPrevious");
    const next = document.getElementById("recommendationNext");
    let rotation;

    dots.innerHTML = slides.map((_, i) =>
      `<button type="button" class="recommendation-dot${i === 0 ? " is-active" : ""}" aria-label="Show recommendation ${i + 1}" aria-current="${i === 0 ? "true" : "false"}"></button>`
    ).join("");
    const dotButtons = Array.from(dots.children);

    const showSlide = index => {
      activeSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.hidden = i !== activeSlide);
      dotButtons.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activeSlide);
        dot.setAttribute("aria-current", String(i === activeSlide));
      });
    };
    previous.addEventListener("click", () => showSlide(activeSlide - 1));
    next.addEventListener("click", () => showSlide(activeSlide + 1));
    dotButtons.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
    const stopRotation = () => { if (rotation) window.clearInterval(rotation); };
    const startRotation = () => {
      stopRotation();
      if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        rotation = window.setInterval(() => showSlide(activeSlide + 1), 7000);
      }
    };
    recommendationSection.addEventListener("mouseenter", stopRotation);
    recommendationSection.addEventListener("mouseleave", startRotation);
    recommendationSection.addEventListener("focusin", stopRotation);
    recommendationSection.addEventListener("focusout", startRotation);
    showSlide(0);
    startRotation();
  }

  const certList = document.getElementById("certList");
  const certificates = window.portfolioCertificates || [];
  certList.innerHTML = certificates.map(cert => `
    <li><a href="${escapeHTML(cert.url)}" target="_blank" rel="noopener">${escapeHTML(cert.name)} <span aria-hidden="true">↗</span></a><br><small>${escapeHTML(cert.issuer)}</small></li>`).join("");

  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }));
  document.getElementById("year").textContent = new Date().getFullYear();
});
