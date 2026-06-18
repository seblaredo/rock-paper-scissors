console.log("Hello World");



function getComputerChoice() {
    let intChoice = Math.trunc(Math.random() * 3);
    let stringChoice;
    switch (intChoice) {
        case 0: stringChoice = "rock"; break;
        case 1: stringChoice = "paper"; break;
        case 2: stringChoice = "scissors"; break;
    }
    return stringChoice;
}

function getHumanChoice() {
    return prompt("What is your move?");
}

function humanLost(humanChoice, computerChoice) {
    let humanLost = false;
    if (humanChoice === "rock" && computerChoice === "paper") {
        humanLost = true;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
        humanLost = true;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
        humanLost = true;
    }
    return humanLost;
}



function playGame() {
    function playRound(humanChoice, computerChoice) {
        let lowercaseHumanChoice = humanChoice.toLowerCase();
        let lowercaseComputerChoice = computerChoice.toLowerCase();
        let winner;
        if (lowercaseHumanChoice === lowercaseComputerChoice) {
            latestDisplay.textContent = "Its a tie!";
            winner = "none";
        } else if (humanLost(lowercaseHumanChoice, lowercaseComputerChoice)) {
            latestDisplay.textContent = `You lose! ${lowercaseComputerChoice} beats ${lowercaseHumanChoice}`;
            winner = "computer";
        } else {
            latestDisplay.textContent = `You win! ${lowercaseHumanChoice} beats ${lowercaseComputerChoice}`;
            winner = "player";
        }
        return winner;
    }
    let humanScore = 0;
    let computerScore = 0;

    const buttons = document.querySelector(".options");
    const latestDisplay = document.querySelector(".latest");
    const playerDisplay = document.querySelector(".scoreP");
    const compDisplay = document.querySelector(".scoreC");
    const winnerDisplay = document.querySelector(".winner");

    buttons.addEventListener('click', function handler(e) {
        let option = "";
        let target = e.target;
        option = target.id;
        winner = playRound(option, getComputerChoice());
        if (winner === "player") {
            playerDisplay.textContent = `Player: ${++humanScore}`;
        } else if (winner === "computer") {
            compDisplay.textContent = `Computer: ${++computerScore}`;
        }

        if (humanScore >= 5 || computerScore >= 5) {
            buttons.removeEventListener('click', handler);
            if (humanScore > computerScore) {
                winnerDisplay.textContent = `You win! Score: ${humanScore} vs ${computerScore}`;
            } else {
                winnerDisplay.textContent = `You lose! Score: ${humanScore} vs ${computerScore}`;
            }
        }
    });


}

playGame();