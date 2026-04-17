const DAILY_GOAL_XP = 30;
const LESSON_SIZE = 8;
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

const TYPE_LABELS = {
  learn: "Konu anlatimi",
  mcq: "Coktan secmeli",
  truefalse: "Dogru / Yanlis",
  reorder: "Cumle kur",
  multi: "Dogru ifadeleri sec",
  guided: "Adim adim cumle kur"
};

const levelThemes = {
  A1: {
    learnA: ["Kendini tanitma", "name, from, live, city", "My name is Ece. I am from Ankara. I live in Izmir."],
    learnB: ["Kafede siparis", "coffee, tea, water, please", "Can I get a coffee, please?"],
    guided1: {
      prompt: "Adim adim kur: Kendini tanit.",
      hint: "Her bosluk icin en uygun secenegi sec.",
      preview: "My name is ___ . I am from ___ .",
      blanks: [
        { slot: "1. bosluk", options: ["Ece", "window", "run"], answer: "Ece" },
        { slot: "2. bosluk", options: ["Ankara", "coffee", "yellow"], answer: "Ankara" }
      ],
      explain: "Tanisma aninda en gerekli kalip."
    },
    mcq: {
      prompt: "Kafede nazik siparis cumlesi hangisi?",
      choices: ["Can I get a tea, please?", "I tea now.", "Give tea fast."],
      answer: "Can I get a tea, please?",
      explain: "Nazik ve dogal secenek."
    },
    reorder: {
      prompt: "Cumleyi kur: (I / live / in / Istanbul)",
      tokens: ["I", "live", "in", "Istanbul"],
      answer: "I live in Istanbul",
      explain: "Ogrendigin kelimelerle kendini anlat."
    },
    multi: {
      prompt: "Markette ise yarayan iki cumleyi sec:",
      choices: ["How much is this?", "Where is the milk?", "I had marketed.", "No grammar me."],
      answer: ["How much is this?", "Where is the milk?"],
      explain: "Gunluk hayatin icinden iki temel kalip."
    },
    tf: {
      prompt: "'My name are Mert.' cumlesi dogru mu?",
      answer: "Yanlis",
      explain: "Dogrusu: My name is Mert."
    },
    guided2: {
      prompt: "Adim adim kur: Kisa siparis cumlesi.",
      hint: "Sablon: Can I get ___ , please?",
      preview: "Can I get ___ , please?",
      blanks: [{ slot: "1. bosluk", options: ["a coffee", "from Izmir", "student"], answer: "a coffee" }],
      explain: "Tek kalibi bircok sipariste kullanabilirsin."
    }
  },
  A2: {
    learnA: ["Gunluk rutin", "wake up, start work, finish, usually", "I usually wake up at 7. I start work at 9."],
    learnB: ["Ulasim", "bus, stop, get off, turn left", "Does this bus go to Kadikoy? Where should I get off?"],
    guided1: {
      prompt: "Adim adim kur: Gunluk rutin cumlesi.",
      hint: "Iki eylemi dogru yerlere koy.",
      preview: "I usually ___ at 7 and ___ work at 9.",
      blanks: [
        { slot: "1. bosluk", options: ["wake up", "table", "blue"], answer: "wake up" },
        { slot: "2. bosluk", options: ["start", "milk", "left"], answer: "start" }
      ],
      explain: "Rutin anlatimi icin guclu bir baslangic kalibi."
    },
    mcq: {
      prompt: "Otobuste durak sormak icin en uygun cumle hangisi?",
      choices: ["Where should I get off?", "I get off where?", "Get me off now."],
      answer: "Where should I get off?",
      explain: "Ulasimda en kullanisli sorulardan biri."
    },
    reorder: {
      prompt: "Cumleyi kur: (This / bus / goes / to / Taksim)",
      tokens: ["This", "bus", "goes", "to", "Taksim"],
      answer: "This bus goes to Taksim",
      explain: "Yol bilgisini net verirsin."
    },
    multi: {
      prompt: "Arkadasinla plan yaparken uygun iki cumleyi sec:",
      choices: ["Let's meet at 7.", "I will text you later.", "Me dinner maybe.", "No plan words."],
      answer: ["Let's meet at 7.", "I will text you later."],
      explain: "Gercek hayatta cok kullanilan iki plan cumlesi."
    },
    tf: {
      prompt: "'Where is nearest pharmacy?' cumlesi dogru mu?",
      answer: "Yanlis",
      explain: "Dogrusu: Where is the nearest pharmacy?"
    },
    guided2: {
      prompt: "Adim adim kur: Bulusma mesaji olustur.",
      hint: "Zaman + mekan bilgisi ver.",
      preview: "Let's meet ___ 7 ___ the cafe.",
      blanks: [
        { slot: "1. bosluk", options: ["at", "from", "because"], answer: "at" },
        { slot: "2. bosluk", options: ["at", "in", "under"], answer: "at" }
      ],
      explain: "Kisa ve net plan iletimi."
    }
  },
  B1: {
    learnA: ["Toplantida fikir", "suggest, point, concern, deadline", "I suggest we focus on the deadline."],
    learnB: ["Sorun bildirimi", "issue, fix, update, still", "The app is still not working. Could you check this issue?"],
    guided1: {
      prompt: "Adim adim kur: Toplantida oneride bulun.",
      hint: "Yapici ton kullan.",
      preview: "I suggest we ___ on the ___ first.",
      blanks: [
        { slot: "1. bosluk", options: ["focus", "drink", "wash"], answer: "focus" },
        { slot: "2. bosluk", options: ["deadline", "banana", "desk"], answer: "deadline" }
      ],
      explain: "Toplantida net ve profesyonel duyulur."
    },
    mcq: {
      prompt: "Teknik sorun bildirimi icin en uygun cumle:",
      choices: ["The app is still not working.", "App no good.", "Everything bad."],
      answer: "The app is still not working.",
      explain: "Kisa, net ve cozum odakli."
    },
    reorder: {
      prompt: "Cumleyi kur: (I / see / your / point / but / I / have / a / concern)",
      tokens: ["I", "see", "your", "point", "but", "I", "have", "a", "concern"],
      answer: "I see your point but I have a concern",
      explain: "Hem kabul hem itiraz dengesini kurar."
    },
    multi: {
      prompt: "Musteri ile iletisimde uygun iki cumleyi sec:",
      choices: ["Thanks for your patience.", "We are working on a fix.", "This is your problem.", "Wait."],
      answer: ["Thanks for your patience.", "We are working on a fix."],
      explain: "Guven veren iki temel ifade."
    },
    tf: {
      prompt: "'Could you check this issue, please?' is ortaminda uygun mu?",
      answer: "Dogru",
      explain: "Nazik ve net bir kalip."
    },
    guided2: {
      prompt: "Adim adim kur: Kisa durum guncellemesi yaz.",
      hint: "Sorun + aksiyon kalibi.",
      preview: "The issue is ___, and we are ___ on it.",
      blanks: [
        { slot: "1. bosluk", options: ["ongoing", "yellow", "coffee"], answer: "ongoing" },
        { slot: "2. bosluk", options: ["working", "sleeping", "shopping"], answer: "working" }
      ],
      explain: "Ekip iletisiminde netlik saglar."
    }
  },
  B2: {
    learnA: ["Resmi e-posta", "follow up, attached, confirm, appreciate", "I am writing to follow up on our last meeting."],
    learnB: ["Gecikme bilgilendirme", "delay, due to, unexpected, reschedule", "The shipment is delayed due to traffic."],
    guided1: {
      prompt: "Adim adim kur: Takip maili acilisi.",
      hint: "Resmi ve net dil.",
      preview: "I am writing to ___ up on our ___ meeting.",
      blanks: [
        { slot: "1. bosluk", options: ["follow", "run", "eat"], answer: "follow" },
        { slot: "2. bosluk", options: ["last", "milk", "cheap"], answer: "last" }
      ],
      explain: "Resmi yazismada yaygin acilis kalibi."
    },
    mcq: {
      prompt: "Profesyonel gecikme bildirimi hangisi?",
      choices: ["The shipment is delayed due to traffic.", "Shipment late sorry.", "No shipment because things."],
      answer: "The shipment is delayed due to traffic.",
      explain: "Nedeniyle birlikte net bilgi verir."
    },
    reorder: {
      prompt: "Cumleyi kur: (Please / find / the / updated / file / attached)",
      tokens: ["Please", "find", "the", "updated", "file", "attached"],
      answer: "Please find the updated file attached",
      explain: "Mailde dosya gonderme kalibi."
    },
    multi: {
      prompt: "Resmi toplantida uygun iki ifade sec:",
      choices: ["Could we revisit that point?", "I would appreciate your feedback.", "This is nonsense.", "You are wrong."],
      answer: ["Could we revisit that point?", "I would appreciate your feedback."],
      explain: "Kibar ama net ton."
    },
    tf: {
      prompt: "'Please send me update.' cumlesi dogru mu?",
      answer: "Yanlis",
      explain: "Dogrusu: Please send me an update."
    },
    guided2: {
      prompt: "Adim adim kur: Yeni tarih oner.",
      hint: "Alternatif sun ve kibar kal.",
      preview: "Could we ___ the meeting to ___ afternoon?",
      blanks: [
        { slot: "1. bosluk", options: ["reschedule", "buy", "close"], answer: "reschedule" },
        { slot: "2. bosluk", options: ["tomorrow", "window", "desk"], answer: "tomorrow" }
      ],
      explain: "Is akisinda cok gereken bir kalip."
    }
  },
  C1: {
    learnA: ["Dengeli fikir savunma", "perspective, concern, evidence, clarify", "I see your perspective; however, we need stronger evidence."],
    learnB: ["Analitik geri bildirim", "consistent, limitation, implication, suggest", "The findings are consistent, but one limitation remains."],
    guided1: {
      prompt: "Adim adim kur: Dengeli itiraz cumlesi.",
      hint: "Kabul + gerekce dengesi.",
      preview: "I see your ___, but we need clearer ___.",
      blanks: [
        { slot: "1. bosluk", options: ["point", "bus", "tea"], answer: "point" },
        { slot: "2. bosluk", options: ["evidence", "banana", "wall"], answer: "evidence" }
      ],
      explain: "Saygili ama ikna edici bir ton verir."
    },
    mcq: {
      prompt: "Analitik rapor tonu icin en uygun cumle:",
      choices: [
        "The findings are broadly consistent, though one limitation remains.",
        "Everything is perfect.",
        "No issue ever."
      ],
      answer: "The findings are broadly consistent, though one limitation remains.",
      explain: "Dengeli degerlendirme dili."
    },
    reorder: {
      prompt: "Cumleyi kur: (To / some / extent / this / is / valid)",
      tokens: ["To", "some", "extent", "this", "is", "valid"],
      answer: "To some extent this is valid",
      explain: "Nuansli onay kalibi."
    },
    multi: {
      prompt: "Analitik tartismada uygun iki ifade sec:",
      choices: ["That said, we should verify the data.", "I see your point, but...", "This is nonsense.", "End."],
      answer: ["That said, we should verify the data.", "I see your point, but..."],
      explain: "Yapici tartisma tonu."
    },
    tf: {
      prompt: "'Your idea is bad.' ifadesi profesyonel geri bildirim icin uygun mu?",
      answer: "Yanlis",
      explain: "Daha dengeli ve gerekceli dil gerekir."
    },
    guided2: {
      prompt: "Adim adim kur: Veri temelli oneride bulun.",
      hint: "Kanit odakli kapanis.",
      preview: "Based on the data, we should ___ this approach.",
      blanks: [{ slot: "1. bosluk", options: ["reconsider", "eat", "paint"], answer: "reconsider" }],
      explain: "Kanita dayali karar dilini guclendirir."
    }
  },
  C2: {
    learnA: ["Diplomatik elestiri", "reservation, framing, nuance, stance", "I understand the intention, yet I have reservations about the framing."],
    learnB: ["Zor gorusmelerde ton", "acknowledge, soften, direct, constructive", "While I acknowledge your point, a different approach may be more constructive."],
    guided1: {
      prompt: "Adim adim kur: Diplomatik itiraz olustur.",
      hint: "Niyet + cekince kalibi.",
      preview: "I understand the ___, yet I have ___ about the framing.",
      blanks: [
        { slot: "1. bosluk", options: ["intention", "coffee", "paper"], answer: "intention" },
        { slot: "2. bosluk", options: ["reservations", "tickets", "stones"], answer: "reservations" }
      ],
      explain: "Icerik kadar tonun da guclu olur."
    },
    mcq: {
      prompt: "Sert elestiri yerine yapici ama net ifade hangisi?",
      choices: [
        "I am not entirely convinced by the current framing.",
        "This is garbage.",
        "Nobody should do this."
      ],
      answer: "I am not entirely convinced by the current framing.",
      explain: "Mesaji bozmadan tonu iyilestirir."
    },
    reorder: {
      prompt: "Cumleyi kur: (While / I / acknowledge / your / point / we / should / reconsider / the / scope)",
      tokens: ["While", "I", "acknowledge", "your", "point", "we", "should", "reconsider", "the", "scope"],
      answer: "While I acknowledge your point we should reconsider the scope",
      explain: "Zor gorusmede iliskiyi korur."
    },
    multi: {
      prompt: "Ince elestiri tonu tasiyan iki cumleyi sec:",
      choices: [
        "This argument might benefit from clearer evidence.",
        "I am not sure this captures the whole issue.",
        "This is nonsense.",
        "Absolutely wrong."
      ],
      answer: ["This argument might benefit from clearer evidence.", "I am not sure this captures the whole issue."],
      explain: "Diplomatik itirazin temel iki formu."
    },
    tf: {
      prompt: "'Let me challenge that assumption respectfully.' profesyonel bir ifadedir. Dogru mu?",
      answer: "Dogru",
      explain: "Saygi ve netlik birlikte korunur."
    },
    guided2: {
      prompt: "Adim adim kur: Yapici kapanis cumlesi.",
      hint: "Elestiri + cozum.",
      preview: "A revised version could make the proposal more ___.",
      blanks: [{ slot: "1. bosluk", options: ["coherent", "noisy", "cheap"], answer: "coherent" }],
      explain: "Sadece elestiri degil, yon de gosterirsin."
    }
  }
};

