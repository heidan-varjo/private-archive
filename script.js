const text = [
  "Accessing Private Archive...",
  "User detected...",
  "Permission granted.",
  "Welcome back."
];

let index = 0;
let charIndex = 0;
let currentText = "";
const loadingText = document.getElementById("loadingText");

function typeEffect() {
  if (charIndex < text[index].length) {
    currentText += text[index][charIndex];
    loadingText.textContent = currentText;
    charIndex++;
    setTimeout(typeEffect, 50);
  } else {
    index++;
    charIndex = 0;
    currentText = "";
    if (index < text.length) {
      setTimeout(typeEffect, 1000);
    } else {
      setTimeout(() => {
document.getElementById("enterBtn").classList.remove("hidden");

      }, 800);
    }
  }
}

typeEffect();
function enterSite() {
  document.getElementById("loading").style.display = "none";
  document.getElementById("mainContent").classList.remove("hidden");

  const music = document.getElementById("bgMusic");
  music.volume = 0;
  music.play();

  let fade = 0;
  const fadeAudio = setInterval(() => {
    if (fade < 0.4) {
      fade += 0.02;
      music.volume = fade;
    } else {
      clearInterval(fadeAudio);
    }
  }, 200);
}


function unlockFuture() {
  document.getElementById("futureSection").classList.remove("hidden");
}

function stay() {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      flex-direction:column;
      background:linear-gradient(135deg,#ffdde1,#ee9ca7,#ffd6e0);
      background-size:300% 300%;
      animation: gradientMove 8s ease infinite;
      text-align:center;
      font-family:Georgia,serif;
      color:#5a4a42;
    ">
      <h1 style="font-size:42px;animation:fadeIn 2s ease;">Good.</h1>
      <p style="max-width:650px;font-size:20px;margin-top:20px;animation:fadeIn 3s ease;">
        Then stay properly.
        Stay when it is quiet.
        Stay when it feels boring.
        Stay when you overthink.
        Stay when it is messy.
      </p>
      <p style="margin-top:30px;font-size:24px;animation:fadeIn 4s ease;">
        Because I am staying too.
      </p>
    </div>

    <style>
      @keyframes gradientMove {
        0% {background-position:0% 50%;}
        50% {background-position:100% 50%;}
        100% {background-position:0% 50%;}
      }
    </style>
  `;
}
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
});


