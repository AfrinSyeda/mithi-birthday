const intro = document.getElementById("intro");
const surprise = document.getElementById("surprise");
const openButton = document.getElementById("openButton");
const replayButton = document.getElementById("replayButton");
const sparkleLayer = document.querySelector(".sparkles");

function addSparkles() {
  sparkleLayer.innerHTML = "";
  const symbols = ["✦", "✧", "·", "♡"];
  for (let i = 0; i < 34; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";
    sparkle.style.fontSize = (10 + Math.random() * 13) + "px";
    sparkle.style.animationDelay = (Math.random() * 3) + "s";
    sparkleLayer.appendChild(sparkle);
  }
}

function floatHearts() {
  const heart = document.createElement("span");
  heart.className = "heart-float";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (14 + Math.random() * 18) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6100);
}

function showSurprise() {
  intro.classList.add("hidden");
  surprise.classList.remove("hidden");
  surprise.style.animation = "none";
  void surprise.offsetWidth;
  surprise.style.animation = "fade-in .9s ease both";
  addSparkles();
  for (let i = 0; i < 7; i++) {
    setTimeout(floatHearts, i * 260);
  }
}

openButton.addEventListener("click", showSurprise);
replayButton.addEventListener("click", () => {
  surprise.classList.add("hidden");
  intro.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  sparkleLayer.innerHTML = "";
});

addSparkles();
setInterval(() => {
  if (!surprise.classList.contains("hidden")) floatHearts();
}, 1100);


const letterButton = document.getElementById("letterButton");
const letterOverlay = document.getElementById("letterOverlay");
const closeLetter = document.getElementById("closeLetter");
const wishButton = document.getElementById("wishButton");
const wishFeedback = document.getElementById("wishFeedback");
letterButton.addEventListener("click", () => letterOverlay.classList.remove("hidden"));
closeLetter.addEventListener("click", () => letterOverlay.classList.add("hidden"));
letterOverlay.addEventListener("click", (event) => { if (event.target === letterOverlay) letterOverlay.classList.add("hidden"); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") letterOverlay.classList.add("hidden"); });
wishButton.addEventListener("click", () => {
  wishFeedback.classList.remove("hidden");
  for (let i = 0; i < 18; i++) setTimeout(floatHearts, i * 75);
  wishButton.textContent = "Your wish is on its way! 💫";
  setTimeout(() => { wishButton.textContent = "Make a wish ✨"; }, 2600);
});
