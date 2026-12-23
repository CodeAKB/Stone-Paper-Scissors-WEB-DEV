let span1 = document.getElementById("user");
let span2 = document.getElementById("comp");
let button1 = document.getElementById("paper");
let button2 = document.getElementById("scissors");
let button3 = document.getElementById("stone");
let results = document.getElementById("result");
let userScore = 0;
let computerScore = 0;
const paper = 1;
const scissors = 2;
const stone = 3;
let button = document.getElementById("reset");
button.addEventListener("click", () => {
    location.reload();
})
button1.addEventListener("click", () => {
    const computerValue = Math.floor(Math.random()*3) + 1;
    if(paper == computerValue) {
        results.innerText = "Tie! Computer Choosed paper";
    }
    else if(computerValue == scissors) {
        results.innerText = "You Lose! Computer choosed scissors";
        computerScore +=1;
        span2.innerText = computerScore;
    }
    else {
        results.innerText = "You Won! Computer choosed stone";
        userScore += 1;
        span1.innerText = userScore;
    }
})
button2.addEventListener("click", () => {
    const computerValue = Math.floor(Math.random()*3) + 1;
    if(scissors == computerValue) {
        results.innerText = "Tie! Computer Choosed scissors";
    }
    else if(computerValue == stone) {
        results.innerText = "You Lose! Computer choosed stone";
        computerScore +=1;
        span2.innerText = computerScore;
    }
    else {
        results.innerText = "You Won! Computer choosed paper";
        userScore += 1;
        span1.innerText = userScore;
    }
})
button3.addEventListener("click", () => {
    const computerValue = Math.floor(Math.random()*3) + 1;
    if(stone == computerValue) {
        results.innerText = "Tie! Computer Choosed stone";
    }
    else if(computerValue == paper) {
        results.innerText = "You Lose! Computer choosed paper ";
        computerScore +=1;
        span2.innerText = computerScore;
    }
    else {
        results.innerText = "You Won! Computer choosed scissors";
        userScore += 1;
        span1.innerText = userScore;
    }
})