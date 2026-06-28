/* =========================================================
   data.js — Data statis: jadwal, bendera, daftar negara
   Waktu pertandingan menggunakan WIB (UTC+7)
   ========================================================= */

const COUNTRY_FLAGS = {
  // Peserta WC 2026 (dengan nama Indonesia)
  "Amerika Serikat": "🇺🇸", "USA": "🇺🇸",
  "Meksiko": "🇲🇽",
  "Kanada": "🇨🇦",
  "Panama": "🇵🇦",
  "Haiti": "🇭🇹",
  "Kuraçao": "🇨🇼",
  "Brasil": "🇧🇷",
  "Argentina": "🇦🇷",
  "Kolombia": "🇨🇴",
  "Uruguay": "🇺🇾",
  "Ekuador": "🇪🇨",
  "Paraguay": "🇵🇾",
  "Prancis": "🇫🇷",
  "Spanyol": "🇪🇸",
  "Inggris": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "Jerman": "🇩🇪",
  "Portugal": "🇵🇹",
  "Belanda": "🇳🇱",
  "Belgia": "🇧🇪",
  "Kroasia": "🇭🇷",
  "Swiss": "🇨🇭",
  "Denmark": "🇩🇰",
  "Austria": "🇦🇹",
  "Skotlandia": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  "Norwegia": "🇳🇴",
  "Swedia": "🇸🇪",
  "Turki": "🇹🇷",
  "Bosnia": "🇧🇦",
  "Republik Ceko": "🇨🇿",
  "Maroko": "🇲🇦",
  "Senegal": "🇸🇳",
  "Nigeria": "🇳🇬",
  "Mesir": "🇪🇬",
  "Ghana": "🇬🇭",
  "Pantai Gading": "🇨🇮",
  "Aljazair": "🇩🇿",
  "Tunisia": "🇹🇳",
  "Afrika Selatan": "🇿🇦",
  "Kongo DR": "🇨🇩",
  "Tanjung Verde": "🇨🇻",
  "Jepang": "🇯🇵",
  "Korea Selatan": "🇰🇷",
  "Arab Saudi": "🇸🇦",
  "Australia": "🇦🇺",
  "Iran": "🇮🇷",
  "Qatar": "🇶🇦",
  "Uzbekistan": "🇺🇿",
  "Yordania": "🇯🇴",
  "Irak": "🇮🇶",
  "Selandia Baru": "🇳🇿",
  "Kolombia": "🇨🇴",
  "Ekuador": "🇪🇨",
};

// Nama dalam bahasa Inggris (sesuai data dari sumber) → map ke bahasa Indonesia
const TEAM_NAME_MAP = {
  "Mexico": "Meksiko",
  "South Africa": "Afrika Selatan",
  "Korea Republic": "Korea Selatan",
  "Czechia": "Republik Ceko",
  "Canada": "Kanada",
  "Bosnia and Herzegovina": "Bosnia",
  "Switzerland": "Swiss",
  "Qatar": "Qatar",
  "Brazil": "Brasil",
  "Morocco": "Maroko",
  "Scotland": "Skotlandia",
  "Haiti": "Haiti",
  "United States": "Amerika Serikat",
  "Australia": "Australia",
  "Türkiye": "Turki",
  "Paraguay": "Paraguay",
  "Germany": "Jerman",
  "Curaçao": "Kuraçao",
  "Ivory Coast": "Pantai Gading",
  "Ecuador": "Ekuador",
  "Netherlands": "Belanda",
  "Japan": "Jepang",
  "Sweden": "Swedia",
  "Tunisia": "Tunisia",
  "Belgium": "Belgia",
  "Egypt": "Mesir",
  "Iran": "Iran",
  "New Zealand": "Selandia Baru",
  "Spain": "Spanyol",
  "Cape Verde": "Tanjung Verde",
  "Saudi Arabia": "Arab Saudi",
  "Uruguay": "Uruguay",
  "England": "Inggris",
  "Croatia": "Kroasia",
  "Ghana": "Ghana",
  "Panama": "Panama",
  "France": "Prancis",
  "Norway": "Norwegia",
  "Senegal": "Senegal",
  "Iraq": "Irak",
  "Portugal": "Portugal",
  "DR Congo": "Kongo DR",
  "Colombia": "Kolombia",
  "Uzbekistan": "Uzbekistan",
  "Argentina": "Argentina",
  "Jordan": "Yordania",
  "Algeria": "Aljazair",
  "Austria": "Austria",
};

