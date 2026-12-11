let startEl=document.getElementById("start")
let stopEl=document.getElementById("stop")
let resetEl=document.getElementById("reset")
let displayEl=document.getElementById("display")
let seconds= 10
let intervalId


startEl.addEventListener("click", start)
stopEl.addEventListener("click", stop)
resetEl.addEventListener("click", reset)

function timer(){
    if (seconds>=0){
        displayEl.textContent = seconds
        seconds = seconds - 1
    }
    
}


function start(){
   intervalId= setInterval(timer, 1000)
}

function stop(){
    clearInterval(intervalId)
}

function reset(){
    seconds= 10
    displayEl.textContent = seconds
}