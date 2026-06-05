const lessons = [
  { id: 1, world: "认识钱星球", title: "钱长什么样", goal: "认识硬币、纸币和电子支付", story: "小兔第一次打开钱袋，它想知道这些不同样子的东西都代表多少钱。", question: "下面哪一个是常见的钱的样子？", answers: ["纸币、硬币和电子钱包", "树叶和石头", "所有贴纸都能当钱"], correct: 0, tip: "和孩子一起看看家里的硬币、纸币，聊聊不同面额。" },
  { id: 2, world: "认识钱星球", title: "钱能买东西", goal: "理解钱是一种交换工具", story: "小熊想买苹果，老板说：一个苹果需要2金币。", question: "小熊用金币换到了苹果，这说明钱可以用来做什么？", answers: ["交换商品和服务", "让苹果自己长出来", "代替吃饭"], correct: 0, tip: "买东西时可以让孩子参与付款观察。" },
  { id: 3, world: "认识钱星球", title: "价格是什么", goal: "知道每样东西都有价格", story: "超市货架上，棒棒糖1金币，蛋糕5金币，午餐200金币。", question: "价格告诉我们什么？", answers: ["买这个东西需要付多少钱", "东西一定好不好吃", "谁最喜欢它"], correct: 0, tip: "逛超市时让孩子找3个价格标签。" },
  { id: 4, world: "认识钱星球", title: "1元可以买什么", goal: "建立小额价格感", story: "小猫有1金币，它站在小卖部门口认真挑选。", question: "1金币更可能买到什么？", answers: ["一根棒棒糖", "一部手机", "一块高级手表"], correct: 0, tip: "用真实物品帮助孩子理解小额金额。" },
  { id: 5, world: "认识钱星球", title: "5元和10元", goal: "比较面额大小", story: "小鸭手里有5金币，小鹿手里有10金币，它们想买饮料和蛋糕。", question: "谁的钱更多？", answers: ["小鹿", "小鸭", "一样多"], correct: 0, tip: "让孩子练习比较数字大小。" },
  { id: 6, world: "认识钱星球", title: "钱不是无限的", goal: "理解预算有限", story: "小熊只有10金币，可它想买蛋糕、饮料和玩具。", question: "如果钱不够，小熊应该怎么办？", answers: ["先选最重要的", "什么都买下来", "假装钱变多了"], correct: 0, tip: "可以问孩子：如果只有10元，你会怎么选？" },
  { id: 7, world: "认识钱星球", title: "找零钱", goal: "理解付款和找零", story: "小兔买了7金币的面包，付给老板10金币。", question: "老板应该找给小兔多少金币？", answers: ["3金币", "7金币", "10金币"], correct: 0, tip: "用玩具币练习10以内找零。" },
  { id: 8, world: "认识钱星球", title: "不同国家的钱", goal: "认识不同货币", story: "小镇来了不同国家的小朋友，他们的钱名字不一样。", question: "世界上的钱都叫人民币吗？", answers: ["不是，不同国家有不同货币", "是，所有国家都一样", "只有玩具店才有钱"], correct: 0, tip: "可以找几张不同国家纸币图片给孩子看。" },
  { id: 9, world: "认识钱星球", title: "钱以前是什么样", goal: "了解货币演变", story: "很久以前，人们用苹果换面包，后来用贝壳、金属和纸币。", question: "为什么人们后来发明了钱？", answers: ["交换东西更方便", "为了把贝壳藏起来", "因为苹果太甜"], correct: 0, tip: "用以物换物小游戏说明钱的方便。" },
  { id: 10, world: "认识钱星球", title: "钱的本质", goal: "知道钱是大家认可的交换工具", story: "小集市里，大家都愿意收金币，因为大家都相信金币能再换到东西。", question: "钱最重要的特点是什么？", answers: ["大家都认可它能交换", "它必须很重", "它一定要闪闪发光"], correct: 0, tip: "用孩子听得懂的话解释：钱是大家都认的交换工具。" },
  { id: 11, world: "会花钱星球", title: "需要和想要", goal: "区分必需品和非必需品", story: "小熊的钱袋不大，它要先判断什么必须买，什么可以等等。", question: "下面哪个更像“需要”？", answers: ["午餐和水", "第三个玩具车", "漂亮贴纸"], correct: 0, tip: "生活里多问：这是需要，还是想要？" },
  { id: 12, world: "会花钱星球", title: "今天买什么", goal: "知道选择有取舍", story: "小兔有15金币，它可以买午餐，也可以买新玩具。", question: "如果小兔还没吃午餐，最好先买什么？", answers: ["午餐", "玩具", "两样都不看价格直接买"], correct: 0, tip: "帮助孩子理解先后顺序。" },
  { id: 13, world: "会花钱星球", title: "超市小任务", goal: "按清单购物", story: "妈妈给小猫一张清单：牛奶、面包、水果。", question: "小猫到超市后应该先看什么？", answers: ["购物清单", "最亮的玩具", "别人买什么"], correct: 0, tip: "购物前让孩子参与写清单。" },
  { id: 14, world: "会花钱星球", title: "预算挑战", goal: "钱要计划着花", story: "小鹿有20金币，要准备一次野餐。", question: "什么做法最符合预算？", answers: ["先算每样东西多少钱", "看到喜欢就买", "只买最贵的"], correct: 0, tip: "给孩子一个小预算做选择题。" },
  { id: 15, world: "会花钱星球", title: "比一比价格", goal: "学会简单比价", story: "同样的铅笔，A店3金币，B店5金币。", question: "只看价格，哪家更便宜？", answers: ["A店", "B店", "一样"], correct: 0, tip: "引导孩子看同类商品价格。" },
  { id: 16, world: "会花钱星球", title: "便宜一定好吗", goal: "理解价格和质量", story: "小熊看到一个很便宜但容易坏的书包，还有一个耐用的书包。", question: "买东西时除了价格，还应该看什么？", answers: ["是否适合、是否耐用", "包装够不够大", "售货员声音大不大"], correct: 0, tip: "讨论便宜、耐用和适合的区别。" },
  { id: 17, world: "会花钱星球", title: "冲动购物", goal: "不被一时喜欢带着走", story: "小猫看到新糖果马上想买，可它原本在存钱买画笔。", question: "小猫可以先怎么做？", answers: ["等一等，想想目标", "立刻花光金币", "忘记画笔"], correct: 0, tip: "教孩子先等一分钟再决定。" },
  { id: 18, world: "会花钱星球", title: "延迟满足", goal: "理解存一存可以买更想要的东西", story: "小兔现在能买糖果，也可以再存几天买滑板。", question: "如果小兔更想要滑板，它应该怎么做？", answers: ["继续存钱", "马上买糖果", "把目标丢掉"], correct: 0, tip: "用梦想清单帮助孩子等待。" },
  { id: 19, world: "会花钱星球", title: "我的购物单", goal: "先计划再消费", story: "生日会快到了，小鹿要写一张采购清单。", question: "购物单有什么用？", answers: ["帮助我们不乱买", "让东西变免费", "让钱变没用"], correct: 0, tip: "让孩子负责一个小清单。" },
  { id: 20, world: "会花钱星球", title: "小小采购员", goal: "综合练习预算和选择", story: "小熊有30金币，要买饮料、纸杯和水果办派对。", question: "如果预算快超了，最好怎么做？", answers: ["删掉不重要的东西", "继续加东西", "只买最贵的"], correct: 0, tip: "复盘一次家庭购物选择。" },
  { id: 21, world: "会存钱星球", title: "钱从哪里来", goal: "理解劳动、服务和奖励", story: "小兔帮邻居整理书架，得到了10金币感谢。", question: "小兔为什么得到金币？", answers: ["它付出了劳动，帮助了别人", "它睡了一觉", "它把钱藏起来"], correct: 0, tip: "告诉孩子钱常常来自创造价值。" },
  { id: 22, world: "会存钱星球", title: "我的四个钱罐", goal: "认识花、存、分享、梦想", story: "小熊把金币放进四个罐子，每个罐子都有不同用途。", question: "想买未来的大目标，金币适合放进哪个罐子？", answers: ["梦想罐", "马上花掉罐", "忘记罐"], correct: 0, tip: "可以准备真实四格储蓄罐。" },
  { id: 23, world: "会存钱星球", title: "存钱买礼物", goal: "设定储蓄目标", story: "小猫想买100金币的画具，它现在有40金币。", question: "小猫还需要存多少金币？", answers: ["60金币", "40金币", "100金币"], correct: 0, tip: "帮孩子把目标拆成小步骤。" },
  { id: 24, world: "会存钱星球", title: "每周存一点", goal: "制定计划并坚持", story: "小鹿每周存10金币，想存到50金币。", question: "小鹿大约需要几周？", answers: ["5周", "1周", "10周"], correct: 0, tip: "让孩子看到坚持的力量。" },
  { id: 25, world: "会存钱星球", title: "银行是什么", goal: "知道银行能保管钱", story: "小熊把暂时不用的金币放进银行，银行帮它保管。", question: "银行的一个作用是什么？", answers: ["保管钱", "把钱变成糖", "让人不用计划"], correct: 0, tip: "可以带孩子认识银行卡和存款概念。" },
  { id: 26, world: "会存钱星球", title: "利息是什么", goal: "理解存款可能获得奖励", story: "小兔存了100金币，一段时间后拿到105金币。", question: "多出来的5金币可以叫做什么？", answers: ["利息", "罚款", "丢失的钱"], correct: 0, tip: "用简单数字讲利息。" },
  { id: 27, world: "会存钱星球", title: "时间让钱变多", goal: "复利启蒙", story: "小猫发现钱存得越久，可能得到的奖励越多。", question: "如果不急着花，长期存钱可能有什么好处？", answers: ["可能得到更多利息", "钱一定会消失", "价格都不用看"], correct: 0, tip: "不要承诺稳赚，只说可能和规则。" },
  { id: 28, world: "会存钱星球", title: "借钱是什么", goal: "理解借钱以后要还", story: "小熊先借20金币买工具，约定以后还。", question: "借钱后最重要的是？", answers: ["按约定还钱", "假装忘记", "再借更多"], correct: 0, tip: "强调信用和承诺。" },
  { id: 29, world: "会存钱星球", title: "为什么有贷款利息", goal: "知道借钱有成本", story: "小鹿提前用了别人的金币，所以还钱时要多还一点。", question: "贷款利息像是什么？", answers: ["提前使用别人钱的成本", "免费礼物", "不用还的钱"], correct: 0, tip: "用租用玩具的类比解释借用成本。" },
  { id: 30, world: "会存钱星球", title: "我的钱计划", goal: "综合分配收入、消费、储蓄和还款", story: "小兔本周有50金币，它要买午餐、存梦想罐，还要还借来的金币。", question: "最好的钱计划应该包括什么？", answers: ["消费、储蓄和还款都安排好", "先全部花掉", "只看今天想买什么"], correct: 0, tip: "每周和孩子做一次小小钱计划。" }
];

