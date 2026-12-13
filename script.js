let btn = document.querySelector("#btn");
let isStop = true ;
btn.addEventListener("click" , () =>{
    isStop = !isStop;
    if(isStop){
        btn.textContent = "Stop";
    }else{
        btn.textContent = "Start";
    }
});