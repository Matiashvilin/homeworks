const box = document.getElementById('box');
let topPosition = 0;
let leftPosition = 0;
const moveAmount = 10;

document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      topPosition = Math.max(0, topPosition - moveAmount);
      break;
    case 'ArrowDown':
      topPosition = Math.min(1000, topPosition + moveAmount);
      break;
    case 'ArrowLeft':
      leftPosition = Math.max(0, leftPosition - moveAmount);
      break;
    case 'ArrowRight':
      leftPosition = Math.min(1000, leftPosition + moveAmount);
      break;
  }
  box.style.top = topPosition + 'px';
  box.style.left = leftPosition + 'px';
});
