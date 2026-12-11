import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://zptntruztgbyvxuqjaxd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PJvo2SHyXdxgs8TYwuoQhg_hafVFlJ6";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

localStorage.removeItem("linguaRegisteredAccounts");

const lessons = {
  spanish: {
    name: "Spanish",
    flag: "🇪🇸",
    title: "A morning in Madrid",
    unit: "UNIT 02",
    chapter: "THE LITTLE THINGS",
    challengeTitles: ["Order a coffee", "Find the plaza", "Meet the park dog", "Talk about the weather", "Find the train station"],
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
      {
        words: [
          { answer: "El", choices: ["El", "La", "Un"], hint: "The masculine word for “the”." },
          { answer: "perro", choices: ["perro", "gato", "niño"], hint: "A friendly animal that barks." },
          { answer: "juega", choices: ["juega", "duerme", "come"], hint: "This means “plays”." },
          { answer: "en", choices: ["en", "con", "por"], hint: "This little word means “in” or “at”." },
          { answer: "el", choices: ["el", "la", "un"], hint: "Use the masculine word for “the”." },
          { answer: "parque.", choices: ["parque.", "café.", "tren."], hint: "A green place to play outside." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "Hoy", choices: ["Hoy", "Ayer", "Mañana"], hint: "This means “today”." },
          { answer: "hace", choices: ["hace", "tiene", "está"], hint: "Use this verb to talk about the weather." },
          { answer: "mucho", choices: ["mucho", "poco", "nunca"], hint: "This means “a lot” or “much”." },
          { answer: "sol.", choices: ["sol.", "lluvia.", "viento."], hint: "The bright star in the daytime sky." },
        ],
        translation: "It is very sunny today.",
      },
      {
        words: [
          { answer: "¿Dónde", choices: ["¿Dónde", "¿Cuándo", "¿Quién"], hint: "This question word means “where”." },
          { answer: "está", choices: ["está", "tiene", "hace"], hint: "Use this to ask where something is." },
          { answer: "la", choices: ["la", "el", "un"], hint: "The feminine word for “the”." },
          { answer: "estación", choices: ["estación", "plaza", "tienda"], hint: "A place where trains arrive and leave." },
          { answer: "de", choices: ["de", "con", "en"], hint: "This little word means “of” or “from”." },
          { answer: "tren?", choices: ["tren?", "parque?", "café?"], hint: "This vehicle travels on railway tracks." },
        ],
        translation: "Where is the train station?",
      },
    ],
  },
  french: {
    name: "French",
    flag: "🇫🇷",
    title: "A morning in Paris",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    challengeTitles: ["Order a coffee", "Find the town square", "Meet the park dog", "Talk about the weather", "Find the train station"],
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
      {
        words: [
          { answer: "Le", choices: ["Le", "La", "Un"], hint: "The masculine word for “the”." },
          { answer: "chien", choices: ["chien", "chat", "garçon"], hint: "A friendly animal that barks." },
          { answer: "joue", choices: ["joue", "dort", "mange"], hint: "This means “plays”." },
          { answer: "dans", choices: ["dans", "avec", "sur"], hint: "This means “in” or “inside”." },
          { answer: "le", choices: ["le", "la", "un"], hint: "Use the masculine word for “the”." },
          { answer: "parc.", choices: ["parc.", "café.", "train."], hint: "A green place to play outside." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "Aujourd'hui,", choices: ["Aujourd'hui,", "Hier,", "Demain,"], hint: "This means “today”." },
          { answer: "il", choices: ["il", "elle", "nous"], hint: "This means “it” in this weather phrase." },
          { answer: "fait", choices: ["fait", "a", "est"], hint: "Use this verb to talk about the weather." },
          { answer: "très", choices: ["très", "peu", "jamais"], hint: "This word means “very”." },
          { answer: "beau.", choices: ["beau.", "froid.", "pluvieux."], hint: "A nice, sunny day can be described this way." },
        ],
        translation: "The weather is very nice today.",
      },
      {
        words: [
          { answer: "Où", choices: ["Où", "Quand", "Qui"], hint: "This question word means “where”." },
          { answer: "se", choices: ["se", "me", "te"], hint: "This small word goes with “trouve”." },
          { answer: "trouve", choices: ["trouve", "parle", "mange"], hint: "Together with “se,” this asks where something is." },
          { answer: "la", choices: ["la", "le", "un"], hint: "The feminine word for “the”." },
          { answer: "gare,", choices: ["gare,", "place,", "école,"], hint: "A place where trains arrive and leave." },
          { answer: "s'il", choices: ["s'il", "oui", "très"], hint: "The first part of a polite phrase." },
          { answer: "vous", choices: ["vous", "merci", "bonjour"], hint: "The middle word in “s'il vous plaît”." },
          { answer: "plaît?", choices: ["plaît?", "non?", "salut?"], hint: "The last word in “s'il vous plaît”." },
        ],
        translation: "Where is the train station, please?",
      },
    ],
  },
  german: {
    name: "German",
    flag: "🇩🇪",
    title: "A morning in Berlin",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    challengeTitles: ["Order a coffee", "Find the park", "Meet the park dog", "Talk about the weather", "Find the train station"],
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
      {
        words: [
          { answer: "Der", choices: ["Der", "Die", "Ein"], hint: "The masculine word for “the”." },
          { answer: "Hund", choices: ["Hund", "Katze", "Vogel"], hint: "A friendly animal that barks." },
          { answer: "spielt", choices: ["spielt", "schläft", "isst"], hint: "This means “plays”." },
          { answer: "im", choices: ["im", "am", "mit"], hint: "A short way to say “in the”." },
          { answer: "Park.", choices: ["Park.", "Haus.", "Zug."], hint: "A green place to play outside." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "Heute", choices: ["Heute", "Gestern", "Morgen"], hint: "This means “today”." },
          { answer: "scheint", choices: ["scheint", "regnet", "schneit"], hint: "The sun does this in the sky." },
          { answer: "die", choices: ["die", "der", "das"], hint: "The feminine word for “the”." },
          { answer: "Sonne.", choices: ["Sonne.", "Wolke.", "Nacht."], hint: "The bright star in the daytime sky." },
        ],
        translation: "The sun is shining today.",
      },
      {
        words: [
          { answer: "Wo", choices: ["Wo", "Wann", "Wer"], hint: "This question word means “where”." },
          { answer: "ist", choices: ["ist", "hat", "macht"], hint: "This means “is”." },
          { answer: "der", choices: ["der", "die", "das"], hint: "The masculine word for “the”." },
          { answer: "Bahnhof,", choices: ["Bahnhof,", "Park,", "Laden,"], hint: "A place where trains arrive and leave." },
          { answer: "bitte?", choices: ["bitte?", "danke?", "hallo?"], hint: "This polite word means “please”." },
        ],
        translation: "Where is the train station, please?",
      },
    ],
  },
  italian: {
    name: "Italian",
    flag: "🇮🇹",
    title: "A morning in Rome",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    challengeTitles: ["Order a coffee", "Find the town square", "Meet the park dog", "Talk about the weather", "Find the train station"],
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
      {
        words: [
          { answer: "Il", choices: ["Il", "La", "Un"], hint: "The masculine word for “the”." },
          { answer: "cane", choices: ["cane", "gatto", "bimbo"], hint: "A friendly animal that barks." },
          { answer: "gioca", choices: ["gioca", "dorme", "mangia"], hint: "This means “plays”." },
          { answer: "nel", choices: ["nel", "con", "sul"], hint: "A short way to say “in the”." },
          { answer: "parco.", choices: ["parco.", "bar.", "treno."], hint: "A green place to play outside." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "Oggi", choices: ["Oggi", "Ieri", "Domani"], hint: "This means “today”." },
          { answer: "c'è", choices: ["c'è", "ha", "sono"], hint: "This phrase means “there is”." },
          { answer: "il", choices: ["il", "la", "un"], hint: "The masculine word for “the”." },
          { answer: "sole.", choices: ["sole.", "vento.", "mare."], hint: "The bright star in the daytime sky." },
        ],
        translation: "There is sunshine today.",
      },
      {
        words: [
          { answer: "Dov'è", choices: ["Dov'è", "Quando", "Chi"], hint: "This question means “where is”." },
          { answer: "la", choices: ["la", "il", "un"], hint: "The feminine word for “the”." },
          { answer: "stazione,", choices: ["stazione,", "piazza,", "scuola,"], hint: "A place where trains arrive and leave." },
          { answer: "per", choices: ["per", "con", "da"], hint: "The first part of a polite phrase." },
          { answer: "favore?", choices: ["favore?", "grazie?", "ciao?"], hint: "The last part of “per favore”." },
        ],
        translation: "Where is the station, please?",
      },
    ],
  },
  portuguese: {
    name: "Portuguese",
    flag: "🇧🇷",
    title: "A morning in Lisbon",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    challengeTitles: ["Order a coffee", "Find the town square", "Meet the park dog", "Talk about the weather", "Find the train station"],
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
      {
        words: [
          { answer: "O", choices: ["O", "A", "Um"], hint: "The masculine word for “the”." },
          { answer: "cão", choices: ["cão", "gato", "menino"], hint: "A friendly animal that barks." },
          { answer: "brinca", choices: ["brinca", "dorme", "come"], hint: "This means “plays”." },
          { answer: "no", choices: ["no", "com", "por"], hint: "A short way to say “in the”." },
          { answer: "parque.", choices: ["parque.", "café.", "trem."], hint: "A green place to play outside." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "Hoje", choices: ["Hoje", "Ontem", "Amanhã"], hint: "This means “today”." },
          { answer: "faz", choices: ["faz", "tem", "está"], hint: "Use this verb to talk about the weather." },
          { answer: "muito", choices: ["muito", "pouco", "nunca"], hint: "This word means “very” or “a lot”." },
          { answer: "sol.", choices: ["sol.", "chuva.", "vento."], hint: "The bright star in the daytime sky." },
        ],
        translation: "It is very sunny today.",
      },
      {
        words: [
          { answer: "Onde", choices: ["Onde", "Quando", "Quem"], hint: "This question word means “where”." },
          { answer: "fica", choices: ["fica", "tem", "faz"], hint: "This means “is located”." },
          { answer: "a", choices: ["a", "o", "um"], hint: "The feminine word for “the”." },
          { answer: "estação,", choices: ["estação,", "praça,", "escola,"], hint: "A place where trains arrive and leave." },
          { answer: "por", choices: ["por", "para", "com"], hint: "The first part of a polite phrase." },
          { answer: "favor?", choices: ["favor?", "obrigado?", "olá?"], hint: "The last part of “por favor”." },
        ],
        translation: "Where is the station, please?",
      },
    ],
  },
  japanese: {
    name: "Japanese",
    flag: "🇯🇵",
    title: "A morning in Tokyo",
    unit: "UNIT 01",
    chapter: "FIRST IMPRESSIONS",
    challengeTitles: ["Order a coffee", "Find the station", "Meet the park dog", "Talk about the weather", "Find your way"],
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
      {
        words: [
          { answer: "いぬが", choices: ["いぬが", "ねこが", "とりが"], hint: "This means “the dog” as the subject." },
          { answer: "公園で", choices: ["公園で", "学校で", "家で"], hint: "This means “in the park”." },
          { answer: "あそびます。", choices: ["あそびます。", "ねます。", "たべます。"], hint: "This polite verb means “plays”." },
        ],
        translation: "The dog plays in the park.",
      },
      {
        words: [
          { answer: "今日は", choices: ["今日は", "昨日は", "明日は"], hint: "This means “today” as the topic." },
          { answer: "とても", choices: ["とても", "少し", "まだ"], hint: "This word means “very”." },
          { answer: "いい", choices: ["いい", "悪い", "寒い"], hint: "This means “good”." },
          { answer: "天気です。", choices: ["天気です。", "駅です。", "店です。"], hint: "This means “weather”." },
        ],
        translation: "The weather is very nice today.",
      },
      {
        words: [
          { answer: "駅は", choices: ["駅は", "店は", "家は"], hint: "This means “the station” as the topic." },
          { answer: "どこ", choices: ["どこ", "いつ", "だれ"], hint: "This question word means “where”." },
          { answer: "ですか？", choices: ["ですか？", "ですね。", "でした。"], hint: "This makes the sentence a polite question." },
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
    challengeTitles: ["Order a coffee", "Find the restroom", "Meet the park dog", "Talk about the weather", "Find your way"],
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
      {
        words: [
          { answer: "강아지가", choices: ["강아지가", "고양이가", "새가"], hint: "This means “the puppy” as the subject." },
          { answer: "공원에서", choices: ["공원에서", "학교에서", "집에서"], hint: "This means “in the park”." },
          { answer: "놀아요.", choices: ["놀아요.", "자요.", "먹어요."], hint: "This polite verb means “plays”." },
        ],
        translation: "The puppy plays in the park.",
      },
      {
        words: [
          { answer: "오늘은", choices: ["오늘은", "어제는", "내일은"], hint: "This means “today” as the topic." },
          { answer: "날씨가", choices: ["날씨가", "음식이", "기차가"], hint: "This means “the weather”." },
          { answer: "아주", choices: ["아주", "조금", "아직"], hint: "This word means “very”." },
          { answer: "좋아요.", choices: ["좋아요.", "멀어요.", "작아요."], hint: "This means “is good”." },
        ],
        translation: "The weather is very nice today.",
      },
      {
        words: [
          { answer: "왼쪽으로", choices: ["왼쪽으로", "오른쪽으로", "앞으로"], hint: "This means “to the left”." },
          { answer: "가세요.", choices: ["가세요.", "오세요.", "보세요."], hint: "This polite word means “please go”." },
        ],
        translation: "Please go to the left.",
      },
    ],
  },
  filipino: {
    name: "Filipino",
    flag: "🇵🇭",
    title: "A morning in Manila",
    unit: "UNIT 01",
    chapter: "A NEW BEGINNING",
    challengeTitles: ["Order a coffee", "Find the plaza", "Meet the park dog", "Talk about the weather", "Find the train station"],
    sentences: [
      {
        words: [
          { answer: "Gusto", choices: ["Gusto", "May", "Nakikita"], hint: "This means “want” or “would like.”" },
          { answer: "ko", choices: ["ko", "mo", "nila"], hint: "This word means “I” or “my” in this phrase." },
          { answer: "ng", choices: ["ng", "sa", "ang"], hint: "This small connector introduces the thing you want." },
          { answer: "kape,", choices: ["kape,", "tsaa,", "juice,"], hint: "A little morning pick-me-up." },
          { answer: "pakiusap.", choices: ["pakiusap.", "salamat.", "kamusta."], hint: "This means “please.”" },
        ],
        translation: "I would like a coffee, please.",
      },
      {
        words: [
          { answer: "Ang", choices: ["Ang", "Sa", "Ng"], hint: "This word marks the subject of the sentence." },
          { answer: "plasa", choices: ["plasa", "kalsada", "bahay"], hint: "A town square where people gather." },
          { answer: "ay", choices: ["ay", "ang", "na"], hint: "This is a linking word in Filipino." },
          { answer: "malapit", choices: ["malapit", "malayo", "maganda"], hint: "The opposite of far away." },
          { answer: "lang.", choices: ["lang.", "rin.", "din."], hint: "This small word means “only”." },
        ],
        translation: "The square is very close.",
      },
      {
        words: [
          { answer: "Ang", choices: ["Ang", "Si", "Sa"], hint: "This word introduces the subject." },
          { answer: "aso", choices: ["aso", "pusa", "ibon"], hint: "A friendly animal that barks." },
          { answer: "ay", choices: ["ay", "na", "ng"], hint: "This linking word comes between the subject and description." },
          { answer: "naglalakad", choices: ["naglalakad", "natutulog", "kumakain"], hint: "This means “walking.”" },
          { answer: "sa", choices: ["sa", "ng", "ang"], hint: "This word means “at” or “in.”" },
          { answer: "parke.", choices: ["parke.", "tindahan.", "estasyon."], hint: "A green place to play outside." },
        ],
        translation: "The dog is walking in the park.",
      },
      {
        words: [
          { answer: "Ngayon,", choices: ["Ngayon,", "Kahapon,", "Bukas,"], hint: "This means “today.”" },
          { answer: "maaraw", choices: ["maaraw", "maulan", "malamig"], hint: "This means “sunny.”" },
          { answer: "ang", choices: ["ang", "sa", "ng"], hint: "This marks the subject of the sentence." },
          { answer: "panahon.", choices: ["panahon.", "gabi.", "tubig."], hint: "This word means “weather.”" },
        ],
        translation: "The weather is sunny today.",
      },
      {
        words: [
          { answer: "Nasaan", choices: ["Nasaan", "Kailan", "Sino"], hint: "This question word means “where.”" },
          { answer: "ang", choices: ["ang", "ng", "sa"], hint: "This marks the noun being asked about." },
          { answer: "estasyon", choices: ["estasyon", "plasa", "tindahan"], hint: "A place where trains arrive and leave." },
          { answer: "ng", choices: ["ng", "sa", "na"], hint: "This small word links “station” and “train.”" },
          { answer: "tren?", choices: ["tren?", "parke?", "kape?"], hint: "This vehicle travels on railway tracks." },
        ],
        translation: "Where is the train station?",
      },
    ],
  },
  mandarin: {
    name: "Mandarin Chinese",
    flag: "🇨🇳",
    title: "A morning in Beijing",
    unit: "UNIT 01",
    chapter: "FIRST IMPRESSIONS",
    challengeTitles: ["Order a coffee", "Find the train station", "Meet the park dog", "Talk about the weather", "Find your way"],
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
      {
        words: [
          { answer: "小狗", choices: ["小狗", "小猫", "小鸟"], hint: "This means “puppy” or “little dog”." },
          { answer: "在", choices: ["在", "有", "是"], hint: "This word means “in” or “at”." },
          { answer: "公园里", choices: ["公园里", "学校里", "家里"], hint: "This means “inside the park”." },
          { answer: "玩。", choices: ["玩。", "睡。", "吃。"], hint: "This means “play”." },
        ],
        translation: "The puppy plays in the park.",
      },
      {
        words: [
          { answer: "今天", choices: ["今天", "昨天", "明天"], hint: "This means “today”." },
          { answer: "天气", choices: ["天气", "学校", "朋友"], hint: "This means “weather”." },
          { answer: "很", choices: ["很", "不", "也"], hint: "This word means “very”." },
          { answer: "好。", choices: ["好。", "远。", "冷。"], hint: "This means “good” or “nice”." },
        ],
        translation: "The weather is very nice today.",
      },
      {
        words: [
          { answer: "请问，", choices: ["请问，", "你好，", "谢谢，"], hint: "A polite way to begin asking a question." },
          { answer: "地铁站", choices: ["地铁站", "公园", "餐厅"], hint: "This means “subway station”." },
          { answer: "在", choices: ["在", "有", "是"], hint: "This word means “is located”." },
          { answer: "哪里？", choices: ["哪里？", "什么？", "谁？"], hint: "This question word means “where?”" },
        ],
        translation: "Excuse me, where is the subway station?",
      },
    ],
  },
};

