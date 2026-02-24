const screens = {
  s1: document.getElementById('screen-1'),
  s2: document.getElementById('screen-2'),
  s3: document.getElementById('screen-3')
};

const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const lightBtn = document.getElementById('light-btn');
const burstBtn = document.getElementById('burst-btn');
const nextScreenBtn = document.getElementById('next-screen-btn');
const diyaBtn = document.getElementById('diya-btn');
const sureBtn = document.getElementById('sure-btn');

const banner = document.querySelector('.banner');
const fairyLine = document.getElementById('fairy-line');
const balloonZone = document.getElementById('balloon-zone');
const messagesWrap = document.getElementById('messages');
const flame = document.getElementById('flame');
const loveLetter = document.getElementById('love-letter');

const strips = 'HAPPY BIRTHDAY'.split('');
const stripColors = ['#ffb3c8', '#ffd56f', '#8be9d2', '#b7b6ff', '#ff9f8a', '#7fd4ff'];

const balloonColors = [
  '#ff5f6d','#ffc371','#a8ff78','#78ffd6','#70a1ff','#c56cf0','#ff8fab','#ffa502',
  '#2ed573','#1e90ff','#ff6b81','#7bed9f','#eccc68','#ff7f50','#70d6ff','#d980fa',
  '#f8a5c2','#63cdda','#f19066','#f7d794','#778beb','#e77f67','#cf6a87','#3dc1d3'
];

const messages = [
  'You make every day feel like a celebration.',
  'Your smile is my favorite sunrise.',
  'Krishna bless your every step.',
  'You are deeply loved, always.',
  'May this year bring you peace and joy.',
  'You are my comfort and courage.',
  'Your laugh is my happy place.',
  'May your dreams bloom beautifully.',
  'Thank you for being so kind-hearted.',
  'You light up my world naturally.',
  'Forever proud of the person you are.',
  'Your faith inspires me each day.',
  'I pray your soul stays this pure.',
  'You deserve all the sweetest things.',
  'You are my lucky charm.',
  'I am grateful for your love.',
  'May Radha Krishna guide you always.',
  'Your presence feels like home.',
  'Keep shining, my birthday boy.',
  'My heart smiles because of you.',
  'You are my favorite blessing.',
  'May your life be full of miracles.',
  'I choose you in every lifetime.',
  'Happy Birthday, my forever person.'
];

function switchScreen(show) {
  Object.values(screens).forEach((s) => s.classList.remove('active'));
  show.classList.add('active');
}

function setupBanner() {
  strips.forEach((char, i) => {
    const piece = document.createElement('div');
    piece.className = 'strip';
    piece.textContent = char === ' ' ? '•' : char;
    piece.style.background = stripColors[i % stripColors.length];
    banner.appendChild(piece);
  });
}

function setupLights() {
  for (let i = 0; i < 24; i += 1) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    bulb.style.color = balloonColors[i];
    fairyLine.appendChild(bulb);
  }
}

function launchBalloons() {
  balloonZone.innerHTML = '';

  for (let i = 0; i < 24; i += 1) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.left = `${(i % 8) * 12 + 3}%`;
    b.style.animationDelay = `${(i % 8) * 0.12}s`;
    b.style.background = balloonColors[i];
    b.setAttribute('data-index', String(i));
    b.textContent = i + 1;
    balloonZone.appendChild(b);
  }

  setTimeout(() => burstBtn.classList.remove('hidden'), 2700);
}

function showMessages() {
  messagesWrap.innerHTML = '';

  messages.forEach((msg, i) => {
    const card = document.createElement('article');
    card.className = 'message-card';
    card.innerHTML = `<strong>${i + 1}.</strong> ${msg}`;
    messagesWrap.appendChild(card);
  });

  messagesWrap.classList.remove('hidden');
  nextScreenBtn.classList.remove('hidden');
}

setupBanner();
setupLights();

noBtn.addEventListener('click', () => {
  alert('You are a LIL GADHAA, just choose yes');
});

yesBtn.addEventListener('click', () => {
  alert('OMG!!! 7Croree,');
  switchScreen(screens.s2);
});

lightBtn.addEventListener('click', () => {
  fairyLine.classList.add('on');
  launchBalloons();
});

burstBtn.addEventListener('click', () => {
  document.querySelectorAll('.balloon').forEach((b, i) => {
    setTimeout(() => b.classList.add('pop'), i * 35);
  });
  setTimeout(showMessages, 900);
});

nextScreenBtn.addEventListener('click', () => {
  switchScreen(screens.s3);
});

diyaBtn.addEventListener('click', () => {
  flame.classList.add('on');
  sureBtn.classList.remove('hidden');
});

sureBtn.addEventListener('click', () => {
  loveLetter.classList.remove('hidden');
});
