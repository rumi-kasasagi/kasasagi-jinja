// ========================================
// かささぎ神社
// おみくじ抽選・演出・結果表示
// ========================================

const startScreen = document.getElementById('start-screen');
const animationScreen = document.getElementById('animation-screen');
const resultScreen = document.getElementById('result-screen');

const drawButton = document.getElementById('draw-button');
const redrawButton = document.getElementById('redraw-button');
const homeButton = document.getElementById('home-button');

const animationMessage = document.getElementById('animation-message');
const resultContent = document.getElementById('result-content');

let isAnimating = false;


// ========================================
// ① おみくじの基本設定
// ========================================

const ranks = [
  { name: '大吉', probability: 7, score: 3 },
  { name: '吉', probability: 13, score: 2 },
  { name: '中吉', probability: 18, score: 1 },
  { name: '小吉', probability: 35, score: 0 },
  { name: '末吉', probability: 12, score: -1 },
  { name: '凶', probability: 10, score: -2 },
  { name: '大凶', probability: 5, score: -3 }
];

const categories = [
  '健康運',
  '恋愛運',
  '金運',
  '活動運',
  'ゲーム運'
];


// ========================================
// ② カテゴリー別コメント
// ※現在は仮コメントです。
// ========================================

const comments = {

  '健康運': {
    '大吉': '心身ともに絶好調！無理のないペースで進めば、充実した一年になりそうです。',
    '吉': '安定した調子で過ごせそう。日々の生活リズムを大切にしましょう。',
    '中吉': '少しずつ調子が上向いています。自分のペースを守ることが大切です。',
    '小吉': 'まずまずの運気です。休息も大切な予定のひとつにしましょう。',
    '末吉': '疲れをため込みやすい時期。こまめに休憩を取りましょう。',
    '凶': '頑張りすぎには注意。無理をせず、体調を優先してください。',
    '大凶': '今は回復を優先するタイミング。焦らずゆっくり整えていきましょう。'
  },

  '恋愛運': {
    '大吉': '素敵な出会いや進展に期待！自分らしい一歩が幸運につながりそうです。',
    '吉': '穏やかな恋愛運。相手を思いやる気持ちが良い流れを生みます。',
    '中吉': '少しずつ距離が縮まりそう。焦らず関係を育てていきましょう。',
    '小吉': 'いつも通りの自然体が吉。何気ない会話を大切に。',
    '末吉': '急展開は期待しすぎず、相手のペースも尊重しましょう。',
    '凶': '思い込みで判断しないこと。落ち着いて相手の気持ちを考えて。',
    '大凶': '今は無理に動かない方がよさそう。自分の気持ちを整理する時間に。'
  },

  '金運': {
    '大吉': '金運絶好調！思いがけない嬉しい出来事があるかもしれません。',
    '吉': '堅実な管理が実を結びそう。計画的な使い方を意識しましょう。',
    '中吉': '小さな節約が大きな成果に。必要なものを見極めると吉。',
    '小吉': '大きな変化はなさそう。いつも通りの管理を続けましょう。',
    '末吉': '衝動買いに注意。購入前に一度立ち止まるのがおすすめ。',
    '凶': '予想外の出費に気をつけて。財布の紐は少し固めに。',
    '大凶': '大きな買い物は慎重に。今は貯蓄を優先するとよさそうです。'
  },

  '活動運': {
    '大吉': '活動の追い風が吹いています！新しい挑戦にも積極的に取り組んでみて。',
    '吉': '努力が形になりやすい一年。継続することが成功の鍵です。',
    '中吉': '少しずつ成果が見えてきそう。焦らず積み重ねていきましょう。',
    '小吉': 'いつもの活動を大切に。小さな積み重ねが未来につながります。',
    '末吉': '予定を詰め込みすぎないように。余裕を持った計画が吉。',
    '凶': '思うように進まないときは、一度作戦を見直してみましょう。',
    '大凶': '今は準備期間。無理に進まず、次のチャンスに備えましょう。'
  },

  'ゲーム運': {
    '大吉': '神引きの予感！コンボも判断も冴えわたる最高のゲーム日和です。',
    '吉': '安定した立ち回りができそう。味方との連携を大切に！',
    '中吉': '練習の成果が出てきそう。少しずつランクアップを目指しましょう。',
    '小吉': 'いつも通りのプレイが吉。楽しむ気持ちを忘れずに！',
    '末吉': '連敗しても焦らないで。一度休憩してから再挑戦しましょう。',
    '凶': '判断ミスに注意。無理な突撃よりも堅実な立ち回りを。',
    '大凶': '今日は厳しいマッチングかも。ランク戦よりカジュアルに楽しむのも手です。'
  }

};


// ========================================
// ③ 総合運の判定
// ========================================

function getOverallRank(score) {

  if (score >= 11) return '大吉';
  if (score >= 7) return '吉';
  if (score >= 3) return '中吉';
  if (score >= -2) return '小吉';
  if (score >= -6) return '末吉';
  if (score >= -10) return '凶';

  return '大凶';
}


