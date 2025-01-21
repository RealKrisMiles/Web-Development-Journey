let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO == true) {
            console.log("hehe")
            box.innerHTML = "O"
            turnO = false


        } else {
            console.log("wahwah")
            box.innerHTML = "X"
            turnO = true
        }
        box.disabled = true
        checkWinner();
    })

})
const resetGame = ()=>{
    turnO = true
    enableBtn()
    msgContainer.classList.add(".hide")
}

const showWinner=((winner)=>
{
    msg.innerText = `congratulation , the winner is ${winner}`
    msgContainer.classList.remove(".hide")

})

const disabledBtns =()=>{
    for(let box of boxes){
        box.disabled = true
    }
}

const enableBtn=()=>{
    for(let box of boxes){
        box.disabled = false
        box.innerText=""
    }
}

const checkWinner=()=>{
    for(let patterns of winPatterns){
        let var1 = boxes[patterns[0]].innerText;
        let var2 = boxes[patterns[1]].innerText;
        let var3 = boxes[patterns[2]].innerText;

        if(var1!="" && var2 != "" && var3 != ""){
            if(var1==var2 && var2==var3){
                console.log("winner", var1)
                disabledBtns()
                showWinner(var1)

            }
        }
    }
}

newGameBtn.addEventListener("click", resetGame)
resetBtn.addEventListener("click", resetGame)