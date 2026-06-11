console.log("Hello World");



function getComputerChoice() {
    let intChoice = Math.trunc(Math.random()*3);
    let stringChoice;
    switch(intChoice){
        case 0:  stringChoice = "rock"; break;
        case 1:  stringChoice = "paper"; break;
        case 2:  stringChoice = "scissors"; break;
    }
    return stringChoice;
}

function getHumanChoice() {
    return prompt("What is your move?");
}

function humanLost(humanChoice, computerChoice){
    let humanLost = false;
    if (humanChoice === "rock" && computerChoice === "paper"){
        humanLost = true;
    } else if (humanChoice === "paper" && computerChoice === "scissors"){
        humanLost = true;
    } else if (humanChoice === "scissors" && computerChoice === "rock"){
        humanLost = true;
    }
    return humanLost;
}



function playGame(){
    function playRound(humanChoice, computerChoice){
        let lowercaseHumanChoice = humanChoice.toLowerCase();
        let lowercaseComputerChoice = computerChoice.toLowerCase();
        let winner;
        if (lowercaseHumanChoice === lowercaseComputerChoice){
            console.log("Its a tie!");
            winner = "none";
        } else if (humanLost(lowercaseHumanChoice, lowercaseComputerChoice)){
            console.log(`You lose! ${lowercaseComputerChoice} beats ${lowercaseHumanChoice}`);
            winner = "computer";
        } else {
            console.log(`You win! ${lowercaseHumanChoice} beats ${lowercaseComputerChoice}`)
            winner = "player";
        }
        return winner;
    }
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < 5; i++){
        switch(playRound(getHumanChoice(), getComputerChoice())){
            case "player": ++humanScore; break;
            case "computer": ++computerScore; break;
            default: break;
        }
    }

    if (humanScore > computerScore){
        console.log(`You win! Score: ${humanScore} vs ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`You lose! Score: ${humanScore} vs ${computerScore}`)
    } else {
        console.log(`Score tied at ${humanScore}`);
    }
}

playGame();