// 総合運コメント（仮）

const overallComments = {

  '大吉': '最高の運気が巡ってきています！新しいことにも自信を持って挑戦してみましょう。',

  '吉': '良い流れに恵まれそうな一年です。今の調子を大切に進んでいきましょう。',

  '中吉': 'これからの成長が楽しみな運勢です。小さな一歩を積み重ねていきましょう。',

  '小吉': '穏やかな運勢です。焦らず、自分らしいペースで進めば大丈夫。',

  '末吉': 'これから運気が上向く兆し。今は準備を整えてチャンスを待ちましょう。',

  '凶': '少し慎重さが必要な一年。無理をせず、状況を見ながら進みましょう。',

  '大凶': '今は力を蓄える時期。焦らず一つずつ進めば、きっと道は開けます。'

};


// ========================================
// ④ 独立抽選
// ========================================

function drawFortune() {

  const random = Math.random() * 100;
  let total = 0;

  for (const rank of ranks) {

    total += rank.probability;

    if (random < total) {
      return rank;
    }

  }

  return ranks[3];
}


function createResult() {

  const result = {};
  let totalScore = 0;

  categories.forEach(category => {

    const rank = drawFortune();

    result[category] = {
      rank: rank.name,
      score: rank.score,
      comment: comments[category][rank.name]
    };

    totalScore += rank.score;

  });

  const overallRank = getOverallRank(totalScore);

  return {
    overallRank,
    overallComment: overallComments[overallRank],
    categories: result
  };

}


// ========================================
// ⑤ 画面切り替え
// ========================================

function showScreen(screen) {

  [startScreen, animationScreen, resultScreen].forEach(s => {
    s.classList.add('hidden');
  });

  screen.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

}


// ========================================
// ⑥ アニメーション用の待機処理
// ========================================

function wait(ms) {

  return new Promise(resolve => setTimeout(resolve, ms));

}


// ========================================
// ⑦ おみくじ演出
// ========================================

async function playAnimation() {

  animationScreen.classList.remove('shake', 'pop', 'reveal');

  const oldPaper = animationScreen.querySelector('.fortune-paper');

  if (oldPaper) {
    oldPaper.remove();
  }

  void animationScreen.offsetWidth;

  showScreen(animationScreen);

  // 箱を振る
  animationMessage.textContent = 'おみくじ箱を振っています…';

  animationScreen.classList.add('shake');

  await wait(1500);

  // 棒が飛び出す
  animationScreen.classList.remove('shake');
  animationScreen.classList.add('pop');

  animationMessage.textContent = 'おみくじを引いています…';

  await wait(800);

  // おみくじが開く
  const paper = document.createElement('div');

  paper.className = 'fortune-paper';
  paper.textContent = '御神籤';

  animationScreen.appendChild(paper);

  animationScreen.classList.add('reveal');

  animationMessage.textContent = '今年の運勢は……？';

  await wait(900);

}


// ========================================
// ⑧ 結果表示
// ========================================

function renderResult(result) {

  resultContent.innerHTML = '';

  // 総合運
  const overall = document.createElement('section');

  overall.className = 'overall';

  const overallTitle = document.createElement('h2');
  overallTitle.textContent = '今年の総合運';

  const overallRank = document.createElement('p');
  overallRank.className = 'rank';
  overallRank.textContent = result.overallRank;

  const overallComment = document.createElement('p');
  overallComment.textContent = result.overallComment;

  overall.append(
    overallTitle,
    overallRank,
    overallComment
  );

  resultContent.appendChild(overall);


  // 各カテゴリー
  categories.forEach(category => {

    const fortune = result.categories[category];

    const card = document.createElement('section');

    card.className = 'fortune-card';

    const title = document.createElement('h3');
    title.textContent = category;

    const rank = document.createElement('p');
    rank.className = 'rank';
    rank.textContent = fortune.rank;

    const comment = document.createElement('p');
    comment.textContent = fortune.comment;

    card.append(
      title,
      rank,
      comment
    );

    resultContent.appendChild(card);

  });

}


// ========================================
// ⑨ おみくじを引く
// ========================================

async function beginDraw() {

  if (isAnimating) return;

  isAnimating = true;

  drawButton.disabled = true;
  redrawButton.disabled = true;

  try {

    const result = createResult();

    await playAnimation();

    renderResult(result);

    showScreen(resultScreen);

  } catch (error) {

    console.error('おみくじ処理でエラーが発生しました:', error);

    showScreen(startScreen);

    alert('エラーが発生しました。ページを再読み込みしてください。');

  } finally {

    isAnimating = false;

    drawButton.disabled = false;
    redrawButton.disabled = false;

  }

}


// ========================================
// ⑩ ボタン操作
// ========================================

drawButton.addEventListener('click', beginDraw);

