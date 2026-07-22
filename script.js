const API_URL = 'https://pet.btholt.workers.dev/pets/random';

const deck = document.getElementById('deck');
const counter = document.getElementById('counter');
const statusText = document.getElementById('statusText');
const passBtn = document.getElementById('passBtn');
const likeBtn = document.getElementById('likeBtn');

let pets = [];
let currentIndex = 0;
let likedCount = 0;
let currentCard = null;
let dragState = { active: false, startX: 0, deltaX: 0 };

function getAccent(species) {
  switch (species?.toLowerCase()) {
    case 'dog':
      return '🐶';
    case 'cat':
      return '🐱';
    case 'bird':
      return '🐦';
    case 'rabbit':
      return '🐰';
    default:
      return '🦎';
  }
}

function normalizePet(pet) {
  const species = pet?.species || 'pet';
  const ageLabel = pet?.age ? `${pet.age} ${pet.age === 1 ? 'year' : 'years'} old` : 'Age unknown';
  const personality = pet?.breed ? 'friendly' : 'curious';

  return {
    id: pet?.id,
    name: pet?.name || 'Adorable friend',
    species: species.charAt(0).toUpperCase() + species.slice(1),
    breed: pet?.breed || 'Mixed',
    age: ageLabel,
    personality,
    vibe: `${personality} ${species}`,
    image: pet?.image || '',
    accent: getAccent(species)
  };
}

async function fetchPets(count = 12) {
  const requests = Array.from({ length: count }, () =>
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load pet data right now.');
        }
        return response.json();
      })
      .then((payload) => normalizePet(payload.pet))
  );

  return Promise.all(requests);
}

function renderCard() {
  if (currentIndex >= pets.length) {
    deck.innerHTML = `
      <div class="empty-state">
        <h2>That is a full adoption round!</h2>
        <p>You liked ${likedCount} pets. Refresh to start another round.</p>
        <button id="restartBtn" type="button">Start again</button>
      </div>
    `;

    const restartBtn = document.getElementById('restartBtn');
    restartBtn?.addEventListener('click', () => {
      currentIndex = 0;
      likedCount = 0;
      initializePets();
    });

    counter.textContent = `${pets.length} / ${pets.length}`;
    statusText.textContent = 'You have seen all the available pets.';
    return;
  }

  const pet = pets[currentIndex];
  const card = document.createElement('article');
  card.className = 'pet-card';
  card.innerHTML = `
    <img src="${pet.image}" alt="${pet.name} the ${pet.species}" />
    <div class="pet-body">
      <div class="pet-title">
        <h2>${pet.name}</h2>
        <span class="pet-chip">${pet.accent} ${pet.species}</span>
      </div>
      <p class="pet-description">${pet.name} is a ${pet.vibe} looking for a cozy home and lots of love.</p>
      <div class="pet-meta">
        <span class="meta-pill">Age: ${pet.age}</span>
        <span class="meta-pill">Personality: ${pet.personality}</span>
        <span class="meta-pill">Ready to meet you</span>
      </div>
    </div>
  `;

  deck.innerHTML = '';
  deck.appendChild(card);
  currentCard = card;
  updateStatus();
  attachCardGestures(card);
}

function updateStatus() {
  const total = pets.length;
  counter.textContent = `${Math.min(currentIndex + 1, total)} / ${total}`;
  statusText.textContent = currentIndex < pets.length
    ? `Meet ${pets[currentIndex].name} — swipe or tap to choose`
    : 'No more pets left';
}

function attachCardGestures(card) {
  card.addEventListener('pointerdown', (event) => {
    dragState.active = true;
    dragState.startX = event.clientX;
    dragState.deltaX = 0;
    card.setPointerCapture(event.pointerId);
  });

  card.addEventListener('pointermove', (event) => {
    if (!dragState.active) return;
    dragState.deltaX = event.clientX - dragState.startX;
    card.style.transform = `translateX(${dragState.deltaX}px) rotate(${dragState.deltaX / 16}deg)`;
    card.style.boxShadow = `0 20px 35px rgba(0, 0, 0, ${0.17 - Math.min(Math.abs(dragState.deltaX) / 1000, 0.08)})`;
  });

  card.addEventListener('pointerup', () => finalizeSwipe());
  card.addEventListener('pointercancel', () => finalizeSwipe());
}

function finalizeSwipe() {
  if (!dragState.active || !currentCard) return;

  const threshold = 120;
  if (dragState.deltaX > threshold) {
    handleDecision('like');
  } else if (dragState.deltaX < -threshold) {
    handleDecision('pass');
  } else {
    currentCard.style.transform = '';
    currentCard.style.boxShadow = '';
  }

  dragState.active = false;
}

function handleDecision(choice) {
  if (!currentCard) return;

  const direction = choice === 'like' ? 1 : -1;
  const bannerText = choice === 'like' ? 'Adoption interest!' : 'Maybe later';
  currentCard.style.transform = `translateX(${direction * 320}px) rotate(${direction * 10}deg)`;
  currentCard.style.opacity = '0.8';
  currentCard.style.filter = 'brightness(0.95)';

  if (choice === 'like') {
    likedCount += 1;
  }

  setTimeout(() => {
    currentIndex += 1;
    renderCard();
  }, 220);

  statusText.textContent = `${bannerText} — ${pets[currentIndex].name || 'next'}`;
}

passBtn.addEventListener('click', () => handleDecision('pass'));
likeBtn.addEventListener('click', () => handleDecision('like'));

async function initializePets() {
  statusText.textContent = 'Loading adorable pets…';
  try {
    pets = await fetchPets(12);
    currentIndex = 0;
    likedCount = 0;
    renderCard();
  } catch (error) {
    deck.innerHTML = `
      <div class="empty-state">
        <h2>Unable to load pets</h2>
        <p>${error.message}</p>
        <button id="retryBtn" type="button">Try again</button>
      </div>
    `;
    document.getElementById('retryBtn')?.addEventListener('click', initializePets);
    statusText.textContent = 'Could not load any pets.';
  }
}

initializePets();
