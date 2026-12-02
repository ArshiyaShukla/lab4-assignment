
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used for styling web pages?",
        answer: "css"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase()"
    },
    {
        question: "Which loop is used to iterate through a set of items?",
        answer: "for"
    },
    {
        question: "Which function displays a popup message?",
        answer: "alert()"
    },
    {
        question: "Which symbol is used for single-line comments?",
        answer: "//"
    },
    {
        question: "Which method removes extra spaces from a string?",
        answer: "trim()"
    }
];

function runQuiz() {

    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer! Well done.");
        } else {
            alert("Incorrect Answer!\nCorrect Answer: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Final Score: " +
        score + " / " + quizQuestions.length);
}

runQuiz();
