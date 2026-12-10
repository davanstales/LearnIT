const lessons = {
  spanish: {
    name: "Spanish",
    flag: "🇪🇸",
    title: "A morning in Madrid",
    unit: "UNIT 02",
    chapter: "THE LITTLE THINGS",
    sentences: [
      {
        words: [
          { answer: "Quiero", choices: ["Quiero", "Tengo", "Veo"], hint: "It means “I want”." },
          { answer: "un", choices: ["un", "una", "el"], hint: "Use this masculine word for “a”." },
          { answer: "café,", choices: ["café,", "té,", "jugo,"], hint: "A little morning pick-me-up." },
          { answer: "por", choices: ["por", "para", "con"], hint: "The first half of a polite phrase." },
          { answer: "favor.", choices: ["favor.", "gracias.", "aquí."], hint: "Together with “por,” this means “please”." },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "La", choices: ["La", "El", "Un"], hint: "A feminine word for “the”." },
          { answer: "plaza", choices: ["plaza", "calle", "casa"], hint: "A town square where people gather." },
          { answer: "está", choices: ["está", "tiene", "hace"], hint: "The “is” used for a location." },
          { answer: "muy", choices: ["muy", "más", "bien"], hint: "This word means “very”." },
          { answer: "cerca.", choices: ["cerca.", "lejos.", "bonita."], hint: "The opposite of far away." },
        ],
        translation: "The square is very close.",
      },
    ],
  },
  french: {
    name: "French",
    flag: "🇫🇷",
    title: "A morning in Paris",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    sentences: [
      {
        words: [
          { answer: "Je", choices: ["Je", "Tu", "Il"], hint: "This means “I” in French." },
          { answer: "voudrais", choices: ["voudrais", "parle", "suis"], hint: "A polite way to say “would like”." },
          { answer: "un", choices: ["un", "une", "le"], hint: "The masculine word for “a”." },
          { answer: "café,", choices: ["café,", "thé,", "jus,"], hint: "A little morning pick-me-up." },
          { answer: "s'il", choices: ["s'il", "oui", "très"], hint: "The first part of the French word for “please”." },
          { answer: "vous", choices: ["vous", "merci", "plaît."], hint: "The last part of “s'il vous plaît”." },
          { answer: "plaît.", choices: ["plaît.", "merci.", "bonjour."], hint: "Together, these three words mean “please”." },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "La", choices: ["La", "Le", "Un"], hint: "A feminine word for “the”." },
          { answer: "place", choices: ["place", "rue", "maison"], hint: "A town square where people gather." },
          { answer: "est", choices: ["est", "a", "fait"], hint: "The “is” used for a description." },
          { answer: "tout", choices: ["tout", "très", "plus"], hint: "Here, it means “quite” or “really”." },
          { answer: "près.", choices: ["près.", "loin.", "jolie."], hint: "The opposite of far away." },
        ],
        translation: "The square is very close.",
      },
    ],
  },
  german: {
    name: "German",
    flag: "🇩🇪",
    title: "A morning in Berlin",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    sentences: [
      {
        words: [
          { answer: "Ich", choices: ["Ich", "Du", "Wir"], hint: "This means “I” in German." },
          { answer: "möchte", choices: ["möchte", "habe", "sehe"], hint: "A polite way to say “would like”." },
          { answer: "einen", choices: ["einen", "eine", "der"], hint: "Use this for “a” before a masculine word." },
          { answer: "Kaffee,", choices: ["Kaffee,", "Tee,", "Saft,"], hint: "A little morning pick-me-up." },
          { answer: "bitte.", choices: ["bitte.", "danke.", "hallo."], hint: "This means “please”." },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "Der", choices: ["Der", "Die", "Das"], hint: "The masculine word for “the”." },
          { answer: "Park", choices: ["Park", "Weg", "Laden"], hint: "A green place to play outside." },
          { answer: "ist", choices: ["ist", "hat", "macht"], hint: "This means “is”." },
          { answer: "ganz", choices: ["ganz", "mehr", "auch"], hint: "This means “quite” or “really”." },
          { answer: "nah.", choices: ["nah.", "weit.", "schön."], hint: "The opposite of far away." },
        ],
        translation: "The park is very close.",
      },
    ],
  },
  italian: {
    name: "Italian",
    flag: "🇮🇹",
    title: "A morning in Rome",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    sentences: [
      {
        words: [
          { answer: "Vorrei", choices: ["Vorrei", "Sono", "Vedo"], hint: "A polite way to say “I would like”." },
          { answer: "un", choices: ["un", "una", "il"], hint: "The masculine word for “a”." },
          { answer: "caffè,", choices: ["caffè,", "tè,", "succo,"], hint: "A little morning pick-me-up." },
          { answer: "per", choices: ["per", "con", "da"], hint: "The first part of a polite phrase." },
          { answer: "favore.", choices: ["favore.", "grazie.", "ciao."], hint: "Together with “per,” this means “please”." },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "La", choices: ["La", "Il", "Un"], hint: "A feminine word for “the”." },
          { answer: "piazza", choices: ["piazza", "strada", "casa"], hint: "A town square where people gather." },
          { answer: "è", choices: ["è", "ha", "fa"], hint: "This means “is”." },
          { answer: "molto", choices: ["molto", "poco", "più"], hint: "This word means “very”." },
          { answer: "vicina.", choices: ["vicina.", "lontana.", "bella."], hint: "The opposite of far away." },
        ],
        translation: "The square is very close.",
      },
    ],
  },
  portuguese: {
    name: "Portuguese",
    flag: "🇧🇷",
    title: "A morning in Lisbon",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    sentences: [
      {
        words: [
          { answer: "Eu", choices: ["Eu", "Tu", "Ele"], hint: "This means “I” in Portuguese." },
          { answer: "quero", choices: ["quero", "tenho", "vejo"], hint: "This means “want”." },
          { answer: "um", choices: ["um", "uma", "o"], hint: "The masculine word for “a”." },
          { answer: "café,", choices: ["café,", "chá,", "suco,"], hint: "A little morning pick-me-up." },
          { answer: "por", choices: ["por", "para", "com"], hint: "The first part of a polite phrase." },
          { answer: "favor.", choices: ["favor.", "obrigado.", "olá."], hint: "Together with “por,” this means “please”." },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "A", choices: ["A", "O", "Um"], hint: "A feminine word for “the”." },
          { answer: "praça", choices: ["praça", "rua", "casa"], hint: "A town square where people gather." },
          { answer: "fica", choices: ["fica", "tem", "faz"], hint: "This means “is located”." },
          { answer: "bem", choices: ["bem", "mais", "pouco"], hint: "Here, this means “quite” or “very”." },
          { answer: "perto.", choices: ["perto.", "longe.", "bonita."], hint: "The opposite of far away." },
        ],
        translation: "The square is very close.",
      },
    ],
  },
  japanese: {
    name: "Japanese",
    flag: "🇯🇵",
    title: "A morning in Tokyo",
    unit: "UNIT 01",
    chapter: "FIRST IMPRESSIONS",
    sentences: [
      {
        words: [
          { answer: "コーヒー", choices: ["コーヒー", "おちゃ", "みず"], hint: "This means “coffee”." },
          { answer: "を", choices: ["を", "は", "に"], hint: "This particle marks what you would like." },
          { answer: "ください。", choices: ["ください。", "です。", "ありがとう。"], hint: "A polite way to say “please give me”." },
        ],
        translation: "A coffee, please.",
      },
      {
        words: [
          { answer: "えき", choices: ["えき", "みせ", "いえ"], hint: "This means “station”." },
          { answer: "は", choices: ["は", "を", "に"], hint: "This particle marks the topic." },
          { answer: "どこ", choices: ["どこ", "いつ", "だれ"], hint: "This means “where”." },
          { answer: "ですか？", choices: ["ですか？", "ですね。", "でした。"], hint: "A polite way to make this a question." },
        ],
        translation: "Where is the station?",
      },
    ],
  },
  korean: {
    name: "Korean",
    flag: "🇰🇷",
    title: "A morning in Seoul",
    unit: "UNIT 01",
    chapter: "FIRST IMPRESSIONS",
    sentences: [
      {
        words: [
          { answer: "커피를", choices: ["커피를", "물을", "차를"], hint: "This means “coffee” with the object marker." },
          { answer: "주세요.", choices: ["주세요.", "있어요.", "가세요."], hint: "A polite way to say “please give me”." },
        ],
        translation: "A coffee, please.",
      },
      {
        words: [
          { answer: "화장실이", choices: ["화장실이", "학교가", "가게가"], hint: "This means “restroom” with a subject marker." },
          { answer: "어디예요?", choices: ["어디예요?", "뭐예요?", "누구예요?"], hint: "This means “where is it?”" },
        ],
        translation: "Where is the restroom?",
      },
    ],
  },
  mandarin: {
    name: "Mandarin Chinese",
    flag: "🇨🇳",
    title: "A morning in Beijing",
    unit: "UNIT 01",
    chapter: "FIRST IMPRESSIONS",
    sentences: [
      {
        words: [
          { answer: "我", choices: ["我", "你", "他"], hint: "This means “I” in Mandarin." },
          { answer: "想要", choices: ["想要", "喜欢", "看到"], hint: "This means “would like”." },
          { answer: "一杯", choices: ["一杯", "一个", "一些"], hint: "This means “one cup of”." },
          { answer: "咖啡。", choices: ["咖啡。", "茶。", "水。"], hint: "A little morning pick-me-up." },
        ],
        translation: "I would like a cup of coffee.",
      },
      {
        words: [
          { answer: "火车站", choices: ["火车站", "餐厅", "学校"], hint: "This means “train station”." },
          { answer: "在", choices: ["在", "有", "是"], hint: "This word means “at” or “located at”." },
          { answer: "哪里？", choices: ["哪里？", "什么？", "谁？"], hint: "This means “where?”" },
        ],
        translation: "Where is the train station?",
      },
    ],
  },
};

