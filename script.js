let startEl=document.getElementById("start")
let stopEl=document.getElementById("stop")
let resetEl=document.getElementById("reset")
let displayEl=document.getElementById("display")
let seconds= 60
let intervalId


startEl.addEventListener("click", start)
stopEl.addEventListener("click", stop)
resetEl.addEventListener("click", reset)

function timer(){
    seconds = seconds - 1
    displayEl.textContent = seconds
}

function start(){
   intervalId= setInterval(timer, 1000)
}

function stop(){
    clearInterval(intervalId)
}

function reset(){
    seconds= 60
    displayEl.textContent = seconds
}