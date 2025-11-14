
var currentScore = document.querySelector('#currentScore');
var highscore = document.querySelector('#highscore');
var timer = document.querySelector('#timer');
var clickButton = document.querySelector('#clickButton');
var startButton = document.querySelector('#startButton');
var statusMessage = document.querySelector('#statusMessage');
var resetButton = document.querySelector("#resetButton");
var pauseButtom =document.querySelector('#pauseButtom');
var reasumeButtom =document.querySelector('#reasumeButtom')
var body =document.querySelector("body");
var maincontainer =document.querySelector(".maincontainer");
var video =document.querySelector(".video");
const subtitle = document.querySelector('.subtitle');
var player =prompt("Enter your name:")
var Age = prompt("Enter your age greater than 18")


if( Age>=18){
maincontainer.style.display="block";
alert("You are eligible for this game! good luck")
}

else{
  maincontainer.style.display ="none";
  alert("You are not eligible for this game! bad luck")
  body.textContent="SO SORRY YOU ARE NOT ELIGIBLE FOR THIS GAME!"
  body.style.backgroundColor ="red"
  body.style.color ="white"
  body.style.fontSize ="2rem"

}

var current = 0;
var high = 0;
var time1 = 10;
var track = false;
var idTrack = null;

function loadContent() {
  dataLoad();
  displayMessage();
}

function dataLoad() {
  var temp = localStorage.getItem('highscore');
  if (temp != null) {
    high = parseInt(temp);
  } else {
    high = 0;
  }
}

function displayMessage() {
  currentScore.textContent = current;
  highscore.textContent = high;
  timer.textContent = time1;
   if(current>20){
   currentScore.style.color="red";
    }
  
}

function statusMsg(msg) {
  statusMessage.textContent = msg;
}

function endGame() {
  clearInterval(idTrack);
  track = false;
 var cps = (current / 10).toFixed(2);
 subtitle.textContent = `You clicked ${cps} time per second`;
 console.log(cps ,"speed");
  clickButton.disabled = true;
  startButton.disabled = false;
  clickButton.innerHTML ="Click me!";
  size=1;
 clickButton.style.transform = 'scale(1)';
 startButton.innerText = "Play Again"
  if (current > high) {
    localStorage.setItem('highscore', current);
    high = current;
    time1=0;
     var h = setTimeout(function(){
       if(current>= high) {
         document.body.style.background = 'gold';
         setTimeout(()=>{
        video.style.display ="block";
         },1000)
       }

  },1000)
 
    displayMessage();
    statusMsg(`${player}  You are win!`);
    alert(`${player} Congratulations 🎉`)
  //  body.style. backgroundColor ="green";
  //  video.style.display ="block";

  } else {
    statusMsg(`${player}  You are loss!`);
     body.style. backgroundColor ="red";
      alert(`${player} loss! Try again`)
       video.style.display ="none";

  }
   
  reasumeButtom.style.display ="none";
}

function startGame() {
  time1 = 10;
  current = 0;
  clickButton.disabled = false;
  track = true;
  startButton.disabled = true;
  resetButton.disabled = false;
  pauseButtom.disabled = false;
  statusMsg("Game started!");
  subtitle.textContent = '';
body.style.backgroundColor ="blue"
  displayMessage();
 
  idTrack = setInterval(function () {
    time1--;
    if (time1 <=0) {
      endGame();
    }
    displayMessage();
  }, 1000);


  var t = setTimeout(function(){
clickButton.innerHTML ="";
  },1000)


  
 
   video.style.display ="none";
   body.style. backgroundColor ="blue";
//   pauseButtom.disabled =true;
}



var size = 1
function clickMe() {
  if (track) {
    current++;
    displayMessage();
  }
   clickButton.style.transform = `scale(${size})`
   size=size+0.1;
   if(size>=1.5){
    size=1.5;
   clickButton.style.transform = 'scale(1.5)';
   }
   video.style.display ="none";
   body.style. backgroundColor ="blue";
}

function resetGame() {
  clearInterval(idTrack);
  clickButton.disabled=true;
  localStorage.clear();
    clickButton.innerHTML ="Click me!";
  subtitle.textContent ='';
  high = 0;
  time1 = 10;
  current = 0;
  displayMessage();
   size=1;
 clickButton.style.transform = 'scale(1)';
  statusMsg("Game has been reset!");
 body.style.backgroundColor ="blue"
 body.style. backgroundColor ="blue";
   reasumeButtom.style.display ="none";
     video.style.display ="none";
}

function pauseGame() {
  clearInterval(idTrack);
  track = true;
  clickButton.disabled = true;
  displayMessage();
  statusMsg("Game has been pause!");
  reasumeButtom.style.display ="block";
   video.style.display ="none";
   subtitle.textContent = '';
   body.style. backgroundColor ="blue";
}

function tryGame() {
  clickButton.disabled = false;
  displayMessage();
  statusMsg("Game has been reasume!");
subtitle.textContent = ``;
  idTrack = setInterval(function () {
    time1--;
    if (time1 < 0) {
      endGame();
    }
    displayMessage();
  }, 1000);
  video.style.display ="none";
  body.style. backgroundColor ="blue";
}

startButton.addEventListener('click', startGame);
clickButton.addEventListener('click', clickMe);
resetButton.addEventListener('click', resetGame);
pauseButtom.addEventListener('click' , pauseGame);
reasumeButtom.addEventListener('click' ,tryGame)
loadContent();