const extraChallenges = {
  spanish: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Quisiera", choices: ["Quisiera", "Voy", "Tengo"], hint: "A polite way to say “I would like.”" },
          { answer: "una", choices: ["una", "un", "los"], hint: "Use this feminine word for “a.”" },
          { answer: "ensalada.", choices: ["ensalada.", "sopa.", "tarta."], hint: "A bowl of fresh vegetables." },
        ],
        translation: "I would like a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Buenos", choices: ["Buenos", "Buenas", "Muchos"], hint: "Use this masculine greeting." },
          { answer: "días,", choices: ["días,", "noches,", "tardes,"], hint: "This means “days.”" },
          { answer: "amigo.", choices: ["amigo.", "amiga.", "gracias."], hint: "This means “friend.”" },
        ],
        translation: "Good morning, friend.",
      },
    },
  ],
  french: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Je", choices: ["Je", "Tu", "Nous"], hint: "This means “I.”" },
          { answer: "voudrais", choices: ["voudrais", "mange", "vois"], hint: "A polite way to say “would like.”" },
          { answer: "une", choices: ["une", "un", "des"], hint: "Use this feminine word for “a.”" },
          { answer: "salade.", choices: ["salade.", "soupe.", "pizza."], hint: "A dish of fresh vegetables." },
        ],
        translation: "I would like a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Bonjour,", choices: ["Bonjour,", "Bonsoir,", "Salut,"], hint: "This means “hello” or “good morning.”" },
          { answer: "mon", choices: ["mon", "ma", "mes"], hint: "This masculine word means “my.”" },
          { answer: "ami!", choices: ["ami!", "amie!", "chat!"], hint: "This means “friend.”" },
        ],
        translation: "Hello, my friend!",
      },
    },
  ],
  german: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Ich", choices: ["Ich", "Du", "Wir"], hint: "This means “I.”" },
          { answer: "möchte", choices: ["möchte", "habe", "bin"], hint: "A polite way to say “would like.”" },
          { answer: "einen", choices: ["einen", "eine", "ein"], hint: "Use this masculine form for “a.”" },
          { answer: "Salat.", choices: ["Salat.", "Saft.", "Kuchen."], hint: "A dish of fresh vegetables." },
        ],
        translation: "I would like a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Guten", choices: ["Guten", "Gute", "Gutes"], hint: "Use this form with a masculine greeting." },
          { answer: "Tag,", choices: ["Tag,", "Abend,", "Nacht,"], hint: "This means “day.”" },
          { answer: "Freund!", choices: ["Freund!", "Freundin!", "Danke!"], hint: "This means “friend.”" },
        ],
        translation: "Good day, friend!",
      },
    },
  ],
  italian: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Vorrei", choices: ["Vorrei", "Sono", "Vado"], hint: "A polite way to say “I would like.”" },
          { answer: "un'", choices: ["un'", "un", "una"], hint: "Use this shortened form before a vowel." },
          { answer: "insalata.", choices: ["insalata.", "pizza.", "pasta."], hint: "A bowl of fresh vegetables." },
        ],
        translation: "I would like a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Buongiorno,", choices: ["Buongiorno,", "Buonasera,", "Arrivederci,"], hint: "This means “good morning.”" },
          { answer: "amico!", choices: ["amico!", "amica!", "grazie!"], hint: "This means “friend.”" },
        ],
        translation: "Good morning, friend!",
      },
    },
  ],
  portuguese: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Quero", choices: ["Quero", "Tenho", "Vou"], hint: "This means “I want.”" },
          { answer: "uma", choices: ["uma", "um", "os"], hint: "Use this feminine word for “a.”" },
          { answer: "salada.", choices: ["salada.", "sopa.", "pizza."], hint: "A dish of fresh vegetables." },
        ],
        translation: "I want a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Bom", choices: ["Bom", "Boa", "Bons"], hint: "This masculine word means “good.”" },
          { answer: "dia,", choices: ["dia,", "noite,", "tarde,"], hint: "This means “day.”" },
          { answer: "amigo!", choices: ["amigo!", "amiga!", "obrigado!"], hint: "This means “friend.”" },
        ],
        translation: "Good morning, friend!",
      },
    },
  ],
  japanese: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "サラダ", choices: ["サラダ", "ラーメン", "すし"], hint: "This means “salad.”" },
          { answer: "を", choices: ["を", "は", "に"], hint: "This particle marks the object." },
          { answer: "ください。", choices: ["ください。", "ありがと。", "さようなら。"], hint: "A polite request ending." },
        ],
        translation: "A salad, please.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "こんにちは、", choices: ["こんにちは、", "おはよう、", "こんばんは、"], hint: "This is a daytime greeting." },
          { answer: "ともだち!", choices: ["ともだち!", "せんせい!", "ともだち?"], hint: "This means “friend.”" },
        ],
        translation: "Hello, friend!",
      },
    },
  ],
  korean: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "샐러드", choices: ["샐러드", "라면", "수프"], hint: "This means “salad.”" },
          { answer: "주세요.", choices: ["주세요.", "가세요.", "있어요."], hint: "This politely requests the item." },
        ],
        translation: "A salad, please.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "안녕하세요,", choices: ["안녕하세요,", "안녕히 가세요,", "고맙습니다,"], hint: "This is a polite greeting." },
          { answer: "친구!", choices: ["친구!", "선생님!", "학생!"], hint: "This means “friend.”" },
        ],
        translation: "Hello, friend!",
      },
    },
  ],
  filipino: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "Gusto", choices: ["Gusto", "May", "Wala"], hint: "This means “want” or “would like.”" },
          { answer: "ko", choices: ["ko", "mo", "nila"], hint: "This means “I” in this phrase." },
          { answer: "ng", choices: ["ng", "sa", "ang"], hint: "This small connector introduces the item." },
          { answer: "salad.", choices: ["salad.", "sopas.", "tinapay."], hint: "A dish of fresh vegetables." },
        ],
        translation: "I would like a salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "Magandang", choices: ["Magandang", "Masayang", "Malungkot"], hint: "This means “beautiful” or “good.”" },
          { answer: "umaga,", choices: ["umaga,", "gabi,", "hapon,"], hint: "This means “morning.”" },
          { answer: "kaibigan!", choices: ["kaibigan!", "guro!", "kapitbahay!"], hint: "This means “friend.”" },
        ],
        translation: "Good morning, friend!",
      },
    },
  ],
  mandarin: [
    {
      title: "Order lunch",
      sentence: {
        words: [
          { answer: "我要", choices: ["我要", "你要", "我有"], hint: "This means “I want.”" },
          { answer: "一份", choices: ["一份", "一个", "一杯"], hint: "This means “one serving of.”" },
          { answer: "沙拉。", choices: ["沙拉。", "汤。", "面条。"], hint: "A dish of fresh vegetables." },
        ],
        translation: "I want a serving of salad.",
      },
    },
    {
      title: "Say hello",
      sentence: {
        words: [
          { answer: "朋友，", choices: ["朋友，", "老师，", "同学，"], hint: "This means “friend.”" },
          { answer: "你好!", choices: ["你好!", "再见!", "谢谢!"], hint: "This is a common greeting." },
        ],
        translation: "Hello, friend!",
      },
    },
  ],
};

