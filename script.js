let starter = false;
let sign1;
let sign2;
let innerdiv = document.querySelectorAll(".innerdiv");
let palyerfirst = [];
let palyersecond = [];
let h2 = document.querySelector("h2");
let playerone = 0;
let playertwo = 0;
let gameover = false;
let moves =0;
let draw = 0;
let drawbox = document.querySelector(".drawbox");
let draws= document.createElement("h1");
let one = document.querySelector("#player1");
let onescore = document.createElement("h1");
let two = document.querySelector("#player2");
let twoscore = document.createElement("h1");


function signs(){ // this function asign sign to both players 
    let a = Math.floor(Math.random()*2)+1; 
    if( a ===1){
        sign1= "circle";
    }else{
        sign1=  "cross";
    }
    if(sign1 === "circle"){
        sign2 = "cross";
       
    }else{
        sign2 = "circle";
    }
    return sign1, sign2;
}


function levelup(){      // this function restart the board and all other elements and it called at line 117 131 142
    gameover = false;
    starter = false;
    palyerfirst = [];
    palyersecond = [];
    moves = 0;
    let i = document.querySelectorAll(".parent .fa-xmark, .parent .fa-circle");
    i.forEach(function(icon){
        icon.remove();
    })
}

function score(){    // this function increase and display winning score of players and it is called at line 76 177
one.appendChild(onescore);
onescore.innerText=0;
two.appendChild(twoscore);
twoscore.innerText=0;
draws.innerText = 0;
drawbox.appendChild(draws);
}


function gameelements(){ // this function show the player signs 
    let first = document.querySelector("#first");
    let firsti = document.createElement("i");
    first.appendChild(firsti);
    let sec = document.querySelector("#second");
    let secondi = document.createElement("i");
    sec.appendChild(secondi);
    if(sign1==="circle"){
        firsti.classList.add("fa-regular", "fa-circle");
        secondi.classList.add("fa-solid", "fa-xmark");
    }else if(sign1==="cross"){
        firsti.classList.add("fa-solid", "fa-xmark");
        secondi.classList.add("fa-regular", "fa-circle");
    }
}
signs();
score();
gameelements();



function main(){ // this is the main function it is called when any box clicked 
    let box = this;
    let i = document.createElement("i");
    if(check(palyerfirst) == true || check(palyersecond)==true){ // this condition stops the cick if any one player winnes the game
        gameover = true;
        return;
    }
    if(box.querySelector("i")!==null){ // this condition stops double click and double icon in filled boxes
        this.classList.add("shake");
        setTimeout(()=>{this.classList.remove("shake")}, 3006);
        return;
    }
    moves++;
    box.append(i);
    if(starter === false){  // this condition change player's turn
        if(sign1=="cross"){ // this condition checks the sign of player1 and add class to the icon
            i.classList.add("fa-solid", "fa-xmark");
        }else if(sign1 =="circle"){
            i.classList.add("fa-regular", "fa-circle")
        }
        starter = true;
        player1.call(this);
    }else if(starter === true){ 
        if(sign2=="circle"){ // this condition checks the sign of player2 and add class to the icon
            i.classList.add("fa-regular", "fa-circle");
        }else if(sign2=="cross"){
            i.classList.add("fa-solid", "fa-xmark");
        }
        starter = false;
        player2.call(this);
    }

    if(moves==9 && gameover==false){ // this condition checks the total moves and if it fullfilled it draw the match  
        draw++;
        moves=0;
        palyerfirst=[];
        palyersecond=[];
        draws.innerText = draw;
        levelup();
    }
}

innerdiv.forEach(function(press){ // this function is calling any box will press or click 
    press.addEventListener("click", main)
})



function player1(){ 
        palyerfirst.push(this.id);
        if(check(palyerfirst) === true){
            playerone++;
            gameover=true;
            onescore.innerText=playerone;
        levelup();
        }

}

function player2(){
        palyersecond.push(this.id);
        if(check(palyersecond) === true){
            playertwo++;
            gameover = true;
            twoscore.innerText=playertwo;
            levelup();
        }
}
let winningpattern = [
    ["box1","box2","box3"],
    ["box1","box5","box9"],
    ["box1","box4","box7"],
    ["box2","box5","box8"],
    ["box3","box6","box9"],
    ["box3","box5","box7"],
    ["box4","box5","box6"],
    ["box7","box8","box9"]
];

function check(winner){
        let i,j;
        for(i = 0; i<=winningpattern.length-1; i++){
            let counter=0;
            for(j = 0; j<=winningpattern[i].length-1; j++){
                if(winner.includes(winningpattern[i][j])){
                    counter++;
                }
            }
            if (counter ===3){
                return true;
            }
        }
}


function newGame(){
    levelup();
    draw=0;
    playerone= 0;
    playertwo=0;
    signs();
    score();
    let i = document.querySelectorAll(".fa-xmark,.fa-circle");
    i.forEach(function(icon){
        icon.remove();
    })
    gameelements();
}

let restart = document.querySelector("#restartbtn");
restart.addEventListener("click", newGame);

