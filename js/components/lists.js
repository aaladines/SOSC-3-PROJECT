// Renders tip cards showing each trap and its fix
function mountTips(el) {
  el.innerHTML = TIPS.map((t) => `
    <div class="card">
      <h3>${t.title}</h3>
      <p><span class="tag">The trap</span><br>${t.trap}</p>
      <p><span class="tag tag--lilac">The fix</span><br>${t.fix}</p>
    </div>`).join("");
}

// Renders reference list items
function mountReferences(el) {
  el.innerHTML = REFERENCES.map((r) => `<li>${r}</li>`).join("");
}

// Renders law list items
function mountLaws(el) {
  el.innerHTML = LAWS.map((l) => `<li>${l}</li>`).join("");
}