const languageTrigger = document.querySelector("#language-trigger");
const languageMenu = document.querySelector("#language-menu");
const languageFlag = document.querySelector("#language-flag");
const languageCurrentName = document.querySelector("#language-current-name");
const languageOptions = document.querySelectorAll(".language-option");
const breadcrumbLanguage = document.querySelector("#breadcrumb-language");
const lessonTitle = document.querySelector("#lesson-title");
const unitLabel = document.querySelector("#unit-label");
const exerciseCounter = document.querySelector("#exercise-counter");
const exerciseStep = document.querySelector("#exercise-step");
const sentenceTrack = document.querySelector("#sentence-track");
const answerChoices = document.querySelector("#answer-choices");
const translation = document.querySelector("#translation");
const wordProgress = document.querySelector("#word-progress");
const feedback = document.querySelector("#feedback");
const hintButton = document.querySelector("#hint-button");
const hintBox = document.querySelector("#hint-box");
const instruction = document.querySelector("#instruction");
const unitProgressLabel = document.querySelector("#unit-progress-label");
const unitProgressBar = document.querySelector("#unit-progress-bar");
const skipButton = document.querySelector("#skip-button");
const profileButton = document.querySelector(".profile-button");
const accountDialog = document.querySelector("#account-dialog");
const accountForm = document.querySelector("#account-form");
const accountTitle = document.querySelector("#account-title");
const accountIntro = document.querySelector("#account-intro");
const nameField = document.querySelector("#name-field");
const emailField = document.querySelector("#email-field");
const passwordField = document.querySelector("#password-field");
const accountName = document.querySelector("#account-name");
const accountEmail = document.querySelector("#account-email");
const accountPassword = document.querySelector("#account-password");
const accountSubmit = document.querySelector("#account-submit");
const accountSwitch = document.querySelector("#account-switch");
const accountSignOut = document.querySelector("#account-signout");
const accountStatus = document.querySelector("#account-status");
const sparkleLayer = document.querySelector(".sparkle-layer");

