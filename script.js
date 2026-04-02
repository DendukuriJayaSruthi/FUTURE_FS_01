// Typing Effect
const text = ["Web Developer", "AI Enthusiast", "Tech Learner"];
let i = 0, j = 0;
let isDeleting = false;

function type() {
  const currentText = text[i];
  if (isDeleting) {
    j--;
    document.getElementById("typing").textContent = currentText.substring(0, j);
  } else {
    j++;
    document.getElementById("typing").textContent = currentText.substring(0, j);
  }

  if (!isDeleting && j === currentText.length) {
    isDeleting = true;
    setTimeout(type, 1000);
    return;
  }
  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }
  setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Scroll Animation
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});