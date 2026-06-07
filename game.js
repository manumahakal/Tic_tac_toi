let boxes = document.querySelectorAll(".box");
let design = document.querySelector("#reset");
let newGame = document.querySelector("#newGame");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#win");

let turn0 = true;
let count = 0;

const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],

];
boxes.forEach( (box) =>{
  box.addEventListener("click",()=>{
    if (turn0){
        box.innerText="O";
        turn0= false;
    }else{
        box.innerText="X";
        turn0= true;
    }
    box.disabled = true;
    count++;
    let isWinner = checkBoxess();


    if (count === 9 && !isWinner){
    dropGame();
  }
  });

});
const resetGame = () =>{
  turn0 = true;
  count = 0;
  enableBoxes();
  msgcontainer.classList.add("hide");
}

const dropGame = () => {
   msg.innerText=`The Game is Draw`;
   msgcontainer.classList.remove("hide");
   dissableBoxes();
}
const showWinner =(winner) => {
       msg.innerText=`Congragulation You are Winner ${winner}`;
       msgcontainer.classList.remove("hide");
       
};
const dissableBoxes =()=>{
  for (let box1 of boxes){
  box1.disabled = true
  ;
  }

}
let enableBoxes = () =>{
  for(let box1 of boxes){
    box1.disabled=false;
    box1.innerText="";
  }
  
}
  const checkBoxess = () =>{
    for (let pattern of winPattern){ 
      let checkVal = boxes[pattern[0]].innerText;
      let checkVal1 = boxes[pattern[1]].innerText;
      let checkVal2 = boxes[pattern[2]].innerText;

      if (checkVal !="" && checkVal1 !="" && checkVal2 != "" ){
         if (checkVal === checkVal1 && checkVal1 === checkVal2){
          showWinner(checkVal);
          dissableBoxes();
          return(checkVal)
         }
      }
      
    
    }
    return null;
  };
   design.addEventListener("click",resetGame);
   newGame.addEventListener("click",resetGame);

   