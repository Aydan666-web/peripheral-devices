const questions = [
  { q: "Which device is mainly used to enter text into a computer?", a: ["Monitor", "Keyboard", "Speaker", "Projector"], correct: 1, why: "A keyboard sends letters, numbers and commands to the computer." },
  { q: "Which of these is an output device?", a: ["Microphone", "Scanner", "Monitor", "Mouse"], correct: 2, why: "A monitor displays information processed by the computer." },
  { q: "What is the main purpose of a USB flash drive?", a: ["To print documents", "To store and transfer files", "To record sound", "To display images"], correct: 1, why: "A USB flash drive uses flash memory to store portable files." },
  { q: "Which connection commonly carries digital video and audio to a display?", a: ["HDMI", "Bluetooth", "USB-A only", "Wi-Fi"], correct: 0, why: "HDMI carries digital video and audio to compatible displays." },
  { q: "Which device can both receive touch and display information?", a: ["Printer", "Traditional speaker", "Touchscreen", "Projector"], correct: 2, why: "A touchscreen displays output and detects the user's touch as input." }
];
let current = 0, score = 0, selected = false;
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
function renderQuestion() {
  selected = false;
  const item = questions[current];
  document.getElementById("progressText").textContent = `QUESTION ${current + 1} OF ${questions.length}`;
  document.getElementById("scoreText").textContent = `SCORE: ${score}`;
  document.getElementById("progressBar").style.width = `${((current + 1) / questions.length) * 100}%`;
  questionEl.textContent = item.q;
  feedbackEl.textContent = "Choose the best answer.";
  nextBtn.disabled = true;
  nextBtn.textContent = current === questions.length - 1 ? "See results →" : "Next question →";
  answersEl.innerHTML = "";
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = `${String.fromCharCode(65 + index)}.  ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
}
function chooseAnswer(index) {
  if (selected) return;
  selected = true;
  const item = questions[current];
  const buttons = [...answersEl.children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    if (i === index && i !== item.correct) button.classList.add("wrong");
  });
  if (index === item.correct) {
    score++;
    feedbackEl.textContent = `Correct! ${item.why}`;
  } else {
    feedbackEl.textContent = `Not quite. ${item.why}`;
  }
  document.getElementById("scoreText").textContent = `SCORE: ${score}`;
  nextBtn.disabled = false;
}
nextBtn.addEventListener("click", () => {
  if (!selected) return;
  current++;
  if (current < questions.length) renderQuestion();
  else {
    document.getElementById("quizContent").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");
    document.getElementById("resultMessage").textContent = `You scored ${score} out of ${questions.length}. ${score === 5 ? "Excellent work — you know your peripherals!" : "Review the device guide and try again to improve your score."}`;
  }
});
document.getElementById("restartBtn").addEventListener("click", () => {
  current = 0; score = 0;
  document.getElementById("quizContent").classList.remove("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  renderQuestion();
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(link => link.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
renderQuestion();