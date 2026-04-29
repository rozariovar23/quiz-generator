const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            {text: "Shark", correct: false},
            {text: "Blue whale", correct: true},
            {text: "Elephant", correct: false},
            {text: "Crocodile", correct: false},
        ]
    },
    {
      question: "Where is the paisa tower located ?",
        answers: [
            {text: "France", correct: false},
            {text: "China", correct: false},
            {text: "Italy", correct: true},
            {text: "Egypt", correct: false},  
        ]
    },
    {
      question: "How many teeths does human has?",
      answers: [
            {text: "30", correct: false},
            {text: "52", correct: false},
            {text: "22", correct: false},
            {text: "32", correct: true},  
        ]
    },
    {
      question: "Which is the capital of Iran?",
      answers: [
            {text: "Islamabad", correct: false},
            {text: "Kula lampur", correct: false},
            {text: "Tehran", correct: true},
            {text: "Paris", correct: false},  
        ]
    },
    {
      question: "Which country is known as the Land of the Rising Sun ?",
      answers: [
            {text: "Japan", correct: true},
            {text: "India", correct: false},
            {text: "Nepal", correct: false},
            {text: "Malaysia", correct: false},  
        ]
    }

];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML="Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}



function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}



function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}


nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();