Object.entries(extraChallenges).forEach(([languageKey, challenges]) => {
  challenges.forEach((challenge) => {
    lessons[languageKey].challengeTitles.push(challenge.title);
    lessons[languageKey].sentences.push(challenge.sentence);
  });
});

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
const journeyStops = document.querySelector("#journey-stops");
const challengeLabel = document.querySelector("#challenge-label");
const challengeLevel = document.querySelector("#challenge-level");
const lessonXp = document.querySelector("#lesson-xp");
const totalXpDisplay = document.querySelector("#total-xp");
const answerStreak = document.querySelector("#answer-streak");
const sidebarWordStreak = document.querySelector("#sidebar-word-streak");
const skipButton = document.querySelector("#skip-button");
const appShell = document.querySelector("#app-shell");
const loginGate = document.querySelector("#login-gate");
const loginForm = document.querySelector("#login-form");
const loginCard = document.querySelector(".login-card");
const loginEmail = document.querySelector("#login-email");
const registerUsername = document.querySelector("#register-username");
const registerUsernameField = document.querySelector("#register-username-field");
const loginPassword = document.querySelector("#login-password");
const loginSubmit = document.querySelector(".login-submit");
const loginError = document.querySelector("#login-error");
const accountDialog = document.querySelector("#account-dialog");
const accountSignOut = document.querySelector("#account-signout");
const accountUsername = document.querySelector("#account-username");
const sparkleLayer = document.querySelector(".sparkle-layer");
const loginSwitch = document.querySelector("#login-switch");
const loginIntro = document.querySelector("#login-intro");
const loginSubmitLabel = document.querySelector(".login-submit-label");
const loginTitle = document.querySelector("#login-title");
const themeToggle = document.querySelector("#theme-toggle");
const levelBadge = document.querySelector("#level-badge");
const levelName = document.querySelector("#level-name");
const levelProgressText = document.querySelector("#level-progress-text");
const levelProgressBar = document.querySelector("#level-progress-bar");
const profileName = document.querySelector("#profile-name");
const profileStatus = document.querySelector("#profile-status");
const challengeStart = document.querySelector("#challenge-start");
const challengeStartButton = document.querySelector("#challenge-start-button");
const challengeStartTitle = document.querySelector("#challenge-start-title");
const adminNav = document.querySelector("#admin-nav");
const learnerView = document.querySelector("#learner-view");
const adminView = document.querySelector("#admin-view");
const adminLearnersBody = document.querySelector("#admin-learners-body");
const adminLearnersStatus = document.querySelector("#admin-learners-status");
const adminLessonStatus = document.querySelector("#admin-lesson-status");
const adminLanguageSelect = document.querySelector("#admin-language");
const adminChallengeSelect = document.querySelector("#admin-challenge");
const adminLessonForm = document.querySelector("#admin-lesson-form");
const adminChallengeTitle = document.querySelector("#admin-challenge-title");
const adminTranslation = document.querySelector("#admin-translation");
const adminWordList = document.querySelector("#admin-word-list");
const adminSaveLesson = document.querySelector("#admin-save-lesson");

