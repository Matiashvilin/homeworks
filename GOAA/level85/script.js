let premiumUsed = false;

window.addEventListener('keydown', (e) => {
  const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
  const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);

  if (!audio || !key) return;


  if (e.keyCode === 80) { 
    if (premiumUsed) {
      alert("Premium sound მხოლოდ ერთხელ შეგიძლიათ მოუსმინოთ.");
      return;
    }
    premiumUsed = true;
  }

  audio.currentTime = 0;
  audio.play();
  key.classList.add('playing');

  setTimeout(() => {
    key.classList.remove('playing');
  }, 100);
});
