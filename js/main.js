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

  // Full-width recommendations marquee. It pauses on hover, focus, and press-and-hold.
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

    // Two identical groups create a seamless loop. Clones are excluded from assistive
    // technology and keyboard navigation so each recommendation is announced once.
    const originalGroup = document.createElement("div");
    originalGroup.className = "recommendation-group";
    Array.from(recommendationTrack.children).forEach(card => originalGroup.appendChild(card));
    const clonedGroup = originalGroup.cloneNode(true);
    clonedGroup.classList.add("is-clone");
    clonedGroup.setAttribute("aria-hidden", "true");
    clonedGroup.inert = true;
    recommendationTrack.replaceChildren(originalGroup, clonedGroup);

    const carousel = recommendationSection.querySelector(".recommendation-carousel");
    const pauseMarquee = () => carousel.classList.add("is-paused");
    const resumeMarquee = () => carousel.classList.remove("is-paused");

    // Pointer events support mouse hover and touch/pen press-and-hold.
    carousel.addEventListener("pointerdown", pauseMarquee);
    window.addEventListener("pointerup", resumeMarquee);
    window.addEventListener("pointercancel", resumeMarquee);
    carousel.addEventListener("focusin", pauseMarquee);
    carousel.addEventListener("focusout", event => {
      if (!carousel.contains(event.relatedTarget)) resumeMarquee();
    });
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
