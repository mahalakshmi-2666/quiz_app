// ===============================
// QUIZ MASTER - JAVASCRIPT
// ===============================

// Quiz Questions
const quizData = {
    "General Knowledge": [
        {
            question: "What is the capital of India?",
            options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
            answer: "New Delhi"
        },
        {
            question: "Which is the largest ocean in the world?",
            options: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
            answer: "Pacific Ocean"
        },
        {
            question: "How many days are there in a leap year?",
            options: ["365", "366", "364", "360"],
            answer: "366"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            answer: "Mars"
        },
        {
            question: "Which is the national animal of India?",
            options: ["Lion", "Elephant", "Bengal Tiger", "Leopard"],
            answer: "Bengal Tiger"
        }
    ],

    "Science": [
        {
            question: "What is the chemical symbol for water?",
            options: ["CO2", "O2", "H2O", "NaCl"],
            answer: "H2O"
        },
        {
            question: "Which organ pumps blood throughout the human body?",
            options: ["Brain", "Heart", "Lungs", "Kidney"],
            answer: "Heart"
        },
        {
            question: "Which gas do plants absorb during photosynthesis?",
            options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
            answer: "Carbon dioxide"
        },
        {
            question: "What is the nearest star to Earth?",
            options: ["Sirius", "Sun", "Polaris", "Vega"],
            answer: "Sun"
        },
        {
            question: "What is the basic unit of life?",
            options: ["Atom", "Tissue", "Cell", "Organ"],
            answer: "Cell"
        }
    ],

    "Mathematics": [
        {
            question: "What is 15 × 4?",
            options: ["45", "50", "60", "65"],
            answer: "60"
        },
        {
            question: "What is the square root of 144?",
            options: ["10", "11", "12", "14"],
            answer: "12"
        },
        {
            question: "What is the value of 25% of 200?",
            options: ["25", "40", "50", "75"],
            answer: "50"
        },
        {
            question: "How many degrees are there in a right angle?",
            options: ["45°", "90°", "180°", "360°"],
            answer: "90°"
        },
        {
            question: "What is 12 + 18 ÷ 3?",
            options: ["10", "18", "20", "30"],
            answer: "18"
        }
    ],

    "Computer Science": [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"
            ],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which language is used to style web pages?",
            options: ["HTML", "CSS", "Python", "SQL"],
            answer: "CSS"
        },
        {
            question: "Which of these is a JavaScript data type?",
            options: ["Boolean", "Browser", "Website", "Keyboard"],
            answer: "Boolean"
        },
        {
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            answer: "Central Processing Unit"
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: ["<!-- -->", "//", "**", "##"],
            answer: "//"
        }
    ],

    "Sports": [
        {
            question: "How many players are there in a cricket team?",
            options: ["9", "10", "11", "12"],
            answer: "11"
        },
        {
            question: "Which sport is associated with Wimbledon?",
            options: ["Football", "Tennis", "Cricket", "Hockey"],
            answer: "Tennis"
        },
        {
            question: "How many rings are there in the Olympic symbol?",
            options: ["4", "5", "6", "7"],
            answer: "5"
        },
        {
            question: "Which country won the FIFA World Cup in 2022?",
            options: ["France", "Brazil", "Argentina", "Germany"],
            answer: "Argentina"
        },
        {
            question: "Which sport uses a shuttlecock?",
            options: ["Tennis", "Badminton", "Volleyball", "Table Tennis"],
            answer: "Badminton"
        }
    ],

    "History": [
        {
            question: "Who was the first Prime Minister of India?",
            options: [
                "Mahatma Gandhi",
                "Jawaharlal Nehru",
                "Sardar Patel",
                "Subhas Chandra Bose"
            ],
            answer: "Jawaharlal Nehru"
        },
        {
            question: "In which year did India gain independence?",
            options: ["1945", "1946", "1947", "1950"],
            answer: "1947"
        },
        {
            question: "Who built the Taj Mahal?",
            options: ["Akbar", "Shah Jahan", "Babur", "Aurangzeb"],
            answer: "Shah Jahan"
        },
        {
            question: "Who is known as the Father of the Nation in India?",
            options: [
                "Bhagat Singh",
                "Mahatma Gandhi",
                "Jawaharlal Nehru",
                "B. R. Ambedkar"
            ],
            answer: "Mahatma Gandhi"
        },
        {
            question: "Where did the French Revolution begin?",
            options: ["England", "France", "Germany", "Italy"],
            answer: "France"
        }
    ]
};


// ===============================
// DOM ELEMENTS
// ===============================

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const leaderboardScreen = document.getElementById("leaderboard-screen");

const playerNameInput = document.getElementById("player-name");
const categorySelect = document.getElementById("category");

const startBtn = document.getElementById("start-btn");
const checkBtn = document.getElementById("check-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options-container");
const timerElement = document.getElementById("timer");
const feedbackElement = document.getElementById("feedback");


// ===============================
// QUIZ VARIABLES
// ===============================

let playerName = "";
let selectedCategory = "";
let questions = [];

let currentQuestion = 0;
let selectedAnswers = [];
let checkedAnswers = [];
let remainingTimes = [];