const worlds = [
  { name: "认识钱星球", range: [1, 10], color: "gold", badge: "钱币小达人" },
  { name: "会花钱星球", range: [11, 20], color: "blue", badge: "聪明消费者" },
  { name: "会存钱星球", range: [21, 30], color: "leaf", badge: "小小理财家" }
];

const goals = [
  { name: "小画笔", cost: 50, note: "适合第一个小目标" },
  { name: "玩具车", cost: 100, note: "需要坚持几天" },
  { name: "滑板车", cost: 200, note: "练习延迟满足" },
  { name: "小书桌", cost: 500, note: "长期梦想目标" }
];

const initialTasks = [
  { title: "整理玩具", reward: 5, done: false },
  { title: "阅读20分钟", reward: 8, done: false },
  { title: "记录今天花了什么钱", reward: 10, done: false }
];

const sceneLibrary = {
  "小兔": { face: "兔", color: "#ffd6e7", body: "#fff1f7" },
  "小熊": { face: "熊", color: "#d29a62", body: "#ffe0ba" },
  "小猫": { face: "猫", color: "#f7c66a", body: "#fff1c7" },
  "小鸭": { face: "鸭", color: "#ffe36f", body: "#fff5a8" },
  "小鹿": { face: "鹿", color: "#c98a55", body: "#ffd9a9" },
  default: { face: "钱", color: "#8bd3ff", body: "#e8f5ff" }
};

