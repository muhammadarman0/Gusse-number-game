let secret = 4;

let userAnswer = prompt("Enter your Answer");


if(userAnswer < secret){
    console.log("Thoda sa better guess")
}else if(userAnswer <= secret){
    console.log("Correct answer")
}else if (8 >= secret ){
    console.log("Thoda sa better guess"); 
}else {
    console.log("bikul galat");
}