function getFlag(name) {
  if (!name || name.startsWith("Pemenang") || name === "TBD") return "🏳️";
  return COUNTRY_FLAGS[name] || "🏳️";
}

const COUNTRY_LIST = Object.keys(COUNTRY_FLAGS).filter(n => n !== "USA");

/* =========================================================
   GRUP A: Meksiko, Afrika Selatan, Korea Selatan, Rep. Ceko
   ========================================================= */
const MATCHES_GROUP_A = [
  { id: "ga-1", stage: "Grup A", group: "A", date: "11 Jun 2026", kickoffISO: "2026-06-11T21:00:00-06:00", venue: "Estadio Azteca, Mexico City", teamA: "Meksiko", teamB: "Afrika Selatan", resultA: 2, resultB: 0 },
  { id: "ga-2", stage: "Grup A", group: "A", date: "11 Jun 2026", kickoffISO: "2026-06-11T16:00:00-05:00", venue: "Estadio Akron, Guadalajara", teamA: "Korea Selatan", teamB: "Republik Ceko", resultA: 2, resultB: 1 },
  { id: "ga-3", stage: "Grup A", group: "A", date: "18 Jun 2026", kickoffISO: "2026-06-18T12:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Republik Ceko", teamB: "Afrika Selatan", resultA: 1, resultB: 1 },
  { id: "ga-4", stage: "Grup A", group: "A", date: "18 Jun 2026", kickoffISO: "2026-06-18T22:00:00-06:00", venue: "Estadio Azteca, Mexico City", teamA: "Meksiko", teamB: "Korea Selatan", resultA: 1, resultB: 0 },
  { id: "ga-5", stage: "Grup A", group: "A", date: "24 Jun 2026", kickoffISO: "2026-06-24T21:00:00-06:00", venue: "Estadio Azteca, Mexico City", teamA: "Meksiko", teamB: "Republik Ceko", resultA: 3, resultB: 0 },
  { id: "ga-6", stage: "Grup A", group: "A", date: "24 Jun 2026", kickoffISO: "2026-06-24T21:00:00-05:00", venue: "Estadio BBVA, Monterrey", teamA: "Afrika Selatan", teamB: "Korea Selatan", resultA: 1, resultB: 0 },
];

/* =========================================================
   GRUP B: Kanada, Bosnia, Swiss, Qatar
   ========================================================= */
const MATCHES_GROUP_B = [
  { id: "gb-1", stage: "Grup B", group: "B", date: "12 Jun 2026", kickoffISO: "2026-06-12T20:00:00-04:00", venue: "BMO Field, Toronto", teamA: "Kanada", teamB: "Bosnia", resultA: 1, resultB: 1 },
  { id: "gb-2", stage: "Grup B", group: "B", date: "13 Jun 2026", kickoffISO: "2026-06-13T12:00:00-07:00", venue: "Levi's Stadium, San Francisco Bay Area", teamA: "Swiss", teamB: "Qatar", resultA: 1, resultB: 1 },
  { id: "gb-3", stage: "Grup B", group: "B", date: "18 Jun 2026", kickoffISO: "2026-06-18T15:00:00-07:00", venue: "SoFi Stadium, Los Angeles", teamA: "Swiss", teamB: "Bosnia", resultA: 4, resultB: 1 },
  { id: "gb-4", stage: "Grup B", group: "B", date: "18 Jun 2026", kickoffISO: "2026-06-18T15:00:00-04:00", venue: "BMO Field, Toronto", teamA: "Kanada", teamB: "Qatar", resultA: 6, resultB: 0 },
  { id: "gb-5", stage: "Grup B", group: "B", date: "24 Jun 2026", kickoffISO: "2026-06-24T15:00:00-07:00", venue: "BC Place, Vancouver", teamA: "Swiss", teamB: "Kanada", resultA: 3, resultB: 1 },
  { id: "gb-6", stage: "Grup B", group: "B", date: "24 Jun 2026", kickoffISO: "2026-06-24T15:00:00-07:00", venue: "Lumen Field, Seattle", teamA: "Bosnia", teamB: "Qatar", resultA: 3, resultB: 1 },
];

