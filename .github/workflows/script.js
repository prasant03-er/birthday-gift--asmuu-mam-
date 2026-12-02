/* =========================================================
   ✏️ SETTINGS YOU CAN EDIT
   ========================================================= */
const SETTINGS = {
  // true = the song starts when she taps "Open your little surprise".
  // (Allowed by browsers because it follows a tap.) false = she must press play herself.
  musicOnOpen: true
};

// ✏️ The 10 cards. "title" is the front, "text" is revealed when tapped.
// Feel free to rewrite the text in your own voice.
const REASONS = [
  { title: "The way you understand me",
    text: "Baby u might thing i am over eexaggerating this but trust me the way u get my thoughts no one cann 😭😭 " },
  { title: "Whenever you say me “chup”",
    text: "Sometimes it's irritating but most of the time it make me smile. I don't know how you do it yrr.Teach me nahh🥹" },
  { title: "When you act like a don infront of me",
    text: "You try to look so serious, but deep inside I find it incredibly cute mutuu" },
  { title: "Every time you say me “babaa”",
    text: "Every time I fall for you even harder, with that one single word." },
  { title: "You understand my eyes",
    text: "Sometimes you know what I'm feeling before I say a single word." },
  { title: "Your confidence",
    text: "The way you carry yourself. Kei tips deunaa yaar 😭😭 " },
  { title: "Your dream of becoming a doctor",
    text: "I always dominate u on this one but trust me deep inside i want u to achieve thiss" },
  { title: "The way you care about me",
    text: "If i am crying or sad ,I noticed u will stay for whole night till i get silent.Muahhhh 😘😘" },
  { title: "Your little expressions",
    text: "Your voice, the little things you do,especially ur shying hand gesture. +1 for that hai 🥹🫶" },
  { title: "Simply being you",
    text: "Honestly, I love you being you sanuu.Tara dherai practical pani hunhunna hai 🥲!" }
];


/* =========================================================
   CODE BELOW MAKES THINGS WORK. You don't need to change it.
   ========================================================= */
const $ = (id) => document.getElementById(id);
const audio = $("audio");

/* ---------- Floating particles (hearts / sparkles) ---------- */
function addParticle(box, chars) {
  const p = document.createElement("span");
  p.className = "p";
  p.textContent = chars[Math.floor(Math.random() * chars.length)];
  p.style.left = Math.random() * 100 + "%";
  p.style.fontSize = 0.7 + Math.random() * 1.1 + "rem";
  p.style.color = Math.random() > 0.5 ? "#c4727f" : "#d9b98a";
  p.style.setProperty("--dx", Math.random() * 60 - 30 + "px");
  p.style.animationDuration = 8 + Math.random() * 7 + "s";
  box.appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}
function runParticles(boxId, chars, every) {
  const box = $(boxId);
  let seen = true;
  new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(box.parentElement);
  setInterval(() => seen && addParticle(box, chars), every);
}
runParticles("open-particles", ["♡", "✦", "·"], 700);

