// Renders cards for guessing hostile vs. benevolent sexism and shows feedback
function mountSorter(el) {
  el.innerHTML = SORTER.map((item, i) => `
    <div class="card" data-i="${i}">
      <p class="statement">“${item.text}”</p>
      <div class="btn-row">
        <button data-guess="hostile">Hostile</button>
        <button data-guess="benevolent">Benevolent</button>
      </div>
      <div class="feedback" aria-live="polite"></div>
    </div>`).join("");
  // Listen for clicks on either guess button inside any card
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-guess]");
    if (!b) return;
    const card = b.closest(".card");
    const item = SORTER[card.dataset.i];
    const ok = b.dataset.guess === item.answer;
    card.querySelector(".feedback").innerHTML =
      `<strong>${ok ? "Yes," : "Not quite."} ${item.answer} sexism.</strong> ${item.why}`;
  });
}