/* =========================================================
   GRUP C: Brasil, Maroko, Skotlandia, Haiti
   ========================================================= */
const MATCHES_GROUP_C = [
  { id: "gc-1", stage: "Grup C", group: "C", date: "13 Jun 2026", kickoffISO: "2026-06-13T13:00:00-05:00", venue: "AT&T Stadium, Dallas", teamA: "Brasil", teamB: "Maroko", resultA: 1, resultB: 1 },
  { id: "gc-2", stage: "Grup C", group: "C", date: "13 Jun 2026", kickoffISO: "2026-06-13T16:00:00-05:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Skotlandia", teamB: "Haiti", resultA: 1, resultB: 0 },
  { id: "gc-3", stage: "Grup C", group: "C", date: "19 Jun 2026", kickoffISO: "2026-06-19T14:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Skotlandia", teamB: "Maroko", resultA: 0, resultB: 1 },
  { id: "gc-4", stage: "Grup C", group: "C", date: "19 Jun 2026", kickoffISO: "2026-06-19T19:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Brasil", teamB: "Haiti", resultA: 3, resultB: 1 },
  { id: "gc-5", stage: "Grup C", group: "C", date: "24 Jun 2026", kickoffISO: "2026-06-24T18:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Brasil", teamB: "Skotlandia", resultA: 2, resultB: 2 },
  { id: "gc-6", stage: "Grup C", group: "C", date: "24 Jun 2026", kickoffISO: "2026-06-24T18:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Maroko", teamB: "Haiti", resultA: 1, resultB: 0 },
];

/* =========================================================
   GRUP D: Amerika Serikat, Paraguay, Australia, Turki
   ========================================================= */
const MATCHES_GROUP_D = [
  { id: "gd-1", stage: "Grup D", group: "D", date: "12 Jun 2026", kickoffISO: "2026-06-12T15:00:00-07:00", venue: "SoFi Stadium, Los Angeles", teamA: "Amerika Serikat", teamB: "Paraguay", resultA: 4, resultB: 1 },
  { id: "gd-2", stage: "Grup D", group: "D", date: "13 Jun 2026", kickoffISO: "2026-06-13T14:00:00-07:00", venue: "BC Place, Vancouver", teamA: "Australia", teamB: "Turki", resultA: 2, resultB: 0 },
  { id: "gd-3", stage: "Grup D", group: "D", date: "19 Jun 2026", kickoffISO: "2026-06-19T18:00:00-04:00", venue: "SoFi Stadium, Los Angeles", teamA: "Amerika Serikat", teamB: "Australia", resultA: 2, resultB: 0 },
  { id: "gd-4", stage: "Grup D", group: "D", date: "19 Jun 2026", kickoffISO: "2026-06-19T14:00:00-07:00", venue: "Levi's Stadium, San Francisco Bay Area", teamA: "Turki", teamB: "Paraguay", resultA: 0, resultB: 1 },
  { id: "gd-5", stage: "Grup D", group: "D", date: "25 Jun 2026", kickoffISO: "2026-06-25T20:00:00-07:00", venue: "SoFi Stadium, Los Angeles", teamA: "Turki", teamB: "Amerika Serikat", resultA: 3, resultB: 2 },
  { id: "gd-6", stage: "Grup D", group: "D", date: "25 Jun 2026", kickoffISO: "2026-06-25T20:00:00-07:00", venue: "Levi's Stadium, San Francisco Bay Area", teamA: "Paraguay", teamB: "Australia", resultA: 0, resultB: 0 },
];

/* =========================================================
   GRUP E: Jerman, Kuraçao, Pantai Gading, Ekuador
   ========================================================= */
