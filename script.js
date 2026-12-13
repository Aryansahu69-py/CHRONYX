let btn = document.querySelector("#btn");
let hrs = document.querySelector("#hrs");
let min = document.querySelector("#mins");
let sec = document.querySelector("#sec");
let isStop = true;

let hours = 0;
let minutes = 0;
let seconds = 0;
btn.addEventListener("click", () => {
    setInterval(() => {

        if (seconds === 60) {
            seconds = 0;
            minutes++;
            if (minutes === 60) {
                minutes = 0;
                hours++;
                hrs.textContent = hours;
            };
            min.textContent = minutes;
        };

        seconds++;
        sec.textContent = seconds;
    }, 1000);






    isStop = !isStop;
    if (isStop) {
        btn.textContent = "Stop";
    } else {
        btn.textContent = "Start";
    }
});