function createLevelContent(theme, level) {
  return {
    learn: [
      { id: `${level}-l1`, type: "learn", level, prompt: `Konu: ${theme.learnA[0]}`, hint: `Kelime seti: ${theme.learnA[1]}`, explain: `Model cumle: ${theme.learnA[2]}` },
      { id: `${level}-l2`, type: "learn", level, prompt: `Konu: ${theme.learnB[0]}`, hint: `Kelime seti: ${theme.learnB[1]}`, explain: `Model cumle: ${theme.learnB[2]}` }
    ],
    questions: [
      { id: `${level}-q1`, type: "guided", level, prompt: theme.guided1.prompt, hint: theme.guided1.hint, sentencePreview: theme.guided1.preview, blanks: theme.guided1.blanks, explain: theme.guided1.explain, tag: "guided-a" },
      { id: `${level}-q2`, type: "mcq", level, prompt: theme.mcq.prompt, hint: "Gunluk kullanim odakli sec.", choices: theme.mcq.choices, answer: theme.mcq.answer, explain: theme.mcq.explain, tag: "mcq" },
      { id: `${level}-q3`, type: "reorder", level, prompt: theme.reorder.prompt, hint: "Kelime sirasini model gibi kur.", choices: theme.reorder.tokens, answer: theme.reorder.answer, explain: theme.reorder.explain, tag: "build" },
      { id: `${level}-q4`, type: "multi", level, prompt: theme.multi.prompt, hint: "Iki dogru secenek sec.", choices: theme.multi.choices, answer: theme.multi.answer, explain: theme.multi.explain, tag: "multi" },
      { id: `${level}-q5`, type: "truefalse", level, prompt: theme.tf.prompt, hint: "Model cumleleri hatirla.", choices: ["Dogru", "Yanlis"], answer: theme.tf.answer, explain: theme.tf.explain, tag: "check" },
      { id: `${level}-q6`, type: "guided", level, prompt: theme.guided2.prompt, hint: theme.guided2.hint, sentencePreview: theme.guided2.preview, blanks: theme.guided2.blanks, explain: theme.guided2.explain, tag: "guided-b" }
    ]
  };
}

