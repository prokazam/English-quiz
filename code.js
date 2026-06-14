const easyBtn = document.querySelector(".easy");
const mediumBtn = document.querySelector(".medium");
const hardBtn = document.querySelector(".hard");

const quizBlock = document.querySelector(".pytania");
const difficultyBlock = document.querySelector(".sklad");

const questionText = document.querySelector(".pytania p");
const answerButtons = document.querySelectorAll(".zapyt button");

const recordSpan = document.querySelector(".r");

let questions = [];
let score = 0;
let questionIndex = 0;

// Питання Easy
const questionseasy = [
    {
        question: "Як перекласти слово кішка?",
        answers: ["cat", "dog", "weather", "parrot"],
        correct: 0
    },
    {
        question: "Як перекласти слово собака?",
        answers: ["cat", "dog", "width", "time"],
        correct: 1
    },
    {
        question: "Як перекласти слово вода?",
        answers: ["tea", "weather", "water", "cat"],
        correct: 2
    },
    {
        question: "Як перекласти слово time?",
        answers: ["чай", "час", "вода", "сік"],
        correct: 1
    },
    {
        question: "Як перекласти слово water?",
        answers: ["сік", "вода", "чай", "собака"],
        correct: 1
    }
];

// Питання Medium
const questionmedium = [
    {
        question: "Як перекласти слово healthy?",
        answers: ["корисний", "шкідливий", "їжа", "книжка"],
        correct: 0
    },
    {
        question: "Як перекласти слово мета?",
        answers: ["goal", "healthy", "goat", "book"],
        correct: 0
    },
    {
        question: "Як перекласти слово language?",
        answers: ["мова", "голова", "мета", "досвід"],
        correct: 0
    },
    {
        question: "Як перекласти слово experience?",
        answers: ["мова", "голова", "мета", "досвід"],
        correct: 3
    }
];

// Питання Hard
const questionhard = [
    {
        question: "Як перекласти слово внесок?",
        answers: ["Contribution", "Competitive", "Negotiation", "Diversity"],
        correct: 0
    },
    {
        question: "Як перекласти слово decision?",
        answers: ["можливість", "рішення", "згода", "відмова"],
        correct: 1
    },
    {
        question: "Як перекласти слово behaviour?",
        answers: ["мова", "доля", "поведінка", "море"],
        correct: 2
    }
];

// Завантаження рекорду
recordSpan.textContent = localStorage.getItem("record") || 0;

// Запуск тесту
function startQuiz(selectedQuestions) {
    questions = selectedQuestions;
    score = 0;
    questionIndex = 0;

    difficultyBlock.style.display = "none";
    quizBlock.style.display = "block";

    showQuestion();
}

// Показ питання
function showQuestion() {
    const current = questions[questionIndex];

    questionText.textContent = current.question;

    answerButtons.forEach((btn, index) => {
        btn.textContent = current.answers[index];

        btn.style.backgroundColor = "";
        btn.style.color = "";
        btn.disabled = false;

        btn.onclick = () => {

            // Вимикаємо всі кнопки
            answerButtons.forEach(button => {
                button.disabled = true;
            });

            if (index === current.correct) {
                score++;
                btn.style.backgroundColor = "green";
                btn.style.color = "white";
            } else {
                btn.style.backgroundColor = "red";
                btn.style.color = "white";

                answerButtons[current.correct].style.backgroundColor = "green";
                answerButtons[current.correct].style.color = "white";
            }

            setTimeout(() => {
                questionIndex++;

                if (questionIndex < questions.length) {
                    showQuestion();
                } else {
                    finishQuiz();
                }
            }, 1000);
        };
    });
}

// Завершення тесту
function finishQuiz() {
    let record = Number(localStorage.getItem("record")) || 0;

    if (score > record) {
        record = score;
        localStorage.setItem("record", record);
    }

    recordSpan.textContent = record;

    const percent = Math.round((score / questions.length) * 100);

    let message = "";

    if (percent === 100) {
        message = "Відмінно!";
    } else if (percent >= 70) {
        message = "Гарний результат!";
    } else if (percent >= 40) {
        message = "Непогано!";
    } else {
        message = "Потрібно ще потренуватись.";
    }

    quizBlock.innerHTML = `
        <h2>Тест пройдено</h2>
        <p>Ваш результат: ${score} із ${questions.length}</p>
        <p>${percent}% правильних відповідей</p>
        <p>${message}</p>
        <button onclick="location.reload()">Пройти ще раз</button>
    `;
}

// Вибір складності
easyBtn.addEventListener("click", () => startQuiz(questionseasy));
mediumBtn.addEventListener("click", () => startQuiz(questionmedium));
hardBtn.addEventListener("click", () => startQuiz(questionhard));