const propLibrary = [
  ["苹果", "apple", "苹果"],
  ["蛋糕", "cake", "蛋糕"],
  ["手机", "phone", "手机"],
  ["手表", "watch", "手表"],
  ["棒棒糖", "lollipop", "糖"],
  ["面包", "bread", "面包"],
  ["饮料", "drink", "饮料"],
  ["玩具", "toy", "玩具"],
  ["铅笔", "pencil", "铅笔"],
  ["书包", "bag", "书包"],
  ["糖果", "candy", "糖果"],
  ["滑板", "skate", "滑板"],
  ["牛奶", "milk", "牛奶"],
  ["水果", "fruit", "水果"],
  ["金币", "coin", "金币"],
  ["银行", "bank", "银行"],
  ["纸币", "cash", "纸币"],
  ["硬币", "coin", "硬币"],
  ["贝壳", "shell", "贝壳"],
  ["工具", "tool", "工具"],
  ["画具", "brush", "画具"]
];

const state = {
  screen: "welcome",
  tab: "map",
  age: localStorage.getItem("moneyTownAge") || "",
  completed: JSON.parse(localStorage.getItem("moneyTownCompleted") || "[]"),
  coins: Number(localStorage.getItem("moneyTownCoins") || 0),
  saved: Number(localStorage.getItem("moneyTownSaved") || 0),
  spent: Number(localStorage.getItem("moneyTownSpent") || 0),
  goal: JSON.parse(localStorage.getItem("moneyTownGoal") || "null") || goals[1],
  tasks: JSON.parse(localStorage.getItem("moneyTownTasks") || "null") || initialTasks,
  selectedLesson: null,
  selectedAnswer: null,
  answered: false,
  voiceOn: localStorage.getItem("moneyTownVoiceOn") === "true"
};