const MATCHES_GROUP_E = [
  { id: "ge-1", stage: "Grup E", group: "E", date: "14 Jun 2026", kickoffISO: "2026-06-14T13:00:00-05:00", venue: "NRG Stadium, Houston", teamA: "Jerman", teamB: "Kuraçao", resultA: 7, resultB: 1 },
  { id: "ge-2", stage: "Grup E", group: "E", date: "14 Jun 2026", kickoffISO: "2026-06-14T16:00:00-04:00", venue: "BMO Field, Toronto", teamA: "Pantai Gading", teamB: "Ekuador", resultA: 1, resultB: 0 },
  { id: "ge-3", stage: "Grup E", group: "E", date: "20 Jun 2026", kickoffISO: "2026-06-20T16:00:00-04:00", venue: "BMO Field, Toronto", teamA: "Jerman", teamB: "Pantai Gading", resultA: 2, resultB: 1 },
  { id: "ge-4", stage: "Grup E", group: "E", date: "20 Jun 2026", kickoffISO: "2026-06-20T16:00:00-04:00", venue: "NRG Stadium, Houston", teamA: "Ekuador", teamB: "Kuraçao", resultA: 0, resultB: 0 },
  { id: "ge-5", stage: "Grup E", group: "E", date: "25 Jun 2026", kickoffISO: "2026-06-25T22:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Ekuador", teamB: "Jerman", resultA: 2, resultB: 1 },
  { id: "ge-6", stage: "Grup E", group: "E", date: "25 Jun 2026", kickoffISO: "2026-06-25T22:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Kuraçao", teamB: "Pantai Gading", resultA: 0, resultB: 2 },
];

/* =========================================================
   GRUP F: Belanda, Jepang, Swedia, Tunisia
   ========================================================= */
const MATCHES_GROUP_F = [
  { id: "gf-1", stage: "Grup F", group: "F", date: "14 Jun 2026", kickoffISO: "2026-06-14T14:00:00-05:00", venue: "AT&T Stadium, Dallas", teamA: "Belanda", teamB: "Jepang", resultA: 2, resultB: 2 },
  { id: "gf-2", stage: "Grup F", group: "F", date: "14 Jun 2026", kickoffISO: "2026-06-14T21:00:00-05:00", venue: "Estadio BBVA, Monterrey", teamA: "Swedia", teamB: "Tunisia", resultA: 5, resultB: 1 },
  { id: "gf-3", stage: "Grup F", group: "F", date: "20 Jun 2026", kickoffISO: "2026-06-20T13:00:00-05:00", venue: "NRG Stadium, Houston", teamA: "Belanda", teamB: "Swedia", resultA: 5, resultB: 1 },
  { id: "gf-4", stage: "Grup F", group: "F", date: "20 Jun 2026", kickoffISO: "2026-06-20T16:00:00-05:00", venue: "AT&T Stadium, Dallas", teamA: "Jepang", teamB: "Tunisia", resultA: 4, resultB: 0 },
  { id: "gf-5", stage: "Grup F", group: "F", date: "25 Jun 2026", kickoffISO: "2026-06-25T19:00:00-05:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Jepang", teamB: "Swedia", resultA: 1, resultB: 1 },
  { id: "gf-6", stage: "Grup F", group: "F", date: "26 Jun 2026", kickoffISO: "2026-06-26T00:00:00-05:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Belanda", teamB: "Tunisia", resultA: 3, resultB: 1 },
];

/* =========================================================
   GRUP G: Belgia, Mesir, Iran, Selandia Baru
   ========================================================= */
const MATCHES_GROUP_G = [
  { id: "gg-1", stage: "Grup G", group: "G", date: "15 Jun 2026", kickoffISO: "2026-06-15T16:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Belgia", teamB: "Mesir", resultA: 1, resultB: 1 },
  { id: "gg-2", stage: "Grup G", group: "G", date: "15 Jun 2026", kickoffISO: "2026-06-15T19:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Iran", teamB: "Selandia Baru", resultA: 2, resultB: 2 },
  { id: "gg-3", stage: "Grup G", group: "G", date: "21 Jun 2026", kickoffISO: "2026-06-21T14:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Belgia", teamB: "Iran", resultA: 0, resultB: 0 },
  { id: "gg-4", stage: "Grup G", group: "G", date: "21 Jun 2026", kickoffISO: "2026-06-21T17:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Mesir", teamB: "Selandia Baru", resultA: 3, resultB: 1 },
  { id: "gg-5", stage: "Grup G", group: "G", date: "26 Jun 2026", kickoffISO: "2026-06-26T18:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Mesir", teamB: "Iran", resultA: 1, resultB: 1 },
  { id: "gg-6", stage: "Grup G", group: "G", date: "26 Jun 2026", kickoffISO: "2026-06-26T21:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Belgia", teamB: "Selandia Baru", resultA: 5, resultB: 1 },
];

