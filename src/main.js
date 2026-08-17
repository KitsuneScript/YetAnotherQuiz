import readline from 'node:readline/promises';

// Setup Readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
});

// Get Quiz Data
// Return Quiz Data as Object
function getQuizData() {
    const question = 'What is the Name of this Project? ';
    const answers = ['YetAnotherQuiz', 'LetsLernQuiz', 'JustAQuiz', 'Quiz'];
    const solution = 1;

    return {
        question: question,
        answers: answers,
        solution: solution
    };
}

// Build Quiz Display
// Return Quiz as String
function quizBuilder(question, answers) {
    let quiz = question + `\n`;

    for (let i = 1; i <= answers.length; i++) {
        quiz += `\n${i}) ${answers[i - 1]}`;
    }

    return quiz;
}

// Check UserAnswer 
function checkAnswer(userAnswer, solution) {
    if (userAnswer === solution) {
        console.log('Correct!');
    } else {
        console.log('Wrong!');
    }
}

// Setup Quiz
async function quiz() {

    const data = getQuizData();

    const quiz = quizBuilder(data.question, data.answers);

    let userAnswer = Number(await rl.question(`${quiz}\n\nYour Answer: `));

    while (Number.isNaN(userAnswer) || userAnswer < 1 || userAnswer > data.answers.length) {
        userAnswer = Number(await rl.question('Please Select one of the Answers: '));
    }

    checkAnswer(userAnswer, data.solution);
}

// Run the Quiz
await quiz();

rl.close();