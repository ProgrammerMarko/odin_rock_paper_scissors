// FUNCTIONS
function getComputerChoice() {
  let choice = Math.random(); // choice = [0.0, 1.0]
  choice = choice * 3; // choice = [0.0, 3.0]
  choice = Math.ceil(choice); // choice = [1, 3];
  return choice;
}