let languageKey = "spanish";
let sentenceIndex = 0;
let wordIndex = 0;
let correctAnswers = 0;
let completedSentences = 0;
let locked = false;
let toastTimer;
let themeTimer;
let accountMode = "signin";
let savedProfile = null;
let sparkleIndex = 0;

function currentLanguage() {
  return lessons[languageKey];
}

function currentSentence() {
  return currentLanguage().sentences[sentenceIndex];
}

function renderLesson() {
  const language = currentLanguage();
  const sentence = currentSentence();
  const sentenceComplete = wordIndex >= sentence.words.length;

  languageFlag.textContent = language.flag;
  languageCurrentName.textContent = language.name;
  languageTrigger.setAttribute("aria-label", `Choose a language. Current language: ${language.name}`);
  languageOptions.forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.language === languageKey));
  });
  breadcrumbLanguage.textContent = language.name;
  lessonTitle.textContent = language.title;
  unitLabel.innerHTML = `${language.unit} <span>·</span> ${language.chapter}`;
  exerciseCounter.textContent = `${sentenceIndex + 1} / ${language.sentences.length}`;
  exerciseStep.textContent = String(sentenceIndex + 1).padStart(2, "0");
  translation.textContent = sentence.translation;
  wordProgress.textContent = sentenceComplete
    ? "SENTENCE COMPLETE"
    : `WORD ${wordIndex + 1} OF ${sentence.words.length}`;

  sentenceTrack.replaceChildren();
  sentence.words.forEach((item, index) => {
    const step = document.createElement("div");
    const isDone = index < wordIndex;
    const isActive = index === wordIndex && !sentenceComplete;
    step.className = `track-step${isDone ? " done" : ""}${isActive ? " active" : ""}`;
    const dot = document.createElement("span");
    dot.className = "track-dot";
    dot.textContent = isDone ? "✓" : isActive ? "?" : String(index + 1);
    const word = document.createElement("span");
    word.className = "track-word";
    word.textContent = isDone ? item.answer : isActive ? "your turn" : "···";
    step.append(dot, word);
    sentenceTrack.append(step);
  });

  hintBox.hidden = true;
  hintButton.disabled = sentenceComplete;
  instruction.textContent = sentenceComplete
    ? "Amazing job! Ready for the next little adventure?"
    : "Tap the next word to move along the path!";
  instruction.classList.toggle("success", sentenceComplete);

  if (sentenceComplete) {
    showSentenceComplete();
    return;
  }

  feedback.className = "feedback";
  feedback.textContent = "";
  answerChoices.replaceChildren();
  sentence.words[wordIndex].choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => chooseWord(choice, button));
    answerChoices.append(button);
  });
  locked = false;
}

