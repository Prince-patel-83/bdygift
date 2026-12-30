
document.addEventListener('DOMContentLoaded', () => {

  const pages = {
    intro: document.getElementById('intro'),
    birthday: document.getElementById('birthday'),
    memories: document.getElementById('memories'),
    letter: document.getElementById('letterSection'),
    final: document.getElementById('final')
  };

  const roseLoader = document.getElementById('roseLoader');
  const giftBox = document.getElementById('giftBox');
  const openGift = document.getElementById('openGift');
  const giftInstruction = document.getElementById('giftInstruction');

  const memoriesBtn = document.getElementById('memoriesBtn');
  const letterBtn = document.getElementById('letterBtn');
  const finalBtn = document.getElementById('finalBtn');

  const envelope = document.getElementById('envelope');
  const envelopeHint = document.getElementById('envelopeHint');

  const backgroundMusic = document.getElementById('backgroundMusic');
  const musicButton = document.getElementById('musicButton');

  let isTransitioning = false;
  let isGiftOpened = false;
  let isEnvelopeOpened = false;
  let isMusicPlaying = false;

  // MUSIC

  async function playMusic() {
    if (!backgroundMusic) return;

    try {
      await backgroundMusic.play();
      isMusicPlaying = true;
      musicButton.classList.remove('hidden');
      musicButton.textContent = '♫';
    } catch (error) {
      isMusicPlaying = false;
      musicButton.classList.remove('hidden');
      musicButton.textContent = '♪';
    }
  }

  function pauseMusic() {
    backgroundMusic.pause();
    isMusicPlaying = false;
    musicButton.textContent = '♪';
  }

  musicButton.addEventListener('click', async () => {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      await playMusic();
    }
  });

  // ROSE PETAL SHOWER

  function createRoseShower() {
    roseLoader.innerHTML = '';

    const fragment = document.createDocumentFragment();
    const petalCount = 780;

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('span');
      petal.className = 'rose-petal';

      const width = 6 + Math.random() * 12;
      const height = width * (1.2 + Math.random() * 0.5);
      const duration = 1.6 + Math.random() * 1.25;
      const delay = Math.random() * 2.25;
      const drift = (Math.random() - 0.5) * 300;
      const rotation = 360 + Math.random() * 1200;

      petal.style.left = `${Math.random() * 100}%`;
      petal.style.width = `${width}px`;
      petal.style.height = `${height}px`;

      petal.style.setProperty('--fall-duration', `${duration}s`);
      petal.style.setProperty('--fall-delay', `${delay}s`);
      petal.style.setProperty('--drift', `${drift}px`);
      petal.style.setProperty('--rotation', `${rotation}deg`);

      fragment.appendChild(petal);
    }

    roseLoader.appendChild(fragment);
  }

  // PAGE TRANSITIONS

  function goToPage(pageName) {
    if (isTransitioning) return;

    const nextPage = pages[pageName];
    if (!nextPage) return;

    isTransitioning = true;
    document.body.classList.add('loading');

    createRoseShower();
    roseLoader.classList.add('active');

    setTimeout(() => {
      Object.values(pages).forEach(page => {
        page.classList.add('hidden');
      });

      nextPage.classList.remove('hidden');

      window.scrollTo({
        top: 0,
        behavior: 'auto'
      });

      setTimeout(() => {
        roseLoader.classList.remove('active');
        roseLoader.innerHTML = '';
        document.body.classList.remove('loading');
        isTransitioning = false;
      }, 180);

    }, 2800);
  }

  // GIFT

  function openTheGift() {
    if (isGiftOpened || isTransitioning) return;

    isGiftOpened = true;
    playMusic();

    giftBox.classList.add('opened');
    giftInstruction.textContent =
      'A little happiness is on its way... 💗';

    openGift.textContent = 'Opening your surprise... ✨';

    setTimeout(() => {
      goToPage('birthday');
    }, 950);
  }

  openGift.addEventListener('click', openTheGift);
  giftBox.addEventListener('click', openTheGift);

  // MEMORIES

  memoriesBtn.addEventListener('click', () => {
    goToPage('memories');
  });

  letterBtn.addEventListener('click', () => {
    goToPage('letter');
  });

  // ENVELOPE OPEN / CLOSE

  function toggleEnvelope() {
    if (isTransitioning) return;

    isEnvelopeOpened = !isEnvelopeOpened;

    envelope.classList.toggle('open', isEnvelopeOpened);
    envelope.setAttribute('aria-expanded', String(isEnvelopeOpened));

    if (isEnvelopeOpened) {
      envelopeHint.textContent =
        'A little message, written just for you... 💗';

      setTimeout(() => {
        if (isEnvelopeOpened) {
          finalBtn.classList.remove('hidden');
          envelopeHint.textContent =
            'Tap the envelope again to close it ❤️';
        }
      }, 1100);

    } else {
      finalBtn.classList.add('hidden');
      envelopeHint.textContent =
        'Tap the little envelope to open your letter 💌';
    }
  }

  envelope.addEventListener('click', toggleEnvelope);

  envelope.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleEnvelope();
    }
  });

  // FINAL PAGE

  finalBtn.addEventListener('click', () => {
    if (!isEnvelopeOpened) return;
    goToPage('final');
  });

});