const levelContent = Object.fromEntries(LEVELS.map((lvl) => [lvl, createLevelContent(levelThemes[lvl], lvl)]));

const ui = {
  xpValue: document.querySelector("#xpValue"),
  streakValue: document.querySelector("#streakValue"),
  heartsValue: document.querySelector("#heartsValue"),
  goalValue: document.querySelector("#goalValue"),
  goalFill: document.querySelector("#goalFill"),
  levelSelect: document.querySelector("#levelSelect"),
  badge: document.querySelector("#badge"),
  progressText: document.querySelector("#progressText"),
  prompt: document.querySelector("#prompt"),
  hint: document.querySelector("#hint"),
  choices: document.querySelector("#choices"),
  inputArea: document.querySelector("#inputArea"),
  builderArea: document.querySelector("#builderArea"),
  reorderOutput: document.querySelector("#reorderOutput"),
  undoTokenBtn: document.querySelector("#undoTokenBtn"),
  resetTokenBtn: document.querySelector("#resetTokenBtn"),
  guidedArea: document.querySelector("#guidedArea"),
  feedback: document.querySelector("#feedback"),
  checkBtn: document.querySelector("#checkBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  focusList: document.querySelector("#focusList"),
  summaryDialog: document.querySelector("#summaryDialog"),
  summaryText: document.querySelector("#summaryText"),
  playAgainBtn: document.querySelector("#playAgainBtn")
};

let state = {
  xp: 0,
  streak: 0,
  hearts: 3,
  level: "A1",
  selectedChoice: "",
  selectedMulti: [],
  reorderSelection: [],
  guidedSelections: {},
  currentIndex: 0,
  lesson: [],
  wrongTags: {},
  answered: 0,
  correct: 0
};

function loadProgress() {
  const raw = localStorage.getItem("lingosprint-progress");
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    state.xp = Number(parsed.xp || 0);
    state.streak = Number(parsed.streak || 0);
    state.level = LEVELS.includes(parsed.level) ? parsed.level : "A1";
    state.wrongTags = parsed.wrongTags && typeof parsed.wrongTags === "object" ? parsed.wrongTags : {};
  } catch {
    localStorage.removeItem("lingosprint-progress");
  }
}

