let onBtn = document.getElementById('onBtn');
let lightImg = document.querySelector('.lightImg');

onBtn.addEventListener('click', () => {
  onBtn.classList.add('active');
  offBtn.classList.remove('active');
  lightImg.src = './assets/on.gif';
});


let offBtn = document.getElementById('offBtn');

offBtn.addEventListener('click', () => {
  offBtn.classList.add('active');
  onBtn.classList.remove('active');
  lightImg.src = './assets/off.gif';
});