let timerInterval = null;
let autoNextTimeout = null;

const QUESTION_TIME = 15;


// ===============================
// LOCAL STORAGE
// ===============================

function getLeaderboard() {
    try {
        const data = JSON.parse(
            localStorage.getItem("quizLeaderboard") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function updateBestScore() {
    const leaderboard = getLeaderboard();

    const best = leaderboard.reduce(
        (max, item) => Math.max(max, Number(item.percentage) || 0),
        0
    );

    document.getElementById("best-score").textContent = best + "%";
}

updateBestScore();


// ===============================
// SCREEN NAVIGATION
// ===============================

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(section => {
        section.classList.remove("active");
    });

    screen.classList.add("active");
}


// ===============================
// SHUFFLE FUNCTION
// ===============================

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ===============================
// START QUIZ
// ===============================

function startQuiz() {
    playerName = playerNameInput.value.trim();

    if (playerName === "") {
        alert("Please enter your name!");
        playerNameInput.focus();
        return;
    }

    selectedCategory = categorySelect.value;

    questions = shuffleArray(quizData[selectedCategory]).map(item => ({
        ...item,
        options: shuffleArray(item.options)
    }));

    currentQuestion = 0;

    selectedAnswers = Array(questions.length).fill(null);
    checkedAnswers = Array(questions.length).fill(false);
    remainingTimes = Array(questions.length).fill(QUESTION_TIME);

    document.getElementById("display-name").textContent = playerName;

    document.getElementById("quiz-category").textContent = selectedCategory;

    showScreen(quizScreen);

    loadQuestion();
}

startBtn.addEventListener("click", startQuiz);


// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion() {
    clearInterval(timerInterval);
    clearTimeout(autoNextTimeout);

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    optionsContainer.innerHTML = "";

    const answered = checkedAnswers[currentQuestion];

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        if (selectedAnswers[currentQuestion] === option) {
            button.classList.add("selected");
        }

        if (answered) {
            button.disabled = true;

            if (option === q.answer) {
                button.classList.add("correct");
            } else if (option === selectedAnswers[currentQuestion]) {
                button.classList.add("wrong");
            }
        } else {
            button.addEventListener("click", () => selectAnswer(option));
        }

        optionsContainer.appendChild(button);
    });

    // Question number
    document.getElementById("question-count").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    // Progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-fill").style.width = progress + "%";

    document.getElementById("progress-percent").textContent =
        Math.round(progress) + "%";

    // Navigation buttons
    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz ✓"
            : "Next →";

    checkBtn.style.display = answered ? "none" : "inline-block";
    checkBtn.disabled = selectedAnswers[currentQuestion] === null;

    nextBtn.disabled = !answered;

    // Feedback
    feedbackElement.className = "feedback";
    feedbackElement.textContent = "";

    if (answered) {
        showFeedback();
        updateTimerDisplay();
    } else {
        startTimer();
    }
}


// ===============================
// SELECT ANSWER
// ===============================

function selectAnswer(option) {
    if (checkedAnswers[currentQuestion]) return;

    selectedAnswers[currentQuestion] = option;

    document.querySelectorAll(".option").forEach(button => {
        button.classList.remove("selected");
    });

    const buttons = [...document.querySelectorAll(".option")];

    buttons.forEach(button => {
        const displayedOption = button.textContent.slice(3);

        if (displayedOption === option) {
            button.classList.add("selected");
        }
    });

    checkBtn.disabled = false;
}


// ===============================
// CHECK ANSWER
// ===============================

function checkAnswer() {
    if (checkedAnswers[currentQuestion]) return;

    if (selectedAnswers[currentQuestion] === null) {
        return;
    }

    checkedAnswers[currentQuestion] = true;

    clearInterval(timerInterval);

    loadQuestion();
}

checkBtn.addEventListener("click", checkAnswer);


// ===============================
// DISPLAY FEEDBACK
// ===============================

function showFeedback() {
    const correctAnswer = questions[currentQuestion].answer;
    const selectedAnswer = selectedAnswers[currentQuestion];

    feedbackElement.classList.add("show");

    if (selectedAnswer === correctAnswer) {
        feedbackElement.classList.add("success");

        feedbackElement.textContent =
            "🎉 Correct! Great job!";
    } else {
        feedbackElement.classList.add("error");

        feedbackElement.textContent =
            selectedAnswer === null
                ? `⏰ Time's up! Correct answer: ${correctAnswer}`
                : `❌ Incorrect! Correct answer: ${correctAnswer}`;
    }
}


// ===============================
// TIMER
// ===============================

function updateTimerDisplay() {
    timerElement.textContent = remainingTimes[currentQuestion];

    timerElement.parentElement.classList.toggle(
        "warning",
        remainingTimes[currentQuestion] <= 5
    );
}