function saveProgress() {
  localStorage.setItem("lingosprint-progress", JSON.stringify({
    xp: state.xp,
    streak: state.streak,
    level: state.level,
    wrongTags: state.wrongTags
  }));
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalize(v) {
  return String(v).trim().toLowerCase().replace(/\s+/g, " ");
}

function answersEqual(actual, expected) {
  if (Array.isArray(expected)) {
    if (!Array.isArray(actual)) return false;
    const a = [...actual].map(normalize).sort();
    const b = [...expected].map(normalize).sort();
    return JSON.stringify(a) === JSON.stringify(b);
  }
  return normalize(actual) === normalize(expected);
}

function getWrongTagsForLevel(level) {
  return state.wrongTags[level] || {};
}

function pickLesson() {
  const content = levelContent[state.level];
  const learnCards = shuffle(content.learn).slice(0, 2);
  const weakTags = Object.entries(getWrongTagsForLevel(state.level)).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([tag]) => tag);
  const review = shuffle(content.questions.filter((q) => weakTags.includes(q.tag))).slice(0, 2);
  const used = new Set(review.map((q) => q.id));
  const mainNeed = Math.max(0, LESSON_SIZE - learnCards.length - review.length);
  const main = shuffle(content.questions).filter((q) => !used.has(q.id)).slice(0, mainNeed);
  return [...learnCards, ...shuffle([...main, ...review])];
}

