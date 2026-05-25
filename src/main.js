import readline from 'node:readline/promises';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
});

const question = 'What is the Name of this Project? ';
const answers = ['YetAnotherQuiz', 'LetsLernQuiz', 'JustAQuiz', 'Quiz'];
const correctAnswer = 1;

var questionText = question + `\n`;

for (let i = 1; i <= answers.length; i++) {
    questionText += `\n${i}) ${answers[i - 1]}`;
};

let answer;

do {
    answer = Number(await rl.question(`${questionText}\n\nYour Answer: `));

    if (Number.isNaN(answer) || answer < 1 || answer > answers.length) {
        console.log('Please Select one of the Answers.');
    }

} while (Number.isNaN(answer) || answer < 1 || answer > answers.length);

if (answer === correctAnswer) {
    console.log('Correct!');
} else {
    console.log('Wrong!');
}

rl.close();