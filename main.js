let prizes = [ " Freecoffee" , "10% Off " ,"Try Again" ,"Mystery Box " , "Jackpot!", "Nothing", "Sorry"] ;
let playerName = prompt ("what's your name");
let randomIndex = Math.floor(Math.random()*prizes.length);
let prizeWon = prizes[randomIndex];
alert(playerName + " landed on: " + prizeWon) ;
console.log(prizeWon);