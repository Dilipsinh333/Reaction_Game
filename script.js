let start = document.getElementById("startBtn");
let reset = document.getElementById("resetBtn");
let pause = document.getElementById("pauseBtn");

let redBox = document.getElementById("redBox");
let mainBox = document.getElementsByClassName("mainBox");
let inputField = document.getElementById("timeToWait")
let resultOfReaction = document.getElementById("timeToClick");
let resultOfCount = document.getElementById("clickNumber")

let startTime;
let reactionTime = [];
let timeToWait;
let interval;
let noOfClicked = [];
let count = 0;


start.addEventListener("click", () => {

    startTime = Date.now();
    timeToWait = inputField.value ? (inputField.value * 1000) : 3000;
    console.log(inputField.value)
    randomPosition();
    interval = setInterval(() => {
        randomPosition();
    }, timeToWait);

})

function randomPosition() {

    console.log(mainBox.left);
    console.log(mainBox.left);
    console.log(mainBox.left);


    redBox.style.left = (Math.random() * 600) - 22 + "px";
    redBox.style.top = (Math.random() * 400) - 22 + "px";
    redBox.style.display = "block";
}


redBox.addEventListener("click", () => {

    redBox.style.display = "none"
    let timeTaken = (Date.now() - startTime);
    startTime = Date.now();
    count = count + 1;
    noOfClicked.push(count);
    reactionTime.push(timeTaken / 1000);

    resultOfReaction.textContent = reactionTime;
    resultOfCount.textContent = noOfClicked;

    randomPosition();
    clearInterval(interval);
    interval = setInterval(() => {
        randomPosition();
    }, timeToWait);

})

reset.addEventListener("click", () => {
    redBox.style.display = "none";
    reactionTime = [];
    noOfClicked = [];
    resultOfReaction.textContent = reactionTime;
    resultOfCount.textContent = noOfClicked;
    inputField.value = ""

    clearInterval(interval)
})

pause.addEventListener("click", () => {
    redBox.style.display = "none";
    clearInterval(interval);

})