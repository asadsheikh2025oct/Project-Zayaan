const wordBank = window.APP_WORD_BANK;

const fallbackEntries = [
  {
    id: "fallback-apple",
    age: 2,
    word: "apple",
    label: "Apple",
    partOfSpeech: "noun",
    speakText: "apple",
    sentence: "This is an apple.",
    image: { style: "noun", category: "food", alt: "Apple illustration" },
  },
  {
    id: "fallback-banana",
    age: 2,
    word: "banana",
    label: "Banana",
    partOfSpeech: "noun",
    speakText: "banana",
    sentence: "This is a banana.",
    image: { style: "noun", category: "food", alt: "Banana illustration" },
  },
  {
    id: "fallback-orange",
    age: 2,
    word: "orange",
    label: "Orange",
    partOfSpeech: "noun",
    speakText: "orange",
    sentence: "This is an orange.",
    image: { style: "noun", category: "food", alt: "Orange illustration" },
  },
];

function getModeData(mode, age) {
  if (!wordBank || !wordBank.ageSets || !wordBank.ageSets[String(age)]) {
    return fallbackEntries;
  }

  const data = wordBank.ageSets[String(age)][mode];
  return Array.isArray(data) && data.length > 0 ? data : fallbackEntries;
}

const customVisuals = {
  apple: `
    <svg viewBox="0 0 220 220" role="img" aria-label="Apple illustration">
      <ellipse cx="110" cy="184" rx="52" ry="14" fill="#d7ddd0"></ellipse>
      <path d="M112 56 C109 38, 116 27, 126 22" stroke="#4f5e47" stroke-width="7" fill="none" stroke-linecap="round"></path>
      <ellipse cx="135" cy="40" rx="16" ry="9" fill="#7d9a68" transform="rotate(-24 135 40)"></ellipse>
      <circle cx="110" cy="120" r="62" fill="#d85f4e"></circle>
      <ellipse cx="88" cy="95" rx="15" ry="9" fill="#e88d80" opacity="0.62"></ellipse>
    </svg>
  `,
  banana: `
    <svg viewBox="0 0 220 220" role="img" aria-label="Banana illustration">
      <ellipse cx="110" cy="184" rx="58" ry="14" fill="#d7ddd0"></ellipse>
      <path d="M44 132 C75 184, 161 173, 186 109 C148 128, 87 125, 44 132 Z" fill="#edcb60"></path>
      <path d="M55 135 C88 173, 151 162, 176 114" stroke="#d2ad43" stroke-width="5" fill="none" stroke-linecap="round"></path>
      <circle cx="42" cy="131" r="5" fill="#7c6743"></circle>
      <circle cx="188" cy="108" r="5" fill="#7c6743"></circle>
    </svg>
  `,
  orange: `
    <svg viewBox="0 0 220 220" role="img" aria-label="Orange illustration">
      <ellipse cx="110" cy="184" rx="52" ry="14" fill="#d7ddd0"></ellipse>
      <circle cx="110" cy="120" r="60" fill="#e08e42"></circle>
      <circle cx="110" cy="120" r="53" fill="none" stroke="#cf7d34" stroke-width="2" opacity="0.35"></circle>
      <ellipse cx="133" cy="63" rx="19" ry="11" fill="#7d9a68" transform="rotate(-18 133 63)"></ellipse>
      <path d="M112 70 C113 58, 118 50, 127 46" stroke="#5a6b50" stroke-width="6" fill="none" stroke-linecap="round"></path>
    </svg>
  `,
};

const nounTemplateByWord = {
  animal: "animal", answer: "answer", apple: "apple", attention: "attention", baby: "baby",
  backpack: "backpack", ball: "ball", bath: "bath", bathroom: "bathroom", bed: "bed",
  bike: "bike", bird: "bird", book: "book", boy: "boy", car: "car",
  category: "category", cat: "cat", chair: "chair", classroom: "classroom", clock: "clock",
  color: "color", community: "community", conclusion: "conclusion", connection: "connection", cooperation: "cooperation",
  cup: "cup", cycle: "cycle", dad: "dad", data: "data", detail: "detail",
  diagram: "diagram", difference: "difference", directions: "directions", doctor: "doctor", dog: "dog",
  duck: "duck", effect: "effect", energy: "energy", evidence: "evidence", exercise: "exercise",
  eye: "eye", family: "family", fish: "fish", food: "food", friend: "friend",
  game: "game", garden: "garden", girl: "girl", goal: "goal", group: "group",
  hand: "hand", hat: "hat", helper: "helper", home: "home", house: "house",
  leader: "leader", letter: "letter", library: "library", math: "math", matter: "matter",
  milk: "milk", mom: "mom", music: "music", number: "number", opinion: "opinion",
  paper: "paper", park: "park", pencil: "pencil", picture: "picture", plan: "plan",
  problem: "problem", process: "process", project: "project", question: "question", reason: "reason",
  report: "report", respect: "respect", result: "result", rhyme: "rhyme", rule: "rule",
  school: "school", science: "science", shape: "shape", shoe: "shoe", story: "story",
  store: "store", surprise: "surprise", table: "table", team: "team", teacher: "teacher",
  toy: "toy", treasure: "treasure", tree: "tree", truck: "truck", volunteer: "volunteer",
  water: "water",
};

const verbTemplateByWord = {
  analyze: "learning_math", answer: "speech_comm", arrange: "planning_work", ask: "speech_comm", avoid: "planning_work",
  build: "planning_work", classify: "learning_math", clean: "routine_rest", compare: "learning_math", continue: "planning_work",
  count: "learning_math", create: "planning_work", cry: "emotion_social", dance: "emotion_social", decide: "learning_science",
  describe: "speech_comm", design: "planning_work", discover: "learning_science", draw: "learning_readwrite", eat: "routine_rest",
  edit: "planning_work", escape: "motion_run", estimate: "learning_math", expect: "planning_work", explain: "speech_comm",
  explore: "learning_science", focus: "learning_science", get: "routine_rest", give: "care_help", go: "motion_run",
  help: "care_help", hold: "motion_hand", ignore: "learning_science", investigate: "learning_science", invite: "care_help",
  jump: "motion_run", label: "speech_comm", learn: "emotion_social", like: "routine_rest", listen: "emotion_social",
  look: "learning_science", match: "learning_math", measure: "learning_math", notice: "learning_science", observe: "learning_science",
  open: "routine_rest", play: "routine_rest", practice: "planning_work", predict: "learning_math", pretend: "emotion_social",
  protect: "care_help", publish: "planning_work", push: "motion_hand", read: "learning_readwrite", repeat: "planning_work",
  revise: "planning_work", ride: "motion_run", run: "motion_run", say: "speech_comm", separate: "planning_work",
  share: "care_help", sing: "emotion_social", sit: "routine_rest", sleep: "routine_rest", solve: "planning_work",
  sort: "learning_math", speak: "speech_comm", stop: "routine_rest", throw: "motion_hand", want: "routine_rest",
  wash: "routine_rest", wave: "motion_hand", write: "learning_readwrite",
};

const adjectiveTemplateByWord = {
  amazing: "emotion_positive", amusing: "emotion_positive", big: "size_big", bigger: "size_big", black: "color_cool",
  blue: "color_cool", brown: "color_warm", calm: "mind_social", clean: "state_clean", cold: "temperature",
  comfortable: "mind_social", curious: "mind_social", different: "mind_social", dirty: "state_clean", disappointed: "emotion_negative",
  dry: "state_clean", embarrassed: "emotion_negative", enormous: "size_big", exhausted: "emotion_negative", famous: "mind_social",
  far: "mind_social", fascinating: "emotion_positive", fast: "mind_social", first: "mind_social", friendly: "emotion_positive",
  frustrated: "emotion_negative", gigantic: "size_big", good: "emotion_positive", happy: "emotion_positive", hot: "temperature",
  last: "mind_social", little: "size_small", near: "mind_social", necessary: "mind_social", new: "emotion_positive",
  pretty: "emotion_positive", red: "color_warm", sad: "emotion_negative", same: "mind_social", similar: "mind_social",
  slow: "mind_social", small: "size_small", smaller: "size_small", special: "emotion_positive", wet: "state_clean",
};

const state = {
  selectedAge: {
    vocabulary: 2,
    matching: 2,
  },
  vocabulary: {
    index: 0,
  },
  matching: {
    round: 1,
    targetIndex: 0,
    isRoundComplete: false,
  },
  settings: {
    vocabulary: {
      audio: true,
      showSentence: true,
    },
    matching: {
      audio: true,
      shuffleChoices: true,
      autoReadPrompt: true,
    },
  },
};

const welcomeScreen = document.getElementById("welcome-screen");
const modeScreen = document.getElementById("mode-screen");
const vocabularyScreen = document.getElementById("vocabulary-screen");
const matchingScreen = document.getElementById("matching-screen");

const continueButton = document.getElementById("continue-button");
const startVocabularyButton = document.getElementById("mode-vocabulary-start");
const startMatchingButton = document.getElementById("mode-matching-start");
const backToModesVocabularyButton = document.getElementById("back-to-modes-vocabulary");
const backToModesMatchingButton = document.getElementById("back-to-modes-matching");

const progressLabel = document.getElementById("progress-label");
const wordCard = document.getElementById("word-card");
const wordLabel = document.getElementById("word-label");
const reinforcementLabel = document.getElementById("reinforcement-label");
const vocabularyFeedback = document.getElementById("feedback");
const dotRow = document.getElementById("dot-row");
const listenButton = document.getElementById("listen-button");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

const matchingProgress = document.getElementById("matching-progress");
const matchingPrompt = document.getElementById("matching-prompt");
const matchingChoices = document.getElementById("matching-choices");
const matchingFeedback = document.getElementById("matching-feedback");
const matchingHearPromptButton = document.getElementById("matching-hear-prompt");
const matchingNextButton = document.getElementById("matching-next");

