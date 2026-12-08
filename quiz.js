// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// Function to Run the Quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Normalize the input
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;

            // Correct answer feedback
            alert("Correct! Well done.");

        } else {

            // Wrong answer feedback
            alert("Wrong! The correct answer is: " +
                  quizQuestions[i].answer);
        }
    }

    // Display final score
    alert(
        "Quiz Over!\nYour final score is " +
        score + " out of " + quizQuestions.length
    );
}

// Start the Quiz
runQuiz();