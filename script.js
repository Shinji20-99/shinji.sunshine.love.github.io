// =========================
// LOADING
// =========================
window.addEventListener("load", () => {
setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
  }, 2000);
});

  


// =========================
// TYPING HEADER
// =========================
const typing = document.getElementById("typing");

if (typing) {
  const text = "Welcome to our love story ❤️";
  let i = 0;

  function type() {
    if (i < text.length) {
      typing.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 80);
    }
  }

  type();
}


// =========================
// COUNTER
// =========================
const startDate = new Date("2026-05-23T00:00:00");

function updateCounter() {
  const now = new Date();
  let diff = now - startDate;

  let seconds = Math.floor(diff / 1000);
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  let days = Math.floor(hours / 24);

  const secEl = document.getElementById("seconds");
  const minEl = document.getElementById("minutes");
  const hourEl = document.getElementById("hours");
  const dayEl = document.getElementById("days");

  if (secEl) secEl.textContent = seconds % 60;
  if (minEl) minEl.textContent = minutes % 60;
  if (hourEl) hourEl.textContent = hours % 24;
  if (dayEl) dayEl.textContent = days;
}

setInterval(updateCounter, 1000);
updateCounter();


// =========================
// THEME TOGGLE
// =========================
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}


// =========================
// STORY MODAL
// =========================
function showStory(type) {
  const modal = document.getElementById("storyModal");
  const title = document.getElementById("storyTitle");
  const text = document.getElementById("storyText");

  if (!modal || !title || !text) return;

  modal.style.display = "flex";

  const stories = {
    meeting: ["🤝 First Meeting", "Unang kita natin na hindi ko makakalimutan ❤️"],
    date: ["💕 First Date", "Isang araw na naging simula ng lahat 💖"],
    monthsary: ["❤️ Monthsary", "Bawat buwan mas minamahal kita 💘"],
    anniversary: ["🎉 Anniversary", "Isang taon ng pagmamahalan natin 💞"],
    future: ["🏡 Future Goals", "Pangarap ko ang future kasama ka 💍"]
  };

  if (stories[type]) {
    title.innerHTML = stories[type][0];
    text.innerHTML = stories[type][1];
  }
}

function closeStory() {
  const modal = document.getElementById("storyModal");
  if (modal) modal.style.display = "none";
}


// =========================
// CHAT MESSENGER STYLE
// =========================
function startChat() {
  const box = document.getElementById("chatBox");
  if (!box) return;

  box.innerHTML = "";

  const messages = [
    { text: "Muzta na hahahah", class: "me" },
    { text: "Oki lng", class: "her" },
      { text: "Nalunod sa depressed", class: "her" },
    { text: "Eh bakit?", class: "me" },
    { text: "Cruel lng yung wourld", class: "her" },
    { text: "Okay kana Ngayon?", class: "me" },
    { text: "Not", class: "her" }
  ];

  let i = 0;

  function add() {
    if (i >= messages.length) return;

    const div = document.createElement("div");
    div.className = "msg " + messages[i].class;
    div.textContent = messages[i].text;

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;

    i++;
    setTimeout(add, 800);
  }

  add();
}


// =========================
// GUESTBOOK
// =========================
const guestBtn = document.getElementById("guestBtn");

if (guestBtn) {
  guestBtn.addEventListener("click", () => {
    const input = document.getElementById("guestInput");
    const list = document.getElementById("guestList");

    if (!input || !list) return;
    if (!input.value.trim()) return;

    const li = document.createElement("li");
    li.textContent = input.value;

    list.appendChild(li);
    input.value = "";
  });
}




// =========================
// LOVE NOTES (TYPING STYLE)
// =========================
const notes = [
  "If love had a voice, it would speak your name endlessly ❤️",
  "In every universe, I would still find you 💫",
  "You are not just my love—you are my meaning 🌙",
  "Even silence feels beautiful when I’m with you 💕",
  "My soul recognizes yours like it was always meant to 💖",
  "You are my today, my tomorrow, and every lifetime ♾️"
];

function getRandomNote() {
  return notes[Math.floor(Math.random() * notes.length)];
}

const output = document.getElementById("loveNote");
const btn = document.getElementById("noteBtn");

function typeText(text) {
  if (!output) return;

  output.textContent = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      output.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 35);
    }
  }

  typing();
}

if (btn && output) {
  btn.addEventListener("click", () => {
    typeText(getRandomNote());
  });
}



const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

let isTyping = false;

if (envelope && letter) {
  envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");

    if (envelope.classList.contains("open") && !isTyping) {
      typeLetter(letter);
      burstHearts();
    }
  });
}

function typeLetter(el) {
  isTyping = true;

  const text = el.textContent;
  el.textContent = "";

  let i = 0;

  function typing() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 18);
    } else {
      isTyping = false;
    }
  }

  typing();
}


function burstHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "50%";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.zIndex = "9999";
    heart.style.transition = "2s ease-out";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transform = "translateY(-250px) scale(1.5)";
      heart.style.opacity = "0";
    }, 50);

    setTimeout(() => {
      heart.remove();
    }, 2000);
  }
}



}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js")
    .then(() => console.log("SW: online shadow active"))
    .catch(err => console.log("SW failed:", err));
}

let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  if (installBtn) {
    installBtn.style.display = "block";
  }
});

installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === "accepted") {
    installBtn.style.display = "none";
  }

  deferredPrompt = null;
});