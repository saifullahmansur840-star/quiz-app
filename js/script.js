// Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let selectedAnswerIndex = null;

// DOM Elements
const questionElement = document.getElementById('question');
const optionButtons = document.querySelectorAll('.option-btn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const feedbackElement = document.getElementById('feedback');
const quizContent = document.getElementById('quizContent');
const resultsContainer = document.getElementById('resultsContainer');

// Load the first question
loadQuestion();

/**
 * Load and display the current question
 */
function loadQuestion() {
    // Reset state for new question
    answered = false;
    selectedAnswerIndex = null;
    feedbackElement.textContent = '';
    feedbackElement.className = 'feedback';
    nextBtn.disabled = true;

    // Get current question
    const currentQuestion = quizData[currentQuestionIndex];

    // Update question text
    questionElement.textContent = currentQuestion.question;

    // Update answer buttons
    optionButtons.forEach((btn, index) => {
        btn.textContent = currentQuestion.options[index];
        btn.className = 'option-btn';
        btn.disabled = false;
    });

    // Update progress
    updateProgress();
}

/**
 * Update progress bar and text
 */
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
}

/**
 * Handle answer selection
 */
function selectAnswer(index) {
    // Prevent changing answer after selection
    if (answered) return;

    answered = true;
    selectedAnswerIndex = index;
    const currentQuestion = quizData[currentQuestionIndex];
    const isCorrect = index === currentQuestion.correctAnswer;

    // Update button styles
    optionButtons.forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.add('disabled-btn');

        if (i === currentQuestion.correctAnswer) {
            btn.classList.add('correct');
        }

        if (i === index && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });

    // Show feedback
    feedbackElement.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect!';
    feedbackElement.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;

    // Update score
    if (isCorrect) {
        score++;
    }

    // Enable next button
    nextBtn.disabled = false;
}

/**
 * Move to next question
 */
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

/**
 * Display final results
 */
function showResults() {
    quizContent.style.display = 'none';
    resultsContainer.style.display = 'block';

    // Calculate percentage
    const percentage = Math.round((score / quizData.length) * 100);

    // Display score
    document.getElementById('finalScore').textContent = score;
    document.getElementById('percentage').textContent = percentage;

    // Display personalized message
    const resultMessage = document.getElementById('resultMessage');
    let message = '';

    if (percentage === 100) {
        message = '⭐ Perfect Score! You are a genius!';
    } else if (percentage >= 80) {
        message = '🎉 Excellent! You know your stuff!';
    } else if (percentage >= 60) {
        message = '👍 Good Job! Keep learning!';
    } else if (percentage >= 40) {
        message = '📚 Not bad! Review and try again!';
    } else {
        message = '💪 Keep practicing! You\'ll do better next time!';
    }

    resultMessage.textContent = message;
}

/**
 * Restart the quiz
 */
function restartQuiz() {
    // Reset variables
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    selectedAnswerIndex = null;

    // Reset UI
    quizContent.style.display = 'block';
    resultsContainer.style.display = 'none';
    feedbackElement.textContent = '';

    // Load first question
    loadQuestion();
}