const app = document.querySelector("#app");

function persist() {
  localStorage.setItem("moneyTownAge", state.age);
  localStorage.setItem("moneyTownCompleted", JSON.stringify(state.completed));
  localStorage.setItem("moneyTownCoins", state.coins);
  localStorage.setItem("moneyTownSaved", state.saved);
  localStorage.setItem("moneyTownSpent", state.spent);
  localStorage.setItem("moneyTownGoal", JSON.stringify(state.goal));
  localStorage.setItem("moneyTownTasks", JSON.stringify(state.tasks));
  localStorage.setItem("moneyTownVoiceOn", String(state.voiceOn));
}

function nextLessonId() {
  return Math.min(30, state.completed.length + 1);
}

function coinsInGoal() {
  return Math.min(state.saved, state.goal.cost);
}

function toast(text) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = text;
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 2200);
}

function getScene(item) {
  const text = `${item.title} ${item.story} ${item.question}`;
  const actorName = Object.keys(sceneLibrary).find(name => text.includes(name)) || "default";
  const props = propLibrary
    .filter(([keyword]) => text.includes(keyword))
    .slice(0, 4)
    .map(([, type, label]) => ({ type, label }));
  if (!props.length) props.push({ type: "coin", label: "金币" });
  return { actor: sceneLibrary[actorName], actorName, props };
}

function renderAnimeScene(item) {
  const scene = getScene(item);
  return `
    <div class="anime-scene" aria-label="${item.title}动漫场景">
      <div class="sun"></div>
      <div class="cloud cloud-a"></div>
      <div class="cloud cloud-b"></div>
      <div class="anime-ground"></div>
      <div class="anime-character" style="--char:${scene.actor.color};--body:${scene.actor.body}">
        <div class="ear left-ear"></div>
        <div class="ear right-ear"></div>
        <div class="head"><span>${scene.actor.face}</span></div>
        <div class="body"></div>
      </div>
      <div class="prop-shelf">
        ${scene.props.map(prop => `<div class="prop ${prop.type}"><span>${prop.label}</span></div>`).join("")}
      </div>
    </div>
  `;
}

function lessonSpeech(item) {
  const options = item.answers.map((answer, index) => `${index + 1}，${answer}`).join("。");
  return `嘿嘿，小朋友，我们慢慢来哦。现在来到第${item.id}关，${item.title}。先听一个小故事。${item.story}。想一想哦，${item.question}。你可以选：${options}。`;
}

function answerSpeech(item, index) {
  return `嗯，你点的是，${item.answers[index]}。不着急，想好了就点确认答案。`;
}

