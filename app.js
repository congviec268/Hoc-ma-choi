let currentSubject = "Tất cả";
let currentTerm = "Tất cả";
let currentIndex = 0;
const answers = {};

const mathScoreEl = document.getElementById("mathScore");
const vietScoreEl = document.getElementById("vietScore");
const engScoreEl = document.getElementById("engScore");
const totalScoreEl = document.getElementById("totalScore");
const progressTextEl = document.getElementById("progressText");
const progressFillEl = document.getElementById("progressFill");
const subjectBadgeEl = document.getElementById("subjectBadge");
const termBadgeEl = document.getElementById("termBadge");
const levelBadgeEl = document.getElementById("levelBadge");
const questionPromptEl = document.getElementById("questionPrompt");
const optionsContainerEl = document.getElementById("optionsContainer");
const feedbackBoxEl = document.getElementById("feedbackBox");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");
const jumpSelect = document.getElementById("jumpSelect");
const filterBtns = document.querySelectorAll(".filter-btn");
const termBtns = document.querySelectorAll(".term-btn");

function getFilteredQuestions() {
  return QUESTIONS.filter((q) => {
    const matchSubject = currentSubject === "Tất cả" || q.subject === currentSubject;
    const matchTerm = currentTerm === "Tất cả" || q.term === currentTerm;
    return matchSubject && matchTerm;
  });
}

function updateScores() {
  let math = 0;
  let viet = 0;
  let eng = 0;
  QUESTIONS.forEach((q) => {
    if (answers[q.id] === q.correctIndex) {
      if (q.subject === "Toán") math += 1;
      if (q.subject === "Tiếng Việt") viet += 1;
      if (q.subject === "Tiếng Anh") eng += 1;
    }
  });
  mathScoreEl.textContent = `${math}/30`;
  vietScoreEl.textContent = `${viet}/30`;
  engScoreEl.textContent = `${eng}/30`;
  totalScoreEl.textContent = `${math + viet + eng}/${QUESTIONS.length}`;
}

function populateJumpSelect(list) {
  jumpSelect.innerHTML = "";
  list.forEach((q, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    const doneMark = answers[q.id] !== undefined ? " ✓" : "";
    opt.textContent = `${q.subject} - ${q.exam} (${q.term})${doneMark}`;
    if (idx === currentIndex) opt.selected = true;
    jumpSelect.appendChild(opt);
  });
}

function renderQuestion() {
  const list = getFilteredQuestions();
  if (list.length === 0) return;
  if (currentIndex >= list.length) currentIndex = 0;
  if (currentIndex < 0) currentIndex = 0;

  populateJumpSelect(list);

  const q = list[currentIndex];
  const selected = answers[q.id];

  progressTextEl.textContent = `Câu ${currentIndex + 1} / ${list.length}`;
  progressFillEl.style.width = `${((currentIndex + 1) / list.length) * 100}%`;

  subjectBadgeEl.textContent = `${q.subject} • ${q.exam}`;
  subjectBadgeEl.className = "badge subject";
  if (q.subject === "Tiếng Việt") subjectBadgeEl.classList.add("vietnamese");
  if (q.subject === "Tiếng Anh") subjectBadgeEl.classList.add("english");

  termBadgeEl.textContent = q.term;
  levelBadgeEl.textContent = q.level;
  questionPromptEl.textContent = q.prompt;

  optionsContainerEl.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;

    if (selected !== undefined) {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selected) {
        btn.classList.add("wrong");
      }
    }

    btn.addEventListener("click", () => {
      if (answers[q.id] !== undefined) return;
      answers[q.id] = idx;
      updateScores();
      renderQuestion();
    });

    optionsContainerEl.appendChild(btn);
  });

  if (selected !== undefined) {
    const isCorrect = selected === q.correctIndex;
    feedbackBoxEl.className = `feedback-box ${isCorrect ? "correct" : "wrong"}`;
    feedbackBoxEl.textContent = isCorrect
      ? q.explanation
      : `Chưa đúng rồi! Đáp án đúng là "${q.options[q.correctIndex]}". ${q.explanation}`;
  } else {
    feedbackBoxEl.className = "feedback-box hidden";
    feedbackBoxEl.textContent = "";
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === list.length - 1;
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentSubject = btn.dataset.filter;
    currentIndex = 0;
    renderQuestion();
  });
});

termBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    termBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentTerm = btn.dataset.term;
    currentIndex = 0;
    renderQuestion();
  });
});

jumpSelect.addEventListener("change", (e) => {
  currentIndex = Number(e.target.value);
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  const list = getFilteredQuestions();
  if (currentIndex < list.length - 1) {
    currentIndex += 1;
    renderQuestion();
  }
});

resetBtn.addEventListener("click", () => {
  Object.keys(answers).forEach((k) => delete answers[k]);
  currentIndex = 0;
  updateScores();
  renderQuestion();
});

updateScores();
renderQuestion();
