const state = {
  place: '',
  foods: []
};


window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    startBackgroundFX();
  }, 1400);
});

function goToPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startBackgroundFX() {
  const fx = document.getElementById('bg-fx');

 
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floatie';
    heart.textContent = ['❤️','💕','💖','💗','✨'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';
    fx.appendChild(heart);
    setTimeout(() => heart.remove(), 13000);
  }, 700);

  
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.animationDuration = (2 + Math.random() * 3) + 's';
    fx.appendChild(star);
  }
}

function spawnPetals(count = 25) {
  const fx = document.getElementById('bg-fx');
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = '🌸';
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (4 + Math.random() * 4) + 's';
    petal.style.fontSize = (1 + Math.random()) + 'rem';
    fx.appendChild(petal);
    setTimeout(() => petal.remove(), 9000);
  }
}

const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

function launchConfetti(duration = 2200) {
  const colors = ['#ff6fa5', '#a86bff', '#ff5d8f', '#ffd1e8', '#fff'];
  const particles = Array.from({ length: 140 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * 100,
    r: 4 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: -2 + Math.random() * 4,
    vy: 2 + Math.random() * 3,
    rot: Math.random() * 360,
    vrot: -6 + Math.random() * 12
  }));

  const start = performance.now();
  function frame(now) {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
      ctx.restore();
    });
    if (now - start < duration) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }
  requestAnimationFrame(frame);
}

function launchFireworks(bursts = 6) {
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight * 0.5;
      const color = ['#ff6fa5', '#a86bff', '#ffd1e8', '#ff5d8f'][Math.floor(Math.random() * 4)];
      for (let j = 0; j < 18; j++) {
        const spark = document.createElement('div');
        spark.className = 'firework';
        const size = 4 + Math.random() * 4;
        spark.style.width = size + 'px';
        spark.style.height = size + 'px';
        spark.style.background = color;
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        const angle = (j / 18) * Math.PI * 2;
        const dist = 60 + Math.random() * 60;
        spark.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
        document.body.appendChild(spark);
        setTimeout(() => spark.remove(), 1000);
      }
    }, i * 350);
  }
}

const loveYesBtn = document.getElementById('love-yes');
const loveNoBtn = document.getElementById('love-no');
const loveFunnyMsg = document.getElementById('love-funny-msg');
const loveBtnRow = document.getElementById('love-btn-row');

const funnyMessages = [
  'Are you sure? 🥺',
  'Think again ❤️',
  "You can't escape 😘",
  'Please say yes 💕',
  'Just click Yes already 😏',
  'Resistance is futile 💖'
];

let noClickCount = 0;
let yesScale = 1;

loveNoBtn.addEventListener('click', () => {
  noClickCount++;

  
  yesScale = Math.min(yesScale + 0.18, 3.2);
  loveYesBtn.style.fontSize = (1 * yesScale) + 'rem';
  loveYesBtn.style.padding = `${14 * yesScale * 0.6}px ${32 * yesScale * 0.6}px`;

  
  const noScale = Math.max(1 - noClickCount * 0.12, 0.25);
  loveNoBtn.style.fontSize = (1 * noScale) + 'rem';
  loveNoBtn.style.padding = `${14 * noScale}px ${32 * noScale}px`;


  loveNoBtn.classList.add('escaping');
  const rowRect = loveBtnRow.getBoundingClientRect();
  const maxX = Math.max(rowRect.width - 80, 20);
  const maxY = Math.max(rowRect.height - 50, 20);
  const randX = Math.random() * maxX;
  const randY = Math.random() * maxY;
  loveNoBtn.style.left = randX + 'px';
  loveNoBtn.style.top = randY + 'px';

 
  loveFunnyMsg.style.animation = 'none';
  requestAnimationFrame(() => { loveFunnyMsg.style.animation = 'popIn 0.4s ease'; });
  loveFunnyMsg.textContent = funnyMessages[Math.min(noClickCount - 1, funnyMessages.length - 1)];

  if (noClickCount >= 6) {
    loveNoBtn.style.opacity = '0.15';
    loveNoBtn.style.pointerEvents = 'none';
  }
});

loveYesBtn.addEventListener('click', () => {
  loveFunnyMsg.textContent = '';
  goToPage('page-2');
});

document.getElementById('date-no').addEventListener('click', () => {
  showQuickPopup('Try Again 😘');
});
document.getElementById('date-yes').addEventListener('click', () => {
  goToPage('page-3');
});

document.getElementById('choice-you').addEventListener('click', () => {
  showQuickPopup('Wrong choice 😜 Try Again!');
});
document.getElementById('choice-me').addEventListener('click', () => {
  spawnPetals(15);
  launchConfetti(1500);
  goToPage('page-4');
});