function updateHeader() {
  ui.xpValue.textContent = state.xp;
  ui.streakValue.textContent = state.streak;
  ui.heartsValue.textContent = state.hearts;
  ui.goalValue.textContent = `${DAILY_GOAL_XP} XP`;
  ui.goalFill.style.width = `${Math.min((state.xp / DAILY_GOAL_XP) * 100, 100)}%`;
  ui.levelSelect.value = state.level;
}

function renderFocus() {
  const ranked = Object.entries(getWrongTagsForLevel(state.level)).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const defaults = [
    `${state.level}: once kelimeyi ogren, sonra cumleyi kur.`,
    "Sorular gercek gunluk senaryolardan gelir.",
    "Yanlis konu bir sonraki turde tekrar edilir."
  ];
  ui.focusList.innerHTML = "";
  (ranked.length ? ranked.map(([tag, count]) => `${state.level} / ${tag}: ${count} tekrar.`) : defaults).forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    ui.focusList.appendChild(li);
  });
}

function clearFeedback() {
  ui.feedback.className = "feedback hidden";
  ui.feedback.textContent = "";
}

function getCurrentQuestion() {
  return state.lesson[state.currentIndex];
}

function resetBuilder() {
  state.reorderSelection = [];
  ui.reorderOutput.textContent = "Siraladigin kelimeler burada gorunecek.";
}

