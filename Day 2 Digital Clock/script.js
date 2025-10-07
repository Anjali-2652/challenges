function updateClock(){
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  
const time = `${hours}:${minutes}:${seconds}`;
document.querySelector('.clock').textContent = time;

}


setInterval(updateClock, 1000);
updateClock();