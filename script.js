let startEl=document.getElementById("start")
let stopEl=document.getElementById("stop")
let resetEl=document.getElementById("reset")
let displayEl=document.getElementById("display")
let seconds= 10
let intervalId


startEl.addEventListener("click", start)
stopEl.addEventListener("click", stop)
resetEl.addEventListener("click", reset)

// we want to clear the interval both when we click on stop and when the timer reaches 0
// now first it will look for whether the seconds are 0 if greater, it keeps displaying, decrementing, once seconds reach 0, it clears interval and resets the display
function timer(){
    if (seconds==0){
        displayEl.textContent = seconds
        clearInterval(intervalId)
        reset()
    }
    else if (seconds>=0){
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