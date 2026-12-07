// Populates the footer with copyright info and a GitHub link
function mountFooter(el) {
  el.innerHTML = `
    <div class="footer-inner">
      <span>&copy; ${SITE.year} ${SITE.author}.</span>
      <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
    </div>`;
}