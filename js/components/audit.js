// Renders the self-audit checklist and updates the score message as boxes are ticked
function mountAudit(el) {
  el.innerHTML = `
    <div class="card">${AUDIT.map((s) => `<label class="check"><input type="checkbox"><span>${s}</span></label>`).join("")}</div>
    <div class="audit-result" aria-live="polite"></div>`;
  const boxes = el.querySelectorAll("input");
  const out = el.querySelector(".audit-result");
  // Recount checked items whenever any box changes
  boxes.forEach((b) => b.addEventListener("change", () => {
    const n = [...boxes].filter((x) => x.checked).length;
    if (!n) { out.innerHTML = ""; return; }
    // Match the checked count to the first result band with a high enough cap
    const band = AUDIT_RESULTS.find((r) => n <= r.upTo);
    out.innerHTML = `<div class="result"><p><strong>${n} of ${AUDIT.length} ticked.</strong> ${band.text}</p></div>`;
  }));
}