/* =========================================================
   GRUP H: Spanyol, Tanjung Verde, Arab Saudi, Uruguay
   ========================================================= */
const MATCHES_GROUP_H = [
  { id: "gh-1", stage: "Grup H", group: "H", date: "15 Jun 2026", kickoffISO: "2026-06-15T12:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Spanyol", teamB: "Tanjung Verde", resultA: 0, resultB: 0 },
  { id: "gh-2", stage: "Grup H", group: "H", date: "15 Jun 2026", kickoffISO: "2026-06-15T15:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Arab Saudi", teamB: "Uruguay", resultA: 1, resultB: 1 },
  { id: "gh-3", stage: "Grup H", group: "H", date: "21 Jun 2026", kickoffISO: "2026-06-21T13:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Spanyol", teamB: "Arab Saudi", resultA: 4, resultB: 0 },
  { id: "gh-4", stage: "Grup H", group: "H", date: "21 Jun 2026", kickoffISO: "2026-06-21T16:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Tanjung Verde", teamB: "Uruguay", resultA: 0, resultB: 2 },
  { id: "gh-5", stage: "Grup H", group: "H", date: "27 Jun 2026", kickoffISO: "2026-06-27T15:00:00-05:00", venue: "Estadio Akron, Guadalajara", teamA: "Spanyol", teamB: "Uruguay", resultA: null, resultB: null },
  { id: "gh-6", stage: "Grup H", group: "H", date: "27 Jun 2026", kickoffISO: "2026-06-27T15:00:00-05:00", venue: "Estadio Akron, Guadalajara", teamA: "Arab Saudi", teamB: "Tanjung Verde", resultA: null, resultB: null },
];

/* =========================================================
   GRUP I: Inggris, Kroasia, Ghana, Panama
   ========================================================= */
const MATCHES_GROUP_I = [
  { id: "gi-1", stage: "Grup I", group: "I", date: "17 Jun 2026", kickoffISO: "2026-06-17T14:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Inggris", teamB: "Kroasia", resultA: 4, resultB: 2 },
  { id: "gi-2", stage: "Grup I", group: "I", date: "17 Jun 2026", kickoffISO: "2026-06-17T17:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Ghana", teamB: "Panama", resultA: 1, resultB: 0 },
  { id: "gi-3", stage: "Grup I", group: "I", date: "23 Jun 2026", kickoffISO: "2026-06-23T14:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Inggris", teamB: "Ghana", resultA: 0, resultB: 0 },
  { id: "gi-4", stage: "Grup I", group: "I", date: "23 Jun 2026", kickoffISO: "2026-06-23T17:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Kroasia", teamB: "Panama", resultA: 1, resultB: 0 },
  { id: "gi-5", stage: "Grup I", group: "I", date: "27 Jun 2026", kickoffISO: "2026-06-27T17:00:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Panama", teamB: "Inggris", resultA: null, resultB: null },
  { id: "gi-6", stage: "Grup I", group: "I", date: "27 Jun 2026", kickoffISO: "2026-06-27T17:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Kroasia", teamB: "Ghana", resultA: null, resultB: null },
];

/* =========================================================
   GRUP J: Prancis, Norwegia, Senegal, Irak
   ========================================================= */
