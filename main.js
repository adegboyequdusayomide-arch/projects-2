let prizes = [ " Freecoffee" , "10% Off " ,"Try Again" ,"Mystery Box " , "Jackpot!", "Nothing", "Sorry"] ;
let playerName = prompt ("what's your name") ;
let randomIndex = Math.random() ;
randomIndex = randomIndex *prizes.length ;
randomIndex = Math.floor(randomIndex) ;
let prizeWon = prizes[randomIndex] ;
alert(playerName + " landed on: " + prizeWon) ;