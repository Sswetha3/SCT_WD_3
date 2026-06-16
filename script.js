// =================================
// SCREENS
// =================================

const welcomeScreen =
document.getElementById("welcomeScreen");

const modeScreen =
document.getElementById("modeScreen");

const difficultyScreen =
document.getElementById("difficultyScreen");

const gameScreen =
document.getElementById("gameScreen");

const winnerScreen =
document.getElementById("winnerScreen");

// =================================
// BUTTONS
// =================================

const startBtn =
document.getElementById("startBtn");

const friendBtn =
document.getElementById("friendBtn");

const robotBtn =
document.getElementById("robotBtn");

const easyBtn =
document.getElementById("easyBtn");

const mediumBtn =
document.getElementById("mediumBtn");

const hardBtn =
document.getElementById("hardBtn");

const restartBtn =
document.getElementById("restartBtn");

const backBtn =
document.getElementById("backBtn");

const playAgainBtn =
document.getElementById("playAgainBtn");

const homeBtn =
document.getElementById("homeBtn");

// =================================
// GAME ELEMENTS
// =================================

const cells =
document.querySelectorAll(".cell");

const statusText =
document.getElementById("statusText");

const robotMood =
document.getElementById("robotMood");

const winnerFace =
document.getElementById("winnerFace");

const winnerTitle =
document.getElementById("winnerTitle");

const winnerMessage =
document.getElementById("winnerMessage");

const playerScore =
document.getElementById("playerScore");

const robotScore =
document.getElementById("robotScore");

const confetti =
document.getElementById("confetti");

// =================================
// VARIABLES
// =================================

