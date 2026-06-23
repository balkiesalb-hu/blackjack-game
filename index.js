let player ={
    // creat variable inside of object id different
    //  from define the variable as usuale
    // key : value
    name : "ali",
   chips : 145, //player cretdits رصيد
//    sayhi:function(){   // this is for practice
//     console.log("hallo");
//    }
}
// player.sayhi();

// array of cards 
let cards=[];
// let sum = firstCard + secondCard;
let sum=0;
let  hasBlackjack=false;
let isAlive=false;
let message="";

let startGameButton =document.getElementById("start-game-btn");
let messageEl = document.getElementById("message-el");
let cardEl = document.getElementById("card-el");
let newCardButton=document.getElementById("new-crad-btn");
let playerEl=document.getElementById("player-el");

// there is multiple way to grab the sum element to js file⬇✔🙂
// let sumEl = document.getElementById("sum-el");
// let sumEl =document.querySelector("#sum-el");
let sumEl =document.querySelector(".sum-class");


playerEl.textContent = player.name +": $"+player.chips;

// add some event to the button 
startGameButton.addEventListener("click",startGame);
newCardButton.addEventListener("click",newCardFun);

// functions:
function startGame(){
    isAlive=true;
    // this step from me actually
    cards=[];
    // variable :
    let firstCard =getRandomCrad();
    let secondCard =getRandomCrad();

    cards.push(firstCard);
    cards.push(secondCard);
    //sum:
    sum=cards[0]+cards[1];
   
    // sum=firstCard+secondCard;
    renderGame();
}
function renderGame(){
    cardEl.textContent="Card : ";
    // sum=0;
    for(let i=0 ; i<cards.length;i++){
        cardEl.textContent+=cards[i]+" ";
        // sum+=cards[i];
    }

    sumEl.textContent="Sum : "+sum;
if(sum <= 20){
    message ="do you want to draw a new card?";
}else if (sum === 21 ){
   message ="you've got the Blackjack";
   hasBlackjack=true;
}else {
     message="you've out of the game!";
     isAlive=false;
}
messageEl.textContent=message;

}
function newCardFun(){
  if(isAlive && !hasBlackjack){
        let newnumber=getRandomCrad();
    cards.push(newnumber);
    sum+=newnumber;

    renderGame();
  }

}
function getRandomCrad(){
    // if return 1 -- > return 11
    // if 11 -12 -13 --> retrun 10
    let num=Math.floor(Math.random()*13+1);
    if(num===1){
        return 11;
    }else if(num>10 ){
        return 10;
    }else {
        return num;
    }
   
}

// examples for practice 
// ------------------------------------------
let mylist=[
    "Fronend Developer and c++ enthusiast",
    "build 3 responsive web projects using HTML,CSS,JavaScript http://myportfolio",
    "strong foundation in Data structures & Alogorithms (c++)",
    "translate figma design into pixel-perfect interfaces",
    "daily git user : collaborative workflow",
    "quick learner: picked up javascript in 2 weeks to build my own projects",
    "active player in team stand-ups",
];
// mylist.pop();
// let timeplay1race = 103;
// let timeplay2race = 109;
// function getTotalracetime(){
//     return timeplay1race + timeplay2race;
// }
// let totaltimerace=getTotalracetime();
// console.log(totaltimerace);

function rolldice(){
    return Math.floor(Math.random()*6+1);
}
let r = rolldice();
console.log(r);

let course={
    title:"learn css grid for free",
    creator:"balkies albrahem",
    lessons:6,
    length:63,
    level:2,
    isfree:true,
    tags:["html","css"]
}
console.log(course.tags);
// we can replece this dot (named dot notation) with ["tags"]like this:
console.log(course["tags"]);

let castle={
    title:"live like a king in my castle",
    price:143,
    issuperhost:true,
    images:[
        "img/castle1.png",
        "img/castle2.png",
        "img/castle3.png"
    ]
}
console.log(castle.images[1]);



