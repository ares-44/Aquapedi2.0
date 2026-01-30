
/* ---------------- Stats Counter ---------------- */
const counters = document.querySelectorAll('.stat');
const speed = 200; // lower = faster

counters.forEach(counter => {
  const animate = () => {
    const value = +counter.getAttribute('data-target');
    const data = +counter.innerText;

    const increment = value / speed;

    if (data < value) {
      counter.innerText = Math.ceil(data + increment);
      setTimeout(animate, 20);
    } else {
      counter.innerText = value;
    }
  };

  animate();
});

/* ---------------- Flip Cards (Did You Know?) ---------------- */
const facts = document.querySelectorAll('.fact');
facts.forEach(fact => {
  fact.addEventListener('click', () => {
    fact.classList.toggle('flipped');
  });
});

/* ---------------- Depth Timeline Scroll ---------------- */
const timeline = document.querySelector('#timeline');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const timelinePos = timeline.offsetTop;

  if (scrollY > timelinePos - 300) {
    timeline.classList.add('active');
  }
});

/* ---------------- Day/Night Ocean Cycle ---------------- */
function updateCycle() {
  const hour = new Date().getHours();
  const body = document.body;

  if (hour >= 6 && hour < 12) {
    body.style.background = "linear-gradient(to bottom, #013a63, #000814)"; // morning
  } else if (hour >= 12 && hour < 18) {
    body.style.background = "linear-gradient(to bottom, #01497c, #000814)"; // noon
  } else if (hour >= 18 && hour < 21) {
    body.style.background = "linear-gradient(to bottom, #012a4a, #000814)"; // twilight
  } else {
    body.style.background = "linear-gradient(to bottom, #000814, #000000)"; // night
  }
}

setInterval(updateCycle, 60000); // check every minute
updateCycle(); // run on load

/* ---------------- Mysterious Egg (Hidden Fact) ---------------- */
const egg = document.querySelector('#egg');
if (egg) {
  egg.addEventListener('click', () => {
    alert("🌊 Secret Fact: The ocean contains 20 million tons of gold, dissolved in its waters!");
  });
}

/* ---------------- Flip-Flop Game (Guess the Animal) ---------------- */
const gameCards = document.querySelectorAll('.game-card');
let flippedCard = false;
let firstCard, secondCard;

function flipCard() {
  this.classList.add('flip');

  if (!flippedCard) {
    flippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.animal === secondCard.dataset.animal) {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
  } else {
    setTimeout(() => {
      firstCard.classList.remove('flip');
      secondCard.classList.remove('flip');
    }, 1000);
  }

  flippedCard = false;
}

gameCards.forEach(card => card.addEventListener('click', flipCard));
