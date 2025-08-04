let countdown;
let time = 2 * 60; 

function startTimer() {
  clearInterval(countdown);

  countdown = setInterval(() => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');

    if (time <= 0) {
      clearInterval(countdown);
      alert("⏰ დრო დასრულდა!");
    } else {
      time--;
    }
  }, 1000);
}
