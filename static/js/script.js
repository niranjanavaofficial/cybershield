
// PASSWORD STRENGTH CHECKER
function checkPassword() {
    const password = document.getElementById("password").value;
    const result = document.getElementById("password-result");

    if (!password) {
        result.textContent = "Please enter a password.";
        return;
    }

    let score = 0;
    const suggestions = [];

    if (password.length >= 12) score++;
    else suggestions.push("Use at least 12 characters.");

    if (/[A-Z]/.test(password)) score++;
    else suggestions.push("Add an uppercase letter.");

    if (/[a-z]/.test(password)) score++;
    else suggestions.push("Add a lowercase letter.");

    if (/[0-9]/.test(password)) score++;
    else suggestions.push("Add a number.");

    if (/[^A-Za-z0-9]/.test(password)) score++;
    else suggestions.push("Add a special character.");

    const labels = [
        "Very weak", "Weak", "Fair",
        "Good", "Strong", "Very strong"
    ];

    result.innerHTML = `
        <strong>Strength: ${labels[score]}</strong>
        <p>${suggestions.length
            ? suggestions.join("<br>")
            : "Good password characteristics!"}</p>
    `;
}


// URL ANALYZER

async function analyzeURL() {
    const url = document.getElementById("url").value.trim();
    const resultBox = document.getElementById("url-result");

    if (!url) {
        resultBox.textContent = "Please enter a URL.";
        return;
    }

    resultBox.textContent = "Checking URL...";

    try {
        const response = await fetch("/api/analyze-url", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url: url })
        });

        const data = await response.json();

        if (!response.ok) {
            resultBox.textContent = data.error || "Unable to analyse URL.";
            return;
        }

        const warnings = Array.isArray(data.warnings)
            ? data.warnings
            : [];

        resultBox.innerHTML = `
            <h3>${data.status}</h3>
            <p>URL: ${data.url}</p>
            <ul>
                ${warnings.length
                    ? warnings.map(warning => `<li>${warning}</li>`).join("")
                    : "<li>No obvious warning signs found.</li>"
                }
            </ul>
        `;

    } catch (error) {
        resultBox.textContent = "Error connecting to the server.";
        console.error(error);
    }
}




// CYBERSECURITY QUIZ
const questions = [
    {
        question: "What is phishing?",
        options: [
            "A type of computer hardware",
            "A method of stealing information through deception",
            "A programming language",
            "A type of antivirus"
        ],
        answer: 1,
        explanation: "Phishing uses deceptive messages or websites to steal information."
    },
    {
        question: "Which password is generally stronger?",
        options: [
            "123456",
            "password",
            "Niru2027",
            "T!ger#Blue9_River$"
        ],
        answer: 3,
        explanation: "Long, unique and unpredictable passwords are generally stronger."
    },
    {
        question: "What does HTTPS indicate?",
        options: [
            "Encrypted communication with a website",
            "A guaranteed safe website",
            "No viruses",
            "A government website"
        ],
        answer: 0,
        explanation: "HTTPS protects data in transit, but does not prove a website is trustworthy."
    },
    {
        question: "What should you do with a suspicious email attachment?",
        options: [
            "Open it immediately",
            "Forward it to friends",
            "Avoid opening it and verify the sender",
            "Enter your password"
        ],
        answer: 2,
        explanation: "Unexpected attachments can contain malware."
    },
    {
        question: "What is two-factor authentication?",
        options: [
            "Using two usernames",
            "Using two different verification factors",
            "Sharing two passwords",
            "Changing your password twice"
        ],
        answer: 1,
        explanation: "Two-factor authentication adds another layer of account protection."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("quiz-result").textContent = "";
    document.getElementById("next-btn").hidden = true;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.onclick = () => selectAnswer(index);

        options.appendChild(button);
    });

    document.getElementById("score").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
}

function selectAnswer(selected) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll("#options button");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.answer) {
        score++;
        document.getElementById("quiz-result").textContent =
            "Correct! " + q.explanation;
    } else {
        document.getElementById("quiz-result").textContent =
            "Incorrect. " + q.explanation;
    }

    document.getElementById("next-btn").hidden = false;

    if (currentQuestion === questions.length - 1) {
        document.getElementById("next-btn").textContent =
            "See final score";
    }
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        document.getElementById("question").textContent =
            "Quiz completed! 🎉";

        document.getElementById("options").innerHTML = "";

        document.getElementById("quiz-result").textContent =
            `Your score: ${score} / ${questions.length}`;

        document.getElementById("next-btn").hidden = true;

        document.getElementById("score").textContent =
            "Keep learning and stay cyber smart!";
    }
}

loadQuestion();