const levelNames = [
  "New Explorer",
  "Word Wanderer",
  "Sentence Scout",
  "Language Ranger",
  "Trail Blazer",
  "Word Wizard",
  "Adventure Ace",
  "Lingua Legend",
  "Master Explorer",
  "Ultimate Voyager",
];
let registerMode = false;
let signedInUsername = "";
let currentUser = null;
let isAdmin = false;
let progressSaveTimer = 0;
let unlockTimer;

let languageKey = "spanish";
let sentenceIndex = 0;
let wordIndex = 0;
let correctAnswers = 0;
let completedSentences = 0;
const completedByLanguage = Object.fromEntries(
  Object.keys(lessons).map((key) => [key, 0]),
);
const challengeLevels = [
  "Warm-up",
  "Path finder",
  "Word explorer",
  "Sentence builder",
  "Language star",
  "Bonus builder",
  "Adventure master",
  "Challenge champion",
  "Language hero",
  "Global explorer",
];
let totalXp = 0;
let currentChallengeXp = 0;
let correctStreak = 0;
let challengeClean = true;
let hintUsed = false;
let locked = false;
let challengeStarted = false;
let toastTimer;
let themeTimer;
let sparkleIndex = 0;
const XP_PER_LEVEL = 100;

async function getUserProgress(userId) {
  const { data, error } = await supabase
    .from("user_progress")
    .select("total_xp, completed_by_language")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function getUserRole(userId) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return data?.role || null;
}

