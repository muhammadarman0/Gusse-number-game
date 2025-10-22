let score = 4;

let userAnswer = prompt("Enter your Answer");


if(userAnswer < score){
    console.log("Thoda sa better guess")
}else if(userAnswer <= score){
    console.log("Correct answer")
}else if (userAnswer != score){
    console.log("low guess hai"); 
}