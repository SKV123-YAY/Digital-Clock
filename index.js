const now = new Date();
const hours = now.getHours();
const minutes = now.getMinutes();
const seconds = now.getSeconds();
const secondsBox = document.getElementById("sec");
const minutesBox = document.getElementById("min");
const hoursBox = document.getElementById("hours");

function updateTime() {
    const now = new Date();
    let hours = now.getHours(); 
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;        
    hours = hours ? hours : 12; 

    document.getElementById("hours").textContent = hours < 10 ? "0" + hours : hours;
    document.getElementById("min").textContent = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("sec").textContent = seconds < 10 ? "0" + seconds : seconds;

    document.getElementById("ampm").textContent = ampm;
}


setInterval(updateTime, 1000);

updateTime();