function chooseWord(choice, button) {
  if (locked) return;
  const expected = currentSentence().words[wordIndex].answer;
  if (choice !== expected) {
    button.classList.add("incorrect");
    button.disabled = true;
    feedback.className = "feedback";
    feedback.textContent = "Not quite — give it another try!";
    return;
  }

  locked = true;
  correctAnswers += 1;
  button.classList.add("correct");
  feedback.className = "feedback success";
  feedback.textContent = "You found it! The path opens up…";
  wordIndex += 1;
  window.setTimeout(renderLesson, 420);
}

function showSentenceComplete() {
  answerChoices.replaceChildren();
  feedback.className = "feedback complete";
  const message = document.createElement("span");
  message.textContent = "🌟 Amazing! You found your way.";
  const nextButton = document.createElement("button");
  nextButton.className = "continue-button";
  nextButton.type = "button";
  nextButton.textContent = sentenceIndex + 1 < currentLanguage().sentences.length
    ? "Next sentence →"
    : "Practice again →";
  nextButton.addEventListener("click", advanceLesson);
  feedback.append(message, nextButton);
}

function advanceLesson() {
  if (sentenceIndex + 1 < currentLanguage().sentences.length) {
    completedSentences += 1;
    sentenceIndex += 1;
    wordIndex = 0;
    renderLesson();
    return;
  }
  completedSentences += 1;
  sentenceIndex = 0;
  wordIndex = 0;
  renderLesson();
  showToast(`Wonderful work! You've practiced ${completedSentences} sentences and found ${correctAnswers} words.`);
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.append(toast);
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.remove(), 3500);
}

