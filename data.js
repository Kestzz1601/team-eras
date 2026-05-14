// ============================================================
//  TEAM ERAS — DATA FILE
//  Edit player data dan available roles di sini
// ============================================================

// ---- RECRUIT CONFIG ----
// Ubah available roles per divisi sesuai kebutuhan
const RECRUIT_CONFIG = {
  waNumber: "6283897805131",
  minRank: "Immortal 100+",

  divisions: {
    "PHANTOM ERAS": {
      roles: ["Captain", "Jungler", "Gold Lane", "EXP Lane"],
      note: "Main competitive roster — elite players only",
    },
    "ALPHA ERAS": {
      roles: ["Mid Lane", "Roamer", "Substitute"],
      note: "Secondary competitive roster — fast meta specialists",
    },
    "ACADEMY ERAS": {
      roles: ["Jungler", "Gold Lane", "Mid Lane", "EXP Lane", "Roamer"],
      note: "Development division — rising talent welcome",
    },
    "AZORS ERAS": {
      roles: ["Captain", "Analyst", "Substitute"],
      note: "Community competitive — scrim active",
    },
    "YOXA ERAS": {
      roles: ["Gold Lane", "Mid Lane", "EXP Lane", "Roamer", "Jungler"],
      note: "Experimental division — creative playstyle",
    },
  },
};

// ---- PLAYERS DATA ----
// Setiap player: { nick, name, role, avatar, division }
// avatar: emoji atau URL gambar
// division: 'phantom' | 'alpha' | 'academy' | 'azors' | 'yoxa'

