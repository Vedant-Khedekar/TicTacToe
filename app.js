let boxes=document.querySelectorAll(".box");
let reButton=document.querySelector("#Reset");
let msgContainer=document.querySelector(".msg-container")
let msg=document.querySelector("#win");
let neButton=document.querySelector("#neButton");

let turnx=true;
let count =0;

let winSequence=[
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8]
]

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turnx){
            box.innerText="X";
            turnx=false;
        }
        else{
            box.innerText="O";
            turnx=true;
        }

        box.disabled=true;
        count++;

        let winnerFinal=showResult();
       
        if(count===9 && !winnerFinal){
        drawGame();
        }

    });

    
});

const showWinner = (winner) =>{
    msgContainer.classList.remove("hide");
    msg.innerText=`The Winner is ${winner}`;
};

const blockButton = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableButton = () => {
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const resetButton = () =>{
        msgContainer.classList.add("hide");
        enableButton();
        turnx=true;
        count= 0;
};

const drawGame = () => {
    msgContainer.classList.remove("hide");
    msg.innerText=`The game was draw`;
    blockButton();

}

const showResult = () =>{
    for(let position of winSequence){
        let pos1val= boxes[position[0]].innerText;
        let pos2val= boxes[position[1]].innerText;
        let pos3val= boxes[position[2]].innerText;
        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val===pos2val && pos2val===pos3val){
                showWinner(pos1val);
                blockButton();
                return true;
            }
        }
    }
};

reButton.addEventListener("click", resetButton);
neButton.addEventListener("click", resetButton);
