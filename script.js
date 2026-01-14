let timer= document.querySelector(".timer");
let play= document.querySelector(".play");
let square= document.querySelector(".square");
let reset= document.querySelector(".reset");
let timeInterval=null
let [hours,minutes,seconds]=[0,0,0]

function clock(){
    seconds++;
    if(seconds==60){
        seconds=0;
        minutes++
    }
    if(minutes==60){
        minutes=0;
        hours++
    }
    [hours,minutes,seconds]=[hours.toString().padStart(2,'0'),minutes.toString().padStart(2,'0'), seconds.toString().padStart(2,'0')]
    
    
    timer.textContent=`${hours}:${minutes}:${seconds}`
}

play.addEventListener("click",()=>{
    if(timeInterval!==null)return;
    timeInterval=setInterval(clock,1000);
})

reset.addEventListener('click',()=>{
    clearInterval(timeInterval);
    timeInterval=null;
    [hours,minutes,seconds]=[0,0,0]
    timer.textContent=`00:00:00`;
})

square.addEventListener('click',()=>{
     clearInterval(timeInterval);
     timeInterval=null;
})


// console.log(hours, minutes,seconds)