let words = [
    { word: "apple", hint: "A red or green fruit" },
    { word: "tiger", hint: "A big wild animal" },
    { word: "pizza", hint: "A popular Italian food" },
    { word: "river", hint: "A natural flowing water" }
];

let selectedWord = "";
let hint = "";
let displayWord = [];
let wrongLetters = [];

function startGame() {
    let randomObj = words[Math.floor(Math.random() * words.length)];
    selectedWord = randomObj.word;
    hint = randomObj.hint;

    displayWord = Array(selectedWord.length).fill("_");
    wrongLetters = [];

    document.getElementById("hint").innerText = "Hint: " + hint;
    document.getElementById("wordDisplay").innerText = displayWord.join(" ");
    document.getElementById("wrongLetters").innerText = "";
    document.getElementById("message").innerText = "";
}

function guessLetter() {
    let letter = document.getElementById("letterInput").value.toLowerCase();
    document.getElementById("letterInput").value = "";

    if (!letter || !letter.match(/[a-z]/)) {
        alert("Please enter a valid letter!");
        return;
    }

    if (displayWord.includes(letter) || wrongLetters.includes(letter)) {
        document.getElementById("message").innerText = "Already guessed!";
        return;
    }

    let correct = false;

    for (let i = 0; i < selectedWord.length; i++) {
        if (selectedWord[i] === letter) {
            displayWord[i] = letter;
            correct = true;
        }
    }

    if (!correct) {
        wrongLetters.push(letter);
        document.getElementById("wrongLetters").innerText = wrongLetters.join(", ");
    }

    document.getElementById("wordDisplay").innerText = displayWord.join(" ");

    if (!displayWord.includes("_")) {
        document.getElementById("message").innerText = "🎉 You guessed the word!";
    }
}

function restartGame() {
    startGame();
}

// Start automatically when page loads
startGame();
