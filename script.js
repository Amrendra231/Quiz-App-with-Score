const questions = [
    {
        question: "Which language is used for web page styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "let", "float"],
        answer: "var"
    },
    {
        question: "Which method is used to print output in JavaScript console?",
        options: ["print()", "console.log()", "display()", "write()"],
        answer: "console.log()"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Apple"],
        answer: "Netscape"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["#", "//", "<!-- -->", "**"],
        answer: "//"
    }
];


// Selecting HTML elements
const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");


// Variables
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";


// Load Question Function
function loadQuestion() {

    nextBtn.disabled = true;
    selectedAnswer = "";

    let current = questions[currentQuestion];

    question.innerText = current.question;

    options.innerHTML = "";


    current.options.forEach(option => {

        let button = document.createElement("button");

        button.innerText = option;

        button.classList.add("option-btn");


        button.addEventListener("click", function(){

            document
            .querySelectorAll(".option-btn")
            .forEach(btn => btn.classList.remove("selected"));


            button.classList.add("selected");

            selectedAnswer = option;

            nextBtn.disabled = false;

        });


        options.appendChild(button);

    });

}


// Next Button
nextBtn.addEventListener("click", function(){

    if(selectedAnswer === questions[currentQuestion].answer){

        score++;

    }


    currentQuestion++;


    if(currentQuestion < questions.length){

        loadQuestion();

    }
    else{

        showResult();

    }

});
let message = "";

if (score === 5) {
    message = "🏆 Perfect!";
} 
else if (score >= 4) {
    message = "🎉 Excellent!";
}
else if (score >= 3) {
    message = "👍 Good Job!";
}
else if (score >= 2) {
    message = "🙂 Keep Learning!";
}
else {
    message = "💪 Keep Practicing!";
}


// Show Result
function showResult(){

    quizBox.classList.add("hidden");

    resultBox.classList.remove("hidden");

    scoreText.innerHTML = `
    <h2>${message}</h2>
     <p>Your Score: ${score} / ${questions.length}</p>`;

}


// Restart Quiz
restartBtn.addEventListener("click", function(){

    currentQuestion = 0;

    score = 0;

    resultBox.classList.add("hidden");

    quizBox.classList.remove("hidden");

    loadQuestion();

});


// Start Quiz
loadQuestion();