/* ---------- Confetti (simple canvas) ---------- */
function confetti() {
  const c = $("confetti"), ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const colors = ["#f5dfdc", "#c4727f", "#d9b98a", "#a24f5d", "#fff1ee"];
  const bits = Array.from({ length: 130 }, () => ({
    x: Math.random() * c.width, y: -Math.random() * c.height * 0.5,
    vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 3,
    s: 5 + Math.random() * 6, r: Math.random() * 6, vr: Math.random() * 0.2 - 0.1,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  (function frame() {
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = false;
    bits.forEach((b) => {
      b.x += b.vx; b.y += b.vy; b.r += b.vr;
      if (b.y < c.height + 20) alive = true;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
      ctx.fillStyle = b.color; ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2);
      ctx.restore();
    });
    if (alive) requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}
$("confetti-btn").addEventListener("click", confetti);

/* ---------- Opening: open the envelope ---------- */
let opened = false;
function openSurprise() {
  if (opened) return;
  opened = true;
  $("envelope").classList.add("open");
  $("open-btn").style.visibility = "hidden";
  if (SETTINGS.musicOnOpen) audio.play().catch(() => {});   // ignored if file is missing

  setTimeout(() => {
    $("site").classList.remove("hidden");
    $("mini-music").classList.remove("hidden");
    document.body.classList.remove("locked");
    document.body.classList.add("ready");
    window.scrollTo(0, 0);
    $("opening").classList.add("out");
    runParticles("hero-particles", ["♡", "✦"], 900);
    setTimeout(confetti, 900);
  }, 1900);
}
$("open-btn").addEventListener("click", openSurprise);
$("envelope").addEventListener("click", openSurprise);

/* ---------- Scroll reveal ---------- */
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll(".rv").forEach((el) => revealer.observe(el));

/* ---------- Photos: hide broken images so the placeholder shows ---------- */
document.querySelectorAll(".frame img").forEach((img) => {
  img.addEventListener("error", () => img.classList.add("broken"));
});

/* ---------- Lightbox ---------- */
document.querySelectorAll("[data-lightbox]").forEach((fig) => {
  fig.addEventListener("click", () => {
    const img = fig.querySelector("img");
    if (img.classList.contains("broken")) return;   // nothing to show yet
    $("lb-img").src = img.src;
    $("lb-cap").textContent = fig.querySelector("figcaption").textContent;
    $("lightbox").classList.remove("hidden");
  });
});
const closeLightbox = () => $("lightbox").classList.add("hidden");
$("lb-close").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* ---------- Night sky stars ---------- */
for (let i = 0; i < 60; i++) {
  const s = document.createElement("span");
  s.className = "star";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.animationDelay = Math.random() * 3 + "s";
  $("stars").appendChild(s);
}

/* ---------- "I said I wouldn't come": tap to reveal line by line ---------- */
$("come-btn").addEventListener("click", () => {
  const next = document.querySelector("#come-story .tl:not(.show)");
  if (next) next.classList.add("show");
  if (!document.querySelector("#come-story .tl:not(.show)")) {
    $("come-btn").classList.add("gone");
  } else {
    $("come-btn").textContent = "Keep going...";
  }
});

/* ---------- "The day I cried": sadness turns into warmth ---------- */
$("cry-btn").addEventListener("click", () => {
  $("cry-btn").classList.add("gone");
  $("cried").classList.add("warm");
  $("cry-part2").classList.add("show");
});

/* ---------- 10 cards ---------- */
REASONS.forEach((r, i) => {
  const card = document.createElement("button");
  card.className = "card rv";
  card.type = "button";
  card.setAttribute("aria-label", "Reveal: " + r.title);
  card.innerHTML =
    '<div class="card-in"><div class="face front"><i>♡</i><span></span></div>' +
    '<div class="face back"></div></div>';
  card.querySelector(".front span").textContent = r.title;
  card.querySelector(".back").textContent = r.text;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  $("cards").appendChild(card);
  revealer.observe(card);
});

/* ---------- Letter ---------- */
$("letter-btn").addEventListener("click", () => {
  $("letter-btn").classList.add("hidden");
  $("letter-wrap").classList.add("open");
});

/* ---------- Music player ---------- */
// Visualiser bars
for (let i = 0; i < 22; i++) {
  const b = document.createElement("span");
  b.style.setProperty("--h", 14 + Math.random() * 40 + "px");
  b.style.animationDelay = Math.random() * 0.9 + "s";
  b.style.animationDuration = 0.5 + Math.random() * 0.7 + "s";
  $("viz").appendChild(b);
}

const fmt = (s) => (isNaN(s) ? "0:00" : Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0"));

function updatePlayState() {
  const playing = !audio.paused;
  $("player").classList.toggle("playing", playing);
  $("mini-music").classList.toggle("on", playing);
  $("play-btn").textContent = playing ? "Pause ♡" : "Play our song ♡";
}
function togglePlay() {
  if (audio.paused) {
    audio.play().catch(() => {
      $("music-note").textContent = "Add your song at music/our-song.mp3 to hear it here.";
    });
  } else {
    audio.pause();
  }
}
$("play-btn").addEventListener("click", togglePlay);
$("mini-music").addEventListener("click", togglePlay);
$("mute-btn").addEventListener("click", () => {
  audio.muted = !audio.muted;
  $("mute-btn").textContent = audio.muted ? "Unmute" : "Mute";
});
audio.addEventListener("play", updatePlayState);
audio.addEventListener("pause", updatePlayState);
audio.addEventListener("loadedmetadata", () => ($("t-total").textContent = fmt(audio.duration)));
audio.addEventListener("timeupdate", () => {
  $("t-now").textContent = fmt(audio.currentTime);
  if (audio.duration) $("progress").value = (audio.currentTime / audio.duration) * 100;
});
$("progress").addEventListener("input", () => {
  if (audio.duration) audio.currentTime = ($("progress").value / 100) * audio.duration;
});
audio.addEventListener("error", () => {
  $("music-note").textContent = "Add your song at music/our-song.mp3 to hear it here.";
});
audio.loop = true;