const questions = [
  {
    question: "What does HTML stand for?",
    answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language"],
    correct: 0
  },
  {
    question: "Which one is a JavaScript framework?",
    answers: ["Laravel", "React", "Django"],
    correct: 1
  }
];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

function showQuestion() {
  answersEl.innerHTML = "";
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => alert(index === q.correct ? "Correct!" : "Wrong!");
    answersEl.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionEl.textContent = "Quiz Finished!";
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";
  }
};

showQuestion();