function isValidLessonOverride(row) {
  if (
    !Object.prototype.hasOwnProperty.call(lessons, row.language_key)
    || !Array.isArray(row.challenge_titles)
    || !row.challenge_titles.every((title) => typeof title === "string" && title.trim().length > 0)
    || !Array.isArray(row.sentences)
    || row.challenge_titles.length === 0
    || row.challenge_titles.length !== row.sentences.length
    || row.challenge_titles.length > challengeLevels.length
  ) return false;

  return row.sentences.every((sentence) => (
    typeof sentence.translation === "string"
    && Array.isArray(sentence.words)
    && sentence.words.length > 0
    && sentence.words.every((word) => (
      typeof word.answer === "string"
      && word.answer.trim().length > 0
      && typeof word.hint === "string"
      && Array.isArray(word.choices)
      && word.choices.length >= 2
      && word.choices.length <= 8
      && word.choices.every((choice) => typeof choice === "string" && choice.trim().length > 0)
      && word.choices.includes(word.answer)
    ))
  ));
}

async function loadLessonOverrides() {
  const { data, error } = await supabase
    .from("lesson_overrides")
    .select("language_key, challenge_titles, sentences");
  if (error) throw error;
  data.forEach((row) => {
    if (!isValidLessonOverride(row)) {
      console.error(`Ignoring invalid lesson override for ${row.language_key}.`);
      return;
    }
    lessons[row.language_key].challengeTitles = row.challenge_titles;
    lessons[row.language_key].sentences = row.sentences;
  });
}

async function saveUserProgress() {
  if (!currentUser) return;
  const { error } = await supabase.from("user_progress").upsert({
    user_id: currentUser.id,
    total_xp: totalXp,
    completed_by_language: completedByLanguage,
    updated_at: new Date().toISOString(),
  }, { onConflict: "user_id" });
  if (error) throw error;
}

function queueProgressSave() {
  if (!currentUser) return;
  window.clearTimeout(progressSaveTimer);
  progressSaveTimer = window.setTimeout(() => {
    saveUserProgress().catch((error) => {
      showToast(`Your progress could not be saved: ${error.message}`);
    });
  }, 350);
}

function getPlayerLevel() {
  return Math.min(levelNames.length, Math.floor(totalXp / XP_PER_LEVEL) + 1);
}

function updateLevelDisplay() {
  const level = getPlayerLevel();
  const xpIntoLevel = totalXp % XP_PER_LEVEL;
  const levelLabel = levelNames[level - 1];
  levelBadge.textContent = `Level ${level}`;
  levelName.textContent = levelLabel;
  levelProgressText.textContent = `${xpIntoLevel} / ${XP_PER_LEVEL} XP`;
  levelProgressBar.style.width = `${level === levelNames.length ? 100 : (xpIntoLevel / XP_PER_LEVEL) * 100}%`;
  totalXpDisplay.textContent = `${totalXp} XP · Level ${level}`;
  profileStatus.textContent = `${isAdmin ? "Admin · " : ""}Level ${level} · ${levelLabel}`;
  profileName.textContent = signedInUsername || "Little explorer";
}

function currentLanguage() {
  return lessons[languageKey];
}

function currentSentence() {
  return currentLanguage().sentences[sentenceIndex];
}

function shuffledChoices(choices) {
  const shuffled = [...choices];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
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
  challengeLabel.textContent = language.challengeTitles[sentenceIndex];
  challengeLevel.textContent = challengeLevels[sentenceIndex];
  exerciseCounter.textContent = `${sentenceIndex + 1} / ${language.sentences.length}`;
  exerciseStep.textContent = String(sentenceIndex + 1).padStart(2, "0");
  translation.textContent = sentence.translation;
  lessonXp.textContent = `${currentChallengeXp} / ${sentence.words.length * 5 + 10} XP`;
  updateLevelDisplay();
  answerStreak.textContent = String(correctStreak);
  sidebarWordStreak.textContent = String(correctStreak);
  wordProgress.textContent = sentenceComplete
    ? "SENTENCE DONE"
    : `WORD ${wordIndex + 1} OF ${sentence.words.length}`;
  renderJourney();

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
  hintButton.disabled = sentenceComplete || !challengeStarted;
  challengeStartTitle.textContent = language.challengeTitles[sentenceIndex];
  instruction.textContent = sentenceComplete
    ? "Amazing job! Ready for the next little adventure?"
    : "Build this sentence by choosing the next word.";
  instruction.classList.toggle("success", sentenceComplete);

  if (sentenceComplete) {
    showSentenceComplete();
    return;
  }

  feedback.className = "feedback";
  feedback.textContent = "";
  answerChoices.replaceChildren();
  challengeStart.hidden = challengeStarted;
  if (!challengeStarted) {
    locked = true;
    return;
  }
  shuffledChoices(sentence.words[wordIndex].choices).forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => chooseWord(choice, button));
    answerChoices.append(button);
  });
  locked = false;
}

