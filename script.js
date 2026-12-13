let sbtn = document.querySelector("#sbtn");
let rbtn = document.querySelector("#rbtn");
let hrs = document.querySelector("#hrs");
let min = document.querySelector("#mins");
let sec = document.querySelector("#sec");

let isStop = false;

let hours = 0;
let minutes = 0;
let seconds = 0;
let interval;

sbtn.addEventListener("click", () => {
    isStop = !isStop;
    if (isStop) {
        interval = setInterval(() => {

            if (seconds === 60) {
                seconds = 0;
                minutes++;
                if (minutes === 60) {
                    minutes = 0;
                    if (hours === 24) {
                        hours = 0;
                    };
                    hours++;
                    hrs.textContent = hours;
                };
                min.textContent = minutes;
            };

            seconds++;
            sec.textContent = seconds;
        }, 1000);

    } else {
        clearInterval(interval);
        sbtn.disabled = false
    }

    if (isStop) {
        sbtn.textContent = "Stop";
    } else {
        sbtn.textContent = "Start";
    }
});
rbtn.addEventListener("click" , ()=>{
    seconds = 0;
    minutes = 0;
    hours = 0; 
    sec.textContent = "00";

    min.textContent = "00";
    hrs.textContent = "00";
});

