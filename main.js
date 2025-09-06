
let computerMove='';
function Move(){
let num=Math.random();
if(num>=0 && num<1/3){
  computerMove='rock';
}
else if(num>=1/3 && num<2/3){
  computerMove='paper';
}
else if(num>=2/3 && num<=1){
  computerMove='scissor';
}
return computerMove;
}
let computer_score=0;
let my_score=0;
let final_result='';
let result='';
function getresult(click){
  let computerMove=Move();
  if(click==='rock'){
    if(computerMove==='rock'){
      result='TIE';
    }
    else if(computerMove==='paper'){
      result='YOU LOST';
      computer_score+=1;
    }
    else{
      result='YOU WON';
      my_score+=1;
    }
  }
  else if(click==='paper'){
    if(computerMove==='rock'){
      result='YOU WON';
      my_score+=1;
    }
    else if(computerMove==='paper'){
      result='TIE';
    }
    else{
      result='YOU LOST';
      computer_score+=1;
    }
    
  }
  else{
    if(computerMove==='rock'){
      result='YOU LOST';
      computer_score+=1;
    }
    else if(computerMove==='paper'){
      result='YOU WON';
      my_score+=1;
    }
    else{
      result='TIE';
    }
    
  }
document.querySelector(".add1").textContent=`YOUR MOVE WAS ${click.toUpperCase()}. COMPUTERS MOVE WAS ${computerMove.toUpperCase()}.SO ${result.toUpperCase()}`;
document.querySelector(".add2").textContent = `MY SCORE : ${my_score}`;
document.querySelector(".add3").textContent = `COMPUTER SCORE : ${computer_score}`;

}
function result1(){
  if(my_score>computer_score){
    final_result='YOU WON'
  }
  else if(computer_score>my_score){
    final_result='YOU LOST'
  }
  else{
    final_result="IT'S A TIE";
  }
  document.querySelector(".result").textContent=`${final_result}`;
  document.querySelector(".paper").classList.add("disabled");
  document.querySelector(".rock").classList.add("disabled");
  document.querySelector(".scissor").classList.add("disabled");
}
function start1(){
  my_score=0;
  computer_score=0;
  final_result = '';
  result = '';


  document.querySelector(".add1").textContent = '';
  document.querySelector(".add2").textContent = `MY SCORE : 0`;
  document.querySelector(".add3").textContent = `COMPUTER SCORE : 0`;
  document.querySelector(".result").textContent = '';

  document.querySelector(".paper").classList.remove("disabled");
  document.querySelector(".rock").classList.remove("disabled");
  document.querySelector(".scissor").classList.remove("disabled");
}

document.addEventListener("DOMContentLoaded", () => {
document.querySelector(".paper").addEventListener("click",()=> getresult("paper"));
document.querySelector(".rock").addEventListener("click",()=> getresult("rock"));
document.querySelector(".scissor").addEventListener("click",()=> getresult("scissor"));

document.querySelector(".end").addEventListener("click",()=>result1());

document.querySelector(".start").addEventListener("click",()=>start1());


});