const MATCHES_GROUP_J = [
  { id: "gj-1", stage: "Grup J", group: "J", date: "17 Jun 2026", kickoffISO: "2026-06-17T13:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Prancis", teamB: "Senegal", resultA: 4, resultB: 1 },
  { id: "gj-2", stage: "Grup J", group: "J", date: "17 Jun 2026", kickoffISO: "2026-06-17T16:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Irak", teamB: "Norwegia", resultA: null, resultB: null },
  { id: "gj-3", stage: "Grup J", group: "J", date: "23 Jun 2026", kickoffISO: "2026-06-23T14:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Prancis", teamB: "Irak", resultA: 3, resultB: 2 },
  { id: "gj-4", stage: "Grup J", group: "J", date: "23 Jun 2026", kickoffISO: "2026-06-23T14:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Norwegia", teamB: "Senegal", resultA: null, resultB: null },
  { id: "gj-5", stage: "Grup J", group: "J", date: "27 Jun 2026", kickoffISO: "2026-06-27T21:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Prancis", teamB: "Norwegia", resultA: null, resultB: null },
  { id: "gj-6", stage: "Grup J", group: "J", date: "27 Jun 2026", kickoffISO: "2026-06-27T21:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Senegal", teamB: "Irak", resultA: null, resultB: null },
];

/* =========================================================
   GRUP K: Portugal, Kongo DR, Kolombia, Uzbekistan
   ========================================================= */
const MATCHES_GROUP_K = [
  { id: "gk-1", stage: "Grup K", group: "K", date: "17 Jun 2026", kickoffISO: "2026-06-17T13:00:00-05:00", venue: "NRG Stadium, Houston", teamA: "Portugal", teamB: "Kongo DR", resultA: 1, resultB: 1 },
  { id: "gk-2", stage: "Grup K", group: "K", date: "17 Jun 2026", kickoffISO: "2026-06-17T16:00:00-05:00", venue: "NRG Stadium, Houston", teamA: "Kolombia", teamB: "Uzbekistan", resultA: 3, resultB: 1 },
  { id: "gk-3", stage: "Grup K", group: "K", date: "23 Jun 2026", kickoffISO: "2026-06-23T15:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Portugal", teamB: "Uzbekistan", resultA: 5, resultB: 0 },
  { id: "gk-4", stage: "Grup K", group: "K", date: "23 Jun 2026", kickoffISO: "2026-06-23T15:00:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Kolombia", teamB: "Kongo DR", resultA: 1, resultB: 0 },
  { id: "gk-5", stage: "Grup K", group: "K", date: "27 Jun 2026", kickoffISO: "2026-06-27T19:30:00-04:00", venue: "Hard Rock Stadium, Miami", teamA: "Kolombia", teamB: "Portugal", resultA: null, resultB: null },
  { id: "gk-6", stage: "Grup K", group: "K", date: "27 Jun 2026", kickoffISO: "2026-06-27T19:30:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Kongo DR", teamB: "Uzbekistan", resultA: null, resultB: null },
];

/* =========================================================
   GRUP L: Argentina, Yordania, Aljazair, Austria
   ========================================================= */
const MATCHES_GROUP_L = [
  { id: "gl-1", stage: "Grup L", group: "L", date: "15 Jun 2026", kickoffISO: "2026-06-15T12:00:00-05:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Argentina", teamB: "Aljazair", resultA: null, resultB: null },
  { id: "gl-2", stage: "Grup L", group: "L", date: "15 Jun 2026", kickoffISO: "2026-06-15T15:00:00-05:00", venue: "Lumen Field, Seattle", teamA: "Yordania", teamB: "Austria", resultA: null, resultB: null },
  { id: "gl-3", stage: "Grup L", group: "L", date: "21 Jun 2026", kickoffISO: "2026-06-21T12:00:00-05:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Argentina", teamB: "Yordania", resultA: null, resultB: null },
  { id: "gl-4", stage: "Grup L", group: "L", date: "21 Jun 2026", kickoffISO: "2026-06-21T15:00:00-05:00", venue: "Lumen Field, Seattle", teamA: "Austria", teamB: "Aljazair", resultA: null, resultB: null },
  { id: "gl-5", stage: "Grup L", group: "L", date: "27 Jun 2026", kickoffISO: "2026-06-27T22:00:00-04:00", venue: "Lumen Field, Seattle", teamA: "Aljazair", teamB: "Austria", resultA: null, resultB: null },
  { id: "gl-6", stage: "Grup L", group: "L", date: "27 Jun 2026", kickoffISO: "2026-06-27T22:00:00-04:00", venue: "Arrowhead Stadium, Kansas City", teamA: "Yordania", teamB: "Argentina", resultA: null, resultB: null },
];