function renderChoiceButtons(question, isMulti) {
  ui.choices.innerHTML = "";
  question.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = choice;
    btn.addEventListener("click", () => {
      if (isMulti) {
        const idx = state.selectedMulti.findIndex((v) => normalize(v) === normalize(choice));
        if (idx >= 0) {
          state.selectedMulti.splice(idx, 1);
          btn.classList.remove("active-multi");
        } else {
          state.selectedMulti.push(choice);
          btn.classList.add("active-multi");
        }
        return;
      }
      state.selectedChoice = choice;
      document.querySelectorAll(".choice").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
    });
    ui.choices.appendChild(btn);
  });
}

function renderReorder(question) {
  ui.choices.innerHTML = "";
  resetBuilder();
  question.choices.forEach((token) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = token;
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      state.reorderSelection.push(token);
      btn.disabled = true;
      ui.reorderOutput.textContent = state.reorderSelection.join(" ");
    });
    ui.choices.appendChild(btn);
  });
}

function renderGuided(question) {
  state.guidedSelections = {};
  ui.guidedArea.innerHTML = "";
  const preview = document.createElement("div");
  preview.className = "reorder-output";
  preview.textContent = `Model: ${question.sentencePreview}`;
  ui.guidedArea.appendChild(preview);
  question.blanks.forEach((blank, index) => {
    const row = document.createElement("div");
    row.className = "guided-row";
    const label = document.createElement("strong");
    label.textContent = blank.slot;
    row.appendChild(label);
    const wrap = document.createElement("div");
    wrap.className = "guided-options";
    blank.options.forEach((option) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "guided-opt";
      opt.textContent = option;
      opt.addEventListener("click", () => {
        state.guidedSelections[index] = option;
        wrap.querySelectorAll(".guided-opt").forEach((x) => x.classList.remove("active"));
        opt.classList.add("active");
      });
      wrap.appendChild(opt);
    });
    row.appendChild(wrap);
    ui.guidedArea.appendChild(row);
  });
}

function renderQuestion() {
  const q = getCurrentQuestion();
  if (!q) return;
  clearFeedback();
  state.selectedChoice = "";
  state.selectedMulti = [];
  state.guidedSelections = {};
  ui.checkBtn.disabled = false;
  ui.nextBtn.classList.add("hidden");
  ui.checkBtn.classList.remove("hidden");
  ui.progressText.textContent = `${state.currentIndex + 1} / ${state.lesson.length}`;
  ui.prompt.textContent = q.prompt;
  ui.hint.textContent = q.hint;
  ui.badge.textContent = `${q.level} - ${TYPE_LABELS[q.type] || "Alistirma"}`;
  ui.checkBtn.textContent = q.type === "learn" ? "Anladim" : "Kontrol Et";
  ui.inputArea.classList.add("hidden");
  ui.builderArea.classList.add("hidden");
  ui.guidedArea.classList.add("hidden");
  ui.choices.innerHTML = "";

  if (q.type === "learn") {
    ui.feedback.className = "feedback ok";
    ui.feedback.textContent = `Konu notu: ${q.explain}`;
    ui.feedback.classList.remove("hidden");
    return;
  }
  if (q.type === "guided") {
    ui.guidedArea.classList.remove("hidden");
    renderGuided(q);
    return;
  }
  if (q.type === "reorder") {
    ui.builderArea.classList.remove("hidden");
    renderReorder(q);
    return;
  }
  renderChoiceButtons(q, q.type === "multi");
}

