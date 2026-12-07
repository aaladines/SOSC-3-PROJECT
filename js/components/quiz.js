// Runs the interactive quiz, tracks score, and lets the user retry
function mountQuiz(el) {
  let current = 0, score = 0;

  // Shows the current question or moves to the finish screen
  function question() {
    if (current >= QUIZ.length) return finish();
    const q = QUIZ[current], last = current === QUIZ.length - 1;
    el.innerHTML = `
      <p class="quiz-progress">Question ${current + 1} of ${QUIZ.length}</p>
      <p class="statement">${q.question}</p>
      ${q.options.map((t, i) => `<button class="option" data-i="${i}">${t}</button>`).join("")}
      <div class="feedback" aria-live="polite"></div>`;
    // Lock options, highlight right/wrong choices, and show the explanation
    el.querySelectorAll(".option").forEach((btn) => btn.addEventListener("click", () => {
      if (Number(btn.dataset.i) === q.answer) score++;
      el.querySelectorAll(".option").forEach((o) => {
        o.disabled = true;
        if (Number(o.dataset.i) === q.answer) o.classList.add("is-correct");
        else if (o === btn) o.classList.add("is-wrong");
      });
      const fb = el.querySelector(".feedback");
      fb.innerHTML = `<p>${q.explanation}</p><button id="next">${last ? "See score" : "Next question"}</button>`;
      fb.querySelector("#next").addEventListener("click", () => { current++; question(); });
    }));
  }

  // Shows final score and resets state if they replay
  function finish() {
    el.innerHTML = `
      <h3>You got ${score} of ${QUIZ.length}.</h3>
      <p>${score >= 4 ? "Solid. You’re ready for the essay." : "Worth another pass through the readings."}</p>
      <button id="again">Try again</button>`;
    el.querySelector("#again").addEventListener("click", () => { current = 0; score = 0; question(); });
  }

  question();
}