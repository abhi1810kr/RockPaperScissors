let userscore = 0;
let compscore = 0;
let userWin;
let reset = document.querySelector("span");
let display = document.querySelector("button");
let userPoints = document.querySelector("#userPoints");
let compPoints = document.querySelector("#compPoints");

const choices = document.querySelectorAll(".choice");


const compChoiceIdx = () => {
  const options = ["rock", "paper", "scissor"];
  const optionIdx = Math.floor(Math.random() * 3);
  return options[optionIdx];
};

const playGame = (userChoice) => {
  const compChoice = compChoiceIdx();

  if (userChoice === compChoice) {
    display.innerText= "Game Draw!!"
  } else {
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin);
    updateScore();
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

const showWinner = (userWin) => {
  if (userWin) {
    display.innerText= "You Won!!"
    userscore++;
  } else {
    display.innerText= "You Lose!!"
    compscore++;
  }
};

const updateScore = () =>{
  userPoints.innerText = userscore;
  compPoints.innerText = compscore;
}

reset.addEventListener("click", ()=>{
    userPoints.innerText = 0;
    compPoints.innerText = 0;
    userscore = 0;
    compscore = 0;
    display.innerText = "Select Your Option";
})