let board =
["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let robotMode = false;

let difficulty = "easy";

let playerPoints = 0;

let robotPoints = 0;

// =================================
// WINNING PATTERNS
// =================================

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

// =================================
// START BUTTON
// =================================

startBtn.addEventListener(
"click",
()=>{

welcomeScreen.classList.remove(
"active"
);

modeScreen.classList.add(
"active"
);

}
);

// =================================
// FRIEND MODE
// =================================

friendBtn.addEventListener(
"click",
()=>{

robotMode = false;

startGame();

}
);

// =================================
// ROBOT MODE
// =================================

robotBtn.addEventListener(
"click",
()=>{

robotMode = true;

modeScreen.classList.remove(
"active"
);

difficultyScreen.classList.add(
"active"
);

}
);

// =================================
// DIFFICULTY
// =================================

easyBtn.addEventListener(
"click",
()=>{

difficulty = "easy";

difficultyScreen.classList.remove(
"active"
);

startGame();

}
);

mediumBtn.addEventListener(
"click",
()=>{

difficulty = "medium";

difficultyScreen.classList.remove(
"active"
);

startGame();

}
);

hardBtn.addEventListener(
"click",
()=>{

difficulty = "hard";

difficultyScreen.classList.remove(
"active"
);

startGame();

}
);

// =================================
// START GAME
// =================================

function startGame(){

welcomeScreen.classList.remove(
"active"
);

modeScreen.classList.remove(
"active"
);

difficultyScreen.classList.remove(
"active"
);

winnerScreen.classList.remove(
"active"
);

gameScreen.classList.add(
"active"
);

resetBoard();

}

// =================================
// BACK BUTTON
// =================================

backBtn.addEventListener(
"click",
()=>{

gameScreen.classList.remove(
"active"
);

difficultyScreen.classList.remove(
"active"
);

modeScreen.classList.add(
"active"
);

}
);

// =================================
// CELL CLICK
// =================================

cells.forEach(cell=>{

cell.addEventListener(
"click",
handleCellClick
);

});

function handleCellClick(event){

const index =
event.target.dataset.index;

if(
board[index] !== "" ||
!gameActive
){
return;
}

makeMove(
index,
currentPlayer
);

if(checkWinner()) return;

if(checkDraw()) return;

currentPlayer =
currentPlayer === "X"
? "O"
: "X";

updateStatus();

if(
robotMode &&
currentPlayer === "O"
){

robotMood.innerHTML =
"🤔";

statusText.innerHTML =
"Robo is thinking...";

setTimeout(
robotMove,
700
);

}

}

// =================================
// MAKE MOVE
// =================================

function makeMove(index,player){

board[index] = player;

cells[index].textContent =
player;

cells[index].classList.add(
player === "X"
? "x"
: "o"
);

}

// =================================
// ROBOT AI
// =================================

function robotMove(){

let available=[];

board.forEach(
(v,i)=>{

if(v==="")
available.push(i);

}
);

if(
available.length===0
)return;

// EASY

if(
difficulty==="easy"
){

const move =
available[
Math.floor(
Math.random() *
available.length
)
];

makeMove(move,"O");

}

// MEDIUM

else if(
difficulty==="medium"
){

let move =
findWinningMove("O");

if(move===null){

move =
available[
Math.floor(
Math.random() *
available.length
)
];

}

makeMove(move,"O");

}

// HARD

else{

let move =
findWinningMove("O");

if(move===null){

move =
findWinningMove("X");

}

if(
move===null &&
board[4]===""
){
move = 4;
}

if(move===null){

move =
available[
Math.floor(
Math.random() *
available.length
)
];

}

makeMove(move,"O");

}

if(checkWinner()) return;

if(checkDraw()) return;

currentPlayer = "X";

updateStatus();

}

// =================================
// FIND WINNING MOVE
// =================================

function findWinningMove(player){

for(let pattern of winPatterns){

const [a,b,c] = pattern;

const values = [
board[a],
board[b],
board[c]
];

if(

values.filter(
v=>v===player
).length===2 &&

values.includes("")

){

if(board[a]==="")
return a;

if(board[b]==="")
return b;

if(board[c]==="")
return c;

}

}

return null;

}

// =================================
// STATUS
// =================================

function updateStatus(){

if(robotMode){

if(currentPlayer==="X"){

robotMood.innerHTML =
"😊";

statusText.innerHTML =
"Your Turn!";

}else{

robotMood.innerHTML =
"🤖";

statusText.innerHTML =
"Robo Turn";

}

}else{

statusText.innerHTML =
currentPlayer==="X"
? "Player X Turn"
: "Player O Turn";

}

}

// =================================
// WINNER CHECK
// =================================

function checkWinner(){

for(let pattern of winPatterns){

const [a,b,c] = pattern;

if(

board[a] &&
board[a]===board[b] &&
board[a]===board[c]

){

cells[a].classList.add("win");
cells[b].classList.add("win");
cells[c].classList.add("win");

gameActive = false;

setTimeout(()=>{

showWinner(
board[a]
);

},800);

return true;

}

}

return false;

}

// =================================
// DRAW
// =================================

function checkDraw(){

if(
!board.includes("")
){

gameActive=false;

setTimeout(()=>{

gameScreen.classList.remove(
"active"
);

winnerScreen.classList.add(
"active"
);

winnerFace.innerHTML =
"🤝";

winnerTitle.innerHTML =
"It's A Draw!";

winnerMessage.innerHTML =
"Nobody wins this round.";

},800);

return true;

}

return false;

}

// =================================
// CONFETTI
// =================================

function celebrate(){

for(let i=0;i<60;i++){

const particle =
document.createElement("div");

particle.className =
"particle";

particle.innerHTML =
"🎉";

particle.style.left =
Math.random()*100 + "%";

particle.style.bottom =
"0px";

confetti.appendChild(
particle
);

setTimeout(()=>{

particle.remove();

},2000);

}

}

// =================================
// SHOW WINNER
// =================================

function showWinner(player){

gameScreen.classList.remove(
"active"
);

winnerScreen.classList.add(
"active"
);

if(robotMode){

if(player==="X"){

playerPoints++;

playerScore.textContent =
playerPoints;

winnerFace.innerHTML =
"🥳";

winnerTitle.innerHTML =
"You Won!";

winnerMessage.innerHTML =
"🎉 Congratulations! You defeated Robo!";

celebrate();

}else{

robotPoints++;

robotScore.textContent =
robotPoints;

winnerFace.innerHTML =
"😎";

winnerTitle.innerHTML =
"Robo Won!";

winnerMessage.innerHTML =
"💙 Better luck next time!";

}

}else{

winnerFace.innerHTML =
"🏆";

winnerTitle.innerHTML =
`Player ${player} Wins!`;

winnerMessage.innerHTML =
"🎉 Congratulations!";

celebrate();

}

}

// =================================
// RESET BOARD
// =================================

function resetBoard(){

board =
["","","","","","","","",""];

currentPlayer = "X";

gameActive = true;

cells.forEach(cell=>{

cell.textContent = "";

cell.className = "cell";

});

updateStatus();

}

// =================================
// RESTART
// =================================

restartBtn.addEventListener(
"click",
resetBoard
);

// =================================
// PLAY AGAIN
// =================================

playAgainBtn.addEventListener(
"click",
()=>{

winnerScreen.classList.remove(
"active"
);

gameScreen.classList.add(
"active"
);

resetBoard();

}
);

// =================================
// HOME
// =================================

homeBtn.addEventListener(
"click",
()=>{

winnerScreen.classList.remove(
"active"
);

welcomeScreen.classList.add(
"active"
);

}
);

// =================================
// INITIALIZE
// =================================

updateStatus();