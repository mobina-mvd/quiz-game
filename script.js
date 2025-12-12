const startScreen = $("#start-screen");
const quizScreen = $("#quiz-screen");
const resultScreen = $("#result-screen");
const startButton = $("#start-btn");
const questionText = $("#question-text");
const answersContainer = $("#answers-container");
const currentQuestionSpan = $("#current-question");
const totalQuestionsSpan = $("#total-questions");
const scoreSpan = $("#score");
const finalScoreSpan = $("#final-score");
const maxScoreSpan = $("#max-score");
const resultMessage = $("#result-message");
const restartButton = $("#restart-btn");
const progressBar = $("#progress");

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// Quiz State Vars
let currentQuestionIndex = 0;
let score = 0;
// let answerDisabled = false;

totalQuestionsSpan.text(quizQuestions.length);
maxScoreSpan.text(quizQuestions.length);

$(function () {
  startButton.on("click", startQuiz);
  restartButton.on("click", restartQuiz);
});

function startQuiz() {
  // console.log("Quiz Started");
  currentQuestionIndex = 0;
  score = 0; //توی ری استارت شدن تاثیر داره
  scoreSpan.text("0");

  startScreen.removeClass("active");
  quizScreen.addClass("active");

  showQuestion();
}

function showQuestion() {
  // answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.text(currentQuestionIndex + 1);

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.css("width", progressPercent + "%");

  questionText.text(currentQuestion.question);

  // Question Btns
  answersContainer.html("");

  currentQuestion.answers.forEach((answer) => {
    const createBtn = $("<button>").text(answer.text).addClass("answer-btn");
    $(createBtn).data("correct", answer.correct);

    answersContainer.append(createBtn);
    createBtn.on("click", selectAnswer);
  });
}

function selectAnswer(e) {
  // console.log($(e.target).data("correct"));
  // if (answerDisabled) return;
  // answerDisabled = true;
  const selectedBtn = e.target;
  const isCorrect = $(selectedBtn).data("correct");
  // console.log(isCorrect);
  // console.log(selectedBtn);

  answersContainer.children().each(function () {
    if ($(this).data("correct")) {
      $(this).addClass("correct");
    } else if (this === selectedBtn) {
      $(this).addClass("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.text(score);
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.removeClass("active");
  resultScreen.addClass("active");

  finalScoreSpan.text(score);

  resultMessage.text(showResultMessage());
}

function showResultMessage() {
  const percentage = (score / quizQuestions.length) * 100;
  switch (true) {
    case percentage === 100:
      return "Perfect! You're a genius!";
    case percentage >= 80:
      return "Great job! You know your stuff!";
    case percentage >= 60:
      return "Good effort! Keep learning!";
    case percentage >= 40:
      return "Not bad! Try again to improve!";
    default:
      return "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.removeClass("active");
  quizScreen.addClass("active");
  startQuiz();
}
