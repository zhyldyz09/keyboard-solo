const words = ["apple", "banana", "orange", "grape", "melon", "watermelon", "peach", "peanapple", "strawberry"];

const wordContainer = document.querySelector(".word");
let currentWord = "";
let currentIndex = 0;

function loadRandomWord() {
  currentWord = words[Math.floor(Math.random() * words.length)];
  currentIndex = 0;
  wordContainer.innerHTML = "";

  for (let letter of currentWord) {
    const span = document.createElement("span");
    span.textContent = letter;
    wordContainer.append(span);
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key.length !== 1) return;

  const spans = wordContainer.querySelectorAll("span");
  const currentLetter = currentWord[currentIndex];

  if (event.key === currentLetter) {
    spans[currentIndex].style.color = "green";
    currentIndex++;

    if (currentIndex === currentWord.length) {
      setTimeout(loadRandomWord, 1000);
    }
  } else {
    spans[currentIndex].style.color = "red";
  }
});

loadRandomWord();