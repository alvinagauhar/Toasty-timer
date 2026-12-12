let startEl = document.getElementById("start")
let stopEl = document.getElementById("stop")
let resetEl = document.getElementById("reset")
let displayEl = document.getElementById("display")
let seconds = 10
let intervalId


/* because we are using one js file for multiple html pages, we are checking with a conditional and asking
js to only add event listeners if these exist :p */
if (startEl & stopEl & resetEl) {
    startEl.addEventListener("click", start)
    stopEl.addEventListener("click", stop)
    resetEl.addEventListener("click", reset)
}


// we want to clear the interval both when we click on stop and when the timer reaches 0
// now first it will look for whether the seconds are 0 if greater, it keeps displaying, decrementing, once seconds reach 0, it clears interval and resets the display

//timer code
function timer() {
    if (seconds == 0) {
        displayEl.textContent = seconds
        clearInterval(intervalId)
    }
    else if (seconds >= 0) {
        displayEl.textContent = seconds
        seconds = seconds - 1

    }
}

function start() {
    intervalId = setInterval(timer, 1000)
}

function stop() {
    clearInterval(intervalId)
}

function reset() {
    seconds = 10
    displayEl.textContent = seconds
}


//im sorry if this is too much repetitive code, im still learning to optimize my code :isob:
// preference code
let timeOne= document.getElementById("time-one")
let timeTwo= document.getElementById("time-two")
let timeThree= document.getElementById("time-three")
let timeFour= document.getElementById("time-four")
let selection

let toastSettings={
    barelyToasted: 60, // 1 min
    lightGolden: 120, // 2 mins
    mediumBrown: 180, // 3 mins
    wellDone: 270, //4.5 mins
}

if (timeOne && timeTwo && timeThree && timeFour){
    timeOne.textContent += " " + toastSettings.barelyToasted + "seconds"
    timeTwo.textContent +=  " " + toastSettings.lightGolden + "seconds"
    timeThree.textContent +=  " " + toastSettings.mediumBrown + "seconds"
    timeFour.textContent += " " + toastSettings.wellDone+ "seconds"
}

//User Selection Code
let barelyToasted = document.getElementById("barely-toasted")
let lightGolden = document.getElementById("light-golden")
let mediumBrown= document.getElementById("medium-brown")
let wellDone = document.getElementById("well-done")

if (barelyToasted && lightGolden && mediumBrown && wellDone){
    barelyToasted.addEventListener("click", ()=> {
        selection = toastSettings.barelyToasted
    })
    lightGolden.addEventListener("click", ()=>{
        selection = toastSettings.lightGolden
    })
    mediumBrown.addEventListener("click",()=> {
        selection = toastSettings.mediumBrown
    })
    wellDone.addEventListener("click", ()=>{
        selection = toastSettings.wellDone
    })


 }