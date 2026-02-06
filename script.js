const scenes = [
  { img: "images/pic1.jpg", text: "Laughing with everyone, but noticing only you." },
  { img: "images/pic2.jpg", text: "It started as friendship… and quietly became love." },
  { img: null, text: "During Dussehra… I missed you more than I expected." },
  { img: "images/pic3.jpg", text: "27th November 2025. Manasa Hills. You chose me." },
  { img: null, text: "I want to hold you. Listen. Pull you closer." },
  { img: null, text: "Love — no words needed. Satya… I’m yours." }
];

let i = 0;
const img = document.getElementById("image");
const text = document.getElementById("text");

function showScene() {
  const s = scenes[i];
  text.style.opacity = 0;
  img.style.opacity = 0;

  setTimeout(() => {
    if (s.img) {
      img.src = s.img;
      img.style.opacity = 1;
      img.style.transform = "scale(1.05)";
    } else {
      img.style.opacity = 0;
    }
    text.innerText = s.text;
    text.style.opacity = 1;
    i = (i + 1) % scenes.length;
  }, 1500);
}

setInterval(showScene, 6000);
showScene();

document.getElementById("musicBtn").onclick = () =>
  document.getElementById("music").play();
