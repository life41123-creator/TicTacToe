
const restart = document.getElementById("restartBtn");
const cells = document.querySelectorAll(".cell");
let board = ["", "", "", "", "", "", "", "", ""];
let currentplayer = "x"
const winconditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [2, 4, 6],
    [0, 4, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
]

function x(){
    cells.forEach(function(cell, index){
    cell.addEventListener("click", function(){
        if(board[index] !== ""){
        return;
    }
        board[index] = currentplayer;

       cell.textContent = currentplayer;
       win()
       
       changeplayer()

       })
    
})
}
function changeplayer(){
    if(currentplayer == "x"){
        currentplayer ="o";
    } else {
        currentplayer = "x";
    }
}
function win(){
    let winner = false;
   for(let i = 0; i < winconditions.length; i++){
    let condition = winconditions[i];
    

    let a = condition[0];
    let b = condition[1];
    let c = condition[2];

    if(
        board[a] =="" || board[b] =="" || board[c]=="" 
        
    ){
       continue; 
    }
    if(board[a] == board[b]&&
        board[a] == board[c]){
            winner = true;
            break;
        }

   }
   if(winner == true){
    alert("winner winner chicken dinner!")
   }
   else if(!board.includes("")){
    alert("Draw!");
   }
}
function refresh(){
    restart.addEventListener("click", function(){
        
        board = ["", "", "", "", "", "", "", "", ""];
        cells.forEach(cell => cell.textContent = "");
        currentplayer = "x";
    })
}

x(); 
refresh();
  
    
 













