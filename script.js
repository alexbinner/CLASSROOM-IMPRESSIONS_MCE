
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
    image: "images/a01.jpg",
    alt: "Students building in Minecraft Education",
    description: "Students explore their creativity through Minecraft building.",
    descriptionJa: "マインクラフトを使って自由な発想で建築に取り組みます。",
    skills: ["Creativity", "Building", "English"]
  },
  {
    category: "CLASSROOM 02 / PROGRAMMING",
    title: "Learning Python",
    titleJa: "Pythonプログラミング",
    image: "images/a1.jpg",
    alt: "Minecraft programming lesson",
    description: "Students learn programming through practical challenges.",
    descriptionJa: "実践的な課題を通してプログラミングを学びます。",
    skills: ["Python", "Logic", "Problem Solving"]
  },
  {
    category: "CLASSROOM 03 / TEAMWORK",
    title: "Learning Together",
    titleJa: "みんなで学ぼう",
    image: "images/a2.jpg",
    alt: "Students learning together",
    description: "Students share ideas and learn together.",
    descriptionJa: "アイデアを共有しながら、仲間と一緒に学びます。",
    skills: ["Communication", "Teamwork"]
  },
  {
    category: "CLASSROOM 04 / CREATIVITY",
    title: "Creative Challenges",
    titleJa: "創造力を育てるチャレンジ",
    image: "images/a3.jpg",
    alt: "Creative Minecraft Education challenge",
    description: "Students solve challenges and turn their ideas into reality.",
    descriptionJa: "課題に挑戦し、自分のアイデアを形にします。",
    skills: ["Creativity", "Problem Solving", "Design"]
  },
  {
    category: "CLASSROOM 05 / ENGLISH",
    title: "Learning English",
    titleJa: "英語でマインクラフト",
    image: "images/a4.jpg",
    alt: "Minecraft English learning activity",
    description: "Students discover English through Minecraft activities.",
    descriptionJa: "マインクラフトを楽しみながら英語を学びます。",
    skills: ["English", "Vocabulary", "Communication"]
  },
  {
    category: "CLASSROOM 06 / EXPLORATION",
    title: "Explore New Worlds",
    titleJa: "新しい世界を探検しよう",
    image: "images/a5.jpg",
    alt: "Exploring Minecraft worlds",
    description: "Students explore new worlds and discover exciting possibilities.",
    descriptionJa: "新しい世界を探検しながら、さまざまな発見を楽しみます。",
    skills: ["Exploration", "Creativity", "Discovery"]
  },
  {
    category: "CLASSROOM 07 / DESIGN",
    title: "Creative Design",
    titleJa: "クリエイティブデザイン",
    image: "images/a6.jpg",
    alt: "Creative design in Minecraft",
    description: "Students bring their imagination to life through design.",
    descriptionJa: "想像力を働かせながら、自分だけのデザインを作ります。",
    skills: ["Design", "Creativity", "Building"]
  },
  {
    category: "CLASSROOM 08 / DISCOVERY",
    title: "Discover and Learn",
    titleJa: "発見と学び",
    image: "images/a7.jpg",
    alt: "Students discovering new things",
    description: "Every activity is an opportunity to discover something new.",
    descriptionJa: "さまざまな活動を通して、新しい発見に出会います。",
    skills: ["Discovery", "Learning", "Curiosity"]
  },
  {
    category: "CLASSROOM 09 / LOGIC",
    title: "Think and Solve",
    titleJa: "考えて解決しよう",
    image: "images/a8.jpg",
    alt: "Problem solving activity",
    description: "Students develop logical thinking by solving fun challenges.",
    descriptionJa: "楽しい課題に取り組みながら、論理的思考力を育てます。",
    skills: ["Logic", "Problem Solving", "Critical Thinking"]
  },
  {
    category: "CLASSROOM 10 / ADVENTURE",
    title: "Learning Adventure",
    titleJa: "学びの冒険",
    image: "images/a9.jpg",
    alt: "Minecraft learning adventure",
    description: "Learning becomes an exciting adventure in Minecraft.",
    descriptionJa: "マインクラフトの世界で、ワクワクする学びの冒険に出かけます。",
    skills: ["Adventure", "Creativity", "English"]
  },
  {
    category: "CLASSROOM 11 / BUILDING",
    title: "Amazing Structures",
    titleJa: "すてきな建築作品",
    image: "images/a10.jpg",
    alt: "Amazing Minecraft structures",
    description: "Students create amazing structures using their own ideas.",
    descriptionJa: "自分のアイデアを活かして、すてきな建築作品を作ります。",
    skills: ["Building", "Design", "Creativity"]
  },
  {
    category: "CLASSROOM 12 / CODING",
    title: "Coding in Action",
    titleJa: "プログラミングに挑戦",
    image: "images/a11.jpg",
    alt: "Coding activity in Minecraft",
    description: "Students discover how coding can bring their ideas to life.",
    descriptionJa: "プログラミングを使って、自分のアイデアを形にします。",
    skills: ["Coding", "Python", "Logic"]
  },
  {
    category: "CLASSROOM 13 / COLLABORATION",
    title: "Create Together",
    titleJa: "みんなで一緒に作ろう",
    image: "images/a12.jpg",
    alt: "Collaborative Minecraft project",
    description: "Students work together and create something wonderful.",
    descriptionJa: "仲間と協力しながら、すばらしい作品を作ります。",
    skills: ["Teamwork", "Communication", "Creativity"]
  },
  {
    category: "CLASSROOM 14 / PROJECT",
    title: "Project-Based Learning",
    titleJa: "プロジェクト学習",
    image: "images/a13.jpg",
    alt: "Minecraft student project",
    description: "Students plan, create, and present their own projects.",
    descriptionJa: "自分たちで計画し、作品を作り、発表します。",
    skills: ["Planning", "Presentation", "Creativity"]
  },
  {
    category: "CLASSROOM 15 / CHALLENGE",
    title: "Challenge Yourself",
    titleJa: "新しいことに挑戦",
    image: "images/a15.jpg",
    alt: "Students taking on challenges",
    description: "Students build confidence by trying new challenges.",
    descriptionJa: "新しい課題に挑戦しながら、自信と力を育てます。",
    skills: ["Confidence", "Problem Solving", "Creativity"]
  },
  {
    category: "CLASSROOM 16 / EXPRESSION",
    title: "Express Your Ideas",
    titleJa: "アイデアを表現しよう",
    image: "images/a16.jpg",
    alt: "Creative student expression",
    description: "Students express their unique ideas through Minecraft.",
    descriptionJa: "マインクラフトを通して、自分らしいアイデアを表現します。",
    skills: ["Expression", "Creativity", "Design"]
  },
  {
    category: "CLASSROOM 17 / DISCOVERY",
    title: "Learning by Doing",
    titleJa: "体験しながら学ぼう",
    image: "images/a17.jpg",
    alt: "Hands-on Minecraft learning",
    description: "Students learn through hands-on activities and experiments.",
    descriptionJa: "実際に体験しながら、楽しく学びを深めます。",
    skills: ["Experience", "Experimentation", "Learning"]
  },
  {
    category: "CLASSROOM 18 / FUTURE",
    title: "Future Creators",
    titleJa: "未来を創る子どもたち",
    image: "images/a18.jpg",
    alt: "Young creative learners",
    description: "Students develop skills for a creative digital future.",
    descriptionJa: "これからのデジタル社会で活躍する力を育てます。",
    skills: ["Digital Skills", "Creativity", "Technology"]
  },
  {
    category: "CLASSROOM 19 / FUN",
    title: "Learning Is Fun!",
    titleJa: "学ぶって楽しい！",
    image: "images/a19.jpg",
    alt: "Fun Minecraft learning experience",
    description: "Students enjoy learning, creating, and growing together.",
    descriptionJa: "楽しみながら学び、作り、みんなで成長していきます。",
    skills: ["Fun", "Learning", "Teamwork"]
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
