/* =========================================================
   scoring.js — Logika perhitungan poin
   ========================================================= */

const POINTS = {
  EXACT_SCORE: 5,
  CORRECT_OUTCOME: 2,
  CHAMPION_CORRECT: 10,
  VOTE_CORRECT: 1,
};

function outcomeOf(scoreA, scoreB) {
  if (scoreA > scoreB) return "A";
  if (scoreA < scoreB) return "B";
  return "DRAW";
}

function pointsForPrediction(pred, result) {
  if (!result) return 0;
  if (pred.scoreA === result.scoreA && pred.scoreB === result.scoreB) {
    return POINTS.EXACT_SCORE;
  }
  if (outcomeOf(pred.scoreA, pred.scoreB) === outcomeOf(result.scoreA, result.scoreB)) {
    return POINTS.CORRECT_OUTCOME;
  }
  return 0;
}

function pointsForVote(vote, result) {
  if (!result) return 0;
  const actual = outcomeOf(result.scoreA, result.scoreB);
  if (vote.pick === actual) return POINTS.VOTE_CORRECT;
  return 0;
}

function computeLeaderboard() {
  const predictions  = Store.getPredictions();
  const results      = Store.getResults();
  const champions    = Store.getChampionGuesses();
  const officialChampion = Store.getOfficialChampion();
  const allVotes     = Store.getVotes();

  const byName = {};

  function ensure(name) {
    const key = name.trim();
    if (!byName[key]) {
      byName[key] = {
        name: key,
        scorePoints: 0,
        championPoints: 0,
        votePoints: 0,
        scoreGuesses: 0,
        voteCount: 0,
        championGuess: null,
      };
    }
    return byName[key];
  }

  predictions.forEach(pred => {
    const entry = ensure(pred.name);
    entry.scoreGuesses += 1;
    entry.scorePoints += pointsForPrediction(pred, results[pred.matchId]);
  });

  champions.forEach(c => {
    const entry = ensure(c.name);
    entry.championGuess = c.country;
    if (officialChampion &&
        c.country.trim().toLowerCase() === officialChampion.trim().toLowerCase()) {
      entry.championPoints += POINTS.CHAMPION_CORRECT;
    }
  });

  Object.entries(allVotes).forEach(([matchId, votes]) => {
    votes.forEach(vote => {
      const entry = ensure(vote.voterName);
      entry.voteCount += 1;
      entry.votePoints += pointsForVote(vote, results[matchId]);
    });
  });

  const rows = Object.values(byName).map(r => ({
    ...r,
    totalPoints: r.scorePoints + r.championPoints + r.votePoints,
  }));

  rows.sort((a, b) => b.totalPoints - a.totalPoints || a.name.localeCompare(b.name));
  return rows;
}