function resultSpeech(item) {
  if (state.selectedAnswer === item.correct) {
    return `哇，答对啦！真不错。${item.answers[item.correct]}，就是这一关的正确答案。`;
  }
  return `没关系呀，我们再想一小下。正确答案是，${item.answers[item.correct]}。`;
}

function getPreferredVoice() {
  const voices = window.speechSynthesis.getVoices();
  const chineseVoices = voices.filter(voice => /zh|Chinese|普通话|中文|Mandarin/i.test(`${voice.lang} ${voice.name}`));
  const naturalNames = ["Ting-Ting", "Sin-ji", "Mei-Jia", "Xiaoxiao", "Xiaoyi", "Liang", "Google 普通话", "Google 國語", "Google 中文"];
  return naturalNames
    .map(name => chineseVoices.find(voice => voice.name.includes(name)))
    .find(Boolean) || chineseVoices[0] || voices[0] || null;
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    toast("当前浏览器暂不支持朗读");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const preferredVoice = getPreferredVoice();
  if (preferredVoice) utterance.voice = preferredVoice;
  utterance.lang = "zh-CN";
  utterance.rate = 0.78;
  utterance.pitch = 1.06;
  utterance.volume = 0.96;
  window.speechSynthesis.speak(utterance);
}

function stopSpeak() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

let audioContext;
let audioUnlocked = false;

async function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") await audioContext.resume();
  return audioContext;
}

async function unlockAudio() {
  const context = await getAudioContext();
  if (!context || audioUnlocked) return;
  const buffer = context.createBuffer(1, 1, 22050);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start(0);
  audioUnlocked = true;
}

async function playTone({ frequency, start, duration, type = "sine", volume = 0.18 }) {
  const context = await getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, context.currentTime + start);
  gain.gain.setValueAtTime(0.0001, context.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(context.currentTime + start);
  oscillator.stop(context.currentTime + start + duration + 0.03);
}

async function playDingDong() {
  await unlockAudio();
  await Promise.all([
    playTone({ frequency: 784, start: 0, duration: 0.2, volume: 0.18 }),
    playTone({ frequency: 1046, start: 0.17, duration: 0.28, volume: 0.2 })
  ]);
}

async function playCoinDrop() {
  await unlockAudio();
  const notes = [0, 0.08, 0.16, 0.25].map((start, index) =>
    playTone({
      frequency: [1175, 988, 1319, 1568][index],
      start,
      duration: 0.09,
      type: "triangle",
      volume: 0.15
    })
  );
  notes.push(playTone({ frequency: 523, start: 0.35, duration: 0.18, type: "sine", volume: 0.12 }));
  await Promise.all(notes);
}

function render() {
  if (state.screen === "welcome") return renderWelcome();
  if (state.screen === "lesson") return renderLesson();
  renderShell();
}

function renderWelcome() {
  app.innerHTML = `
    <section class="hero primary-panel">
      <div class="hero-copy">
        <div class="brand" style="margin-bottom:18px">
          <div class="logo">¥</div>
          <div>
            <h1 style="font-size:28px">金币小镇</h1>
            <p>3-10岁儿童财商启蒙小程序MVP</p>
          </div>
        </div>
        <h1>边玩边学会用钱</h1>
        <p>孩子通过30个闯关任务认识钱、学会选择、建立储蓄目标；家长可以设置家庭任务，看到每周学习进展。</p>
        <div class="pill-row">
          <button class="btn gold" data-action="start">开始体验</button>
          <button class="btn secondary" data-action="parentQuick">查看家长端</button>
        </div>
      </div>
      <div class="hero-art" aria-label="金币小镇插画">
        <div class="shop"></div>
        <div class="coin-stack"><span></span><span></span><span></span><span></span></div>
        <div class="hill"></div>
      </div>
    </section>
  `;
}

