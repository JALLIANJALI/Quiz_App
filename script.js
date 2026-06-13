const quizData = [
    {question:"What is the capital of India?", options:["New Delhi","Mumbai","Kolkata","Chennai"], answer:"New Delhi"},
    {question:"Which planet is known as the Red Planet?", options:["Earth","Mars","Jupiter","Venus"], answer:"Mars"},
    {question:"Who invented the light bulb?", options:["Edison","Tesla","Newton","Faraday"], answer:"Edison"},
    {question:"What is 5 + 7?", options:["10","12","11","13"], answer:"12"},
    {question:"Largest ocean on Earth?", options:["Atlantic","Indian","Pacific","Arctic"], answer:"Pacific"},
    {question:"Which gas do plants absorb?", options:["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], answer:"Carbon Dioxide"},
    {question:"Who painted Mona Lisa?", options:["Van Gogh","Da Vinci","Picasso","Michelangelo"], answer:"Da Vinci"},
    {question:"What is the boiling point of water?", options:["90°C","100°C","110°C","120°C"], answer:"100°C"},
    {question:"Which is the fastest land animal?", options:["Cheetah","Lion","Tiger","Leopard"], answer:"Cheetah"},
    {question:"Which is the largest planet?", options:["Earth","Jupiter","Saturn","Mars"], answer:"Jupiter"}
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 30;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 30;
    timeEl.textContent = timeLeft;
    timer = setInterval(countdown, 1000);

    nextBtn.classList.add('hidden');

    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;
    optionsEl.innerHTML = '';

    currentQuiz.options.forEach(option => {
        const li = document.createElement('li');
        li.textContent = option;
        li.onclick = () => selectOption(option);
        optionsEl.appendChild(li);
    });
}

function countdown() {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if(timeLeft === 0){
        clearInterval(timer);
        currentQuestion++;
        if(currentQuestion < quizData.length){
            loadQuestion();
        } else {
            showResult();
        }
    }
}

function selectOption(selected) {
    const currentQuiz = quizData[currentQuestion];
    if(selected === currentQuiz.answer){
        score++;
    }
    clearInterval(timer);
    currentQuestion++;
    if(currentQuestion < quizData.length){
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quiz').classList.add('hidden');
    resultEl.classList.remove('hidden');
    scoreEl.textContent = score;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultEl.classList.add('hidden');
    document.getElementById('quiz').classList.remove('hidden');
    loadQuestion();
}

// Load first question
loadQuestion();
