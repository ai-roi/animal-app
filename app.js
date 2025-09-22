// =====================
// 設定
// =====================
const SETTINGS = {
  profile: {
    videoSrc: "videos/profile-intro.mp4",
    imageSrc: "images/profile.png",
    name: "アニマルコミュニケーター",
    tag: "公式",
    bio: "犬と猫それぞれに合わせた質問とロジックで診断します。"
  },
  diagnose: {
    gifSrc: "images/diagnose.gif",
    durationMs: 2500,
    allowSkip: true
  },
  questions: {
    dog: [
      "散歩は好き？", "ボール遊びは好き？", "知らない人に友好的？",
      "他の犬と仲良くできる？", "吠えることが多い？", "食欲は旺盛？",
      "水遊びは好き？", "車での移動は平気？", "飼い主の指示をよく聞く？",
      "抱っこは好き？", "外出が好き？", "新しい場所に興味を持つ？",
      "警戒心は強い？", "甘えることが多い？", "落ち着きがある？"
    ],
    cat: [
      "高い場所は好き？", "毛づくろいをよくする？", "知らない人に警戒する？",
      "他の猫と仲良くできる？", "膝に乗るのが好き？", "食欲は旺盛？",
      "水が苦手？", "窓の外を見るのが好き？", "撫でられるのが好き？",
      "新しい環境にすぐ慣れる？", "おもちゃで遊ぶのが好き？", "静かな場所が好き？",
      "好奇心は強い？", "甘えることが多い？", "落ち着きがある？"
    ]
  },
  responses: {
    dog: {
      high: { score: 80, text: "とても良い関係です！このまま散歩や遊びを通じて信頼関係を深めましょう。" },
      mid: { score: 60, text: "まずまずの関係です。散歩や遊びの時間を少し増やすとさらに良くなります。" },
      low: { score: 0, text: "少し距離があるようです。スキンシップや声かけを増やして安心感を与えましょう。" }
    },
    cat: {
      high: { score: 80, text: "とても良い関係です！静かな時間やお気に入りの遊びでさらに絆を深めましょう。" },
      mid: { score: 60, text: "まずまずの関係です。猫のペースに合わせて接すると信頼が深まります。" },
      low: { score: 0, text: "少し距離があるようです。無理せず、猫が近づいてくるのを待ちましょう。" }
    }
  },
  scoreAssets: {
    high: { img: "images/score_high.png", color: "border-indigo-500" },
    mid: { img: "images/score_mid.png", color: "border-yellow-500" },
    low: { img: "images/score_low.png", color: "border-red-500" }
  },
  personalities: ["甘えん坊", "寂しがり屋", "やんちゃ", "おとなしい", "気分屋"]
};

// =====================
// DOM取得
// =====================
const questionSelect = document.getElementById("question");
const petTypeSelect = document.getElementById("petType");
const petBirthInput = document.getElementById("petBirth");
const ownerBirthInput = document.getElementById("ownerBirth");
const todayDateInput = document.getElementById("todayDate");
const startBtn = document.getElementById("startBtn");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");
const personalityText = document.getElementById("personalityText");
const adviceText = document.getElementById("adviceText");
const scoreImage = document.getElementById("scoreImage");

const profileVideo = document.getElementById("profileVideo");
const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");
const profileTag = document.getElementById("profileTag");

const diagnoseGifContainer = document.getElementById("diagnoseGifContainer");
const diagnoseGif = document.getElementById("diagnoseGif");
const skipButtonContainer = document.getElementById("skipButtonContainer");
const skipBtn = document.getElementById("skipBtn");

const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modalMessage");
const modalCloseBtn = document.getElementById("modalCloseBtn");

// =====================
// 初期化
// =====================
function initializeUI() {
  profileVideo.src = SETTINGS.profile.videoSrc;
  profileName.textContent = SETTINGS.profile.name;
  profileBio.textContent = SETTINGS.profile.bio;
  profileTag.textContent = SETTINGS.profile.tag;

  populateQuestions(petTypeSelect.value);
  diagnoseGif.src = SETTINGS.diagnose.gifSrc;

  if (SETTINGS.diagnose.allowSkip) {
    skipButtonContainer.classList.remove('hidden');
  }

  todayDateInput.valueAsDate = new Date();
}

function populateQuestions(type) {
  questionSelect.innerHTML = "";
  SETTINGS.questions[type].forEach(q => {
    const opt = document.createElement("option");
    opt.value = q;
    opt.textContent = q;
    questionSelect.appendChild(opt);
  });
}

function showModal(message) {
  modalMessage.textContent = message;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

// =====================
// 診断ロジック
// =====================
function calculateScore(petType, petBirth, ownerBirth, todayDate) {
  const diffDays = Math.abs((new Date(petBirth) - new Date(ownerBirth)) / (1000 * 60 * 60 * 24));
  const todayDay = new Date(todayDate).getDate();
  let score = 0;
  if (petType === "dog") {
    const base = 100 - (diffDays % 40);
    const randomFactor = Math.floor(Math.random() * 30);
    score = Math.min(100, Math.floor((base + randomFactor + todayDay) / 1.2));
  } else {
    const base = 80 - (diffDays % 60);
    const randomFactor = Math.floor(Math.random() * 40);
    score = Math.min(100, Math.floor((base + randomFactor + todayDay) / 1.1));
  }
  return score;
}

function getResult(score, petType) {
  const petResponses = SETTINGS.responses[petType];
  if (score >= petResponses.high.score) return petResponses.high;
  if (score >= petResponses.mid.score) return petResponses.mid;
  return petResponses.low;
}

function analyzePersonality(petBirth) {
  const date = new Date(petBirth);
  const day = date.getDate();
  const index = day % SETTINGS.personalities.length;
  return SETTINGS.personalities[index];
}

// =====================
// イベント
// =====================
modalCloseBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
});

petTypeSelect.addEventListener("change", () => {
  populateQuestions(petTypeSelect.value);
});

startBtn.addEventListener("click", () => {
  const petBirth = petBirthInput.value;
  const ownerBirth = ownerBirthInput.value;
  const todayDate = todayDateInput.value;
  const petType = petTypeSelect.value;

  if (!petBirth || !ownerBirth || !todayDate) {
    showModal("全ての生年月日と日付を入力してください");
    return;
  }

  resultBox.classList.add('hidden');
  resultBox.classList.remove('is-revealed');
  diagnoseGifContainer.classList.remove('hidden');
  diagnoseGifContainer.classList.add('flex');

  let timeoutId = setTimeout(() => {
    showResults(petType, petBirth, ownerBirth, todayDate);
  }, SETTINGS.diagnose.durationMs);

  if (SETTINGS.diagnose.allowSkip) {
    skipBtn.onclick = () => {
      clearTimeout(timeoutId);
      showResults(petType, petBirth, ownerBirth, todayDate);
    };
  }
});

function showResults(petType, petBirth, ownerBirth, todayDate) {
  diagnoseGifContainer.classList.add('hidden');
  diagnoseGifContainer.classList.remove