function renderJourney() {
  const language = currentLanguage();
  const completed = completedByLanguage[languageKey];
  unitProgressLabel.textContent = `${completed} of ${language.sentences.length} challenges`;
  unitProgressBar.style.width = `${(completed / language.sentences.length) * 100}%`;
  journeyStops.replaceChildren();

  language.sentences.forEach((sentence, index) => {
    const isComplete = index < completed;
    const isCurrent = index === sentenceIndex && !isComplete;
    const stop = document.createElement("div");
    stop.className = `map-stop ${isComplete ? "completed" : isCurrent ? "current" : "upcoming"}`;

    const node = document.createElement("span");
    node.className = "map-node";
    node.textContent = isComplete ? "✓" : String(index + 1);
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = language.challengeTitles[index];
    const description = document.createElement("small");
    description.textContent = isComplete
      ? `${sentence.words.length} words · done`
      : isCurrent
        ? `${sentence.words.length} words · you're here`
        : `${sentence.words.length} words · up next`;
    copy.append(title, description);
    stop.append(node, copy);

    if (isComplete) {
      const status = document.createElement("span");
      status.className = "map-status";
      status.textContent = "✓";
      stop.append(status);
    } else if (isCurrent) {
      const status = document.createElement("span");
      status.className = "map-current";
      status.textContent = "NOW";
      stop.append(status);
    } else {
      const status = document.createElement("span");
      status.className = "map-lock";
      status.textContent = "○";
      stop.append(status);
    }

    journeyStops.append(stop);
  });
}

function updateChallengeScore(points) {
  const previousLevel = getPlayerLevel();
  totalXp += points;
  currentChallengeXp += points;
  updateLevelDisplay();
  queueProgressSave();
  const newLevel = getPlayerLevel();
  if (newLevel > previousLevel) {
    showToast(`Level up! You're now Level ${newLevel}: ${levelNames[newLevel - 1]}.`);
  }
  lessonXp.textContent = `${currentChallengeXp} / ${currentSentence().words.length * 5 + 10} XP`;
  answerStreak.textContent = String(correctStreak);
  sidebarWordStreak.textContent = String(correctStreak);
}

function chooseWord(choice, button) {
  if (locked) return;
  const expected = currentSentence().words[wordIndex].answer;
  if (choice !== expected) {
    challengeClean = false;
    correctStreak = 0;
    button.classList.add("incorrect");
    button.disabled = true;
    feedback.className = "feedback";
    feedback.textContent = "Not quite — give it another try!";
    answerStreak.textContent = "0";
    sidebarWordStreak.textContent = "0";
    return;
  }

  locked = true;
  correctAnswers += 1;
  correctStreak += 1;
  updateChallengeScore(challengeClean && !hintUsed ? 5 : 3);
  button.classList.add("correct");
  feedback.className = "feedback success";
  feedback.textContent = "You found it! +XP — the path opens up…";

  const activeTile = sentenceTrack.querySelector(".track-step.active");
  if (activeTile) {
    activeTile.classList.add("tile-landing");
    const character = document.createElement("span");
    character.className = "tile-character";
    character.setAttribute("aria-hidden", "true");
    character.textContent = "🐥";
    activeTile.append(character);
  }

  wordIndex += 1;
  window.setTimeout(renderLesson, 520);
}

function showSentenceComplete() {
  const perfectBonus = challengeClean && !hintUsed ? 10 : 0;
  if (perfectBonus) updateChallengeScore(perfectBonus);
  answerChoices.replaceChildren();
  feedback.className = "feedback complete";
  const message = document.createElement("span");
  message.textContent = perfectBonus
    ? "🌟 Perfect path! +10 bonus XP — done!"
    : "🌟 Amazing! Challenge done!";
  const nextButton = document.createElement("button");
  nextButton.className = "continue-button";
  nextButton.type = "button";
  nextButton.textContent = sentenceIndex + 1 < currentLanguage().sentences.length
    ? "Next sentence →"
    : "Done →";
  nextButton.addEventListener("click", advanceLesson);
  feedback.append(message, nextButton);
}

