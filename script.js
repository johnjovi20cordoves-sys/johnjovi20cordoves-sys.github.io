const questions = [
    { q: "5 + 3", a: 8 },
    { q: "10 - 4", a: 6 },
    { q: "6 × 2", a: 12 },
    { q: "20 ÷ 5", a: 4 },
    { q: "9 + 7", a: 16 },
    { q: "15 - 9", a: 6 },
    { q: "4 × 5", a: 20 },
    { q: "36 ÷ 6", a: 6 },
    { q: "12 + 15", a: 27 },
    { q: "50 - 25", a: 25 }
];

let index = 0;
let score = 0;

// Get elements
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const feedbackEl = document.getElementById("feedback");
const scoreEl = document.getElementById("score");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");

// Show question
function showQuestion() {
    const currentQ = questions[index];
    questionEl.textContent = `Question ${index + 1}: ${currentQ.q}`;
    feedbackEl.textContent = "";
    answerEl.value = "";
    answerEl.disabled = false;
    submitBtn.style.display = "inline-block";
    nextBtn.style.display = "none";
    scoreEl.textContent = `Score: ${score} / ${questions.length}`;
}

// Submit answer
submitBtn.addEventListener("click", function() {
    const userAnswer = Number(answerEl.value);
    const correctAnswer = questions[index].a;

    if (userAnswer === correctAnswer) {
        feedbackEl.textContent = "✅ Correct!";
        score++;
    } else {
        feedbackEl.textContent = `❌ Wrong! Correct answer: ${correctAnswer}`;
    }

    answerEl.disabled = true;
    submitBtn.style.display = "none";
    nextBtn.style.display = "inline-block";
    scoreEl.textContent = `Score: ${score} / ${questions.length}`;
});

// Next question
nextBtn.addEventListener("click", function() {
    index++;
    if (index < questions.length) {
        showQuestion();
    } else {
        questionEl.textContent = "🎉 Quiz Finished!";
        feedbackEl.textContent = `Final Score: ${score} / ${questions.length}`;
        nextBtn.style.display = "none";
    }
});

// Load first question
showQuestion();