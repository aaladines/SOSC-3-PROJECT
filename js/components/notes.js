// Any <textarea data-note="key"> saves to this browser automatically.
function mountNotes(root = document) {
  root.querySelectorAll("textarea[data-note]").forEach((t) => {
    const key = "sosc3-note-" + t.dataset.note;
    // Load saved text if localStorage is available
    try { t.value = localStorage.getItem(key) || ""; } catch (e) {}
    // Save changes as the user types
    t.addEventListener("input", () => { try { localStorage.setItem(key, t.value); } catch (e) {} });
  });
}