const PLAYERS = [
  // --- PHANTOM ERAS ---
  {
    nick: "RIANSTECU",
    name: "FEBRIANSYAH",
    role: "ROAM",
    avatar: "🎯",
    division: "phantom",
  },
  {
    nick: "EPANG",
    name: "EPANG",
    role: "MID LANE",
    avatar: "🐺",
    division: "phantom",
  },
  {
    nick: "AZEL X ERAS",
    name: "AMANG",
    role: "EXP",
    avatar: "⚡",
    division: "phantom",
  },
  {
    nick: "MidKing",
    name: "Dian Pratama",
    role: "Mid Lane",
    avatar: "👑",
    division: "phantom",
  },
  {
    nick: "ExpLord",
    name: "Eko Wijaya",
    role: "EXP Lane",
    avatar: "🔥",
    division: "phantom",
  },
  {
    nick: "RoamPro",
    name: "Fajar Hidayat",
    role: "Roamer",
    avatar: "🌀",
    division: "phantom",
  },
  {
    nick: "AnalystX",
    name: "Gilang Nugroho",
    role: "Analyst",
    avatar: "📊",
    division: "phantom",
  },
  {
    nick: "SubZero",
    name: "Hendra Saputra",
    role: "Substitute",
    avatar: "❄️",
    division: "phantom",
  },

  // --- ALPHA ERAS ---
  {
    nick: "BlazeFire",
    name: "Irfan Maulana",
    role: "Captain",
    avatar: "🔥",
    division: "alpha",
  },
  {
    nick: "JungleKing",
    name: "Joko Susanto",
    role: "Jungler",
    avatar: "🌿",
    division: "alpha",
  },
  {
    nick: "GoldSnipe",
    name: "Kevin Pratama",
    role: "Gold Lane",
    avatar: "🎯",
    division: "alpha",
  },
  {
    nick: "MidFlash",
    name: "Lukman Hakim",
    role: "Mid Lane",
    avatar: "⚡",
    division: "alpha",
  },
  {
    nick: "ExpBlade",
    name: "Mahendra Putra",
    role: "EXP Lane",
    avatar: "⚔️",
    division: "alpha",
  },
  {
    nick: "RoamGhost",
    name: "Nando Wibowo",
    role: "Roamer",
    avatar: "👻",
    division: "alpha",
  },
  {
    nick: "BrainAce",
    name: "Oscar Firmanto",
    role: "Analyst",
    avatar: "🧠",
    division: "alpha",
  },
  {
    nick: "SpeedSub",
    name: "Pandu Setiawan",
    role: "Substitute",
    avatar: "💨",
    division: "alpha",
  },

  // --- ACADEMY ERAS ---
  {
    nick: "RookieX",
    name: "Qori Ramadan",
    role: "Jungler",
    avatar: "🎓",
    division: "academy",
  },
  {
    nick: "FreshGold",
    name: "Rafi Akbar",
    role: "Gold Lane",
    avatar: "✨",
    division: "academy",
  },
  {
    nick: "YoungMid",
    name: "Satria Nugraha",
    role: "Mid Lane",
    avatar: "🌟",
    division: "academy",
  },
  {
    nick: "RiseExp",
    name: "Taufik Hidayat",
    role: "EXP Lane",
    avatar: "🚀",
    division: "academy",
  },
  {
    nick: "LearnRoam",
    name: "Umar Faruq",
    role: "Roamer",
    avatar: "📚",
    division: "academy",
  },
  {
    nick: "AceJungle",
    name: "Vino Pratama",
    role: "Jungler",
    avatar: "🌲",
    division: "academy",
  },
  {
    nick: "GoldWave",
    name: "Wahyu Santoso",
    role: "Gold Lane",
    avatar: "🌊",
    division: "academy",
  },
  {
    nick: "MidStar",
    name: "Xander Kusuma",
    role: "Mid Lane",
    avatar: "💫",
    division: "academy",
  },

  // --- AZORS ERAS ---
  {
    nick: "SwordX",
    name: "Yogi Maulana",
    role: "Captain",
    avatar: "⚔️",
    division: "azors",
  },
  {
    nick: "StrikeZ",
    name: "Zaki Rahman",
    role: "Jungler",
    avatar: "⚡",
    division: "azors",
  },
  {
    nick: "GoldAzor",
    name: "Aldi Prasetyo",
    role: "Gold Lane",
    avatar: "🥇",
    division: "azors",
  },
  {
    nick: "MidAzor",
    name: "Bagas Wicaksono",
    role: "Mid Lane",
    avatar: "🗡️",
    division: "azors",
  },
  {
    nick: "ExpAzor",
    name: "Candra Permana",
    role: "EXP Lane",
    avatar: "🔱",
    division: "azors",
  },
  {
    nick: "RoamAzor",
    name: "Dendi Surya",
    role: "Roamer",
    avatar: "🛡️",
    division: "azors",
  },
  {
    nick: "BrainAzor",
    name: "Edwin Santana",
    role: "Analyst",
    avatar: "🔍",
    division: "azors",
  },
  {
    nick: "SubAzor",
    name: "Farel Budiman",
    role: "Substitute",
    avatar: "💪",
    division: "azors",
  },

  // --- YOXA ERAS ---
  {
    nick: "StarLord",
    name: "Galih Ramadhan",
    role: "Captain",
    avatar: "🌟",
    division: "yoxa",
  },
  {
    nick: "NovaStar",
    name: "Haris Pratama",
    role: "Jungler",
    avatar: "🌌",
    division: "yoxa",
  },
  {
    nick: "GoldYoxa",
    name: "Ivan Saputra",
    role: "Gold Lane",
    avatar: "💛",
    division: "yoxa",
  },
  {
    nick: "MidNova",
    name: "Joni Susanto",
    role: "Mid Lane",
    avatar: "🌠",
    division: "yoxa",
  },
  {
    nick: "ExpYoxa",
    name: "Krisna Murti",
    role: "EXP Lane",
    avatar: "🌙",
    division: "yoxa",
  },
  {
    nick: "RoamYoxa",
    name: "Lukas Wibisono",
    role: "Roamer",
    avatar: "☄️",
    division: "yoxa",
  },
  {
    nick: "BrainY",
    name: "Marcel Chandra",
    role: "Analyst",
    avatar: "🔮",
    division: "yoxa",
  },
  {
    nick: "SubYoxa",
    name: "Nanda Kurnia",
    role: "Substitute",
    avatar: "🌈",
    division: "yoxa",
  },
];

// ---- DIVISION COLOR MAP ----
const DIV_COLORS = {
  phantom: "#FFD700",
  alpha: "#FF6B35",
  academy: "#00D4FF",
  azors: "#9B59B6",
  yoxa: "#00FF88",
};
