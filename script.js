// Sample flashcards data
const flashcards = [
  {
    question: 'What is the capital of France?',
    answer: 'Paris'
  },
  {
    question: 'What is the largest planet in our solar system?',
    answer: 'Jupiter'
  },
  {
    question: 'Who painted the Mona Lisa?',
    answer: 'Leonardo da Vinci'
  },
  {
    question: 'What is the chemical symbol for water?',
    answer: 'H₂O'
  },
  {
    question: 'In which year did World War II end?',
    answer: '1945'
  }
];

let currentCardIndex = 0;
let isFlipped = false;

// DOM elements
const flashcard = document.getElementById('flashcard');
const cardFrontContent = document.getElementById('card-front-content');
const cardBackContent = document.getElementById('card-back-content');
const currentCardSpan = document.getElementById('current-card');
const totalCardsSpan = document.getElementById('total-cards');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');
const flipBtnBack = document.getElementById('flip-btn-back');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');

// Initialize
function init() {
  totalCardsSpan.textContent = flashcards.length;
  updateCard();
  updateProgress();
}

// Update card content
function updateCard() {
  const card = flashcards[currentCardIndex];
  cardFrontContent.textContent = card.question;
  cardBackContent.textContent = card.answer;
  currentCardSpan.textContent = currentCardIndex + 1;
  
  // Reset flip state
  isFlipped = false;
  flashcard.classList.remove('flipped');
  
  // Update button states
  prevBtn.disabled = currentCardIndex === 0;
  nextBtn.disabled = currentCardIndex === flashcards.length - 1;
  
  updateProgress();
}

// Update progress bar
function updateProgress() {
  const progress = ((currentCardIndex + 1) / flashcards.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressPercent.textContent = `${Math.round(progress)}%`;
}

// Flip card
function flipCard() {
  isFlipped = !isFlipped;
  flashcard.classList.toggle('flipped', isFlipped);
}

// Navigate to previous card
function goToPrevious() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    updateCard();
  }
}

// Navigate to next card
function goToNext() {
  if (currentCardIndex < flashcards.length - 1) {
    currentCardIndex++;
    updateCard();
  }
}

// Event listeners
flipBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  flipCard();
});

flipBtnBack.addEventListener('click', (e) => {
  e.stopPropagation();
  flipCard();
});

flashcard.addEventListener('click', () => {
  flipCard();
});

prevBtn.addEventListener('click', goToPrevious);
nextBtn.addEventListener('click', goToNext);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    goToPrevious();
  } else if (e.key === 'ArrowRight') {
    goToNext();
  } else if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    flipCard();
  }
});

// Initialize the app
init();

