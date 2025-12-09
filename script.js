//playGame(5);

// MAIN FUNTION
function playGame(numberOfRounds) {
  let computerScore = 0;
  let humanScore = 0;

  for (i = 0; i < numberOfRounds; i++) {
    playRound(getComputerChoice(), getHumanChoice());
  }

  function playRound(computerChoice, humanChoice) {
    let outcomeMessage;
    let descMessage;

    if (humanChoice === "wrong input") {
      outcomeMessage = "Wrong input!";
      descMessage = "Play again and write input correct!";
      numberOfRounds++;
    }

    if (computerChoice === humanChoice) {
      outcomeMessage = "It is TIE!";
      descMessage = "";
      computerScore++;
      humanScore++;
    } else if (
      (computerChoice === "rock" && humanChoice === "scissors") ||
      (computerChoice === "paper" && humanChoice === "rock") ||
      (computerChoice === "scissors" && humanChoice === "paper")
    ) {
      outcomeMessage = "You LOSE!";
      descMessage = `${computerChoice} beats ${humanChoice}`;
      computerScore++;
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      outcomeMessage = "You WIN!";
      descMessage = `${humanChoice} beats ${computerChoice}`;
      humanScore++;
    }

    console.log(
      `${outcomeMessage} ${descMessage}\nYou: ${humanScore} | Computer: ${computerScore}`
    );
  }

  console.log(`Final score:\nYou: ${humanScore} | Computer: ${computerScore}`);
}

// FUNCTIONS
function getComputerChoice() {
  let choice = Math.random(); // choice = [0.0, 1.0]
  choice = choice * 3; // choice = [0.0, 3.0]
  choice = Math.ceil(choice); // choice = [1, 3];

  // map number to string and returns it
  switch (choice) {
    case 1:
      return "rock";
    case 2:
      return "paper";
    case 3:
      return "scissors";
    default:
      return -1;
  }
}

function getHumanChoice() {
  let choice = prompt("Write your choice (rock, paper, scissors):");
  choice = choice.toLowerCase();

  // check if input legit, otherwise return "wrong input"
  if (choice === "rock" || choice === "paper" || choice === "scissors")
    return choice;
  else return "wrong input";
}
