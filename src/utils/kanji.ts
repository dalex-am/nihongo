export interface IKanjiItem {
  char: string; // 汉字
  ru: string; // 俄语释义
  on: string[]; // онъёми (ромадзи)
  kun: string[]; // кунъёми (ромадзи)
}

export interface IKanjiGroups {
  numbers: IKanjiItem[];
  time: IKanjiItem[];
  people: IKanjiItem[];
  nature: IKanjiItem[];
  directions: IKanjiItem[];
  places: IKanjiItem[];
  actions: IKanjiItem[];
  adjectives: IKanjiItem[];
}

export const KANJI_TITLES: Record<keyof IKanjiGroups, string> = {
  numbers: "Числа и деньги",
  time: "Время",
  people: "Люди и семья",
  nature: "Природа",
  directions: "Направления",
  places: "Места и вещи",
  actions: "Действия",
  adjectives: "Прилагательные",
};

export const kanjiN5Groups: IKanjiGroups = {
  numbers: [
    { char: "一", ru: "один", on: ["ichi", "itsu"], kun: ["hito"] },
    { char: "二", ru: "два", on: ["ni"], kun: ["futa"] },
    { char: "三", ru: "три", on: ["san"], kun: ["mi"] },
    { char: "四", ru: "четыре", on: ["shi"], kun: ["yon", "yo"] },
    { char: "五", ru: "пять", on: ["go"], kun: ["itsu"] },
    { char: "六", ru: "шесть", on: ["roku"], kun: ["mu"] },
    { char: "七", ru: "семь", on: ["shichi"], kun: ["nana"] },
    { char: "八", ru: "восемь", on: ["hachi"], kun: ["ya"] },
    { char: "九", ru: "девять", on: ["kyuu", "ku"], kun: ["kokono"] },
    { char: "十", ru: "десять", on: ["juu"], kun: ["to"] },
    { char: "百", ru: "сто", on: ["hyaku"], kun: [] },
    { char: "千", ru: "тысяча", on: ["sen"], kun: ["chi"] },
    { char: "万", ru: "десять тысяч", on: ["man"], kun: [] },
    { char: "円", ru: "иена", on: ["en"], kun: ["maru"] },
  ],

  time: [
    { char: "日", ru: "день, солнце", on: ["nichi", "jitsu"], kun: ["hi", "ka"] },
    { char: "月", ru: "месяц, луна", on: ["getsu", "gatsu"], kun: ["tsuki"] },
    { char: "年", ru: "год", on: ["nen"], kun: ["toshi"] },
    { char: "時", ru: "время, час", on: ["ji"], kun: ["toki"] },
    { char: "今", ru: "сейчас", on: ["kon"], kun: ["ima"] },
    { char: "午", ru: "полдень", on: ["go"], kun: [] },
    { char: "前", ru: "до, перед", on: ["zen"], kun: ["mae"] },
    { char: "後", ru: "после, позади", on: ["go", "kou"], kun: ["ushiro", "ato"] },
    { char: "半", ru: "половина", on: ["han"], kun: ["naka"] },
    { char: "毎", ru: "каждый", on: ["mai"], kun: [] },
    { char: "間", ru: "между, промежуток", on: ["kan", "ken"], kun: ["aida", "ma"] },
  ],

  people: [
    { char: "人", ru: "человек", on: ["jin", "nin"], kun: ["hito"] },
    { char: "男", ru: "мужчина", on: ["dan", "nan"], kun: ["otoko"] },
    { char: "女", ru: "женщина", on: ["jo", "nyo"], kun: ["onna"] },
    { char: "子", ru: "ребёнок", on: ["shi"], kun: ["ko"] },
    { char: "友", ru: "друг", on: ["yuu"], kun: ["tomo"] },
    { char: "父", ru: "отец", on: ["fu"], kun: ["chichi", "tou"] },
    { char: "母", ru: "мать", on: ["bo"], kun: ["haha", "kaa"] },
    { char: "名", ru: "имя", on: ["mei", "myou"], kun: ["na"] },
  ],

  nature: [
    { char: "山", ru: "гора", on: ["san"], kun: ["yama"] },
    { char: "川", ru: "река", on: ["sen"], kun: ["kawa"] },
    { char: "水", ru: "вода", on: ["sui"], kun: ["mizu"] },
    { char: "火", ru: "огонь", on: ["ka"], kun: ["hi"] },
    { char: "木", ru: "дерево", on: ["moku"], kun: ["ki"] },
    { char: "土", ru: "земля", on: ["do", "to"], kun: ["tsuchi"] },
    { char: "天", ru: "небо", on: ["ten"], kun: ["ama"] },
    { char: "雨", ru: "дождь", on: ["u"], kun: ["ame"] },
  ],

  directions: [
    { char: "東", ru: "восток", on: ["tou"], kun: ["higashi"] },
    { char: "西", ru: "запад", on: ["sei", "sai"], kun: ["nishi"] },
    { char: "南", ru: "юг", on: ["nan"], kun: ["minami"] },
    { char: "北", ru: "север", on: ["hoku"], kun: ["kita"] },
    { char: "上", ru: "верх", on: ["jou"], kun: ["ue", "kami"] },
    { char: "下", ru: "низ", on: ["ka", "ge"], kun: ["shita", "sita"] },
    { char: "中", ru: "внутри, середина", on: ["chuu"], kun: ["naka"] },
    { char: "外", ru: "снаружи", on: ["gai", "ge"], kun: ["soto"] },
    { char: "右", ru: "право", on: ["u", "yuu"], kun: ["migi"] },
    { char: "左", ru: "лево", on: ["sa"], kun: ["hidari"] },
  ],

  places: [
    { char: "国", ru: "страна", on: ["koku"], kun: ["kuni"] },
    { char: "学", ru: "учёба", on: ["gaku"], kun: ["mana"] },
    { char: "校", ru: "школа", on: ["kou"], kun: [] },
    { char: "本", ru: "книга, основа", on: ["hon"], kun: ["moto"] },
    { char: "電", ru: "электричество", on: ["den"], kun: [] },
    { char: "車", ru: "машина, колесо", on: ["sha"], kun: ["kuruma"] },
    { char: "語", ru: "язык", on: ["go"], kun: ["kata"] },
    { char: "気", ru: "дух, энергия", on: ["ki", "ke"], kun: [] },
  ],

  actions: [
    { char: "見", ru: "видеть", on: ["ken"], kun: ["mi"] },
    { char: "行", ru: "идти", on: ["kou", "gyou"], kun: ["i", "yu"] },
    { char: "来", ru: "приходить", on: ["rai"], kun: ["ku", "ki"] },
    { char: "出", ru: "выходить", on: ["shutsu"], kun: ["de"] },
    { char: "入", ru: "входить", on: ["nyuu"], kun: ["hai", "i"] },
    { char: "話", ru: "говорить", on: ["wa"], kun: ["hana"] },
    { char: "書", ru: "писать", on: ["sho"], kun: ["ka"] },
    { char: "聞", ru: "слышать, спрашивать", on: ["bun", "mon"], kun: ["ki"] },
    { char: "食", ru: "есть", on: ["shoku"], kun: ["ta"] },
    { char: "読", ru: "читать", on: ["doku"], kun: ["to", "yo"] },
    { char: "休", ru: "отдыхать", on: ["kyuu"], kun: ["yasu"] },
  ],

  adjectives: [
    { char: "大", ru: "большой", on: ["dai", "tai"], kun: ["oo"] },
    { char: "小", ru: "маленький", on: ["shou"], kun: ["chii", "ko"] },
    { char: "高", ru: "высокий, дорогой", on: ["kou"], kun: ["taka"] },
    { char: "安", ru: "дешёвый, спокойный", on: ["an"], kun: ["yasu"] },
    { char: "新", ru: "новый", on: ["shin"], kun: ["atara"] },
    { char: "古", ru: "старый", on: ["ko"], kun: ["furu"] },
    { char: "長", ru: "длинный", on: ["chou"], kun: ["naga"] },
    { char: "短", ru: "короткий", on: ["tan"], kun: ["mijika"] },
    { char: "白", ru: "белый", on: ["haku"], kun: ["shiro"] },
    { char: "黑", ru: "чёрный", on: ["koku"], kun: ["kuro"] },
  ],
};