function setLanguageMenuOpen(open, focusSelected = false) {
  languageMenu.hidden = !open;
  languageTrigger.setAttribute("aria-expanded", String(open));
  if (open && focusSelected) {
    const selected = [...languageOptions].findIndex((option) => option.dataset.language === languageKey);
    languageOptions[selected]?.focus();
  }
}

function chooseLanguage(nextLanguage) {
  if (!Object.prototype.hasOwnProperty.call(lessons, nextLanguage)) return;
  setLanguageMenuOpen(false);
  if (nextLanguage === languageKey) {
    languageTrigger.focus();
    return;
  }

  languageKey = nextLanguage;
  sentenceIndex = 0;
  wordIndex = 0;
  locked = false;
  document.body.dataset.language = languageKey;
  document.body.classList.remove("theme-switching");
  void document.body.offsetWidth;
  document.body.classList.add("theme-switching");
  window.clearTimeout(themeTimer);
  themeTimer = window.setTimeout(() => {
    document.body.classList.remove("theme-switching");
  }, 700);
  renderLesson();
  languageTrigger.focus();
}

languageTrigger.addEventListener("click", () => {
  setLanguageMenuOpen(languageMenu.hidden, languageMenu.hidden);
});

languageTrigger.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  setLanguageMenuOpen(true, true);
});

languageOptions.forEach((option, index) => {
  option.addEventListener("click", () => chooseLanguage(option.dataset.language));
  option.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % languageOptions.length;
    else if (event.key === "ArrowUp") nextIndex = (index - 1 + languageOptions.length) % languageOptions.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = languageOptions.length - 1;
    else if (event.key === "Escape") {
      event.preventDefault();
      setLanguageMenuOpen(false);
      languageTrigger.focus();
      return;
    } else return;
    event.preventDefault();
    languageOptions[nextIndex].focus();
  });
});

hintButton.addEventListener("click", () => {
  const hint = currentSentence().words[wordIndex]?.hint;
  if (!hint) return;
  hintBox.textContent = hint;
  hintBox.hidden = false;
});

skipButton.addEventListener("click", () => {
  showToast("No rush, word explorer! Take a little break and come back when you're ready.");
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.view === "learn") {
      document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
      item.classList.add("active");
    } else if (item.dataset.view === "explore") {
      showToast("More language adventures are coming soon. Keep exploring!");
    } else if (item.dataset.view === "progress") {
      showToast(`So far, you've practiced ${correctAnswers} words across ${completedSentences} completed sentences.`);
    }
  });
});

document.querySelector("#map-button").addEventListener("click", () => {
  showToast("You're on Unit 02. Complete today's lesson to open your next stop!");
});

document.querySelector(".notification-button").addEventListener("click", () => {
  showToast("You're all caught up. Your next little adventure is right here!");
});

