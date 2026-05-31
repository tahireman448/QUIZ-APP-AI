const quizData = [
{
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "Home Tool Markup Language",
    c: "Hyper Transfer Machine Language",
    d: "Hyper Text Machine Language",
    correct: "a"
},
{
    question: "Which language is used for styling web pages?",
    a: "HTML",
    b: "CSS",
    c: "Java",
    d: "Python",
    correct: "b"
},
{
    question: "Which language is used for web interactivity?",
    a: "CSS",
    b: "HTML",
    c: "JavaScript",
    d: "SQL",
    correct: "c"
},
{
    question: "Which tag is used for a paragraph?",
    a: "<div>",
    b: "<p>",
    c: "<h1>",
    d: "<span>",
    correct: "b"
},
{
    question: "Which company developed JavaScript?",
    a: "Microsoft",
    b: "Google",
    c: "Netscape",
    d: "Apple",
    correct: "c"
},
{
    question: "Which symbol is used for IDs in CSS?",
    a: ".",
    b: "#",
    c: "*",
    d: "&",
    correct: "b"
},
{
    question: "Which method prints to the console?",
    a: "console.print()",
    b: "print()",
    c: "console.log()",
    d: "log.console()",
    correct: "c"
},
{
    question: "What does CSS stand for?",
    a: "Creative Style Sheets",
    b: "Computer Style Sheets",
    c: "Cascading Style Sheets",
    d: "Colorful Style Sheets",
    correct: "c"
},
{
    question: "Which HTML tag creates a link?",
    a: "<a>",
    b: "<link>",
    c: "<href>",
    d: "<url>",
    correct: "a"
},
{
    question: "Which keyword declares a variable in JavaScript?",
    a: "var",
    b: "let",
    c: "const",
    d: "All of these",
    correct: "d"
},
{
    question: "Which property changes text color in CSS?",
    a: "font-color",
    b: "color",
    c: "text-color",
    d: "background-color",
    correct: "b"
},
{
    question: "Which HTML tag inserts an image?",
    a: "<img>",
    b: "<image>",
    c: "<picture>",
    d: "<src>",
    correct: "a"
},
{
    question: "Which operator checks equality in JS?",
    a: "=",
    b: "==",
    c: ":=",
    d: "=>",
    correct: "b"
},
{
    question: "Which CSS property controls font size?",
    a: "text-size",
    b: "font-style",
    c: "font-size",
    d: "size",
    correct: "c"
},
{
    question: "How do you write a comment in JS?",
    a: "<!-- -->",
    b: "# comment",
    c: "// comment",
    d: "** comment **",
    correct: "c"
},
{
    question: "Which HTML tag is the largest heading?",
    a: "<h6>",
    b: "<heading>",
    c: "<head>",
    d: "<h1>",
    correct: "d"
},
{
    question: "Which CSS property changes background color?",
    a: "bgcolor",
    b: "background",
    c: "background-color",
    d: "color",
    correct: "c"
},
{
    question: "What is DOM?",
    a: "Document Object Model",
    b: "Data Object Management",
    c: "Document Order Method",
    d: "Display Object Model",
    correct: "a"
},
{
    question: "Which loop runs at least once?",
    a: "for",
    b: "while",
    c: "do...while",
    d: "foreach",
    correct: "c"
},
{
    question: "Which array method adds an item to the end?",
    a: "push()",
    b: "pop()",
    c: "shift()",
    d: "unshift()",
    correct: "a"
},
{
    question: "Which method removes the last array element?",
    a: "push()",
    b: "shift()",
    c: "splice()",
    d: "pop()",
    correct: "d"
},
{
    question: "JavaScript is a ___ language.",
    a: "Programming",
    b: "Markup",
    c: "Database",
    d: "Styling",
    correct: "a"
},
{
    question: "Which keyword creates a function?",
    a: "method",
    b: "function",
    c: "func",
    d: "define",
    correct: "b"
},
{
    question: "Which HTML element contains metadata?",
    a: "<body>",
    b: "<footer>",
    c: "<head>",
    d: "<main>",
    correct: "c"
},
{
    question: "Which CSS property makes text bold?",
    a: "font-weight",
    b: "font-bold",
    c: "text-bold",
    d: "weight",
    correct: "a"
},
{
    question: "Which value centers text?",
    a: "middle",
    b: "center",
    c: "left",
    d: "justify",
    correct: "b"
},
{
    question: "Which method converts JSON string to object?",
    a: "JSON.stringify()",
    b: "JSON.convert()",
    c: "JSON.parse()",
    d: "JSON.object()",
    correct: "c"
},
{
    question: "Which symbol starts a CSS class selector?",
    a: "#",
    b: ".",
    c: "@",
    d: "$",
    correct: "b"
},
{
    question: "Which event occurs on button click?",
    a: "onchange",
    b: "onhover",
    c: "onclick",
    d: "onfocus",
    correct: "c"
},
{
    question: "Which HTML tag creates a list item?",
    a: "<li>",
    b: "<ul>",
    c: "<ol>",
    d: "<list>",
    correct: "a"
},
{
    question: "Which company developed React?",
    a: "Google",
    b: "Meta",
    c: "Microsoft",
    d: "Amazon",
    correct: "b"
},
{
    question: "What does API stand for?",
    a: "Application Programming Interface",
    b: "Advanced Program Interface",
    c: "Application Process Integration",
    d: "Applied Program Internet",
    correct: "a"
},
{
    question: "Which keyword stops a loop?",
    a: "stop",
    b: "exit",
    c: "break",
    d: "return",
    correct: "c"
},
{
    question: "Which operator means NOT equal?",
    a: "!=",
    b: "<>",
    c: "!==",
    d: "Both A and C",
    correct: "d"
},
{
    question: "Which tag creates a table row?",
    a: "<td>",
    b: "<th>",
    c: "<tr>",
    d: "<table-row>",
    correct: "c"
},
{
    question: "Which method rounds a number?",
    a: "Math.floor()",
    b: "Math.round()",
    c: "Math.random()",
    d: "Math.max()",
    correct: "b"
},
{
    question: "Which CSS property creates rounded corners?",
    a: "corner-radius",
    b: "border-style",
    c: "border-radius",
    d: "radius",
    correct: "c"
},
{
    question: "Which method joins array elements?",
    a: "concat()",
    b: "join()",
    c: "merge()",
    d: "append()",
    correct: "b"
},
{
    question: "Which HTML tag creates a form?",
    a: "<input>",
    b: "<form>",
    c: "<fieldset>",
    d: "<label>",
    correct: "b"
},
{
    question: "Which CSS property controls spacing inside an element?",
    a: "margin",
    b: "padding",
    c: "gap",
    d: "space",
    correct: "b"
},
{
    question: "Which JS function shows an alert box?",
    a: "message()",
    b: "prompt()",
    c: "alert()",
    d: "confirm()",
    correct: "c"
},
{
    question: "Which operator means AND?",
    a: "&&",
    b: "||",
    c: "!",
    d: "&",
    correct: "a"
},
{
    question: "Which operator means OR?",
    a: "&&",
    b: "||",
    c: "!",
    d: "|",
    correct: "b"
},
{
    question: "Which method finds array length?",
    a: "size",
    b: "count",
    c: "length",
    d: "items",
    correct: "c"
},
{
    question: "Which HTML tag creates a line break?",
    a: "<break>",
    b: "<br>",
    c: "<lb>",
    d: "<newline>",
    correct: "b"
},
{
    question: "Which CSS property changes element width?",
    a: "size",
    b: "height",
    c: "length",
    d: "width",
    correct: "d"
},
{
    question: "Which keyword declares a constant?",
    a: "let",
    b: "var",
    c: "const",
    d: "fixed",
    correct: "c"
},
{
    question: "Which method removes first array item?",
    a: "shift()",
    b: "pop()",
    c: "splice()",
    d: "delete()",
    correct: "a"
},
{
    question: "What does SQL stand for?",
    a: "Structured Query Language",
    b: "Simple Query Language",
    c: "Standard Question Language",
    d: "System Query Logic",
    correct: "a"
},
{
    question: "Which symbol is used for template literals?",
    a: "'",
    b: "\"",
    c: "`",
    d: "~",
    correct: "c"
}
];

const question = document.getElementById("question");
const opt1 = document.getElementById("opt1");
const opt2 = document.getElementById("opt2");
const opt3 = document.getElementById("opt3");
const opt4 = document.getElementById("opt4");

const answers = document.querySelectorAll("input[name='answer']");
const nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    deselectAnswers();

    const q = quizData[currentQuestion];

    question.innerText = q.question;
    opt1.innerText = q.a;
    opt2.innerText = q.b;
    opt3.innerText = q.c;
    opt4.innerText = q.d;
}

function deselectAnswers() {
    answers.forEach(answer => {
        answer.checked = false;
    });
}

function getSelected() {
    let answer;

    answers.forEach((radio, index) => {
        if (radio.checked) {
            answer = ["a","b","c","d"][index];
        }
    });

    return answer;
}

nextBtn.addEventListener("click", () => {

    const selected = getSelected();

    if (!selected) {
        alert("Please select an answer");
        return;
    }

    if (selected === quizData[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz-box").innerHTML = `
            <h2>Your Score: ${score}/${quizData.length}</h2>
            <button onclick="location.reload()">Play Again</button>
        `;
    }
});

loadQuestion();