redrawButton.addEventListener('click', beginDraw);

homeButton.addEventListener('click', () => {

  if (isAnimating) return;

  showScreen(startScreen);

});

/* ========================================
   X共有機能
======================================== */

const shareXButton = document.getElementById("share-x-button");

shareXButton.addEventListener("click", () => {
  const overallRank =
    document.querySelector(".overall .rank")?.textContent || "";

  const fortuneCards =
    document.querySelectorAll(".fortune-card");

  const categories = [
    "健康運",
    "恋愛運",
    "金運",
    "活動運",
    "ゲーム運"
  ];

  let resultText = "";

  fortuneCards.forEach((card, index) => {
    const rank = card.querySelector(".rank")?.textContent || "";

    resultText += `${categories[index]}：${rank}\n`;
  });

  const appUrl = window.location.href;

  const postText =
`かささぎ神社でおみくじを引いてみました！⛩️

🌸 総合運：${overallRank}
${resultText}
あなたも運勢を占ってみませんか？

${appUrl}

#かささぎ神社 #おみくじ`;

  const shareUrl =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(postText);

  window.open(
    shareUrl,
    "_blank",
    "noopener,noreferrer"
  );
});

/* ========================================
   おみくじ結果画像の生成・保存
======================================== */

const saveImageButton = document.getElementById("save-image-button");

saveImageButton.addEventListener("click", () => {
  const overallRank =
    document.querySelector(".overall .rank")?.textContent?.trim() || "小吉";

  const fortuneCards =
    document.querySelectorAll(".fortune-card");

  const categories = [
    "健康運",
    "恋愛運",
    "金運",
    "活動運",
    "ゲーム運"
  ];

  const results = [];

  fortuneCards.forEach((card, index) => {
    const rank =
      card.querySelector(".rank")?.textContent?.trim() || "－";

    results.push({
      category: categories[index],
      rank: rank
    });
  });

  createFortuneImage(overallRank, results);
});


function createFortuneImage(overallRank, results) {

  const canvas = document.createElement("canvas");

  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext("2d");

  // 背景
  ctx.fillStyle = "#15264A";
  ctx.fillRect(0, 0, 1080, 1350);

  // 外枠
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 5;
  ctx.strokeRect(35, 35, 1010, 1280);

  // 内側の装飾枠
  ctx.strokeStyle = "rgba(212,175,55,.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, 976, 1246);

  // 金色の装飾
  function drawDecoration(x, y) {
    ctx.fillStyle = "#D4AF37";

    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x + 20, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  drawDecoration(85, 85);
  drawDecoration(975, 85);
  drawDecoration(85, 1265);
  drawDecoration(975, 1265);

  // タイトル
  ctx.textAlign = "center";
  ctx.fillStyle = "#EBD18A";
  ctx.font = "bold 48px sans-serif";
  ctx.fillText("かささぎ神社", 540, 150);

  // 区切り線
  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 195);
  ctx.lineTo(900, 195);
  ctx.stroke();

  // 総合運
  ctx.fillStyle = "#F5E8C4";
  ctx.font = "32px sans-serif";
  ctx.fillText("総 合 運", 540, 275);

  ctx.fillStyle = "#EBD18A";
  ctx.font = "bold 116px sans-serif";
  ctx.fillText(overallRank, 540, 420);

  // 区切り線
  ctx.strokeStyle = "rgba(212,175,55,.65)";
  ctx.beginPath();
  ctx.moveTo(150, 485);
  ctx.lineTo(930, 485);
  ctx.stroke();

  // 各項目
  const startY = 600;
  const gap = 115;

  results.forEach((item, index) => {

    const y = startY + gap * index;

    // 項目名
    ctx.textAlign = "left";
    ctx.fillStyle = "#D8C9A6";
    ctx.font = "34px sans-serif";
    ctx.fillText(item.category, 220, y);

    // ランク
    ctx.textAlign = "right";
    ctx.fillStyle = "#EBD18A";
    ctx.font = "bold 44px sans-serif";
    ctx.fillText(item.rank, 860, y);

    // 区切り線
    if (index !== results.length - 1) {
      ctx.strokeStyle = "rgba(212,175,55,.25)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(200, y + 38);
      ctx.lineTo(880, y + 38);
      ctx.stroke();
    }
  });

  // 最下部
  ctx.textAlign = "center";
  ctx.fillStyle = "#D4AF37";
  ctx.font = "30px sans-serif";
  ctx.fillText("#かささぎ神社", 540, 1215);

  ctx.fillStyle = "#F5E8C4";
  ctx.font = "22px sans-serif";
  ctx.fillText("あなたの一年に、幸運が訪れますように。", 540, 1260);

  // PNG保存
  canvas.toBlob((blob) => {

    if (!blob) {
      alert("画像の生成に失敗しました。もう一度お試しください。");
      return;
    }

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "kasasagi-jinja-omikuji.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

  }, "image/png");
}