function advanceLesson() {
  const challengeCount = currentLanguage().sentences.length;
  if (sentenceIndex === completedByLanguage[languageKey]) {
    completedByLanguage[languageKey] += 1;
    completedSentences += 1;
  }

  const allChallengesComplete = completedByLanguage[languageKey] === challengeCount;
  sentenceIndex = allChallengesComplete
    ? 0
    : completedByLanguage[languageKey];
  wordIndex = 0;
  currentChallengeXp = 0;
  challengeClean = true;
  hintUsed = false;
  challengeStarted = false;
  queueProgressSave();
  renderLesson();
  if (allChallengesComplete) {
    showToast(`Amazing! You finished all ${challengeCount} challenges and earned ${totalXp} XP.`);
  }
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

function addAdminWordRow(word = { answer: "", choices: [], hint: "" }) {
  const row = document.createElement("div");
  row.className = "admin-word-row";

  const answerField = document.createElement("label");
  answerField.className = "admin-field";
  answerField.textContent = "Correct word";
  const answerInput = document.createElement("input");
  answerInput.className = "admin-word-answer";
  answerInput.value = word.answer;
  answerInput.required = true;
  answerField.append(answerInput);

  const choicesField = document.createElement("label");
  choicesField.className = "admin-field";
  choicesField.textContent = "Choices (JSON list)";
  const choicesInput = document.createElement("textarea");
  choicesInput.className = "admin-word-choices";
  choicesInput.value = JSON.stringify(word.choices);
  choicesInput.rows = 2;
  choicesInput.required = true;
  choicesField.append(choicesInput);

  const hintField = document.createElement("label");
  hintField.className = "admin-field";
  hintField.textContent = "Hint";
  const hintInput = document.createElement("input");
  hintInput.className = "admin-word-hint";
  hintInput.value = word.hint;
  hintInput.required = true;
  hintField.append(hintInput);

  const removeButton = document.createElement("button");
  removeButton.className = "admin-action remove-word";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove this word tile");
  removeButton.addEventListener("click", () => row.remove());

  row.append(answerField, choicesField, hintField, removeButton);
  adminWordList.append(row);
}

function populateAdminLanguages() {
  adminLanguageSelect.replaceChildren();
  Object.entries(lessons).forEach(([key, language]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = `${language.flag} ${language.name}`;
    adminLanguageSelect.append(option);
  });
  populateAdminChallenges();
}

function populateAdminChallenges() {
  const language = lessons[adminLanguageSelect.value];
  if (!language) return;
  const previous = Number(adminChallengeSelect.value) || 0;
  adminChallengeSelect.replaceChildren();
  language.challengeTitles.forEach((title, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `${index + 1}. ${title}`;
    adminChallengeSelect.append(option);
  });
  adminChallengeSelect.value = String(Math.min(previous, language.challengeTitles.length - 1));
  populateAdminLessonForm();
}

function populateAdminLessonForm() {
  const language = lessons[adminLanguageSelect.value];
  const challengeIndex = Number(adminChallengeSelect.value);
  const sentence = language?.sentences[challengeIndex];
  if (!sentence) return;
  adminChallengeTitle.value = language.challengeTitles[challengeIndex];
  adminTranslation.value = sentence.translation;
  adminWordList.replaceChildren();
  sentence.words.forEach(addAdminWordRow);
  adminLessonStatus.textContent = "";
}

async function loadAdminLearners() {
  adminLearnersStatus.textContent = "Loading learner accounts…";
  adminLearnersBody.replaceChildren();
  try {
    const [{ data: profiles, error: profilesError }, { data: progressRows, error: progressError }] = await Promise.all([
      supabase.from("profiles").select("user_id, email, display_name, created_at").order("created_at", { ascending: false }),
      supabase.from("user_progress").select("user_id, total_xp, completed_by_language, updated_at"),
    ]);
    if (profilesError) throw profilesError;
    if (progressError) throw progressError;
    const progressByUser = new Map(progressRows.map((row) => [row.user_id, row]));

    profiles.forEach((profile) => {
      const progress = progressByUser.get(profile.user_id);
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      nameCell.textContent = profile.display_name;
      const emailCell = document.createElement("td");
      emailCell.textContent = profile.email;
      const xpCell = document.createElement("td");
      const xpInput = document.createElement("input");
      xpInput.className = "admin-xp-input";
      xpInput.type = "number";
      xpInput.min = "0";
      xpInput.max = "10000000";
      xpInput.step = "1";
      xpInput.value = String(progress?.total_xp || 0);
      xpInput.setAttribute("aria-label", `XP for ${profile.display_name}`);
      xpCell.append(xpInput);

      const challengesCell = document.createElement("td");
      const completed = Object.values(progress?.completed_by_language || {})
        .reduce((sum, value) => sum + (Number(value) || 0), 0);
      challengesCell.textContent = String(completed);

      const updatedCell = document.createElement("td");
      updatedCell.textContent = progress?.updated_at
        ? new Date(progress.updated_at).toLocaleDateString()
        : "No progress yet";
      const actionCell = document.createElement("td");
      const saveButton = document.createElement("button");
      saveButton.className = "admin-action secondary";
      saveButton.type = "button";
      saveButton.textContent = "Save XP";
      saveButton.addEventListener("click", async () => {
        const newXp = Number(xpInput.value);
        if (!Number.isSafeInteger(newXp) || newXp < 0 || newXp > 10000000) {
          adminLearnersStatus.textContent = "XP must be a whole number between 0 and 10,000,000.";
          return;
        }
        saveButton.disabled = true;
        try {
          const { error } = await supabase.from("user_progress").upsert({
            user_id: profile.user_id,
            total_xp: newXp,
            completed_by_language: progress?.completed_by_language || {},
            updated_at: new Date().toISOString(),
          }, { onConflict: "user_id" });
          if (error) throw error;
          if (profile.user_id === currentUser.id) {
            totalXp = newXp;
            updateLevelDisplay();
          }
          await loadAdminLearners();
          adminLearnersStatus.textContent = `Saved XP for ${profile.display_name}.`;
        } catch (error) {
          adminLearnersStatus.textContent = `Could not save learner progress: ${error.message}`;
        } finally {
          saveButton.disabled = false;
        }
      });
      actionCell.append(saveButton);
      row.append(nameCell, emailCell, xpCell, challengesCell, updatedCell, actionCell);
      adminLearnersBody.append(row);
    });
    adminLearnersStatus.textContent = profiles.length
      ? `${profiles.length} learner account${profiles.length === 1 ? "" : "s"} found.`
      : "No learner accounts yet.";
  } catch (error) {
    adminLearnersStatus.textContent = `Could not load learner accounts: ${error.message}`;
  }
}

async function saveAdminLesson(event) {
  event.preventDefault();
  const editedLanguageKey = adminLanguageSelect.value;
  const challengeIndex = Number(adminChallengeSelect.value);
  const language = lessons[editedLanguageKey];
  const title = adminChallengeTitle.value.trim();
  const sentenceTranslation = adminTranslation.value.trim();
  const words = [];

  try {
    if (!title || !sentenceTranslation) throw new Error("Add a challenge title and sentence meaning.");
    adminWordList.querySelectorAll(".admin-word-row").forEach((row) => {
      const answer = row.querySelector(".admin-word-answer").value.trim();
      const choices = JSON.parse(row.querySelector(".admin-word-choices").value);
      const hint = row.querySelector(".admin-word-hint").value.trim();
      if (!answer || !hint || !Array.isArray(choices) || choices.length < 2 || choices.length > 8) {
        throw new Error("Each word needs an answer, hint, and 2–8 choices.");
      }
      if (!choices.every((choice) => typeof choice === "string" && choice.trim()) || !choices.includes(answer)) {
        throw new Error("Choices must be text and include the correct answer.");
      }
      words.push({ answer, choices, hint });
    });
    if (!words.length) throw new Error("Add at least one word tile.");

    adminSaveLesson.disabled = true;
    adminLessonStatus.textContent = "Saving lesson…";
    const challengeTitles = [...language.challengeTitles];
    const sentences = [...language.sentences];
    challengeTitles[challengeIndex] = title;
    sentences[challengeIndex] = { words, translation: sentenceTranslation };
    const { error } = await supabase.from("lesson_overrides").upsert({
      language_key: editedLanguageKey,
      challenge_titles: challengeTitles,
      sentences,
      updated_by: currentUser.id,
      updated_at: new Date().toISOString(),
    }, { onConflict: "language_key" });
    if (error) throw error;

    language.challengeTitles = challengeTitles;
    language.sentences = sentences;
    populateAdminChallenges();
    adminChallengeSelect.value = String(challengeIndex);
    populateAdminLessonForm();
    adminLessonStatus.textContent = "Lesson saved and synced for all learners.";
    if (editedLanguageKey === languageKey && challengeIndex === sentenceIndex) {
      sentenceIndex = Math.min(sentenceIndex, currentLanguage().sentences.length - 1);
      wordIndex = 0;
      challengeStarted = false;
      renderLesson();
    }
  } catch (error) {
    adminLessonStatus.textContent = `Could not save lesson: ${error.message}`;
  } finally {
    adminSaveLesson.disabled = false;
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
  const completed = completedByLanguage[languageKey];
  sentenceIndex = completed === currentLanguage().sentences.length ? 0 : completed;
  wordIndex = 0;
  currentChallengeXp = 0;
  challengeClean = true;
  hintUsed = false;
  locked = false;
  challengeStarted = false;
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

challengeStartButton.addEventListener("click", () => {
  challengeStarted = true;
  locked = false;
  renderLesson();
  answerChoices.querySelector(".choice-button")?.focus();
});

hintButton.addEventListener("click", () => {
  const hint = currentSentence().words[wordIndex]?.hint;
  if (!hint) return;
  hintUsed = true;
  challengeClean = false;
  hintBox.textContent = hint;
  hintBox.hidden = false;
});

skipButton.addEventListener("click", () => {
  showToast("No rush, word explorer! Take a little break and come back when you're ready.");
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.view === "learn") {
      learnerView.hidden = false;
      adminView.hidden = true;
      document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
      item.classList.add("active");
      renderLesson();
    } else if (item.dataset.view === "explore") {
      learnerView.hidden = false;
      adminView.hidden = true;
      showToast("More language adventures are coming soon. Keep exploring!");
    } else if (item.dataset.view === "progress") {
      learnerView.hidden = false;
      adminView.hidden = true;
      showToast(`${totalXp} XP earned · ${correctAnswers} words found · ${completedSentences} challenges done.`);
    } else if (item.dataset.view === "admin") {
      if (!isAdmin) {
        showToast("Admin access is required.");
        return;
      }
      learnerView.hidden = true;
      adminView.hidden = false;
      document.querySelectorAll(".nav-item").forEach((navItem) => navItem.classList.remove("active"));
      item.classList.add("active");
      loadAdminLearners();
    }
  });
});