function startTimer() {
    clearInterval(timerInterval);

    updateTimerDisplay();

    if (checkedAnswers[currentQuestion]) return;

    timerInterval = setInterval(() => {
        remainingTimes[currentQuestion]--;

        updateTimerDisplay();

        if (remainingTimes[currentQuestion] <= 0) {
            clearInterval(timerInterval);

            // Automatically mark the unanswered question
            checkedAnswers[currentQuestion] = true;

            loadQuestion();

            // Automatically move to next question
            autoNextTimeout = setTimeout(() => {
                if (currentQuestion < questions.length - 1) {
                    currentQuestion++;
                    loadQuestion();
                } else {
                    showResults();
                }
            }, 1200);
        }
    }, 1000);
}


// ===============================
// NEXT QUESTION
// ===============================

function nextQuestion() {
    if (!checkedAnswers[currentQuestion]) return;

    clearInterval(timerInterval);
    clearTimeout(autoNextTimeout);

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

nextBtn.addEventListener("click", nextQuestion);


// ===============================
// PREVIOUS QUESTION
// ===============================

function previousQuestion() {
    if (currentQuestion > 0) {
        clearInterval(timerInterval);
        clearTimeout(autoNextTimeout);

        currentQuestion--;

        loadQuestion();
    }
}

prevBtn.addEventListener("click", previousQuestion);


// ===============================
// SHOW RESULTS
// ===============================

function showResults() {
    clearInterval(timerInterval);
    clearTimeout(autoNextTimeout);

    const total = questions.length;

    const correct = questions.reduce((count, question, index) => {
        return count +
            (selectedAnswers[index] === question.answer ? 1 : 0);
    }, 0);

    const incorrect = total - correct;

    const percentage = Math.round((correct / total) * 100);

    document.getElementById("total-questions").textContent = total;
    document.getElementById("correct-answers").textContent = correct;
    document.getElementById("incorrect-answers").textContent = incorrect;

    document.getElementById("percentage").textContent = percentage + "%";

    document.getElementById("final-score").textContent =
        `${correct} / ${total}`;

    // Performance message
    let message;
    let icon;

    if (percentage === 100) {
        message = "Outstanding! You got every question correct! 🌟";
        icon = "🏆";
    } else if (percentage >= 80) {
        message = "Excellent work! You have amazing knowledge! 🎉";
        icon = "🥇";
    } else if (percentage >= 60) {
        message = "Good job! Keep learning and improving! 👏";
        icon = "🥈";
    } else if (percentage >= 40) {
        message = "Nice attempt! A little more practice will help! 💪";
        icon = "📚";
    } else {
        message = "Don't give up! Try again and improve your score! ❤️";
        icon = "💡";
    }

    document.getElementById("result-title").textContent =
        `Well Done, ${playerName}!`;

    document.getElementById("result-message").textContent = message;

    document.getElementById("result-icon").textContent = icon;

    // Save leaderboard result
    saveScore(correct, total, percentage);

    updateBestScore();

    showScreen(resultScreen);
}


// ===============================
// SAVE SCORE
// ===============================

function saveScore(correct, total, percentage) {
    const leaderboard = getLeaderboard();

    leaderboard.push({
        name: playerName,
        category: selectedCategory,
        score: correct,
        total: total,
        percentage: percentage,
        date: new Date().toLocaleDateString()
    });

    // Sort by percentage
    leaderboard.sort((a, b) => {
        return b.percentage - a.percentage || b.score - a.score;
    });

    // Keep only top 10
    const topScores = leaderboard.slice(0, 10);

    try {
        localStorage.setItem(
            "quizLeaderboard",
            JSON.stringify(topScores)
        );
    } catch (error) {
        console.error("Unable to save leaderboard:", error);
    }
}


// ===============================
// RESTART QUIZ
// ===============================

restartBtn.addEventListener("click", () => {
    startQuiz();
});


// ===============================
// GO TO HOME
// ===============================

homeBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    clearTimeout(autoNextTimeout);

    updateBestScore();
    showScreen(welcomeScreen);
});


// ===============================
// LEADERBOARD
// ===============================

const leaderboardBtn = document.getElementById("leaderboard-btn");

const leaderboardHomeBtn =
    document.getElementById("leaderboard-home-btn");

function showLeaderboard() {
    const leaderboard = getLeaderboard();

    const leaderboardList =
        document.getElementById("leaderboard-list");

    leaderboardList.innerHTML = "";

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML =
            "<p>No scores yet. Play your first quiz!</p>";
    } else {
        leaderboard.forEach((item, index) => {
            const row = document.createElement("div");

            row.className = "leaderboard-row";

            const rank = document.createElement("span");
            rank.className = "rank";
            rank.textContent = `#${index + 1}`;

            const info = document.createElement("div");
            info.className = "player-info";

            const name = document.createElement("strong");
            name.textContent = item.name;

            const details = document.createElement("small");
            details.textContent =
                `${item.category} • ${item.date}`;

            info.append(name, details);

            const score = document.createElement("span");
            score.className = "player-score";
            score.textContent = `${item.percentage}%`;

            row.append(rank, info, score);

            leaderboardList.appendChild(row);
        });
    }

    showScreen(leaderboardScreen);
}

leaderboardBtn.addEventListener("click", showLeaderboard);

leaderboardHomeBtn.addEventListener("click", () => {
    updateBestScore();
    showScreen(welcomeScreen);
});