/* =========================================================
   storage.js — Lapisan penyimpanan (localStorage)
   ========================================================= */

const STORE_KEYS = {
  matches:     "wc2026_matches",
  predictions: "wc2026_predictions",
  results:     "wc2026_results",
  brackets:    "wc2026_brackets",
  champions:   "wc2026_champions",
  votes:       "wc2026_votes",
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch(e) {
    console.warn("Gagal membaca storage:", key, e);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch(e) {
    console.warn("Gagal menyimpan storage:", key, e);
    return false;
  }
}

/* Hasil bawaan dari pertandingan grup yang sudah selesai */
function getBuiltinResults() {
  const builtins = {};
  ALL_GROUP_MATCHES.forEach(m => {
    if (m.resultA !== null && m.resultA !== undefined) {
      builtins[m.id] = { scoreA: m.resultA, scoreB: m.resultB };
    }
  });
  return builtins;
}

const Store = {
  /* ----- Match overrides ----- */
  getMatchOverrides() { return loadJSON(STORE_KEYS.matches, {}); },
  setMatchOverride(matchId, field, value) {
    const data = this.getMatchOverrides();
    data[matchId] = data[matchId] || {};
    data[matchId][field] = value;
    saveJSON(STORE_KEYS.matches, data);
  },

  /* ----- Predictions ----- */
  getPredictions() { return loadJSON(STORE_KEYS.predictions, []); },
  addPrediction(pred) {
    const list = this.getPredictions();
    const idx = list.findIndex(p =>
      p.matchId === pred.matchId &&
      p.name.toLowerCase() === pred.name.toLowerCase()
    );
    if (idx >= 0) { list[idx] = pred; } else { list.push(pred); }
    saveJSON(STORE_KEYS.predictions, list);
    return list;
  },
  getPredictionsForMatch(matchId) {
    return this.getPredictions().filter(p => p.matchId === matchId);
  },

  /* ----- Results (admin override + built-in grup) ----- */
  getResults() {
    const builtins = getBuiltinResults();
    const manual   = loadJSON(STORE_KEYS.results, {});
    // manual overrides builtin (admin bisa koreksi)
    return { ...builtins, ...manual };
  },
  setResult(matchId, scoreA, scoreB) {
    const results = loadJSON(STORE_KEYS.results, {});
    results[matchId] = { scoreA, scoreB };
    saveJSON(STORE_KEYS.results, results);
  },

  /* ----- Brackets ----- */
  getBrackets() { return loadJSON(STORE_KEYS.brackets, {}); },
  saveBracket(name, picks) {
    const all = this.getBrackets();
    all[name] = { picks, savedAt: new Date().toISOString() };
    saveJSON(STORE_KEYS.brackets, all);
  },
  getBracket(name) {
    const all = this.getBrackets();
    return all[name] ? all[name].picks : null;
  },

  /* ----- Champion guesses ----- */
  getChampionGuesses() { return loadJSON(STORE_KEYS.champions, []); },
  addChampionGuess(name, country) {
    const list = this.getChampionGuesses();
    const idx = list.findIndex(c => c.name.toLowerCase() === name.toLowerCase());
    const entry = { name, country, guessedAt: new Date().toISOString() };
    if (idx >= 0) { list[idx] = entry; } else { list.push(entry); }
    saveJSON(STORE_KEYS.champions, list);
    return list;
  },

  /* ----- Official champion ----- */
  getOfficialChampion() { return loadJSON("wc2026_official_champion", null); },
  setOfficialChampion(country) { saveJSON("wc2026_official_champion", country); },

  /* ----- Votes ----- */
  getVotes() { return loadJSON(STORE_KEYS.votes, {}); },
  addVote(vote) {
    const all = this.getVotes();
    if (!all[vote.matchId]) all[vote.matchId] = [];
    const idx = all[vote.matchId].findIndex(
      v => v.voterName.toLowerCase() === vote.voterName.toLowerCase()
    );
    if (idx >= 0) { all[vote.matchId][idx] = vote; }
    else { all[vote.matchId].push(vote); }
    saveJSON(STORE_KEYS.votes, all);
    return all;
  },
  getVotesForMatch(matchId) {
    const all = this.getVotes();
    return all[matchId] || [];
  },
};