document.querySelectorAll(".admin-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".admin-tab").forEach((otherTab) => {
      const selected = otherTab === tab;
      otherTab.classList.toggle("active", selected);
      otherTab.setAttribute("aria-selected", String(selected));
    });
    document.querySelectorAll(".admin-panel").forEach((panel) => {
      panel.hidden = panel.id !== `admin-${tab.dataset.adminTab}-panel`;
    });
    if (tab.dataset.adminTab === "learners") loadAdminLearners();
  });
});

document.querySelector("#admin-refresh").addEventListener("click", loadAdminLearners);
adminLanguageSelect.addEventListener("change", populateAdminChallenges);
adminChallengeSelect.addEventListener("change", populateAdminLessonForm);
document.querySelector("#admin-add-word").addEventListener("click", () => {
  addAdminWordRow();
});
adminLessonForm.addEventListener("submit", saveAdminLesson);

document.querySelector("#map-button").addEventListener("click", () => {
  const completed = completedByLanguage[languageKey];
  const total = currentLanguage().sentences.length;
  showToast(`${completed} of ${total} ${currentLanguage().name} challenges done. ${total - completed} to go!`);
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

async function unlockWebsite(user) {
  const [progress, role] = await Promise.all([
    getUserProgress(user.id),
    getUserRole(user.id),
    loadLessonOverrides(),
  ]);
  currentUser = user;
  isAdmin = role === "admin";
  signedInUsername = user.user_metadata?.username || user.email || "Little explorer";
  accountUsername.textContent = signedInUsername;
  totalXp = Number(progress?.total_xp) || 0;
  Object.keys(completedByLanguage).forEach((key) => {
    const savedCount = Number(progress?.completed_by_language?.[key]) || 0;
    completedByLanguage[key] = Math.min(lessons[key].sentences.length, Math.max(0, savedCount));
  });
  currentChallengeXp = 0;
  sentenceIndex = completedByLanguage[languageKey] === currentLanguage().sentences.length
    ? 0
    : completedByLanguage[languageKey];
  wordIndex = 0;
  challengeStarted = false;
  populateAdminLanguages();
  adminNav.hidden = !isAdmin;
  learnerView.hidden = false;
  adminView.hidden = true;
  renderLesson();
  updateLevelDisplay();
  appShell.hidden = false;
  appShell.inert = true;
  appShell.setAttribute("aria-hidden", "true");
  appShell.classList.add("app-unlocking");
  loginGate.classList.add("login-leaving");
  loginSubmit.disabled = true;
  loginPassword.value = "";
  unlockTimer = window.setTimeout(() => {
    loginGate.hidden = true;
    loginGate.classList.remove("login-leaving");
    appShell.classList.remove("app-unlocking");
    appShell.inert = false;
    appShell.setAttribute("aria-hidden", "false");
    document.querySelector(".account-icon").focus();
  }, 420);
}

function lockWebsite() {
  window.clearTimeout(unlockTimer);
  accountDialog.close();
  signedInUsername = "";
  currentUser = null;
  isAdmin = false;
  adminNav.hidden = true;
  learnerView.hidden = false;
  adminView.hidden = true;
  totalXp = 0;
  Object.keys(completedByLanguage).forEach((key) => {
    completedByLanguage[key] = 0;
  });
  accountUsername.textContent = "Little explorer";
  appShell.hidden = true;
  appShell.inert = true;
  appShell.setAttribute("aria-hidden", "true");
  appShell.classList.remove("app-unlocking");
  loginGate.hidden = false;
  loginGate.classList.remove("login-leaving");
  loginForm.reset();
  loginSubmit.disabled = false;
  loginError.textContent = "";
  loginEmail.focus();
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value;
  loginSubmit.disabled = true;
  loginError.textContent = "";
  if (registerMode) {
    const username = registerUsername.value.trim();
    if (username.length < 3) {
      loginError.textContent = "Choose an explorer name with at least 3 characters.";
      loginSubmit.disabled = false;
      registerUsername.focus();
      return;
    }
    if (password.length < 8) {
      loginError.textContent = "Choose a password with at least 8 characters.";
      loginSubmit.disabled = false;
      loginPassword.focus();
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } },
      });
      if (error) throw error;
      if (!data.session || !data.user) {
        loginError.textContent = "Check your email to confirm your account, then log in.";
        loginSubmit.disabled = false;
        return;
      }
      await unlockWebsite(data.user);
    } catch (error) {
      loginError.textContent = error.message || "We couldn't create your account. Please try again.";
      loginSubmit.disabled = false;
    }
    return;
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if (!data.user) throw new Error("Sign-in did not return a user. Please try again.");
    await unlockWebsite(data.user);
  } catch (error) {
    loginError.textContent = error.message || "We couldn't sign you in. Please try again.";
    loginPassword.value = "";
    loginCard.classList.remove("login-shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("login-shake");
    loginPassword.focus();
    loginSubmit.disabled = false;
  }
});

loginSwitch.addEventListener("click", () => {
  registerMode = !registerMode;
  loginTitle.innerHTML = registerMode
    ? "Join the<br /><span>adventure!</span>"
    : "Welcome back,<br /><span>explorer!</span>";
  loginIntro.textContent = registerMode
    ? "Create an account to save your XP and level across devices."
    : "Log in first, then pick a language and start exploring.";
  loginSubmitLabel.textContent = registerMode ? "Create account" : "Log in";
  loginEmail.autocomplete = "email";
  registerUsernameField.hidden = !registerMode;
  registerUsername.required = registerMode;
  loginPassword.autocomplete = registerMode ? "new-password" : "current-password";
  loginSwitch.textContent = registerMode
    ? "Already have an account? Log in"
    : "New explorer? Create an account";
  loginError.textContent = "";
  (registerMode ? registerUsername : loginEmail).focus();
});

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.querySelector("span").textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  localStorage.setItem("linguaTheme", theme);
}

const savedTheme = localStorage.getItem("linguaTheme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
});

document.querySelector(".profile-button").addEventListener("click", () => {
  accountDialog.showModal();
});
document.querySelector(".account-icon").addEventListener("click", () => {
  accountDialog.showModal();
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  accountDialog.close();
});

accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});

accountSignOut.addEventListener("click", async () => {
  accountSignOut.disabled = true;
  window.clearTimeout(progressSaveTimer);
  try {
    await saveUserProgress();
  } catch (error) {
    showToast(`Your latest progress may not have synced: ${error.message}`);
  }
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    lockWebsite();
  } catch (error) {
    showToast(`Could not log out: ${error.message}`);
  } finally {
    accountSignOut.disabled = false;
  }
});

renderLesson();
populateAdminLanguages();
appShell.hidden = true;
appShell.inert = true;
appShell.setAttribute("aria-hidden", "true");
loginGate.hidden = false;
loginEmail.focus();

supabase.auth.onAuthStateChange((event, session) => {
  if (event === "INITIAL_SESSION" && session?.user && !currentUser) {
    unlockWebsite(session.user).catch((error) => {
      loginError.textContent = `Unable to load your saved progress: ${error.message}`;
    });
  }
  if (event === "SIGNED_OUT" && currentUser) {
    lockWebsite();
  }
});