function showQuickPopup(text) {
  const toast = document.createElement('div');
  toast.textContent = text;
  toast.style.position = 'fixed';
  toast.style.top = '20px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = 'rgba(255,255,255,0.9)';
  toast.style.color = '#a8327a';
  toast.style.padding = '12px 26px';
  toast.style.borderRadius = '50px';
  toast.style.fontWeight = '600';
  toast.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
  toast.style.zIndex = '999';
  toast.style.animation = 'popIn 0.4s ease';
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 1600);
}

   
const placeInput = document.getElementById('place-input');
const placeError = document.getElementById('place-error');
const blockedPlaces = ['no', 'nowhere', 'cancel'];

document.getElementById('place-continue').addEventListener('click', () => {
  const value = placeInput.value.trim();

  if (!value) {
    placeError.textContent = 'Please enter a place ❤️';
    placeError.classList.add('show');
    return;
  }
  if (blockedPlaces.includes(value.toLowerCase())) {
    placeError.textContent = 'Try Again 😘';
    placeError.classList.add('show');
    return;
  }

  placeError.classList.remove('show');
  state.place = value;
  buildFoodGrid();
  goToPage('page-5');
});

const foods = [
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Fries', emoji: '🍟' },
  { name: 'Fried Chicken', emoji: '🍗' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Tacos', emoji: '🌮' },
  { name: 'Ramen', emoji: '🍜' },
  { name: 'Biryani', emoji: '🍛' },
  { name: 'Momo', emoji: '🍱' },
  { name: 'Chowmein', emoji: '🍜' },
  { name: 'Samosa', emoji: '🥟' },
  { name: 'Cake', emoji: '🍰' },
  { name: 'Ice Cream', emoji: '🍦' },
  { name: 'Tea', emoji: '☕' },
  { name: 'Coffee', emoji: '☕' },
  { name: 'Bubble Tea', emoji: '🧋' }
];

function buildFoodGrid() {
  const grid = document.getElementById('food-grid');
  if (grid.childElementCount) return; // build once
  foods.forEach(food => {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.dataset.name = food.name;
    card.innerHTML = `<span class="food-emoji">${food.emoji}</span><span class="food-name">${food.name}</span>`;
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
      if (card.classList.contains('selected')) {
        state.foods.push(food.name);
      } else {
        state.foods = state.foods.filter(f => f !== food.name);
      }
    });
    grid.appendChild(card);
  });
}

document.getElementById('food-continue').addEventListener('click', () => {
  if (state.foods.length === 0) {
    showQuickPopup('Pick at least one yummy thing 🍽️');
    return;
  }
  goToPage('page-6');
});

document.getElementById('pay-me').addEventListener('click', () => {
  showQuickPopup('Nice try 😂 Try Again!');
});
document.getElementById('pay-you').addEventListener('click', () => {
  const payAnim = document.getElementById('pay-animation');
  payAnim.innerHTML = '';

  
  for (let i = 0; i < 10; i++) {
    const m = document.createElement('span');
    m.className = 'money-fly';
    m.textContent = '💸';
    m.style.left = (45 + Math.random() * 10) + '%';
    m.style.setProperty('--dx', (-60 + Math.random() * 120) + 'px');
    m.style.animationDelay = (i * 0.08) + 's';
    payAnim.appendChild(m);
  }

  launchConfetti(2000);

  setTimeout(() => {
    payAnim.innerHTML = '<span>😂 Thank you for the treat! ❤️😂</span>';
  }, 900);

  setTimeout(() => {
    goToPage('page-7');
    runFinalPage();
  }, 2400);
});

function runFinalPage() {
  document.getElementById('final-place').textContent = state.place;
  document.getElementById('final-foods').textContent = state.foods.join(', ');

  const messageText = `Thank you for saying YES! ❤️\nI can't wait to spend time with you.\nEvery moment with you is special.\nLooking forward to our date! 💕`;
  typeMessage(document.getElementById('final-message'), messageText);

  spawnPetals(30);
  launchConfetti(2500);
  launchFireworks(8);

  setInterval(() => spawnPetals(6), 2500);
}

function typeMessage(el, text) {
  el.textContent = '';
  let i = 0;
  function step() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      setTimeout(step, 35);
    }
  }
  step();
}

const bgAudio = document.getElementById('bg-audio');
const musicBtn = document.getElementById('music-toggle');
let isPlaying = false;
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgAudio.pause();
    musicBtn.textContent = '🔊 Play Music';
  } else {
    bgAudio.play().catch(() => {});
    musicBtn.textContent = '🔇 Pause Music';
  }
  isPlaying = !isPlaying;
});