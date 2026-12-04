import type { LanguageCode, LessonType, LessonImage } from "@/types/learning";

/** The extra lessons every language gets after the two greeting lessons. */
export type TopicKey = "daily-life" | "cafe" | "travel" | "shopping" | "family";

export type Topic = {
  key: TopicKey;
  title: string;
  description: string;
  type: LessonType;
  image: LessonImage;
  durationMinutes: number;
  xpReward: number;
  goal: string;
};

export const topics: Topic[] = [
  {
    key: "daily-life",
    title: "Daily Life",
    description: "Morning, night and polite everyday words.",
    type: "vocabulary",
    image: "streakFire",
    durationMinutes: 4,
    xpReward: 15,
    goal: "Use everyday polite words",
  },
  {
    key: "cafe",
    title: "At the Café",
    description: "Order a drink and ask for the bill.",
    type: "chat",
    image: "treasure",
    durationMinutes: 6,
    xpReward: 20,
    goal: "Order a drink at a café",
  },
  {
    key: "travel",
    title: "Travel & Directions",
    description: "Find your way around town.",
    type: "audio",
    image: "earth",
    durationMinutes: 6,
    xpReward: 20,
    goal: "Ask for and understand directions",
  },
  {
    key: "shopping",
    title: "Shopping",
    description: "Ask prices and talk about what things cost.",
    type: "vocabulary",
    image: "palace",
    durationMinutes: 5,
    xpReward: 15,
    goal: "Ask how much something costs",
  },
  {
    key: "family",
    title: "Family & Friends",
    description: "Talk about the people close to you.",
    type: "chat",
    image: "mascotLogo",
    durationMinutes: 5,
    xpReward: 15,
    goal: "Name family members and friends",
  },
];

/** [word, English translation, pronunciation] — three words per topic. */
type Word = [string, string, string];

export const topicWords: Record<LanguageCode, Record<TopicKey, Word[]>> = {
  es: {
    "daily-life": [
      ["Buenos días", "Good morning", "BWEH-nohs DEE-ahs"],
      ["Buenas noches", "Good night", "BWEH-nahs NOH-chehs"],
      ["Por favor", "Please", "pohr fah-VOHR"],
    ],
    cafe: [
      ["Café", "Coffee", "kah-FEH"],
      ["Agua", "Water", "AH-gwah"],
      ["La cuenta", "The bill", "lah KWEHN-tah"],
    ],
    travel: [
      ["Estación", "Station", "ehs-tah-SYOHN"],
      ["Izquierda", "Left", "ees-KYEHR-dah"],
      ["Derecha", "Right", "deh-REH-chah"],
    ],
    shopping: [
      ["¿Cuánto cuesta?", "How much?", "KWAHN-toh KWEHS-tah"],
      ["Caro", "Expensive", "KAH-roh"],
      ["Barato", "Cheap", "bah-RAH-toh"],
    ],
    family: [
      ["Madre", "Mother", "MAH-dreh"],
      ["Padre", "Father", "PAH-dreh"],
      ["Amigo", "Friend", "ah-MEE-goh"],
    ],
  },
  fr: {
    "daily-life": [
      ["Bonsoir", "Good evening", "bon-SWAHR"],
      ["Bonne nuit", "Good night", "bun NWEE"],
      ["S'il vous plaît", "Please", "seel voo PLEH"],
    ],
    cafe: [
      ["Café", "Coffee", "kah-FAY"],
      ["Eau", "Water", "oh"],
      ["L'addition", "The bill", "lah-dee-SYON"],
    ],
    travel: [
      ["Gare", "Station", "gahr"],
      ["Gauche", "Left", "gohsh"],
      ["Droite", "Right", "drwaht"],
    ],
    shopping: [
      ["Combien ça coûte ?", "How much?", "kom-BYAN sah koot"],
      ["Cher", "Expensive", "shehr"],
      ["Bon marché", "Cheap", "bon mar-SHAY"],
    ],
    family: [
      ["Mère", "Mother", "mehr"],
      ["Père", "Father", "pehr"],
      ["Ami", "Friend", "ah-MEE"],
    ],
  },
  de: {
    "daily-life": [
      ["Guten Morgen", "Good morning", "GOO-ten MOR-gen"],
      ["Gute Nacht", "Good night", "GOO-teh nakht"],
      ["Bitte", "Please", "BIT-teh"],
    ],
    cafe: [
      ["Kaffee", "Coffee", "KAH-fay"],
      ["Wasser", "Water", "VAH-ser"],
      ["Die Rechnung", "The bill", "dee REKH-noong"],
    ],
    travel: [
      ["Bahnhof", "Station", "BAHN-hohf"],
      ["Links", "Left", "links"],
      ["Rechts", "Right", "rekhts"],
    ],
    shopping: [
      ["Wie viel kostet das?", "How much?", "vee feel KOS-tet dahs"],
      ["Teuer", "Expensive", "TOY-er"],
      ["Billig", "Cheap", "BIL-ikh"],
    ],
    family: [
      ["Mutter", "Mother", "MOOT-er"],
      ["Vater", "Father", "FAH-ter"],
      ["Freund", "Friend", "froynt"],
    ],
  },
  ja: {
    "daily-life": [
      ["おはよう", "Good morning", "o-ha-yo-o"],
      ["おやすみ", "Good night", "o-ya-su-mi"],
      ["おねがいします", "Please", "o-ne-ga-i-shi-ma-su"],
    ],
    cafe: [
      ["コーヒー", "Coffee", "ko-o-hi-i"],
      ["みず", "Water", "mi-zu"],
      ["おかんじょう", "The bill", "o-kan-jo-o"],
    ],
    travel: [
      ["えき", "Station", "e-ki"],
      ["ひだり", "Left", "hi-da-ri"],
      ["みぎ", "Right", "mi-gi"],
    ],
    shopping: [
      ["いくらですか", "How much?", "i-ku-ra des ka"],
      ["たかい", "Expensive", "ta-ka-i"],
      ["やすい", "Cheap", "ya-su-i"],
    ],
    family: [
      ["おかあさん", "Mother", "o-ka-a-san"],
      ["おとうさん", "Father", "o-to-o-san"],
      ["ともだち", "Friend", "to-mo-da-chi"],
    ],
  },
  bg: {
    "daily-life": [
      ["Добро утро", "Good morning", "DOH-broh OO-troh"],
      ["Лека нощ", "Good night", "LEH-kah nohsht"],
      ["Моля", "Please", "MOH-lyah"],
    ],
    cafe: [
      ["Кафе", "Coffee", "kah-FEH"],
      ["Вода", "Water", "voh-DAH"],
      ["Сметката", "The bill", "SMET-kah-tah"],
    ],
    travel: [
      ["Гара", "Station", "GAH-rah"],
      ["Наляво", "Left", "nah-LYAH-voh"],
      ["Надясно", "Right", "nah-DYAHS-noh"],
    ],
    shopping: [
      ["Колко струва?", "How much?", "KOHL-koh STROO-vah"],
      ["Скъпо", "Expensive", "SKUH-poh"],
      ["Евтино", "Cheap", "ev-TEE-noh"],
    ],
    family: [
      ["Майка", "Mother", "MAY-kah"],
      ["Баща", "Father", "bah-SHTAH"],
      ["Приятел", "Friend", "pree-YAH-tel"],
    ],
  },
};
