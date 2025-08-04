gameSeq = [];
userSeq = []

let gameStarted = false;
let level = 0;

let btns = ["yellow","red","purple","green"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress" , function(){
    if(gameStarted == false){
        console.log("start game");
        gameStarted = true; 
        levelUp();
    };

})         

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash")
    }, 250)
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash")
    }, 250)


}
                    
function checkAns(idxx){
    if (userSeq[idxx] === gameSeq[idxx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000)
    }}else{
        h2.innerHTML = `Game Over! Your Score is <b>${level}</b> <br> Press any key to start`;
        let body = document.querySelector("body");
        body.classList.add("wrongAns");
        setTimeout(function(){
            body.classList.remove("wrongAns")},250     
        )
        reset();
    };
};


function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 3);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    
    gameSeq.push(randomColor);
    console.log(gameSeq);
    //function call when btn want to flash
    gameFlash(randomBtn);
}

function btnPress() {
   let btn = this;
//    console.log(btn);
   userFlash(btn);

   let userColor = btn.getAttribute("id");
   userSeq.push(userColor);
   console.log(userSeq);
   checkAns(userSeq.length-1);
};

let allBtn = document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click", btnPress);
};

function reset(){
    gameStarted = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}