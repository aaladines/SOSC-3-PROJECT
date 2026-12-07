// Summary bullet points for each reading section
const TAKEAWAYS = {
  hetero: [
    "Heteronormativity treats heterosexuality and two “natural” genders as the default and the superior option.",
    "Foucault, Rich, Rubin and Butler show that what counts as “normal” is built by power, not by nature.",
    "It fuels homophobia, and homonormativity shows that even acceptance can come from copying straight norms."
  ],
  patriarchy: [
    "Patriarchy is institutionalized male privilege. It is a system, not “all men are evil” (see the patriarchal dividend).",
    "Explanations split between biology (sociobiology) and history and society (Engels, Lerner, Mies). If it had a beginning, it can end.",
    "In the Philippines, the babaylan held respected roles before Spanish colonization brought patriarchal norms."
  ],
  misogyny: [
    "Sexism is the ideology. Misogyny enforces it by punishing women who break the rules (Manne).",
    "Hostile sexism is open denigration. Benevolent sexism looks kind but keeps women on a pedestal.",
    "Joking along or staying silent keeps it going. Calling it out matters, even if you get called KJ."
  ],
  vawc: [
    "VAWC happens to women and children because they are seen as weak. It is gender-based and age-based discrimination.",
    "Forms include incest, sexual harassment, rape, wife battering, voyeurism and slut-shaming.",
    "The Magna Carta of Women and the Anti-Sexual Harassment and Anti-Rape laws offer protection."
  ]
};

// Longer terms are matched first, so “hegemonic masculinity” wins over “hegemonic”.
const GLOSSARY = {
  "compulsory heterosexuality": "Adrienne Rich’s term: heterosexuality enforced as the only acceptable option, working as a political institution.",
  "hegemonic masculinity": "Connell’s term for the idealized version of manhood everyone is pushed to follow. It is heterosexual and tied to marriage.",
  "hegemonic": "Dominant. A hegemonic norm is the leading idea that most people treat as natural.",
  "biopolitics": "Foucault’s idea of how power controls bodies and sexuality by deciding which relations count as proper.",
  "homonormativity": "Duggan’s term: LGBT people are accepted mainly when they copy straight norms and institutions.",
  "patriarchal dividend": "The benefits men get from patriarchy even if they never personally harm women.",
  "internalized homophobia": "When LGBTQ people absorb society’s negative stereotypes and develop low self-esteem or self-hatred.",
  "reparative therapy": "Attempts to “cure” or change a person’s sexual orientation.",
  "matrifocal": "A society where the mother is the recognized head of the family or clan.",
  "sociobiological": "The view that male dominance comes from biology and genetics.",
  "social constructionist": "The view that gender, race and sexuality are made by society and history, not fixed by nature.",
  "second shift": "The unpaid housework and childcare a woman does after her paid work (Hochschild).",
  "madonna/whore syndrome": "Splitting women into the pure and virtuous versus the sexual and shameful.",
  "rape culture": "A culture that tolerates sexual violence and blames the victims.",
  "slut-shaming": "Degrading a woman for enjoying sex, having a lot of it, or just being rumored to.",
  "complementarianism": "A “separate but equal” belief that men and women have different roles, with women giving public authority to men.",
  "babaylan": "A pre-colonial healer and spiritual and cultural leader, most often a woman.",
  "datu": "The chief of a pre-colonial barangay.",
  "pakyaw": "A Negros farm system that pays one family wage to the male head, so the wages of the wife and children are folded into his."
};

// Extras for the Readings page: key takeaways, glossary tooltips,
// previous/next links and a back-to-top button. Runs only where .reading exists.

// Drops key takeaway boxes right under each section's lead paragraph
function addTakeaways() {
  Object.entries(TAKEAWAYS).forEach(([id, points]) => {
    const lead = document.querySelector(`#${id} > .lead`);
    if (!lead) return;
    lead.insertAdjacentHTML("afterend", `
      <aside class="takeaways" aria-label="Key takeaways">
        <p class="tk-title">Key takeaways</p>
        <ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </aside>`);
  });
}

// Wraps glossary terms in interactive tooltip spans on first appearance
function addGlossary() {
  const tip = document.createElement("div");
  tip.id = "glossary-tip";
  tip.setAttribute("role", "tooltip");
  document.body.appendChild(tip);

  // Don't wrap terms inside headings, links, buttons, or existing extras
  const skip = "h1,h2,h3,summary,a,button,.term,.takeaways,.reading-nav";
  const terms = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);

  terms.forEach((term) => {
    const re = new RegExp("(?<![\\w])" + term.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&") + "(?![\\w])", "i");
    const walker = document.createTreeWalker(document.querySelector(".reading").parentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest(".reading") || node.parentElement.closest(skip)) continue;
      const m = re.exec(node.nodeValue);
      if (!m) continue;
      // Split the text node so only the matched term gets wrapped
      const span = document.createElement("span");
      span.className = "term";
      span.tabIndex = 0;
      span.dataset.def = GLOSSARY[term];
      span.textContent = m[0];
      const after = node.splitText(m.index);
      after.nodeValue = after.nodeValue.slice(m[0].length);
      node.parentNode.insertBefore(span, after);
      break; // first use only
    }
  });

  // Position the tooltip cleanly inside the viewport near the target term
  function show(el) {
    tip.textContent = el.dataset.def;
    tip.style.visibility = "hidden";
    tip.classList.add("on");
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 8));
    const top = r.top - h - 10 < 8 ? r.bottom + 10 : r.top - h - 10;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
    tip.style.visibility = "visible";
  }
  const hide = () => tip.classList.remove("on");

  // Support hover, keyboard focus, click/tap, and scroll dismissal
  document.addEventListener("mouseover", (e) => { const t = e.target.closest(".term"); if (t) show(t); });
  document.addEventListener("mouseout", (e) => { if (e.target.closest(".term")) hide(); });
  document.addEventListener("focusin", (e) => { const t = e.target.closest(".term"); if (t) show(t); });
  document.addEventListener("focusout", hide);
  document.addEventListener("click", (e) => { const t = e.target.closest(".term"); t ? show(t) : hide(); });
  window.addEventListener("scroll", hide, { passive: true });
}

// Adds prev/next navigation links at the bottom of each reading block
function addReadingNav() {
  const items = [...document.querySelectorAll(".reading")];
  items.forEach((el, i) => {
    const prev = items[i - 1], next = items[i + 1];
    const label = (x) => x.querySelector("h2").textContent;
    const prevLink = prev ? `<a class="prev" href="#${prev.id}"><span>Previous</span><b>${label(prev)}</b></a>` : "";
    const nextLink = next
      ? `<a class="next" href="#${next.id}"><span>Next</span><b>${label(next)}</b></a>`
      : `<a class="next" href="discussion.html"><span>Next page</span><b>Discussion</b></a>`;
    el.insertAdjacentHTML("beforeend", `<nav class="reading-nav" aria-label="Readings navigation">${prevLink}${nextLink}</nav>`);
  });
}

// Adds a floating back-to-top button once the user scrolls down a bit
function addBackToTop() {
  const btn = document.createElement("button");
  btn.id = "backtop";
  btn.type = "button";
  btn.setAttribute("aria-label", "Back to top");
  btn.textContent = "↑";
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(btn);
  const toggle = () => btn.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

// Kicks off all reading page enhancements together
function mountReadingExtras() {
  addTakeaways();
  addGlossary();
  addReadingNav();
  addBackToTop();
}

// Only run on pages that actually have reading sections
if (document.querySelector(".reading")) mountReadingExtras();