// Builds the top nav bar and marks whichever page is currently active
function mountNavbar(el, currentId) {
  const links = PAGES.map(
    (p) => `<a href="${p.href}"${p.id === currentId ? ' aria-current="page"' : ""}>${p.label}</a>`
  ).join("");
  el.innerHTML = `
    <nav class="site-nav" aria-label="Main">
      <a class="brand" href="index.html">${SITE.name}</a>
      <div class="nav-links">${links}</div>
    </nav>`;
}