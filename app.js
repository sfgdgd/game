let userscore=0, compscore=0;
let bestOf5=false;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScore=document.querySelector("#user-score");
const compScore=document.querySelector("#comp-score");
const compImg=document.querySelector("#comp-img");
const popup=document.querySelector("#win-popup");

const resetBtn=document.querySelector("#reset-btn");
const modeBtn=document.querySelector("#mode-btn");
const themeBtn=document.querySelector("#theme-toggle");
const timerDisplay=document.querySelector("#timer");

let timeLeft=10,timer;

/* sounds */
const winSound=new Audio("https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3");

/* timer */
function startTimer(){
 clearInterval(timer);
 timeLeft=10;
 timer=setInterval(()=>{
   timeLeft--;
   timerDisplay.innerText="⏳ "+timeLeft;
   if(timeLeft<=0) clearInterval(timer);
 },1000);
}

/* slow motion */
function slowMotion(){
 document.body.style.transition="0.4s";
 document.body.style.transform="scale(.96)";
 setTimeout(()=>document.body.style.transform="scale(1)",400);
}

/* screen shake */
function shake(){
 document.body.classList.add("shake");
 setTimeout(()=>document.body.classList.remove("shake"),400);
}

/* popup */
function showPopup(){
 popup.classList.add("show-popup");
 setTimeout(()=>popup.classList.remove("show-popup"),1200);
}

/* fireworks + trails + sparkles */
function fireworks(){
 const canvas=document.getElementById("confetti");
 const ctx=canvas.getContext("2d");
 canvas.width=innerWidth;
 canvas.height=innerHeight;

 let particles=[];

 for(let i=0;i<120;i++){
   particles.push({
     x:canvas.width/2,
     y:canvas.height/2,
     angle:Math.random()*Math.PI*2,
     speed:Math.random()*7+2,
     life:80,
     color:`hsl(${Math.random()*360},100%,50%)`
   });
 }

 function animate(){
   ctx.fillStyle="rgba(0,0,0,.1)";
   ctx.fillRect(0,0,canvas.width,canvas.height);

   particles.forEach(p=>{
     p.x+=Math.cos(p.angle)*p.speed;
     p.y+=Math.sin(p.angle)*p.speed;
     p.life--;

     ctx.fillStyle=p.color;
     ctx.fillRect(p.x,p.y,3,3);
   });

   particles=particles.filter(p=>p.life>0);

   if(particles.length) requestAnimationFrame(animate);
   else ctx.clearRect(0,0,canvas.width,canvas.height);
 }

 animate();
}

/* computer */
function genComp(){
 const arr=["rock","paper","scissor"];
 return arr[Math.floor(Math.random()*3)];
}

/* winner */
function showWinner(userWin,u,c){
 compImg.src=c+".png";

 if(userWin){
   userscore++;
   userScore.innerText=userscore;
   msg.innerText="YOU WIN!";
   msg.style.background="green";

   winSound.play();
   fireworks();
   slowMotion();
   shake();
   showPopup();
 }else{
   compscore++;
   compScore.innerText=compscore;
   msg.innerText="YOU LOSE!";
   msg.style.background="red";
 }

 if(bestOf5 && (userscore===3||compscore===3)){
   msg.innerText=userscore===3?"🏆 SERIES WON!":"💻 SERIES LOST!";
   resetGame();
 }
}

/* game */
function playGame(choice){
 startTimer();
 const comp=genComp();

 if(choice===comp){
   msg.innerText="Draw!";
   return;
 }

 let win=true;

 if(choice==="rock") win=comp!=="paper";
 else if(choice==="paper") win=comp!=="scissor";
 else win=comp!=="rock";

 showWinner(win,choice,comp);
}

choices.forEach(c=>{
 c.addEventListener("click",()=>playGame(c.id));
});

/* controls */
function resetGame(){
 userscore=compscore=0;
 userScore.innerText=0;
 compScore.innerText=0;
}

resetBtn.onclick=resetGame;

modeBtn.onclick=()=>{
 bestOf5=!bestOf5;
 modeBtn.innerText=bestOf5?"Best of 5 : ON":"Best of 5 : OFF";
};

themeBtn.onclick=()=>{
 document.body.classList.toggle("dark");
};

startTimer();
