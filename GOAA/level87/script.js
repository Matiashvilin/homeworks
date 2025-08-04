let premiumUsed = false;

function playSound(keyCode) {
  const audio = document.querySelector(`audio[data-key="${keyCode}"]`);
  const key = document.querySelector(`.key[data-key="${keyCode}"]`);

  if (!audio || !key) return;

  if (keyCode === 80 && premiumUsed) {
    alert("Premium ხმა მხოლოდ ერთხელ შეგიძლიათ მოუსმინოთ.");
    return;
  }

  if (keyCode === 80) premiumUsed = true;

  audio.currentTime = 0;
  audio.play();
  key.classList.add("playing");

  setTimeout(() => {
    key.classList.remove("playing");
  }, 150);
}

window.addEventListener("keydown", (e) => playSound(e.keyCode));

document.querySelectorAll(".key").forEach(key => {
  key.addEventListener("click", () => {
    const keyCode = key.getAttribute("data-key");
    playSound(Number(keyCode));
  });
});
