const questions = [
    {
        q: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark"],
        answer: 0
    },
    {
        q: "Which language is used for styling web pages?",
        options: ["HTML", "CSS", "Java"],
        answer: 1
    },
    {
        q: "JavaScript is used for?",
        options: ["Styling", "Structure", "Interactivity"],
        answer: 2
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[current].q;
    const optDiv = document.getElementById("options");
    optDiv.innerHTML = "";

    questions[current].options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(i);
        optDiv.appendChild(btn);
    });
}

function checkAnswer(i) {
    if (i === questions[current].answer) {
        score++;
        alert("Correct!");
    } else {
        alert("Wrong!");
    }
}

function nextQuestion() {
    current++;
    if (current < questions.length) {
        loadQuestion();
    } else {
        alert("Quiz Completed! Score: " + score);
    }
}

loadQuestion();
