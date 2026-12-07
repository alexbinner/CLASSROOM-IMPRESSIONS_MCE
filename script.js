
/* =========================
   1. DATA
========================= */

const impressions = [

  {
    category: "MINECRAFT & ENGLISH",
    title: "LOGO",
    titleJa: "スタート",
    image: "images/a0.jpg",
    alt: "START",
    description: "Let's go!",
    descriptionJa: "楽しくキッズプログラミング",
    skills: ["Creativity", "Building", "English"]
  },
  {
    category: "CLASSROOM 01 / BUILDING",
    title: "Creative Building",
    titleJa: "自由な建築活動",
    image: "images/a0.jpg",
    alt: "Students building in Minecraft Education",
    description: "Students explore their creativity through Minecraft building.",
    descriptionJa: "マインクラフトを使って自由な発想で建築に取り組みます。",
    skills: ["Creativity", "Building", "English"]
  },
  {
    category: "CLASSROOM 02 / PROGRAMMING",
    title: "Learning Python",
    titleJa: "Pythonプログラミング",
    image: "images/02.jpg",
    alt: "Minecraft programming lesson",
    description: "Students learn programming through practical challenges.",
    descriptionJa: "実践的な課題を通してプログラミングを学びます。",
    skills: ["Python", "Logic", "Problem Solving"]
  },

  {
    category: "CLASSROOM 03 / TEAMWORK",
    title: "Learning Together",
    titleJa: "みんなで学ぼう",
    image: "images/03.jpg.jpg",
    alt: "Students learning together",
    description: "Students share ideas and learn together.",
    descriptionJa: "アイデアを共有しながら、仲間と一緒に学びます。",
    skills: ["Communication", "Teamwork"]
  },

  {
    category: "CLASSROOM 04 / CREATIVITY",
    title: "Creative Challenges",
    titleJa: "創造力を育てるチャレンジ",
    image: "images/04.jpg",
    alt: "Creative Minecraft Education challenge",
    description: "Students solve challenges and turn their ideas into reality.",
    descriptionJa: "課題に挑戦し、自分のアイデアを形にします。",
    skills: ["Creativity", "Problem Solving", "Design"]
  },

  {
    category: "CLASSROOM 05 / ENGLISH",
    title: "Learning English",
    titleJa: "英語でマインクラフト",
    image: "images/05.jpg",
    alt: "Minecraft English learning activity",
    description: "Students discover English through Minecraft activities.",
    descriptionJa: "マインクラフトを楽しみながら英語を学びます。",
    skills: ["English", "Vocabulary", "Communication"]
  }

];


/* =========================
   2. ELEMENTS
========================= */

const intro = document.getElementById("intro");
const gallery = document.getElementById("gallery");

const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const galleryHeading = document.getElementById("galleryHeading");
const galleryContent = document.getElementById("galleryContent");

const currentNumber = () => currentIndex + 1;

let currentIndex = 0;


/* =========================
   3. RENDER GALLERY
========================= */

function renderGallery() {

  const item = impressions[currentIndex];

  const number = String(currentNumber()).padStart(2, "0");
  const total = String(impressions.length).padStart(2, "0");

  // Heading

  galleryHeading.innerHTML = `
    <div>
      <p class="eyebrow">${item.category}</p>

      <h2>${item.title}</h2>

      <p class="project-title-ja">
        ${item.titleJa}
      </p>
    </div>

    <div class="counter" aria-live="polite">
      <span>${number}</span>
      <span class="counter-divider">/</span>
      <span>${total}</span>
    </div>
  `;


  // Image and descriptions

  galleryContent.innerHTML = `
    <div class="project-image-wrap">

      <img
        src="${item.image}"
        alt="${item.alt}"
      >

      <span class="image-label">
        CLASSROOM IMPRESSIONS
      </span>

    </div>

    <div class="project-details">

      <div class="description">

        <p>${item.description}</p>

        <p lang="ja">
          ${item.descriptionJa}
        </p>

      </div>

      <div class="skills">
        ${item.skills.map(skill =>
          `<span>${skill}</span>`
        ).join("")}
      </div>

    </div>
  `;


  // Navigation buttons

  prevButton.disabled = currentIndex === 0;

  nextButton.disabled =
    currentIndex === impressions.length - 1;


  // Progress bar

  const progress =
    ((currentIndex + 1) / impressions.length) * 100;

  document.getElementById("progressFill").style.width =
    `${progress}%`;


  // Navigation dots

  document.getElementById("dots").innerHTML =
    impressions.map((_, index) => `

      <button
        class="${index === currentIndex ? "active" : ""}"
        aria-label="Show impression ${index + 1}"
        aria-current="${index === currentIndex ? "true" : "false"}"
        data-index="${index}">
      </button>

    `).join("");

}


/* =========================
   4. NAVIGATION
========================= */

function showImpression(index) {

  if (index < 0 || index >= impressions.length) {
    return;
  }

  currentIndex = index;

  renderGallery();

}


function nextImpression() {

  showImpression(currentIndex + 1);

}


function previousImpression() {

  showImpression(currentIndex - 1);

}


/* =========================
   5. START / BACK
========================= */

function startGallery() {

  currentIndex = 0;

  intro.classList.add("hidden");
  gallery.classList.remove("hidden");

  renderGallery();

}


function backToIntro() {

  gallery.classList.add("hidden");
  intro.classList.remove("hidden");

}


/* =========================
   6. CLICK EVENTS
========================= */

startButton.addEventListener("click", startGallery);

backButton.addEventListener("click", backToIntro);

nextButton.addEventListener("click", nextImpression);

prevButton.addEventListener("click", previousImpression);


document.getElementById("dots").addEventListener("click", event => {

  const button = event.target.closest("button[data-index]");

  if (!button) return;

  showImpression(Number(button.dataset.index));

});


/* =========================
   7. KEYBOARD NAVIGATION
========================= */

document.addEventListener("keydown", event => {

  if (gallery.classList.contains("hidden")) {
    return;
  }

  if (event.key === "ArrowRight") {
    nextImpression();
  }

  if (event.key === "ArrowLeft") {
    previousImpression();
  }

  if (event.key === "Escape") {
    backToIntro();
  }

});
