let message = document.querySelector(".message");

let hide = document.querySelector(".hide");

let win_message = document.querySelector(".win-message");

let boxes = document.querySelectorAll(".box");

let player_turn = document.querySelector(".player-turn");

let dot = document.querySelector(".player-dot");

let reset = document.querySelector(".reset");

let new_game_btn = document.querySelector(".new-btn");

let main_game = document.querySelector(".main-container");

let hide_game = document.querySelector(".hide_sec");
let gameOver = false;

let player = prompt("Enter the name for the X");
let player2 = prompt("Enter the name for the Y");

let playerX = player;
let playerY = player2;

let current_player;


let rem = "5.625rem";

let letter = "X";

const winpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [6,4,2]
];

alert(`${playerX} is X and ${playerY} is O.`);

main_game.classList.remove("hide_sec");
message.classList.add("hide");

/*========== Whose Player turn ==========*/
function turn(){
    if(letter === "X"){
        player_turn.innerText = `Now ${playerX} turn`;
        dot.style.backgroundColor = "red";
    }else{
        player_turn.innerText = `Now ${playerY} turn`;
        dot.style.backgroundColor = "yellow";
    }
    return;
};

/*========== Each box makeing clickable ==========*/
boxes.forEach(box => {
    box.addEventListener("click", function(){
        if (box.disabled || gameOver) {
            return;
        }

        if (letter === "X"){
            box.innerText = letter;
            box.style.color = "red";
            box.style.fontSize = rem;
            letter = "O";
            current_player = player;
            turn();
        }else{
            box.innerText = letter;
            box.style.color = "yellow";
            box.style.fontSize = rem;
            letter = "X";
            current_player = player2;
            turn();
        }
        box.disabled = true;
        checkWinner();
    })
});

function checkWinner(){
    for (let pattern of winpatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3){
            message.classList.remove("hide");
            main_game.classList.add("hide_sec");
            win_message.innerText = `${current_player} is the winner`;
            gameOver = true;
            return;
        }
    }

    let isDraw = true;
    boxes.forEach((box) =>{
        if (box.innerText === ""){
            isDraw = false;
        };
    });

    if (isDraw){
        message.classList.remove("hide");
        main_game.classList.add("hide_sec");
        win_message.innerText = "Match Draw!";
        gameOver = true;
    };
};

reset.addEventListener("click", function() {

    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });

    gameOver = false;
    letter = "X";

    message.classList.add("hide");

    turn();
});

/*=============== Setting the new game ================*/
function newgame(){
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });

    message.classList.add("hide");
    main_game.classList.remove("hide_sec");
    gameOver = false;

    letter = "X";
    turn();
    
    return;
}

new_game_btn.addEventListener("click", newgame);