function getUserResponse(q) {
  if (q.type === "multi") return state.selectedMulti;
  if (q.type === "reorder") return state.reorderSelection.join(" ");
  if (q.type === "guided") return q.blanks.map((_, idx) => state.guidedSelections[idx] || "");
  return state.selectedChoice;
}

function responseIsEmpty(res) {
  if (Array.isArray(res)) return res.some((x) => normalize(x) === "");
  return normalize(res) === "";
}

function expectedAnswer(q) {
  if (q.type === "guided") return q.blanks.map((b) => b.answer);
  return q.answer;
}

function formatAnswer(answer) {
  return Array.isArray(answer) ? answer.join(" + ") : answer;
}

function markWrongTag(q) {
  if (!state.wrongTags[q.level]) state.wrongTags[q.level] = {};
  state.wrongTags[q.level][q.tag] = (state.wrongTags[q.level][q.tag] || 0) + 1;
}

function evaluateAnswer() {
  const q = getCurrentQuestion();
  if (!q) return;
  if (q.type === "learn") {
    ui.checkBtn.classList.add("hidden");
    ui.nextBtn.classList.remove("hidden");
    return;
  }

  const response = getUserResponse(q);
  if (responseIsEmpty(response)) {
    ui.feedback.className = "feedback bad";
    ui.feedback.textContent = "Tum adimlari sec, sonra kontrol edelim.";
    return;
  }

  const expected = expectedAnswer(q);
  const isCorrect = answersEqual(response, expected);
  state.answered += 1;

  if (isCorrect) {
    state.correct += 1;
    state.xp += 10;
    state.streak += 1;
    ui.feedback.className = "feedback ok";
    ui.feedback.textContent = `Dogru. ${q.explain}`;
  } else {
    state.hearts -= 1;
    state.streak = 0;
    markWrongTag(q);
    ui.feedback.className = "feedback bad";
    ui.feedback.textContent = `Dogru cevap: "${formatAnswer(expected)}". ${q.explain}`;
  }

  saveProgress();
  updateHeader();
  renderFocus();
  ui.checkBtn.classList.add("hidden");
  ui.nextBtn.classList.remove("hidden");
  if (state.hearts <= 0) endSession("Kalpler bitti. Kisa tekrar turu acman iyi olur.");
}

function endSession(reason) {
  const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
  ui.summaryText.textContent = `${reason} Seviye: ${state.level}. Dogruluk: %${accuracy}. Toplam XP: ${state.xp}.`;
  if (!ui.summaryDialog.open) ui.summaryDialog.showModal();
}

function nextQuestion() {
  state.currentIndex += 1;
  if (state.currentIndex >= state.lesson.length) {
    endSession("Bu tur tamamlandi.");
    return;
  }
  renderQuestion();
}

function startSession() {
  state.hearts = 3;
  state.currentIndex = 0;
  state.answered = 0;
  state.correct = 0;
  state.lesson = pickLesson();
  renderFocus();
  updateHeader();
  renderQuestion();
}

ui.checkBtn.addEventListener("click", evaluateAnswer);
ui.nextBtn.addEventListener("click", nextQuestion);
ui.playAgainBtn.addEventListener("click", () => {
  ui.summaryDialog.close();
  startSession();
});
ui.levelSelect.addEventListener("change", () => {
  state.level = ui.levelSelect.value;
  saveProgress();
  startSession();
});
ui.undoTokenBtn.addEventListener("click", () => {
  if (!state.reorderSelection.length) return;
  const removed = state.reorderSelection.pop();
  const buttons = Array.from(document.querySelectorAll(".choice"));
  const target = buttons.find((btn) => normalize(btn.textContent) === normalize(removed) && btn.disabled);
  if (target) target.disabled = false;
  ui.reorderOutput.textContent = state.reorderSelection.length ? state.reorderSelection.join(" ") : "Siraladigin kelimeler burada gorunecek.";
});
ui.resetTokenBtn.addEventListener("click", () => {
  resetBuilder();
  document.querySelectorAll(".choice").forEach((btn) => {
    btn.disabled = false;
  });
});

loadProgress();
startSession();