function renderShell() {
  const progress = Math.round((state.completed.length / 30) * 100);
  app.innerHTML = `
    <div class="topbar">
      <div class="brand">
        <div class="logo">¥</div>
        <div>
          <h1>金币小镇</h1>
          <p>${state.age || "未选择年龄"} · 已完成 ${state.completed.length}/30 关</p>
        </div>
      </div>
      <div class="pill-row">
        <span class="stat-pill">金币 ${state.coins}</span>
        <span class="stat-pill">储蓄 ${state.saved}</span>
        <button class="stat-pill voice-toggle" data-action="toggleVoice">${state.voiceOn ? "声音开" : "声音关"}</button>
      </div>
    </div>
    <nav class="tabs" aria-label="主导航">
      ${tabButton("map", "闯关地图")}
      ${tabButton("wallet", "钱包")}
      ${tabButton("tasks", "家庭任务")}
      ${tabButton("parent", "家长端")}
    </nav>
    <section class="phone-frame">
      <div class="primary-panel">${renderMainTab()}</div>
      <aside class="side-panel">
        <h3>今日进度</h3>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        <p class="section-subtitle">${progress}% · 下一关：第${nextLessonId()}关</p>
        <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
        <h3>梦想目标</h3>
        <p class="section-subtitle">${state.goal.name} · ${coinsInGoal()}/${state.goal.cost}金币</p>
        <div class="progress-track" style="margin-top:10px"><div class="progress-fill" style="width:${Math.round((coinsInGoal() / state.goal.cost) * 100)}%"></div></div>
        <div class="pill-row" style="margin-top:14px">
          <button class="btn gold" data-action="saveCoin">存入10金币</button>
          <button class="btn secondary" data-tab="wallet">换目标</button>
        </div>
      </aside>
    </section>
  `;
}

function tabButton(tab, label) {
  return `<button class="tab-button ${state.tab === tab ? "active" : ""}" data-tab="${tab}">${label}</button>`;
}

function renderMainTab() {
  if (state.tab === "wallet") return renderWallet();
  if (state.tab === "tasks") return renderTasks();
  if (state.tab === "parent") return renderParent();
  return renderMap();
}

function renderMap() {
  return `
    <div class="world-header">
      <h2>30关财商地图</h2>
      <p>先认识钱，再学会花钱，最后建立存钱计划。每关3-5分钟，适合亲子一起完成。</p>
    </div>
    ${worlds.map(world => `
      <section>
        <div class="world-header" style="padding-top:8px">
          <div class="pill-row">
            <h2 class="section-title">${world.name}</h2>
            <span class="mini-pill">通关徽章：${world.badge}</span>
          </div>
        </div>
        <div class="path">
          ${lessons
            .filter(item => item.id >= world.range[0] && item.id <= world.range[1])
            .map(item => levelDot(item))
            .join("")}
        </div>
      </section>
    `).join("")}
  `;
}

function levelDot(item) {
  const done = state.completed.includes(item.id);
  const current = item.id === nextLessonId();
  const locked = item.id > nextLessonId();
  return `
    <button class="level-dot ${done ? "done" : ""} ${current ? "current" : ""} ${locked ? "locked" : ""}" data-lesson="${item.id}" ${locked ? "disabled" : ""} title="${item.title}">
      ${done ? "✓" : item.id}
      <span>${item.title}</span>
    </button>
  `;
}

function renderWallet() {
  const percent = Math.round((coinsInGoal() / state.goal.cost) * 100);
  return `
    <div class="content-pad">
      <h2 class="section-title">我的虚拟钱包</h2>
      <p class="section-subtitle">金币只用于学习和游戏奖励，不和真实金钱兑换。</p>
      <div class="wallet-grid" style="margin-top:16px">
        <div class="report-item"><p>当前金币</p><div class="money-number">${state.coins}</div></div>
        <div class="report-item"><p>已存金币</p><div class="money-number">${state.saved}</div></div>
        <div class="report-item"><p>本次模拟消费</p><div class="money-number">${state.spent}</div></div>
        <div class="report-item"><p>已完成关卡</p><div class="money-number">${state.completed.length}</div></div>
      </div>
      <h2 class="section-title" style="margin-top:24px">选择梦想目标</h2>
      <div class="goal-grid" style="margin-top:12px">
        ${goals.map(goal => `
          <button class="goal-tile" data-goal="${goal.name}">
            <strong>${goal.name}</strong>
            <p>${goal.cost}金币 · ${goal.note}</p>
          </button>
        `).join("")}
      </div>
      <div class="lesson-card" style="margin-top:14px">
        <strong>当前目标：${state.goal.name}</strong>
        <p style="margin-top:6px">进度 ${percent}%。孩子能看到“现在少花一点，未来更接近真正想要的东西”。</p>
        <div class="progress-track" style="margin-top:10px"><div class="progress-fill" style="width:${percent}%"></div></div>
      </div>
    </div>
  `;
}

