document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("projectGrid");
  const projects = window.portfolioProjects || [];
  grid.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-card-top"><span class="project-category">${project.category}</span><span class="project-arrow">↗</span></div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-card-foot"><span>${project.stack}</span><a href="${project.url}" target="_blank" rel="noopener">VIEW REPOSITORY ↗</a></div>
    </article>`).join("");

  const certList = document.getElementById("certList");
  const certificates = window.portfolioCertificates || [];
  certList.innerHTML = certificates.map(cert => `
    <li><a href="${cert.url}" target="_blank" rel="noopener">${cert.name} <span aria-hidden="true">↗</span></a><br><small>${cert.issuer}</small></li>`).join("");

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