/* Gabungan semua pertandingan grup */
const ALL_GROUP_MATCHES = [
  ...MATCHES_GROUP_A,
  ...MATCHES_GROUP_B,
  ...MATCHES_GROUP_C,
  ...MATCHES_GROUP_D,
  ...MATCHES_GROUP_E,
  ...MATCHES_GROUP_F,
  ...MATCHES_GROUP_G,
  ...MATCHES_GROUP_H,
  ...MATCHES_GROUP_I,
  ...MATCHES_GROUP_J,
  ...MATCHES_GROUP_K,
  ...MATCHES_GROUP_L,
];

/* =========================================================
   BABAK 16 BESAR (Round of 32 → renamed Babak 32 Besar in WC2026)
   ========================================================= */
const MATCHES_R16 = [
  { id: "r16-1", stage: "Babak 32 Besar", date: "28 Jun 2026", kickoffISO: "2026-06-28T15:00:00-07:00", venue: "SoFi Stadium, Los Angeles", teamA: "Kanada", teamB: "Afrika Selatan" },
  { id: "r16-2", stage: "Babak 32 Besar", date: "29 Jun 2026", kickoffISO: "2026-06-29T13:00:00-05:00", venue: "NRG Stadium, Houston", teamA: "Brasil", teamB: "Jepang" },
  { id: "r16-3", stage: "Babak 32 Besar", date: "29 Jun 2026", kickoffISO: "2026-06-29T16:30:00-04:00", venue: "Gillette Stadium, Boston", teamA: "Jerman", teamB: "Pemenang Grup A/B/C/D/F" },
  { id: "r16-4", stage: "Babak 32 Besar", date: "29 Jun 2026", kickoffISO: "2026-06-29T21:00:00-05:00", venue: "Estadio BBVA, Monterrey", teamA: "Belanda", teamB: "Maroko" },
  { id: "r16-5", stage: "Babak 32 Besar", date: "30 Jun 2026", kickoffISO: "2026-06-30T13:00:00-05:00", venue: "AT&T Stadium, Dallas", teamA: "Pantai Gading", teamB: "Norwegia" },
  { id: "r16-6", stage: "Babak 32 Besar", date: "30 Jun 2026", kickoffISO: "2026-06-30T17:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Prancis", teamB: "Pemenang Grup C/D/F/G/H" },
  { id: "r16-7", stage: "Babak 32 Besar", date: "30 Jun 2026", kickoffISO: "2026-06-30T21:00:00-06:00", venue: "Estadio Azteca, Mexico City", teamA: "Meksiko", teamB: "Pemenang Grup C/E/F/H/I" },
  { id: "r16-8", stage: "Babak 32 Besar", date: "1 Jul 2026", kickoffISO: "2026-07-01T12:00:00-04:00", venue: "Mercedes-Benz Stadium, Atlanta", teamA: "Pemenang Grup L", teamB: "Pemenang Grup E/H/I/J/K" },
  { id: "r16-9", stage: "Babak 32 Besar", date: "1 Jul 2026", kickoffISO: "2026-07-01T16:00:00-07:00", venue: "Lumen Field, Seattle", teamA: "Belgia", teamB: "Pemenang Grup A/E/H/I/J" },
  { id: "r16-10", stage: "Babak 32 Besar", date: "1 Jul 2026", kickoffISO: "2026-07-01T20:00:00-04:00", venue: "MetLife Stadium, New York/New Jersey", teamA: "Spanyol", teamB: "Pemenang Grup B/E/F/G/K" },
  { id: "r16-11", stage: "Babak 32 Besar", date: "2 Jul 2026", kickoffISO: "2026-07-02T12:00:00-07:00", venue: "Levi's Stadium, San Francisco Bay Area", teamA: "Amerika Serikat", teamB: "Bosnia" },
  { id: "r16-12", stage: "Babak 32 Besar", date: "2 Jul 2026", kickoffISO: "2026-07-02T14:00:00-05:00", venue: "Estadio BBVA, Monterrey", teamA: "Argentina", teamB: "Pemenang Grup B/C/F/G/H/K" },
  { id: "r16-13", stage: "Babak 32 Besar", date: "2 Jul 2026", kickoffISO: "2026-07-02T17:00:00-04:00", venue: "Lincoln Financial Field, Philadelphia", teamA: "Portugal", teamB: "Pemenang Grup D/E/I/J/L" },
  { id: "r16-14", stage: "Babak 32 Besar", date: "2 Jul 2026", kickoffISO: "2026-07-02T21:00:00-07:00", venue: "BC Place, Vancouver", teamA: "Swiss", teamB: "Pemenang Grup D/F/G/H/J" },
  { id: "r16-15", stage: "Babak 32 Besar", date: "3 Jul 2026", kickoffISO: "2026-07-03T13:00:00-05:00", venue: "Estadio Akron, Guadalajara", teamA: "Korea Selatan", teamB: "Pemenang Grup A/B/C/E/K/L" },
  { id: "r16-16", stage: "Babak 32 Besar", date: "3 Jul 2026", kickoffISO: "2026-07-03T17:00:00-07:00", venue: "BC Place, Vancouver", teamA: "Inggris", teamB: "Pemenang Grup G/I/J/K/L" },
];