function renderTasks() {
  return `
    <div class="content-pad">
      <h2 class="section-title">家庭任务</h2>
      <p class="section-subtitle">家长确认后发放金币。建议只奖励一部分额外任务，保留家庭责任感。</p>
      <div class="list" style="margin-top:16px">
        ${state.tasks.map((task, index) => `
          <div class="task-row">
            <div>
              <strong>${task.title}</strong>
              <p>奖励 ${task.reward}金币 · ${task.done ? "已完成" : "待完成"}</p>
            </div>
            <button class="btn ${task.done ? "secondary" : "gold"}" data-task="${index}" ${task.done ? "disabled" : ""}>申请完成</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderParent() {
  const badges = worlds
    .filter(world => {
      const [start, end] = world.range;
      return lessons.filter(item => item.id >= start && item.id <= end).every(item => state.completed.includes(item.id));
    })
    .map(world => world.badge);
  return `
    <div class="content-pad">
      <h2 class="section-title">家长端</h2>
      <p class="section-subtitle">这里展示进度、任务和亲子对话建议，第一版先做轻量管理。</p>
      <div class="wallet-grid" style="margin-top:16px">
        <div class="report-item"><strong>学习进度</strong><p>${state.completed.length}/30关，完成率${Math.round((state.completed.length / 30) * 100)}%</p></div>
        <div class="report-item"><strong>徽章</strong><p>${badges.length ? badges.join("、") : "暂未获得，继续闯关即可解锁"}</p></div>
        <div class="report-item"><strong>当前目标</strong><p>${state.goal.name}，还差${Math.max(0, state.goal.cost - state.saved)}金币</p></div>
        <div class="report-item"><strong>亲子建议</strong><p>下次购物前，让孩子用一个小预算列出“需要”和“想要”。</p></div>
      </div>
      <div class="lesson-card" style="margin-top:16px">
        <strong>本周财商报告</strong>
        <p style="margin-top:6px">孩子正在学习预算、选择和储蓄。可以在真实生活中给一个小金额，让孩子练习先计划再购买。</p>
      </div>
      <div class="pill-row" style="margin-top:16px">
        <button class="btn secondary" data-action="resetDemo">重置演示数据</button>
      </div>
    </div>
  `;
}

function renderLesson() {
  const item = state.selectedLesson;
  app.innerHTML = `
    <div class="topbar">
      <div class="brand">
        <div class="logo">¥</div>
        <div>
          <h1>第${item.id}关：${item.title}</h1>
          <p>${item.world} · ${item.goal}</p>
        </div>
      </div>
      <button class="btn secondary" data-action="backMap">回到地图</button>
    </div>
    <section class="primary-panel content-pad">
      <div class="lesson-layout">
        <div class="story-box">
          ${renderAnimeScene(item)}
          <div class="mini-pill" style="margin-bottom:12px">故事任务</div>
          <h2>${item.title}</h2>
          <p>${item.story}</p>
          <div class="feedback" style="margin-top:18px">${item.question}</div>
        </div>
        <div class="lesson-card">
          <strong>选择你的答案</strong>
          <div class="answer-list" style="margin-top:12px">
            ${item.answers.map((answer, index) => answerButton(item, answer, index)).join("")}
          </div>
          <div class="feedback">${lessonFeedback(item)}</div>
          <div class="pill-row" style="margin-top:12px">
            <button class="btn secondary" data-action="readLesson">朗读本关</button>
            <button class="btn gold" data-action="submitAnswer">${state.answered ? "领取奖励" : "确认答案"}</button>
            <button class="btn secondary" data-action="backMap">稍后再学</button>
          </div>
        </div>
      </div>
      <div class="lesson-card" style="margin-top:16px">
        <strong>家长提示</strong>
        <p style="margin-top:6px">${item.tip}</p>
      </div>
    </section>
  `;
}

function answerButton(item, answer, index) {
  let cls = "";
  if (state.selectedAnswer === index) cls += " selected";
  if (state.answered && index === item.correct) cls += " correct";
  if (state.answered && state.selectedAnswer === index && index !== item.correct) cls += " wrong";
  return `<button class="answer${cls}" data-answer="${index}">${answer}</button>`;
}

function lessonFeedback(item) {
  if (state.selectedAnswer === null) return "先选一个答案，再确认。";
  if (!state.answered) return "想好了就点确认。";
  if (state.selectedAnswer === item.correct) return "选得很好！你掌握了这一关的关键知识。";
  return `再想想。正确答案是：${item.answers[item.correct]}。`;
}

app.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  unlockAudio();

  if (target.dataset.action === "start") {
    state.screen = "main";
    state.tab = "map";
    if (!state.age) state.age = "6-8岁";
    persist();
    render();
    return;
  }

  if (target.dataset.action === "parentQuick") {
    state.screen = "main";
    state.tab = "parent";
    if (!state.age) state.age = "家长预览";
    persist();
    render();
    return;
  }

  if (target.dataset.tab) {
    stopSpeak();
    state.screen = "main";
    state.tab = target.dataset.tab;
    render();
    return;
  }

  if (target.dataset.lesson) {
    const id = Number(target.dataset.lesson);
    state.selectedLesson = lessons.find(item => item.id === id);
    state.selectedAnswer = null;
    state.answered = false;
    state.screen = "lesson";
    render();
    if (state.voiceOn) speak(lessonSpeech(state.selectedLesson));
    return;
  }

  if (target.dataset.answer) {
    if (state.answered) return;
    state.selectedAnswer = Number(target.dataset.answer);
    render();
    if (state.voiceOn) speak(answerSpeech(state.selectedLesson, state.selectedAnswer));
    return;
  }

  if (target.dataset.action === "submitAnswer") {
    if (state.selectedAnswer === null) {
      toast("先选一个答案吧");
      return;
    }
    if (!state.answered) {
      state.answered = true;
      render();
      if (state.selectedAnswer === state.selectedLesson.correct) playDingDong();
      if (state.voiceOn) speak(resultSpeech(state.selectedLesson));
      return;
    }
    const id = state.selectedLesson.id;
    playCoinDrop();
    if (!state.completed.includes(id)) {
      state.completed.push(id);
      state.coins += state.selectedAnswer === state.selectedLesson.correct ? 10 : 5;
      persist();
      toast("奖励已放入钱包");
    } else {
      toast("这一关已经领过奖励啦");
    }
    state.screen = "main";
    state.tab = "map";
    render();
    return;
  }

  if (target.dataset.action === "backMap") {
    stopSpeak();
    state.screen = "main";
    state.tab = "map";
    render();
    return;
  }

  if (target.dataset.action === "readLesson") {
    speak(lessonSpeech(state.selectedLesson));
    return;
  }

  if (target.dataset.action === "toggleVoice") {
    state.voiceOn = !state.voiceOn;
    persist();
    render();
    toast(state.voiceOn ? "已开启关卡自动朗读" : "已关闭自动朗读");
    if (!state.voiceOn) stopSpeak();
    return;
  }

  if (target.dataset.action === "saveCoin") {
    if (state.coins < 10) {
      toast("金币不够，先完成关卡或家庭任务");
      return;
    }
    state.coins -= 10;
    state.saved += 10;
    persist();
    render();
    toast("已存入梦想目标");
    return;
  }

  if (target.dataset.goal) {
    state.goal = goals.find(goal => goal.name === target.dataset.goal);
    persist();
    render();
    toast(`已切换目标：${state.goal.name}`);
    return;
  }

  if (target.dataset.task) {
    const task = state.tasks[Number(target.dataset.task)];
    task.done = true;
    state.coins += task.reward;
    persist();
    render();
    toast("家长确认完成，金币已发放");
    return;
  }

  if (target.dataset.action === "resetDemo") {
    localStorage.clear();
    state.screen = "welcome";
    state.tab = "map";
    state.age = "";
    state.completed = [];
    state.coins = 0;
    state.saved = 0;
    state.spent = 0;
    state.goal = goals[1];
    state.tasks = initialTasks.map(task => ({ ...task }));
    render();
  }
});

render();