const settingVocabAge = document.getElementById("setting-vocab-age");
const settingVocabAudio = document.getElementById("setting-vocab-audio");
const settingVocabSentence = document.getElementById("setting-vocab-sentence");
const settingMatchingAge = document.getElementById("setting-matching-age");
const settingMatchingAudio = document.getElementById("setting-matching-audio");
const settingMatchingShuffle = document.getElementById("setting-matching-shuffle");
const settingMatchingAutoRead = document.getElementById("setting-matching-autoread");
let svgRenderCounter = 0;

function getVocabularyItems() {
  return getModeData("vocabulary", state.selectedAge.vocabulary);
}

function getMatchingItems() {
  return getModeData("matching", state.selectedAge.matching);
}

function showPanel(panelToShow) {
  [welcomeScreen, modeScreen, vocabularyScreen, matchingScreen].forEach((panel) => {
    const isActive = panel === panelToShow;
    panel.hidden = !isActive;
    panel.classList.toggle("panel-active", isActive);
  });
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.85;
  utterance.pitch = 1;
  utterance.volume = 0.9;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}

function syncSettingsFromControls() {
  state.selectedAge.vocabulary = Number(settingVocabAge.value);
  state.selectedAge.matching = Number(settingMatchingAge.value);
  state.settings.vocabulary.audio = settingVocabAudio.checked;
  state.settings.vocabulary.showSentence = settingVocabSentence.checked;
  state.settings.matching.audio = settingMatchingAudio.checked;
  state.settings.matching.shuffleChoices = settingMatchingShuffle.checked;
  state.settings.matching.autoReadPrompt = settingMatchingAutoRead.checked;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function hashWord(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return Math.abs(hash >>> 0);
}

function hslaColor(h, s, l, a = 1) {
  return `hsla(${h}, ${s}%, ${l}%, ${a})`;
}

function buildWordAccent(style, word) {
  const baseHue = { noun: 108, verb: 212, adjective: 34 }[style] || 108;
  const hash = hashWord(word);
  const hue = (baseHue + (hash % 24) - 12 + 360) % 360;
  const hue2 = (hue + 18 + (hash % 16)) % 360;
  return {
    hue,
    primary: hslaColor(hue, 44, 73),
    secondary: hslaColor(hue2, 38, 66),
    deep: hslaColor(hue, 28, 42),
    stroke: hslaColor(hue, 24, 60),
  };
}

function renderAmbientOrnaments(hash, accent) {
  const x1 = 62 + (hash % 26);
  const y1 = 60 + ((hash >> 4) % 24);
  const x2 = 130 + ((hash >> 7) % 24);
  const y2 = 74 + ((hash >> 10) % 34);
  const r1 = 6 + ((hash >> 13) % 5);
  const r2 = 4 + ((hash >> 16) % 5);
  const lineY = 146 - ((hash >> 19) % 10);

  return `
    <circle cx="${x1}" cy="${y1}" r="${r1}" fill="${accent.secondary}" opacity="0.35"></circle>
    <circle cx="${x2}" cy="${y2}" r="${r2}" fill="${accent.primary}" opacity="0.32"></circle>
    <path d="M70 ${lineY} C96 ${lineY - 10},124 ${lineY + 8},148 ${lineY - 4}" stroke="${accent.stroke}" stroke-width="2.2" fill="none" opacity="0.35"></path>
  `;
}

function renderNounDetailedIcon(word) {
  const key = nounTemplateByWord[word];
  if (!key) {
    return "";
  }

  const iconMap = {
    animal: `<circle cx="110" cy="120" r="36" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></circle><circle cx="86" cy="98" r="10" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></circle><circle cx="134" cy="98" r="10" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></circle><circle cx="96" cy="118" r="4" fill="#5f4634"></circle><circle cx="124" cy="118" r="4" fill="#5f4634"></circle><ellipse cx="110" cy="132" rx="10" ry="7" fill="#f0b089"></ellipse>`,
    answer: `<circle cx="110" cy="116" r="34" fill="#d4e7ce" stroke="#7fa274" stroke-width="3"></circle><path d="M95 118 L106 130 L126 106" stroke="#5f8757" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>`,
    attention: `<circle cx="110" cy="116" r="36" fill="#dbe7f4" stroke="#8aa4c3" stroke-width="3"></circle><circle cx="110" cy="116" r="16" fill="#9ab6d6"></circle><circle cx="110" cy="116" r="7" fill="#f2f7fc"></circle>`,
    baby: `<circle cx="110" cy="92" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="112" width="52" height="44" rx="14" fill="#9ec5e2" stroke="#6f96b3" stroke-width="3"></rect>`,
    backpack: `<rect x="78" y="82" width="64" height="80" rx="14" fill="#8faad0" stroke="#5f7fa7" stroke-width="3"></rect><rect x="88" y="102" width="44" height="26" rx="8" fill="#aec2de"></rect><path d="M88 82 C88 64,132 64,132 82" stroke="#5f7fa7" stroke-width="4" fill="none"></path>`,
    ball: `<circle cx="110" cy="118" r="38" fill="#f0e4ca" stroke="#ab9874" stroke-width="3"></circle><path d="M72 118 H148 M110 80 V156 M84 92 C98 106,122 130,136 144 M136 92 C122 106,98 130,84 144" stroke="#b7a17b" stroke-width="3"></path>`,
    bath: `<rect x="70" y="110" width="80" height="46" rx="18" fill="#c8d9eb" stroke="#7f96ae" stroke-width="3"></rect><circle cx="90" cy="102" r="8" fill="#edf4fb"></circle><circle cx="106" cy="92" r="9" fill="#edf4fb"></circle><circle cx="122" cy="102" r="8" fill="#edf4fb"></circle>`,
    bathroom: `<rect x="82" y="82" width="56" height="80" rx="10" fill="#dce8d6" stroke="#8ea684" stroke-width="3"></rect><circle cx="102" cy="108" r="7" fill="#6f8f67"></circle><circle cx="118" cy="108" r="7" fill="#6f8f67"></circle><rect x="101" y="120" width="18" height="30" rx="4" fill="#6f8f67"></rect>`,
    bed: `<rect x="68" y="116" width="84" height="36" rx="8" fill="#c8d8ea" stroke="#7b94ad" stroke-width="3"></rect><rect x="76" y="98" width="28" height="18" rx="6" fill="#e7eff8"></rect><line x1="68" y1="152" x2="68" y2="164" stroke="#7b94ad" stroke-width="4"></line><line x1="152" y1="152" x2="152" y2="164" stroke="#7b94ad" stroke-width="4"></line>`,
    bike: `<circle cx="86" cy="136" r="18" fill="none" stroke="#6f8eb0" stroke-width="5"></circle><circle cx="134" cy="136" r="18" fill="none" stroke="#6f8eb0" stroke-width="5"></circle><path d="M86 136 L104 108 L120 136 L100 136 L114 98" stroke="#6f8eb0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>`,
    bird: `<ellipse cx="110" cy="122" rx="34" ry="24" fill="#f0c788" stroke="#a87a44" stroke-width="3"></ellipse><circle cx="136" cy="106" r="14" fill="#f0c788" stroke="#a87a44" stroke-width="3"></circle><polygon points="150,106 165,112 150,118" fill="#d98a43"></polygon><circle cx="138" cy="104" r="3.5" fill="#5f4634"></circle>`,
    book: `<rect x="72" y="84" width="36" height="78" rx="7" fill="#9dbbda" stroke="#6889ab" stroke-width="3"></rect><rect x="108" y="84" width="40" height="78" rx="7" fill="#88a9cc" stroke="#6889ab" stroke-width="3"></rect><line x1="108" y1="84" x2="108" y2="162" stroke="#6788ac" stroke-width="3"></line>`,
    boy: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="108" width="52" height="52" rx="14" fill="#88abd1" stroke="#5f7fa6" stroke-width="3"></rect>`,
    car: `<rect x="72" y="106" width="76" height="34" rx="10" fill="#d86d5f" stroke="#9f4f45" stroke-width="3"></rect><path d="M86 106 L100 90 H124 L138 106" fill="#e48d82" stroke="#9f4f45" stroke-width="3"></path><circle cx="88" cy="144" r="9" fill="#5a5a5a"></circle><circle cx="132" cy="144" r="9" fill="#5a5a5a"></circle>`,
    category: `<rect x="74" y="86" width="72" height="70" rx="10" fill="#d7e2cf" stroke="#8ea684" stroke-width="3"></rect><rect x="84" y="96" width="20" height="16" rx="4" fill="#94b086"></rect><rect x="116" y="96" width="20" height="16" rx="4" fill="#b3c5a8"></rect><rect x="84" y="122" width="52" height="22" rx="5" fill="#a7be9a"></rect>`,
    cat: `<circle cx="110" cy="120" r="34" fill="#f2d8b6" stroke="#aa7f59" stroke-width="3"></circle><polygon points="88,92 98,74 106,94" fill="#f2d8b6" stroke="#aa7f59" stroke-width="3"></polygon><polygon points="132,92 122,74 114,94" fill="#f2d8b6" stroke="#aa7f59" stroke-width="3"></polygon><circle cx="98" cy="118" r="4" fill="#5f4634"></circle><circle cx="122" cy="118" r="4" fill="#5f4634"></circle>`,
    chair: `<rect x="84" y="96" width="52" height="16" rx="6" fill="#b99b7e" stroke="#856b53" stroke-width="3"></rect><rect x="82" y="82" width="16" height="30" rx="5" fill="#b99b7e" stroke="#856b53" stroke-width="3"></rect><line x1="88" y1="112" x2="88" y2="156" stroke="#856b53" stroke-width="4"></line><line x1="132" y1="112" x2="132" y2="156" stroke="#856b53" stroke-width="4"></line>`,
    classroom: `<rect x="68" y="82" width="84" height="76" rx="10" fill="#c6dbbc" stroke="#809c76" stroke-width="3"></rect><rect x="80" y="96" width="60" height="36" rx="6" fill="#edf4e8"></rect><rect x="94" y="136" width="32" height="16" rx="4" fill="#7e916f"></rect>`,
    clock: `<circle cx="110" cy="118" r="38" fill="#f2f3ef" stroke="#9ca79a" stroke-width="4"></circle><line x1="110" y1="118" x2="110" y2="98" stroke="#6f796d" stroke-width="4" stroke-linecap="round"></line><line x1="110" y1="118" x2="126" y2="126" stroke="#6f796d" stroke-width="4" stroke-linecap="round"></line>`,
    color: `<circle cx="90" cy="112" r="20" fill="#e58f8f"></circle><circle cx="110" cy="96" r="20" fill="#8caee0"></circle><circle cx="130" cy="112" r="20" fill="#d7bb8f"></circle>`,
    community: `<rect x="70" y="112" width="28" height="34" rx="4" fill="#bdd6b4"></rect><rect x="96" y="104" width="28" height="42" rx="4" fill="#aac99f"></rect><rect x="122" y="110" width="28" height="36" rx="4" fill="#bdd6b4"></rect><polygon points="70,112 84,98 98,112" fill="#86a978"></polygon><polygon points="96,104 110,90 124,104" fill="#7d9f6f"></polygon><polygon points="122,110 136,96 150,110" fill="#86a978"></polygon>`,
    conclusion: `<circle cx="110" cy="116" r="34" fill="#dae6cf" stroke="#88a176" stroke-width="3"></circle><line x1="86" y1="116" x2="120" y2="116" stroke="#6f8f67" stroke-width="6" stroke-linecap="round"></line><polygon points="120,104 138,116 120,128" fill="#6f8f67"></polygon>`,
    connection: `<path d="M88 120 C88 108, 100 100, 112 100 H120 C132 100, 144 108, 144 120 C144 132, 132 140, 120 140 H112 C100 140, 88 132, 88 120 Z" fill="none" stroke="#7595b8" stroke-width="8"></path><path d="M76 108 H104 M116 132 H144" stroke="#9cb6d3" stroke-width="3"></path>`,
    cooperation: `<circle cx="92" cy="112" r="16" fill="#90adcb" stroke="#5f7fa4" stroke-width="3"></circle><circle cx="128" cy="112" r="16" fill="#7f9bbd" stroke="#5f7fa4" stroke-width="3"></circle><path d="M92 128 C100 136, 120 136, 128 128" stroke="#5f7fa4" stroke-width="6" fill="none" stroke-linecap="round"></path>`,
    cup: `<rect x="86" y="90" width="44" height="56" rx="8" fill="#d6e4f1" stroke="#8aa1ba" stroke-width="3"></rect><path d="M130 102 C144 102, 146 126, 132 126" stroke="#8aa1ba" stroke-width="4" fill="none"></path>`,
    cycle: `<circle cx="110" cy="118" r="34" fill="none" stroke="#8aa6c7" stroke-width="6"></circle><path d="M110 84 L122 92 L112 100" fill="#8aa6c7"></path><path d="M76 118 L84 106 L92 116" fill="#8aa6c7"></path><path d="M110 152 L98 144 L108 136" fill="#8aa6c7"></path>`,
    data: `<rect x="78" y="90" width="12" height="56" rx="3" fill="#91b2d5"></rect><rect x="98" y="106" width="12" height="40" rx="3" fill="#7fa1c8"></rect><rect x="118" y="98" width="12" height="48" rx="3" fill="#6f90b8"></rect><rect x="138" y="84" width="12" height="62" rx="3" fill="#5f7fa8"></rect>`,
    detail: `<circle cx="104" cy="112" r="28" fill="#e8ece8" stroke="#9aa69a" stroke-width="3"></circle><circle cx="104" cy="112" r="10" fill="#c3d1c2"></circle><line x1="124" y1="132" x2="146" y2="154" stroke="#8d9a8d" stroke-width="6" stroke-linecap="round"></line>`,
    diagram: `<rect x="76" y="88" width="76" height="64" rx="8" fill="#e9eff6" stroke="#9bb0c7" stroke-width="3"></rect><line x1="88" y1="130" x2="112" y2="106" stroke="#6f90b8" stroke-width="4"></line><line x1="112" y1="106" x2="136" y2="116" stroke="#6f90b8" stroke-width="4"></line><circle cx="88" cy="130" r="4" fill="#6f90b8"></circle><circle cx="112" cy="106" r="4" fill="#6f90b8"></circle><circle cx="136" cy="116" r="4" fill="#6f90b8"></circle>`,
    difference: `<circle cx="95" cy="116" r="26" fill="#d4e1f0"></circle><circle cx="125" cy="116" r="26" fill="#ead8c0"></circle><path d="M110 94 V138" stroke="#8a8a8a" stroke-width="4" stroke-dasharray="6 4"></path>`,
    directions: `<circle cx="110" cy="116" r="34" fill="#e8ede5" stroke="#9ba994" stroke-width="3"></circle><polygon points="110,86 118,102 110,98 102,102" fill="#6f8f67"></polygon><polygon points="140,116 124,124 128,116 124,108" fill="#6f8f67"></polygon><polygon points="110,146 102,130 110,134 118,130" fill="#6f8f67"></polygon><polygon points="80,116 96,108 92,116 96,124" fill="#6f8f67"></polygon>`,
    doctor: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="108" width="52" height="52" rx="14" fill="#f1f6fb" stroke="#95aac0" stroke-width="3"></rect><path d="M110 118 V138 M100 128 H120" stroke="#d56d6d" stroke-width="5" stroke-linecap="round"></path>`,
    dog: `<ellipse cx="110" cy="122" rx="34" ry="28" fill="#e7c29c" stroke="#9b734e" stroke-width="3"></ellipse><ellipse cx="86" cy="98" rx="10" ry="16" fill="#c69869"></ellipse><ellipse cx="134" cy="98" rx="10" ry="16" fill="#c69869"></ellipse><circle cx="98" cy="116" r="4" fill="#4f3a2d"></circle><circle cx="122" cy="116" r="4" fill="#4f3a2d"></circle>`,
    duck: `<ellipse cx="106" cy="124" rx="30" ry="22" fill="#f4d17d" stroke="#af8a3f" stroke-width="3"></ellipse><circle cx="132" cy="110" r="14" fill="#f4d17d" stroke="#af8a3f" stroke-width="3"></circle><polygon points="142,110 158,116 142,122" fill="#de9646"></polygon>`,
    effect: `<circle cx="110" cy="116" r="30" fill="#fff2d8" stroke="#d9b470" stroke-width="3"></circle><path d="M110 86 L116 104 L134 104 L120 116 L126 134 L110 124 L94 134 L100 116 L86 104 L104 104 Z" fill="#f3c15e"></path>`,
    energy: `<path d="M116 84 L96 120 H114 L104 152 L132 114 H114 Z" fill="#f5c75c" stroke="#b88b30" stroke-width="3" stroke-linejoin="round"></path>`,
    evidence: `<rect x="84" y="82" width="52" height="80" rx="8" fill="#e8ece8" stroke="#9aa69a" stroke-width="3"></rect><rect x="96" y="74" width="28" height="12" rx="6" fill="#b7c4b7"></rect><line x1="94" y1="102" x2="126" y2="102" stroke="#8fa08f" stroke-width="3"></line><line x1="94" y1="116" x2="126" y2="116" stroke="#8fa08f" stroke-width="3"></line>`,
    exercise: `<circle cx="110" cy="84" r="10" fill="#7f9cbe"></circle><line x1="110" y1="94" x2="110" y2="130" stroke="#7f9cbe" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="106" x2="88" y2="118" stroke="#7f9cbe" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="106" x2="132" y2="118" stroke="#7f9cbe" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="130" x2="90" y2="154" stroke="#7f9cbe" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="130" x2="132" y2="154" stroke="#7f9cbe" stroke-width="6" stroke-linecap="round"></line>`,
    eye: `<ellipse cx="110" cy="116" rx="42" ry="28" fill="#f3f4f0" stroke="#9fa59a" stroke-width="3"></ellipse><circle cx="110" cy="116" r="14" fill="#9cb7d8"></circle><circle cx="110" cy="116" r="7" fill="#445666"></circle><circle cx="114" cy="112" r="3" fill="#ffffff"></circle>`,
    family: `<circle cx="90" cy="96" r="14" fill="#f1c8ad"></circle><circle cx="130" cy="96" r="14" fill="#f1c8ad"></circle><circle cx="110" cy="118" r="12" fill="#f1c8ad"></circle><rect x="76" y="110" width="68" height="44" rx="14" fill="#90b2d1"></rect>`,
    fish: `<ellipse cx="106" cy="116" rx="34" ry="22" fill="#7fb2cf" stroke="#567f97" stroke-width="3"></ellipse><polygon points="138,116 160,100 160,132" fill="#7fb2cf" stroke="#567f97" stroke-width="3"></polygon><circle cx="90" cy="112" r="4" fill="#405968"></circle>`,
    food: `<rect x="82" y="126" width="56" height="18" rx="8" fill="#c9d8c1"></rect><circle cx="96" cy="112" r="14" fill="#e29464"></circle><circle cx="112" cy="106" r="14" fill="#7db070"></circle><circle cx="126" cy="114" r="14" fill="#e6c06a"></circle>`,
    friend: `<circle cx="92" cy="102" r="16" fill="#f1c8ad"></circle><circle cx="128" cy="102" r="16" fill="#f1c8ad"></circle><rect x="80" y="118" width="60" height="34" rx="12" fill="#8faed0"></rect>`,
    game: `<rect x="74" y="102" width="72" height="42" rx="18" fill="#8ca9ca" stroke="#607f9f" stroke-width="3"></rect><circle cx="94" cy="122" r="5" fill="#edf3fa"></circle><circle cx="106" cy="122" r="5" fill="#edf3fa"></circle><circle cx="126" cy="114" r="4" fill="#edf3fa"></circle><circle cx="134" cy="122" r="4" fill="#edf3fa"></circle>`,
    garden: `<rect x="72" y="130" width="76" height="20" rx="6" fill="#b99369"></rect><path d="M84 130 V108 M100 130 V98 M116 130 V110 M132 130 V102" stroke="#6c944f" stroke-width="6" stroke-linecap="round"></path><circle cx="100" cy="96" r="7" fill="#e58f8f"></circle><circle cx="132" cy="100" r="7" fill="#8caee0"></circle>`,
    girl: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><path d="M92 82 C102 70,118 70,128 82" stroke="#7c6050" stroke-width="5" fill="none" stroke-linecap="round"></path><rect x="84" y="108" width="52" height="52" rx="14" fill="#d79ec4" stroke="#9a6f90" stroke-width="3"></rect>`,
    goal: `<rect x="72" y="96" width="76" height="54" rx="4" fill="none" stroke="#7f99b8" stroke-width="4"></rect><line x1="72" y1="110" x2="148" y2="110" stroke="#c8d8e9" stroke-width="2"></line><line x1="72" y1="124" x2="148" y2="124" stroke="#c8d8e9" stroke-width="2"></line><circle cx="110" cy="124" r="9" fill="#e7f0fa"></circle>`,
    group: `<circle cx="92" cy="108" r="12" fill="#9cb8d8"></circle><circle cx="110" cy="96" r="12" fill="#8eaacc"></circle><circle cx="128" cy="108" r="12" fill="#9cb8d8"></circle><rect x="84" y="120" width="52" height="28" rx="10" fill="#8eaacc"></rect>`,
    hand: `<path d="M90 150 C78 136,84 116,96 116 V92 C96 86,104 86,104 92 V114 H108 V88 C108 82,116 82,116 88 V114 H120 V92 C120 86,128 86,128 92 V118 C136 118,140 124,138 132 C136 142,128 150,116 154 C106 158,96 156,90 150 Z" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></path>`,
    hat: `<path d="M72 130 C84 106,136 106,148 130" fill="#8caed0" stroke="#5f81a3" stroke-width="3"></path><rect x="62" y="128" width="96" height="14" rx="7" fill="#6f93b8"></rect>`,
    helper: `<circle cx="110" cy="92" r="16" fill="#f1c8ad"></circle><rect x="88" y="110" width="44" height="42" rx="12" fill="#9bb8d6"></rect><path d="M98 128 C104 136,116 136,122 128" stroke="#5f7fa4" stroke-width="5" fill="none"></path>`,
    home: `<polygon points="64,108 110,70 156,108" fill="#8eb07e" stroke="#5f7f56" stroke-width="3"></polygon><rect x="74" y="106" width="72" height="56" rx="8" fill="#c2ddb9" stroke="#7b9c74" stroke-width="3"></rect><rect x="102" y="126" width="18" height="36" rx="4" fill="#7e916f"></rect>`,
    house: `<polygon points="62,110 110,72 158,110" fill="#c98c72" stroke="#8e5d4a" stroke-width="3"></polygon><rect x="72" y="108" width="76" height="54" rx="8" fill="#eedbcf" stroke="#b28975" stroke-width="3"></rect><rect x="102" y="128" width="18" height="34" rx="4" fill="#b28975"></rect>`,
    leader: `<circle cx="110" cy="86" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="108" width="52" height="48" rx="12" fill="#7ea3cb" stroke="#567aa3" stroke-width="3"></rect><polygon points="110,64 116,76 130,78 120,88 122,102 110,96 98,102 100,88 90,78 104,76" fill="#f1c463"></polygon>`,
    letter: `<rect x="72" y="92" width="76" height="56" rx="8" fill="#f1f2ec" stroke="#a4aa9e" stroke-width="3"></rect><path d="M72 98 L110 124 L148 98" stroke="#a4aa9e" stroke-width="3" fill="none"></path>`,
    library: `<rect x="72" y="94" width="14" height="58" rx="3" fill="#9dbbda"></rect><rect x="88" y="86" width="14" height="66" rx="3" fill="#88a9cc"></rect><rect x="104" y="90" width="14" height="62" rx="3" fill="#9dbbda"></rect><rect x="120" y="82" width="14" height="70" rx="3" fill="#88a9cc"></rect><rect x="136" y="96" width="12" height="56" rx="3" fill="#9dbbda"></rect>`,
    math: `<rect x="76" y="84" width="68" height="76" rx="10" fill="#e8eef5" stroke="#94a9c0" stroke-width="3"></rect><text x="110" y="118" text-anchor="middle" font-size="26" font-family="Trebuchet MS, sans-serif" fill="#627f9e">1+2</text>`,
    matter: `<circle cx="90" cy="114" r="10" fill="#94b1d1"></circle><circle cx="126" cy="104" r="10" fill="#7f9fc2"></circle><circle cx="122" cy="138" r="10" fill="#a6c0db"></circle><line x1="98" y1="112" x2="118" y2="106" stroke="#6f8fb3" stroke-width="3"></line><line x1="96" y1="120" x2="114" y2="136" stroke="#6f8fb3" stroke-width="3"></line><line x1="126" y1="114" x2="122" y2="128" stroke="#6f8fb3" stroke-width="3"></line>`,
    milk: `<rect x="90" y="82" width="40" height="78" rx="8" fill="#f2f6fb" stroke="#9fb0c3" stroke-width="3"></rect><path d="M90 96 H130" stroke="#dbe6f2" stroke-width="4"></path><path d="M98 82 V70 H122 V82" stroke="#9fb0c3" stroke-width="3" fill="none"></path>`,
    mom: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><path d="M92 82 C102 68,118 68,128 82" stroke="#7c6050" stroke-width="5" fill="none"></path><rect x="84" y="108" width="52" height="52" rx="14" fill="#d79ec4" stroke="#9a6f90" stroke-width="3"></rect>`,
    music: `<circle cx="94" cy="104" r="8" fill="#7b9ec2"></circle><circle cx="122" cy="132" r="8" fill="#7b9ec2"></circle><path d="M102 104 V82 H132 V132" stroke="#7b9ec2" stroke-width="5" fill="none"></path>`,
    number: `<rect x="80" y="84" width="60" height="76" rx="10" fill="#ebf1f7" stroke="#98adc4" stroke-width="3"></rect><text x="110" y="122" text-anchor="middle" font-size="40" font-family="Trebuchet MS, sans-serif" fill="#6f8fb3">3</text>`,
    opinion: `<circle cx="104" cy="110" r="28" fill="#e7ded0" stroke="#9a8771" stroke-width="3"></circle><path d="M92 132 L86 146 L102 136" fill="#e7ded0" stroke="#9a8771" stroke-width="3"></path><circle cx="96" cy="110" r="3.5" fill="#7a6a58"></circle><circle cx="106" cy="110" r="3.5" fill="#7a6a58"></circle><circle cx="116" cy="110" r="3.5" fill="#7a6a58"></circle>`,
    paper: `<rect x="82" y="80" width="56" height="82" rx="6" fill="#f5f5f0" stroke="#a7aea2" stroke-width="3"></rect><line x1="92" y1="98" x2="128" y2="98" stroke="#c4cbc0" stroke-width="2"></line><line x1="92" y1="112" x2="128" y2="112" stroke="#c4cbc0" stroke-width="2"></line><line x1="92" y1="126" x2="128" y2="126" stroke="#c4cbc0" stroke-width="2"></line>`,
    park: `<rect x="70" y="128" width="80" height="20" rx="6" fill="#b9d1ae"></rect><rect x="96" y="92" width="12" height="36" fill="#7a9a6e"></rect><circle cx="102" cy="84" r="20" fill="#9dc08f"></circle><rect x="116" y="100" width="20" height="8" rx="4" fill="#9f7f5f"></rect>`,
    pencil: `<polygon points="78,144 132,90 144,102 90,156" fill="#e2c071" stroke="#9f7c3d" stroke-width="3"></polygon><polygon points="132,90 150,84 144,102" fill="#d8b15e"></polygon><polygon points="90,156 84,162 78,156 84,150" fill="#5f5f5f"></polygon>`,
    picture: `<rect x="72" y="86" width="76" height="72" rx="8" fill="#f3f0ea" stroke="#a39a8f" stroke-width="3"></rect><rect x="82" y="96" width="56" height="52" rx="4" fill="#d8e6d0"></rect><polygon points="86,140 102,122 114,134 126,118 138,140" fill="#8fb081"></polygon><circle cx="96" cy="108" r="6" fill="#f0d47f"></circle>`,
    plan: `<rect x="82" y="82" width="56" height="80" rx="8" fill="#e8ece8" stroke="#9aa69a" stroke-width="3"></rect><line x1="94" y1="102" x2="126" y2="102" stroke="#8fa08f" stroke-width="3"></line><line x1="94" y1="116" x2="120" y2="116" stroke="#8fa08f" stroke-width="3"></line><path d="M94 132 L102 140 L118 124" stroke="#6f8f67" stroke-width="4" fill="none" stroke-linecap="round"></path>`,
    problem: `<circle cx="110" cy="116" r="34" fill="#e4e9dd" stroke="#9ba890" stroke-width="3"></circle><text x="110" y="126" text-anchor="middle" font-size="36" font-family="Trebuchet MS, sans-serif" fill="#6f7f62">?</text>`,
    process: `<circle cx="96" cy="118" r="16" fill="#b0c4d9" stroke="#6f8fb3" stroke-width="3"></circle><circle cx="124" cy="118" r="16" fill="#93aecb" stroke="#6f8fb3" stroke-width="3"></circle><circle cx="110" cy="98" r="12" fill="#c3d3e4" stroke="#6f8fb3" stroke-width="3"></circle>`,
    project: `<rect x="76" y="90" width="68" height="66" rx="8" fill="#dce8f4" stroke="#8ea4bb" stroke-width="3"></rect><rect x="88" y="102" width="44" height="10" rx="5" fill="#adc2d8"></rect><rect x="88" y="118" width="34" height="10" rx="5" fill="#adc2d8"></rect><rect x="88" y="134" width="24" height="10" rx="5" fill="#adc2d8"></rect>`,
    question: `<circle cx="110" cy="116" r="34" fill="#dae6cf" stroke="#88a176" stroke-width="3"></circle><text x="110" y="128" text-anchor="middle" font-size="38" font-family="Trebuchet MS, sans-serif" fill="#6f8f67">?</text>`,
    reason: `<circle cx="110" cy="114" r="34" fill="#e6ded0" stroke="#9a8771" stroke-width="3"></circle><path d="M90 118 C92 100, 108 94, 122 102 C134 108,134 126,122 132 C110 140,96 134,90 118 Z" fill="#d6c9b7"></path>`,
    report: `<rect x="82" y="82" width="56" height="80" rx="8" fill="#f2f4ef" stroke="#a7aea2" stroke-width="3"></rect><line x1="94" y1="102" x2="126" y2="102" stroke="#bbc4b8" stroke-width="3"></line><line x1="94" y1="116" x2="126" y2="116" stroke="#bbc4b8" stroke-width="3"></line><line x1="94" y1="130" x2="118" y2="130" stroke="#bbc4b8" stroke-width="3"></line>`,
    respect: `<path d="M84 126 C90 112,102 112,108 124 C114 112,126 112,132 126 C138 140,126 152,108 156 C90 152,78 140,84 126 Z" fill="#d4e2ef" stroke="#7d96b1" stroke-width="3"></path>`,
    result: `<circle cx="110" cy="116" r="34" fill="#f4e4b8" stroke="#b39449" stroke-width="3"></circle><polygon points="110,88 118,108 140,108 122,120 128,142 110,130 92,142 98,120 80,108 102,108" fill="#e0b251"></polygon>`,
    rhyme: `<circle cx="96" cy="106" r="8" fill="#7b9ec2"></circle><circle cx="122" cy="130" r="8" fill="#7b9ec2"></circle><path d="M104 106 V86 H132 V130" stroke="#7b9ec2" stroke-width="5" fill="none"></path>`,
    rule: `<rect x="82" y="82" width="56" height="80" rx="8" fill="#edf1ea" stroke="#9da898" stroke-width="3"></rect><line x1="94" y1="102" x2="126" y2="102" stroke="#b6c2af" stroke-width="3"></line><line x1="94" y1="116" x2="126" y2="116" stroke="#b6c2af" stroke-width="3"></line><line x1="94" y1="130" x2="126" y2="130" stroke="#b6c2af" stroke-width="3"></line>`,
    school: `<polygon points="62,106 110,68 158,106" fill="#8ba97b" stroke="#5f7f56" stroke-width="3"></polygon><rect x="72" y="104" width="76" height="58" rx="8" fill="#c5ddb8" stroke="#7c9a74" stroke-width="3"></rect><rect x="102" y="128" width="18" height="34" rx="4" fill="#7e916f"></rect>`,
    science: `<circle cx="110" cy="98" r="12" fill="#9ec0df"></circle><rect x="96" y="108" width="28" height="42" rx="8" fill="#7fa5c8"></rect><ellipse cx="110" cy="150" rx="20" ry="8" fill="#a9c4de"></ellipse>`,
    shape: `<rect x="76" y="96" width="22" height="22" fill="#e28e8e"></rect><circle cx="118" cy="106" r="12" fill="#8caee0"></circle><polygon points="102,136 130,136 116,114" fill="#d7bb8f"></polygon>`,
    shoe: `<path d="M74 136 C92 124,104 122,120 124 C128 126,136 132,146 132 C150 132,152 140,148 144 C142 150,88 150,74 146 C70 144,70 138,74 136 Z" fill="#8caed0" stroke="#5f81a3" stroke-width="3"></path>`,
    story: `<rect x="72" y="84" width="36" height="78" rx="7" fill="#9dbbda" stroke="#6889ab" stroke-width="3"></rect><rect x="108" y="84" width="40" height="78" rx="7" fill="#88a9cc" stroke="#6889ab" stroke-width="3"></rect><circle cx="120" cy="118" r="8" fill="#d9e8f7"></circle>`,
    store: `<rect x="68" y="96" width="84" height="66" rx="8" fill="#f1e0d4" stroke="#b0866d" stroke-width="3"></rect><rect x="68" y="88" width="84" height="14" fill="#d38b75"></rect><line x1="80" y1="88" x2="80" y2="102" stroke="#f4d6c9" stroke-width="4"></line><line x1="94" y1="88" x2="94" y2="102" stroke="#f4d6c9" stroke-width="4"></line><line x1="108" y1="88" x2="108" y2="102" stroke="#f4d6c9" stroke-width="4"></line>`,
    surprise: `<rect x="84" y="100" width="52" height="52" rx="8" fill="#e8b7b7" stroke="#b37373" stroke-width="3"></rect><path d="M110 100 V152 M84 126 H136" stroke="#f3d9d9" stroke-width="6"></path><circle cx="110" cy="90" r="10" fill="#d98f8f"></circle>`,
    table: `<rect x="76" y="104" width="68" height="12" rx="6" fill="#b99b7e" stroke="#856b53" stroke-width="3"></rect><line x1="86" y1="116" x2="86" y2="158" stroke="#856b53" stroke-width="4"></line><line x1="134" y1="116" x2="134" y2="158" stroke="#856b53" stroke-width="4"></line>`,
    team: `<circle cx="90" cy="104" r="12" fill="#9cb8d8"></circle><circle cx="110" cy="96" r="12" fill="#8eaacc"></circle><circle cx="130" cy="104" r="12" fill="#9cb8d8"></circle><rect x="84" y="116" width="52" height="32" rx="10" fill="#8eaacc"></rect>`,
    teacher: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="108" width="52" height="52" rx="14" fill="#7ea3cb" stroke="#567aa3" stroke-width="3"></rect><rect x="130" y="116" width="24" height="18" rx="4" fill="#e8eef5" stroke="#93a8bf" stroke-width="2"></rect>`,
    toy: `<rect x="82" y="94" width="56" height="56" rx="12" fill="#8fb4d6" stroke="#5f84a8" stroke-width="3"></rect><circle cx="98" cy="110" r="6" fill="#e6f0fa"></circle><circle cx="122" cy="110" r="6" fill="#e6f0fa"></circle><rect x="98" y="126" width="24" height="10" rx="5" fill="#e6f0fa"></rect>`,
    treasure: `<circle cx="110" cy="116" r="30" fill="#f4e4b8" stroke="#b39449" stroke-width="3"></circle><polygon points="110,88 116,104 134,104 120,116 126,134 110,124 94,134 100,116 86,104 104,104" fill="#e0b251"></polygon>`,
    tree: `<rect x="102" y="108" width="16" height="50" rx="6" fill="#9f7a56"></rect><circle cx="110" cy="92" r="24" fill="#93b885"></circle><circle cx="94" cy="102" r="16" fill="#9fc390"></circle><circle cx="126" cy="102" r="16" fill="#9fc390"></circle>`,
    truck: `<rect x="64" y="110" width="64" height="30" rx="8" fill="#cf7668" stroke="#9d4f47" stroke-width="3"></rect><rect x="128" y="98" width="28" height="42" rx="6" fill="#df9185" stroke="#9d4f47" stroke-width="3"></rect><circle cx="82" cy="144" r="9" fill="#5a5a5a"></circle><circle cx="120" cy="144" r="9" fill="#5a5a5a"></circle><circle cx="146" cy="144" r="9" fill="#5a5a5a"></circle>`,
    volunteer: `<circle cx="110" cy="88" r="20" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle><rect x="84" y="108" width="52" height="52" rx="14" fill="#8fb2d4" stroke="#6385a8" stroke-width="3"></rect><path d="M98 126 C98 118,106 116,110 122 C114 116,122 118,122 126 C122 134,110 140,110 140 C110 140,98 134,98 126 Z" fill="#d56d6d"></path>`,
    water: `<path d="M110 84 C126 104,136 116,136 130 C136 146,124 158,110 158 C96 158,84 146,84 130 C84 116,94 104,110 84 Z" fill="#8fb6d8" stroke="#5f85a8" stroke-width="3"></path><path d="M98 132 C102 138,118 138,122 132" stroke="#dce9f6" stroke-width="3" fill="none"></path>`,
  };

  return iconMap[key] || "";
}

function renderVerbDetailedIcon(word) {
  const key = verbTemplateByWord[word];
  if (!key) {
    return "";
  }

  const iconMap = {
    motion_run: `<circle cx="110" cy="84" r="11" fill="#6f8fb8"></circle><line x1="110" y1="96" x2="110" y2="132" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="108" x2="86" y2="118" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="108" x2="134" y2="100" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="132" x2="90" y2="154" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line><line x1="110" y1="132" x2="136" y2="146" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line><path d="M72 118 H86 M70 128 H84 M74 108 H88" stroke="#97aecc" stroke-width="3" stroke-linecap="round"></path>`,
    motion_hand: `<circle cx="98" cy="112" r="18" fill="#9cb8d6" stroke="#6e8eb0" stroke-width="3"></circle><path d="M112 114 C122 106,138 106,146 116 C152 124,150 136,140 142 C130 148,118 144,112 136" fill="#b6cce3" stroke="#6e8eb0" stroke-width="3"></path><line x1="78" y1="112" x2="58" y2="112" stroke="#6e8eb0" stroke-width="4" stroke-linecap="round"></line><line x1="78" y1="122" x2="60" y2="132" stroke="#6e8eb0" stroke-width="4" stroke-linecap="round"></line>`,
    care_help: `<circle cx="94" cy="110" r="16" fill="#9ab6d4" stroke="#6f8fb1" stroke-width="3"></circle><circle cx="126" cy="110" r="16" fill="#84a5c9" stroke="#6f8fb1" stroke-width="3"></circle><path d="M92 126 C98 136,122 136,128 126" stroke="#6f8fb1" stroke-width="6" fill="none" stroke-linecap="round"></path><circle cx="110" cy="132" r="7" fill="#dce8f4"></circle>`,
    routine_rest: `<rect x="72" y="92" width="76" height="58" rx="12" fill="#9db8d7" stroke="#6f8eb0" stroke-width="3"></rect><circle cx="92" cy="112" r="6" fill="#edf4fb"></circle><circle cx="110" cy="112" r="6" fill="#edf4fb"></circle><path d="M124 108 C130 112,130 122,124 126 C118 130,110 130,104 126" stroke="#edf4fb" stroke-width="4" fill="none" stroke-linecap="round"></path>`,
    speech_comm: `<rect x="74" y="92" width="72" height="48" rx="12" fill="#8fb2d6" stroke="#6486aa" stroke-width="3"></rect><path d="M96 140 L88 152 L106 142" fill="#8fb2d6" stroke="#6486aa" stroke-width="3"></path><line x1="88" y1="108" x2="132" y2="108" stroke="#dbe8f7" stroke-width="4"></line><line x1="88" y1="120" x2="122" y2="120" stroke="#dbe8f7" stroke-width="4"></line>`,
    learning_readwrite: `<rect x="72" y="86" width="38" height="76" rx="7" fill="#9dbbda" stroke="#6889ab" stroke-width="3"></rect><rect x="110" y="86" width="40" height="76" rx="7" fill="#88a9cc" stroke="#6889ab" stroke-width="3"></rect><line x1="110" y1="86" x2="110" y2="162" stroke="#6788ac" stroke-width="3"></line><path d="M142 84 L154 96 L104 146 L92 134 Z" fill="#e2c071" stroke="#9f7c3d" stroke-width="2"></path>`,
    learning_math: `<rect x="76" y="84" width="68" height="76" rx="10" fill="#e8eef5" stroke="#94a9c0" stroke-width="3"></rect><line x1="88" y1="104" x2="132" y2="104" stroke="#a8bdd4" stroke-width="3"></line><line x1="88" y1="120" x2="132" y2="120" stroke="#a8bdd4" stroke-width="3"></line><text x="110" y="144" text-anchor="middle" font-size="20" font-family="Trebuchet MS, sans-serif" fill="#6f8fb3">1+2</text>`,
    learning_science: `<circle cx="104" cy="112" r="28" fill="#e8ece8" stroke="#9aa69a" stroke-width="3"></circle><circle cx="104" cy="112" r="10" fill="#c3d1c2"></circle><line x1="124" y1="132" x2="146" y2="154" stroke="#8d9a8d" stroke-width="6" stroke-linecap="round"></line><circle cx="142" cy="86" r="8" fill="#d0dbc9"></circle>`,
    planning_work: `<rect x="82" y="82" width="56" height="80" rx="8" fill="#e8ece8" stroke="#9aa69a" stroke-width="3"></rect><line x1="94" y1="102" x2="126" y2="102" stroke="#8fa08f" stroke-width="3"></line><line x1="94" y1="116" x2="120" y2="116" stroke="#8fa08f" stroke-width="3"></line><path d="M94 132 L102 140 L118 124" stroke="#6f8f67" stroke-width="4" fill="none" stroke-linecap="round"></path><line x1="94" y1="146" x2="126" y2="146" stroke="#8fa08f" stroke-width="3"></line>`,
    emotion_social: `<circle cx="110" cy="114" r="38" fill="#d8e4f0" stroke="#8ca1b8" stroke-width="3"></circle><circle cx="96" cy="108" r="5" fill="#5f7184"></circle><circle cx="124" cy="108" r="5" fill="#5f7184"></circle><path d="M92 126 C98 138,122 138,128 126" stroke="#5f7184" stroke-width="5" fill="none" stroke-linecap="round"></path><circle cx="140" cy="90" r="8" fill="#c1d1e0"></circle>`,
  };

  return iconMap[key] || "";
}

function renderAdjectiveDetailedIcon(word) {
  const key = adjectiveTemplateByWord[word];
  if (!key) {
    return "";
  }

  const iconMap = {
    color_warm: `<circle cx="94" cy="112" r="22" fill="#e58f8f" stroke="#a76565" stroke-width="3"></circle><circle cx="122" cy="122" r="22" fill="#d7bb8f" stroke="#9f845f" stroke-width="3"></circle>`,
    color_cool: `<circle cx="94" cy="112" r="22" fill="#8caee0" stroke="#5f7ea8" stroke-width="3"></circle><circle cx="122" cy="122" r="22" fill="#495463" stroke="#2f3947" stroke-width="3"></circle>`,
    size_big: `<circle cx="92" cy="122" r="16" fill="#d2c0a2" stroke="#9f8b6b" stroke-width="3"></circle><circle cx="128" cy="106" r="34" fill="#bfa17a" stroke="#8f7350" stroke-width="3"></circle>`,
    size_small: `<circle cx="92" cy="122" r="28" fill="#bfa17a" stroke="#8f7350" stroke-width="3"></circle><circle cx="128" cy="112" r="16" fill="#d2c0a2" stroke="#9f8b6b" stroke-width="3"></circle>`,
    state_clean: `<rect x="78" y="84" width="64" height="76" rx="12" fill="#deebf7" stroke="#93a9c0" stroke-width="3"></rect><path d="M90 126 L102 138 L128 108" stroke="#6f95b9" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>`,
    temperature: `<circle cx="110" cy="112" r="36" fill="#f0e1cf" stroke="#a38968" stroke-width="3"></circle><path d="M110 86 V126" stroke="#7d6548" stroke-width="6" stroke-linecap="round"></path><circle cx="110" cy="136" r="12" fill="#7d6548"></circle><circle cx="136" cy="94" r="8" fill="#f1b263"></circle><circle cx="84" cy="94" r="8" fill="#8db2df"></circle>`,
    emotion_positive: `<circle cx="110" cy="112" r="40" fill="#f2e2c4" stroke="#9e8665" stroke-width="3"></circle><circle cx="96" cy="104" r="5" fill="#6b5843"></circle><circle cx="124" cy="104" r="5" fill="#6b5843"></circle><path d="M92 126 C98 138,122 138,128 126" stroke="#6b5843" stroke-width="5" fill="none" stroke-linecap="round"></path><circle cx="142" cy="86" r="8" fill="#f4d795"></circle>`,
    emotion_negative: `<circle cx="110" cy="112" r="40" fill="#e3d5c2" stroke="#9a8467" stroke-width="3"></circle><circle cx="96" cy="104" r="5" fill="#6b5843"></circle><circle cx="124" cy="104" r="5" fill="#6b5843"></circle><path d="M94 134 C100 124,120 124,126 134" stroke="#6b5843" stroke-width="5" fill="none" stroke-linecap="round"></path>`,
    mind_social: `<circle cx="110" cy="114" r="36" fill="#e7ded0" stroke="#9a8771" stroke-width="3"></circle><path d="M92 120 C92 102,108 96,122 104 C134 110,134 128,122 134 C110 142,96 136,92 120 Z" fill="#d6c9b7"></path><circle cx="136" cy="90" r="7" fill="#c4b6a3"></circle>`,
  };

  return iconMap[key] || "";
}

function renderNounIcon(category) {
  const iconMap = {
    animals: `
      <ellipse cx="110" cy="122" rx="40" ry="34" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></ellipse>
      <circle cx="84" cy="96" r="13" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></circle>
      <circle cx="136" cy="96" r="13" fill="#ffd9bb" stroke="#b7815f" stroke-width="3"></circle>
      <circle cx="97" cy="118" r="4.5" fill="#5f4634"></circle>
      <circle cx="123" cy="118" r="4.5" fill="#5f4634"></circle>
      <ellipse cx="110" cy="134" rx="11" ry="8" fill="#f0b089"></ellipse>
      <path d="M100 144 C106 150, 114 150, 120 144" stroke="#8f5f42" stroke-width="3" fill="none" stroke-linecap="round"></path>
    `,
    people: `
      <circle cx="110" cy="84" r="21" fill="#f1c8ad" stroke="#ae7a5e" stroke-width="3"></circle>
      <path d="M94 80 C100 68, 120 68, 126 80" stroke="#8a6d57" stroke-width="5" fill="none" stroke-linecap="round"></path>
      <rect x="80" y="108" width="60" height="56" rx="16" fill="#86a9c9" stroke="#5f7f9f" stroke-width="3"></rect>
      <rect x="66" y="120" width="14" height="34" rx="7" fill="#86a9c9" stroke="#5f7f9f" stroke-width="3"></rect>
      <rect x="140" y="120" width="14" height="34" rx="7" fill="#86a9c9" stroke="#5f7f9f" stroke-width="3"></rect>
    `,
    places: `
      <polygon points="60,108 110,66 160,108" fill="#8eb07e" stroke="#5f7f56" stroke-width="3"></polygon>
      <rect x="68" y="106" width="84" height="58" rx="8" fill="#c2ddb9" stroke="#7b9c74" stroke-width="3"></rect>
      <rect x="100" y="128" width="20" height="36" rx="4" fill="#7e916f"></rect>
      <rect x="78" y="116" width="16" height="16" rx="3" fill="#eff6ea"></rect>
      <rect x="126" y="116" width="16" height="16" rx="3" fill="#eff6ea"></rect>
    `,
    learning: `
      <rect x="70" y="86" width="40" height="76" rx="7" fill="#9dbbda" stroke="#6889ab" stroke-width="3"></rect>
      <rect x="110" y="86" width="40" height="76" rx="7" fill="#88a9cc" stroke="#6889ab" stroke-width="3"></rect>
      <line x1="110" y1="86" x2="110" y2="162" stroke="#6788ac" stroke-width="3"></line>
      <line x1="80" y1="102" x2="100" y2="102" stroke="#e3effb" stroke-width="2"></line>
      <line x1="120" y1="102" x2="140" y2="102" stroke="#e3effb" stroke-width="2"></line>
      <line x1="80" y1="114" x2="98" y2="114" stroke="#e3effb" stroke-width="2"></line>
      <line x1="122" y1="114" x2="138" y2="114" stroke="#e3effb" stroke-width="2"></line>
    `,
    food: `
      <circle cx="110" cy="118" r="40" fill="#efb06d" stroke="#ba7c3a" stroke-width="3"></circle>
      <ellipse cx="124" cy="84" rx="12" ry="7" fill="#7f9f6e"></ellipse>
      <path d="M108 88 C108 78, 112 72, 118 68" stroke="#5f7d53" stroke-width="4" fill="none" stroke-linecap="round"></path>
      <circle cx="96" cy="104" r="6" fill="#f6c995"></circle>
      <ellipse cx="123" cy="132" rx="12" ry="9" fill="#f2bf83" opacity="0.8"></ellipse>
    `,
    objects: `
      <rect x="70" y="84" width="80" height="76" rx="16" fill="#c6dac0" stroke="#7c9a76" stroke-width="3"></rect>
      <rect x="84" y="98" width="52" height="16" rx="8" fill="#9ab596"></rect>
      <circle cx="110" cy="132" r="20" fill="#9ab596"></circle>
      <circle cx="110" cy="132" r="8" fill="#cfe2ca"></circle>
    `,
  };

  return iconMap[category] || iconMap.objects;
}

function renderVerbIcon(category) {
  const iconMap = {
    motion: `
      <circle cx="112" cy="84" r="11" fill="#6f8fb8"></circle>
      <line x1="112" y1="96" x2="112" y2="132" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line>
      <line x1="112" y1="108" x2="88" y2="118" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line>
      <line x1="112" y1="108" x2="136" y2="100" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line>
      <line x1="112" y1="132" x2="90" y2="156" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line>
      <line x1="112" y1="132" x2="138" y2="146" stroke="#6f8fb8" stroke-width="6" stroke-linecap="round"></line>
      <path d="M68 118 H84 M72 128 H86 M66 108 H80" stroke="#8fa8c6" stroke-width="3" stroke-linecap="round"></path>
    `,
    social: `
      <circle cx="90" cy="102" r="16" fill="#8eaac9" stroke="#607d9f" stroke-width="3"></circle>
      <circle cx="130" cy="102" r="16" fill="#7f9bbc" stroke="#607d9f" stroke-width="3"></circle>
      <path d="M84 122 C94 134, 106 134, 116 122" stroke="#6b86a5" stroke-width="7" fill="none" stroke-linecap="round"></path>
      <path d="M104 122 C114 134, 126 134, 136 122" stroke="#6b86a5" stroke-width="7" fill="none" stroke-linecap="round"></path>
      <circle cx="110" cy="132" r="8" fill="#d8e6f5"></circle>
    `,
    learning: `
      <rect x="72" y="90" width="76" height="58" rx="10" fill="#8fb2d6" stroke="#6486aa" stroke-width="3"></rect>
      <polygon points="148,108 168,94 168,144 148,130" fill="#6f8fb8" stroke="#58769b" stroke-width="3"></polygon>
      <line x1="84" y1="106" x2="134" y2="106" stroke="#d9e8f7" stroke-width="4"></line>
      <line x1="84" y1="118" x2="124" y2="118" stroke="#d9e8f7" stroke-width="4"></line>
      <line x1="84" y1="130" x2="118" y2="130" stroke="#d9e8f7" stroke-width="4"></line>
    `,
    routine: `
      <rect x="68" y="90" width="84" height="64" rx="12" fill="#9bb8d8" stroke="#6f8eb0" stroke-width="3"></rect>
      <path d="M90 120 H132" stroke="#edf4fb" stroke-width="7" stroke-linecap="round"></path>
      <path d="M120 108 L136 120 L120 132" stroke="#edf4fb" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"></path>
      <circle cx="84" cy="120" r="5" fill="#edf4fb"></circle>
    `,
  };

  return iconMap[category] || iconMap.routine;
}

function renderAdjectiveIcon(category) {
  const iconMap = {
    color: `
      <circle cx="90" cy="110" r="24" fill="#e58f8f" stroke="#a76565" stroke-width="3"></circle>
      <circle cx="130" cy="110" r="24" fill="#8caee0" stroke="#5f7ea8" stroke-width="3"></circle>
      <circle cx="110" cy="132" r="24" fill="#d7bb8f" stroke="#9f845f" stroke-width="3"></circle>
    `,
    size: `
      <circle cx="86" cy="126" r="20" fill="#d3c1a3" stroke="#9f8b6b" stroke-width="3"></circle>
      <circle cx="132" cy="106" r="34" fill="#bfa17a" stroke="#8f7350" stroke-width="3"></circle>
    `,
    feeling: `
      <circle cx="110" cy="112" r="42" fill="#e6d6bb" stroke="#9b8364" stroke-width="3"></circle>
      <circle cx="94" cy="104" r="5" fill="#6b5843"></circle>
      <circle cx="126" cy="104" r="5" fill="#6b5843"></circle>
      <path d="M90 128 C98 140, 122 140, 130 128" stroke="#6b5843" stroke-width="5" fill="none" stroke-linecap="round"></path>
      <ellipse cx="76" cy="98" rx="6" ry="4" fill="#f4e9d8"></ellipse>
    `,
    quality: `
      <rect x="74" y="82" width="72" height="72" rx="14" fill="#d8c6ad" stroke="#8f7455" stroke-width="3"></rect>
      <path d="M90 118 H130" stroke="#7f6a4d" stroke-width="6" stroke-linecap="round"></path>
      <circle cx="90" cy="118" r="6" fill="#7f6a4d"></circle>
      <circle cx="130" cy="118" r="6" fill="#7f6a4d"></circle>
      <path d="M100 96 H120" stroke="#f4ece0" stroke-width="4" stroke-linecap="round"></path>
    `,
  };

  return iconMap[category] || iconMap.quality;
}

function renderIconByStyle(style, category) {
  if (style === "noun") return renderNounIcon(category);
  if (style === "verb") return renderVerbIcon(category);
  if (style === "adjective") return renderAdjectiveIcon(category);
  return renderNounIcon("objects");
}

function renderWordVisual(item) {
  const key = item.word.toLowerCase();
  if (customVisuals[key]) {
    return customVisuals[key];
  }

  const style = item.image?.style || item.partOfSpeech || "noun";
  const category = item.image?.category || (style === "noun" ? "objects" : style === "verb" ? "routine" : "quality");
  const palette = {
    noun: { top: "#e6f0e2", bottom: "#ceddc7", badge: "#4f7a57" },
    verb: { top: "#e6edf5", bottom: "#cbd9ea", badge: "#476b95" },
    adjective: { top: "#f4ece2", bottom: "#e5d6c1", badge: "#8f6d43" },
  }[style] || { top: "#e6f0e2", bottom: "#ceddc7", badge: "#4f7a57" };
  const badgeLabels = { noun: "N", verb: "V", adjective: "A" };
  const nounDetailed = style === "noun" ? renderNounDetailedIcon(key) : "";
  const verbDetailed = style === "verb" ? renderVerbDetailedIcon(key) : "";
  const adjectiveDetailed = style === "adjective" ? renderAdjectiveDetailedIcon(key) : "";
  const fallbackIcon = `<circle cx="110" cy="116" r="26" fill="#9ab596"></circle>`;
  const iconMarkup = (nounDetailed || verbDetailed || adjectiveDetailed || renderIconByStyle(style, category) || fallbackIcon).trim();

  const label = escapeHtml(item.label || item.word);
  const visualAlt = escapeHtml(item.image?.alt || `${label} illustration`);
  const hash = hashWord(key);
  const accent = buildWordAccent(style, key);
  const idBase = `${style}-${key}-${svgRenderCounter += 1}`.replace(/[^a-z0-9-]/gi, "").toLowerCase();
  const ornamentMarkup = renderAmbientOrnaments(hash, accent);
  return `
    <svg viewBox="0 0 220 220" role="img" aria-label="${visualAlt}" style="shape-rendering: geometricPrecision;">
      <defs>
        <linearGradient id="bg-${idBase}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${palette.top}"></stop>
          <stop offset="58%" stop-color="${accent.primary}"></stop>
          <stop offset="100%" stop-color="${palette.bottom}"></stop>
        </linearGradient>
        <radialGradient id="gloss-${idBase}" cx="30%" cy="20%" r="70%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.45)"></stop>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"></stop>
        </radialGradient>
        <linearGradient id="rim-${idBase}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.65)"></stop>
          <stop offset="100%" stop-color="rgba(255,255,255,0.12)"></stop>
        </linearGradient>
        <filter id="card-shadow-${idBase}" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="rgba(46,65,46,0.24)"></feDropShadow>
        </filter>
      </defs>
      <ellipse cx="110" cy="184" rx="56" ry="14" fill="#c7d1c2"></ellipse>
      <rect x="40" y="34" width="140" height="140" rx="28" fill="url(#bg-${idBase})" stroke="#adbeaa" stroke-width="2.5" filter="url(#card-shadow-${idBase})"></rect>
      <rect x="52" y="46" width="116" height="116" rx="22" fill="none" stroke="url(#rim-${idBase})" stroke-width="2"></rect>
      <rect x="40" y="34" width="140" height="140" rx="28" fill="url(#gloss-${idBase})"></rect>
      <rect x="58" y="52" width="104" height="104" rx="20" fill="rgba(255,255,255,0.12)"></rect>
      ${ornamentMarkup}
      ${iconMarkup}
      <circle cx="155" cy="60" r="16" fill="${palette.badge}"></circle>
      <text x="155" y="66" text-anchor="middle" font-size="13" font-family="Trebuchet MS, sans-serif" font-weight="700" fill="#ffffff">
        ${badgeLabels[style] || "N"}
      </text>
    </svg>
  `;
}

function renderVocabularyDots() {
  const vocabularyItems = getVocabularyItems();
  dotRow.innerHTML = "";

  vocabularyItems.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = index === state.vocabulary.index ? "dot active" : "dot";
    dot.setAttribute("aria-hidden", "true");
    dotRow.appendChild(dot);
  });
}

function renderVocabulary() {
  const vocabularyItems = getVocabularyItems();
  if (state.vocabulary.index >= vocabularyItems.length) {
    state.vocabulary.index = 0;
  }

  const current = vocabularyItems[state.vocabulary.index];
  progressLabel.textContent = `Age ${state.selectedAge.vocabulary} - Word ${state.vocabulary.index + 1} of ${vocabularyItems.length}`;
  wordCard.innerHTML = renderWordVisual(current);
  wordLabel.textContent = current.label || current.word;
  reinforcementLabel.textContent = current.sentence || `This is ${current.word}.`;
  reinforcementLabel.hidden = !state.settings.vocabulary.showSentence;
  vocabularyFeedback.textContent = "";

  prevButton.disabled = state.vocabulary.index === 0;
  nextButton.textContent = state.vocabulary.index === vocabularyItems.length - 1 ? "Start Again" : "Next";

  renderVocabularyDots();
}

function speakVocabularyWord() {
  const vocabularyItems = getVocabularyItems();
  const current = vocabularyItems[state.vocabulary.index];

  if (!state.settings.vocabulary.audio) {
    vocabularyFeedback.textContent = "Audio is off in Vocabulary settings.";
    return;
  }

  vocabularyFeedback.textContent = `Great. ${current.label || current.word}.`;
  const didSpeak = speakText(current.speakText || current.word);
  if (!didSpeak) {
    vocabularyFeedback.textContent = `${current.label || current.word}. Audio is not available on this device.`;
  }
}

function goVocabularyNext() {
  const vocabularyItems = getVocabularyItems();
  if (state.vocabulary.index < vocabularyItems.length - 1) {
    state.vocabulary.index += 1;
  } else {
    state.vocabulary.index = 0;
  }
  renderVocabulary();
}

function goVocabularyPrevious() {
  if (state.vocabulary.index > 0) {
    state.vocabulary.index -= 1;
    renderVocabulary();
  }
}

function shuffledIndexes(length) {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let i = indexes.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = indexes[i];
    indexes[i] = indexes[randomIndex];
    indexes[randomIndex] = temp;
  }
  return indexes;
}

function getMatchingTargetIndex(matchingItems) {
  if (state.settings.matching.shuffleChoices) {
    return Math.floor(Math.random() * matchingItems.length);
  }
  return (state.matching.round - 1) % matchingItems.length;
}

function renderMatchingChoices(matchingItems) {
  const choiceOrder = state.settings.matching.shuffleChoices
    ? shuffledIndexes(matchingItems.length)
    : Array.from({ length: matchingItems.length }, (_, index) => index);

  const selectedOrder = choiceOrder.slice(0, 3);
  if (!selectedOrder.includes(state.matching.targetIndex)) {
    selectedOrder[0] = state.matching.targetIndex;
  }

  matchingChoices.innerHTML = "";

  selectedOrder.forEach((itemIndex) => {
    const item = matchingItems[itemIndex];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    button.dataset.itemIndex = String(itemIndex);
    button.innerHTML = `${renderWordVisual(item)}<span class="choice-label">${escapeHtml(item.label || item.word)}</span>`;
    matchingChoices.appendChild(button);
  });
}

function speakMatchingPrompt() {
  if (!state.settings.matching.audio) {
    matchingFeedback.textContent = "Audio is off in Matching settings.";
    return;
  }

  const matchingItems = getMatchingItems();
  const target = matchingItems[state.matching.targetIndex];
  const didSpeak = speakText(target.speakText || target.word);
  if (!didSpeak) {
    matchingFeedback.textContent = `${target.label || target.word}. Audio is not available on this device.`;
  }
}

function renderMatchingRound() {
  const matchingItems = getMatchingItems();
  state.matching.isRoundComplete = false;
  state.matching.targetIndex = getMatchingTargetIndex(matchingItems);

  const target = matchingItems[state.matching.targetIndex];
  matchingProgress.textContent = `Age ${state.selectedAge.matching} - Round ${state.matching.round}`;
  matchingPrompt.textContent = `Find: ${target.label || target.word}`;
  matchingFeedback.textContent = "";
  matchingNextButton.disabled = true;

  renderMatchingChoices(matchingItems);

  if (state.settings.matching.autoReadPrompt) {
    speakMatchingPrompt();
  }
}

function markChoiceStates(correctItemIndex, selectedButton) {
  const allChoices = matchingChoices.querySelectorAll(".choice-card");

  allChoices.forEach((button) => {
    const buttonItemIndex = Number(button.dataset.itemIndex);

    if (buttonItemIndex === correctItemIndex) {
      button.classList.add("correct");
    }

    if (button !== selectedButton && buttonItemIndex !== correctItemIndex) {
      button.classList.add("inactive");
    }
  });
}

function onMatchingChoiceClick(event) {
  const choiceButton = event.target.closest("button.choice-card");
  if (!choiceButton || state.matching.isRoundComplete) {
    return;
  }

  const matchingItems = getMatchingItems();
  const selectedIndex = Number(choiceButton.dataset.itemIndex);
  const target = matchingItems[state.matching.targetIndex];

  if (selectedIndex === state.matching.targetIndex) {
    state.matching.isRoundComplete = true;
    matchingFeedback.textContent = `Nice work. This is ${target.label || target.word}.`;
    markChoiceStates(state.matching.targetIndex, choiceButton);
    matchingNextButton.disabled = false;

    if (state.settings.matching.audio) {
      speakText(target.speakText || target.word);
    }

    return;
  }

  matchingFeedback.textContent = "Try again.";
  choiceButton.classList.add("inactive");
  choiceButton.disabled = true;
}

function goToNextMatchingRound() {
  state.matching.round += 1;
  renderMatchingRound();
}

function openModeScreen() {
  showPanel(modeScreen);
}

function openVocabularyMode() {
  state.vocabulary.index = 0;
  showPanel(vocabularyScreen);
  renderVocabulary();
}

function openMatchingMode() {
  showPanel(matchingScreen);
  state.matching.round = 1;
  renderMatchingRound();
}

function validateHighClarityCoverage() {
  if (!wordBank || !wordBank.ageSets) {
    return;
  }

  const uniqueWords = new Set();
  Object.values(wordBank.ageSets).forEach((ageSet) => {
    ageSet.vocabulary.forEach((entry) => uniqueWords.add(entry.word));
  });

  const missing = [];
  uniqueWords.forEach((word) => {
    const item = {
      word,
      partOfSpeech: nounTemplateByWord[word] ? "noun" : verbTemplateByWord[word] ? "verb" : adjectiveTemplateByWord[word] ? "adjective" : "",
      image: {},
    };
    const hasTemplate = !!customVisuals[word] || !!nounTemplateByWord[word] || !!verbTemplateByWord[word] || !!adjectiveTemplateByWord[word];
    if (!hasTemplate) {
      missing.push(item.word);
    }
  });

  if (missing.length > 0) {
    console.warn("High clarity pack coverage missing words:", missing);
  } else {
    console.info("High clarity pack coverage verified for all words.");
  }
}

continueButton.addEventListener("click", openModeScreen);
startVocabularyButton.addEventListener("click", openVocabularyMode);
startMatchingButton.addEventListener("click", openMatchingMode);
backToModesVocabularyButton.addEventListener("click", openModeScreen);
backToModesMatchingButton.addEventListener("click", openModeScreen);

listenButton.addEventListener("click", speakVocabularyWord);
nextButton.addEventListener("click", goVocabularyNext);
prevButton.addEventListener("click", goVocabularyPrevious);
wordCard.addEventListener("click", speakVocabularyWord);
wordCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    speakVocabularyWord();
  }
});

matchingHearPromptButton.addEventListener("click", speakMatchingPrompt);
matchingNextButton.addEventListener("click", goToNextMatchingRound);
matchingChoices.addEventListener("click", onMatchingChoiceClick);

[
  settingVocabAge,
  settingVocabAudio,
  settingVocabSentence,
  settingMatchingAge,
  settingMatchingAudio,
  settingMatchingShuffle,
  settingMatchingAutoRead,
].forEach((control) => {
  control.addEventListener("change", () => {
    syncSettingsFromControls();

    if (!vocabularyScreen.hidden) {
      state.vocabulary.index = 0;
      renderVocabulary();
    }

    if (!matchingScreen.hidden) {
      state.matching.round = 1;
      renderMatchingRound();
    }
  });
});

syncSettingsFromControls();
validateHighClarityCoverage();