/* Status pertandingan berdasarkan waktu nyata */
function getMatchStatus(match) {
  const now = new Date();
  const kickoff = new Date(match.kickoffISO);
  const endTime = new Date(kickoff.getTime() + 105 * 60 * 1000);

  // Jika ada hasil di field match langsung (untuk match grup), itu pasti finished
  if (match.resultA !== undefined && match.resultA !== null) return "finished";

  if (now < kickoff) return "upcoming";
  if (now >= kickoff && now <= endTime) return "live";
  return "finished";
}

function getMatchMinute(match) {
  const now = new Date();
  const kickoff = new Date(match.kickoffISO);
  const diffMs = now - kickoff;
  if (diffMs < 0) return null;
  const minutes = Math.floor(diffMs / 60000);
  return Math.min(minutes, 90);
}

function formatKickoff(isoString) {
  const d = new Date(isoString);
  return d.toLocaleString("id-ID", {
    weekday: "short", day: "numeric", month: "short",
    hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta"
  }) + " WIB";
}

/* Bracket struktur untuk Perempat Final dst */
const BRACKET_STRUCTURE = {
  r16: MATCHES_R16.map(m => ({ id: m.id, teamA: m.teamA, teamB: m.teamB })),
  qf: [
    { id: "qf-1", label: "Perempat Final 1 · 9 Jul", from: ["r16-1","r16-2"] },
    { id: "qf-2", label: "Perempat Final 2 · 10 Jul", from: ["r16-3","r16-4"] },
    { id: "qf-3", label: "Perempat Final 3 · 10 Jul", from: ["r16-5","r16-6"] },
    { id: "qf-4", label: "Perempat Final 4 · 11 Jul", from: ["r16-7","r16-8"] },
    { id: "qf-5", label: "Perempat Final 5 · 9 Jul", from: ["r16-9","r16-10"] },
    { id: "qf-6", label: "Perempat Final 6 · 10 Jul", from: ["r16-11","r16-12"] },
    { id: "qf-7", label: "Perempat Final 7 · 11 Jul", from: ["r16-13","r16-14"] },
    { id: "qf-8", label: "Perempat Final 8 · 12 Jul", from: ["r16-15","r16-16"] },
  ],
  sf: [
    { id: "sf-1", label: "Semifinal 1 · 14 Jul", from: ["qf-1","qf-2","qf-3","qf-4"] },
    { id: "sf-2", label: "Semifinal 2 · 15 Jul", from: ["qf-5","qf-6","qf-7","qf-8"] },
  ],
  final: [
    { id: "final-1", label: "Final · 19 Jul, MetLife Stadium", from: ["sf-1","sf-2"] },
  ]
};