document.addEventListener("click", (event) => {
  if (!event.target.closest("#language-picker")) setLanguageMenuOpen(false);
  const control = event.target.closest("button, a, select, input");
  if (!control || control.disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const sparkle = document.createElement("span");
  sparkle.className = "click-sparkle";
  sparkle.textContent = ["✦", "✧", "★", "•"][sparkleIndex % 4];
  sparkleIndex += 1;
  const bounds = control.getBoundingClientRect();
  sparkle.style.left = `${event.clientX || bounds.left + bounds.width / 2}px`;
  sparkle.style.top = `${event.clientY || bounds.top + bounds.height / 2}px`;
  sparkleLayer.append(sparkle);
  window.setTimeout(() => sparkle.remove(), 700);
});

function updateProfileButton() {
  const name = savedProfile?.name || "Little explorer";
  profileButton.querySelector(".avatar").textContent = savedProfile
    ? name.trim().charAt(0).toUpperCase()
    : "✦";
  profileButton.querySelector(".profile-copy strong").textContent = name;
  profileButton.querySelector(".profile-copy small").textContent = savedProfile
    ? "Learner profile saved"
    : "Sign in to save your profile";
  profileButton.setAttribute("aria-label", savedProfile
    ? `Your account, ${name}`
    : "Sign in to your account");
}

function showAccountDialog() {
  accountForm.reset();
  accountMode = "signin";
  accountStatus.textContent = "";
  nameField.hidden = true;
  nameField.querySelector("input").required = false;

  if (savedProfile) {
    accountTitle.textContent = "You're signed in!";
    accountIntro.textContent = `${savedProfile.email} · saved on this browser`;
    emailField.hidden = true;
    passwordField.hidden = true;
    accountSubmit.hidden = true;
    accountSwitch.hidden = true;
    accountSignOut.hidden = false;
  } else {
    accountTitle.textContent = "Welcome back, explorer!";
    accountIntro.textContent = "Sign in to keep your learner profile on this device.";
    emailField.hidden = false;
    passwordField.hidden = false;
    accountSubmit.hidden = false;
    accountSubmit.textContent = "Sign in";
    accountSwitch.hidden = false;
    accountSwitch.textContent = "New here? Create an account";
    accountSignOut.hidden = true;
  }
  accountDialog.showModal();
}

function saveProfile(profile) {
  try {
    window.localStorage.setItem("lingua-profile", JSON.stringify(profile));
    return true;
  } catch (error) {
    console.error("Could not save the local learner profile.", error);
    return false;
  }
}

profileButton.addEventListener("click", showAccountDialog);
document.querySelector(".account-icon").addEventListener("click", showAccountDialog);

document.querySelector(".dialog-close").addEventListener("click", () => {
  accountDialog.close();
});

accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});

accountSwitch.addEventListener("click", () => {
  accountMode = accountMode === "signin" ? "create" : "signin";
  const isCreating = accountMode === "create";
  accountTitle.textContent = isCreating ? "Let's make your account!" : "Welcome back, explorer!";
  accountIntro.textContent = isCreating
    ? "Choose a name for your learner profile."
    : "Sign in to keep your learner profile on this device.";
  nameField.hidden = !isCreating;
  accountName.required = isCreating;
  accountPassword.autocomplete = isCreating ? "new-password" : "current-password";
  accountSubmit.textContent = isCreating ? "Create my account" : "Sign in";
  accountSwitch.textContent = isCreating
    ? "Already have an account? Sign in"
    : "New here? Create an account";
});

accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = accountEmail.value.trim();
  const name = accountMode === "create"
    ? accountName.value.trim()
    : email.split("@")[0].replace(/[._-]+/g, " ");
  savedProfile = { name: name || "Little explorer", email };
  const saved = saveProfile(savedProfile);
  accountDialog.close();
  updateProfileButton();
  showToast(saved
    ? `Welcome, ${savedProfile.name}! Your learner profile is saved on this browser.`
    : "Welcome! Your profile is active for this visit, but this browser could not save it.");
});

accountSignOut.addEventListener("click", () => {
  try {
    window.localStorage.removeItem("lingua-profile");
  } catch (error) {
    console.error("Could not remove the local learner profile.", error);
    showToast("Couldn't clear the saved profile from this browser.");
    return;
  }
  savedProfile = null;
  updateProfileButton();
  accountDialog.close();
  showToast("You have signed out of this browser.");
});

try {
  const profileJson = window.localStorage.getItem("lingua-profile");
  if (profileJson) {
    const profile = JSON.parse(profileJson);
    if (typeof profile.name === "string" && typeof profile.email === "string") {
      savedProfile = profile;
      updateProfileButton();
    }
  }
} catch (error) {
  console.error("Could not restore the local learner profile.", error);
  showToast("Your saved profile could not be opened in this browser.");
}

renderLesson();
