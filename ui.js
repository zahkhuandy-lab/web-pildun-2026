/* =========================================================
   ui.js — Fungsi-fungsi render tampilan (DOM)
   ========================================================= */

/* ===== TOAST ===== */
let toastTimer = null;
function showToast(message, type = "default") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = "toast is-visible " + (type === "success" ? "toast-success" : type === "error" ? "toast-error" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

/* ===== HELPERS ===== */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function getEffectiveTeamName(matchId, side) {
  const overrides = Store.getMatchOverrides();
  // Check group matches first, then R16
  const allMatches = [...ALL_GROUP_MATCHES, ...MATCHES_R16];
  const match = allMatches.find(m => m.id === matchId);
  if (!match) return "TBD";
  return (overrides[matchId] && overrides[matchId][side]) ||
         (side === "teamA" ? match.teamA : match.teamB);
}

/* ===== STATUS BADGE ===== */
function statusBadge(match) {
  const status = getMatchStatus(match);
  const result = Store.getResults()[match.id];

  if (result) {
    return `<span class="status-badge status-finished">✔ Selesai</span>`;
  }
  if (status === "live") {
    const min = getMatchMinute(match);
    return `<span class="status-badge status-live">🔴 LIVE ${min}'</span>`;
  }
  if (status === "finished") {
    return `<span class="status-badge status-pending">⏳ Menunggu hasil</span>`;
  }
  return `<span class="status-badge status-upcoming">🗓 Belum mulai</span>`;
}

/* ===== BUILD A MATCH CARD ===== */
function buildMatchCard(match) {
  const teamA = getEffectiveTeamName(match.id, "teamA");
  const teamB = getEffectiveTeamName(match.id, "teamB");
  const preds = Store.getPredictionsForMatch(match.id);
  const votes = Store.getVotesForMatch(match.id);
  const result = Store.getResults()[match.id];
  const status = getMatchStatus(match);
  const isEditable = status === "upcoming";

  const vA = votes.filter(v => v.pick === "A").length;
  const vDraw = votes.filter(v => v.pick === "DRAW").length;
  const vB = votes.filter(v => v.pick === "B").length;
  const totalVotes = vA + vDraw + vB;
  const pctA = totalVotes ? Math.round(vA / totalVotes * 100) : 0;
  const pctDraw = totalVotes ? Math.round(vDraw / totalVotes * 100) : 0;
  const pctB = totalVotes ? Math.round(vB / totalVotes * 100) : 0;

  const card = document.createElement("article");
  card.className = `match-card ${status === "live" ? "is-live" : ""} ${result ? "is-finished" : ""}`;
  card.dataset.matchId = match.id;

  card.innerHTML = `
    <div class="match-meta">
      <span class="match-stage">${match.stage}</span>
      ${statusBadge(match)}
    </div>
    <div class="match-kickoff">
      <span class="kickoff-icon">🕐</span>
      ${formatKickoff(match.kickoffISO)}
    </div>
    <div class="match-teams">
      <div class="match-team">
        <span class="match-team-flag">${getFlag(teamA)}</span>
        <span class="match-team-name">${teamA}</span>
      </div>
      <div class="match-center">
        ${result
          ? `<div class="match-score-final">${result.scoreA}<span>–</span>${result.scoreB}</div>`
          : `<div class="match-vs-wrap"><span class="match-vs">VS</span></div>`
        }
      </div>
      <div class="match-team">
        <span class="match-team-flag">${getFlag(teamB)}</span>
        <span class="match-team-name">${teamB}</span>
      </div>
    </div>
    <div class="match-venue"><span class="venue-pin">📍</span>${match.venue}</div>

    ${totalVotes > 0 ? `
    <div class="vote-bar-wrap">
      <div class="vote-bar-header">
        <span>${getFlag(teamA)} ${pctA}%</span>
        <span class="vote-bar-draw-label">${pctDraw}% Seri</span>
        <span>${pctB}% ${getFlag(teamB)}</span>
      </div>
      <div class="vote-bar">
        <div class="vote-seg vote-seg-a" style="width:${pctA}%" title="${teamA}: ${pctA}%"></div>
        <div class="vote-seg vote-seg-draw" style="width:${pctDraw}%" title="Seri: ${pctDraw}%"></div>
        <div class="vote-seg vote-seg-b" style="width:${pctB}%" title="${teamB}: ${pctB}%"></div>
      </div>
    </div>` : ""}

    <div class="match-footer">
      <span class="match-pred-count">🗳 ${preds.length} tebakan · ${totalVotes} vote</span>
      ${isEditable ? `<span class="click-hint">Tebak →</span>` : ""}
    </div>
    <button type="button" class="match-edit-btn" title="Edit nama tim">✎ Edit Tim</button>
  `;

  card.addEventListener("click", (e) => {
    if (e.target.closest(".match-edit-btn")) return;
    openPredictModal(match.id);
  });

  card.querySelector(".match-edit-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    openTeamEditPrompt(match.id, teamA, teamB);
  });

  return card;
}

/* ===== DASHBOARD — MATCH GRID ===== */
function renderMatchGrid() {
  const grid = document.getElementById("matchGrid");
  grid.innerHTML = "";

  // Group stage section
  const groups = ["A","B","C","D","E","F","G","H","I","J","K","L"];
  const allGroupMatchesByGroup = {};
  groups.forEach(g => { allGroupMatchesByGroup[g] = []; });
  ALL_GROUP_MATCHES.forEach(m => {
    if (m.group) allGroupMatchesByGroup[m.group].push(m);
  });

  // Filter tab: default "grup" atau "r16"
  const activeFilter = document.querySelector(".filter-btn.is-active")?.dataset.filter || "grup";

  if (activeFilter === "r16") {
    // Show R16 in compact 4-column grid
    const sectionHead = document.createElement("div");
    sectionHead.className = "phase-section-head";
    sectionHead.innerHTML = `
      <div class="phase-head-inner">
        <span class="phase-icon">🏆</span>
        <div>
          <h4 class="phase-title">Babak 32 Besar</h4>
          <span class="phase-sub">16 pertandingan fase gugur</span>
        </div>
        <span class="phase-count-badge">${MATCHES_R16.length} laga</span>
      </div>`;
    grid.appendChild(sectionHead);
    const r16Grid = document.createElement("div");
    r16Grid.className = "match-grid-inner match-grid-r16";
    MATCHES_R16.forEach(match => r16Grid.appendChild(buildMatchCard(match)));
    grid.appendChild(r16Grid);
  } else {
    // Show group stage — each group full-width, cards in 2 columns inside
    groups.forEach(g => {
      const matches = allGroupMatchesByGroup[g];
      if (!matches.length) return;

      const teams = [...new Set(matches.flatMap(m => [m.teamA, m.teamB]))];
      const finishedCount = matches.filter(m => Store.getResults()[m.id]).length;

      const groupBlock = document.createElement("div");
      groupBlock.className = "group-block";

      const sectionHead = document.createElement("div");
      sectionHead.className = "group-section-head";
      sectionHead.innerHTML = `
        <div class="group-head-left">
          <span class="group-letter">Grup ${g}</span>
          ${finishedCount > 0 ? `<span class="group-progress">${finishedCount}/${matches.length} selesai</span>` : ""}
        </div>
        <div class="group-teams-row">${teams.map(t => `<span class="group-team-pill">${getFlag(t)} ${t}</span>`).join("")}</div>`;
      groupBlock.appendChild(sectionHead);

      const innerGrid = document.createElement("div");
      innerGrid.className = "match-grid-inner match-grid-2col";
      matches.forEach(match => innerGrid.appendChild(buildMatchCard(match)));
      groupBlock.appendChild(innerGrid);

      grid.appendChild(groupBlock);
    });
  }

  // Update stat strip
  const allMatches = [...ALL_GROUP_MATCHES, ...MATCHES_R16];
  document.getElementById("statMatches").textContent = allMatches.length;
  document.getElementById("statPredictions").textContent = Store.getPredictions().length;
  const uniquePlayers = new Set([
    ...Store.getPredictions().map(p => p.name.toLowerCase()),
    ...Store.getChampionGuesses().map(c => c.name.toLowerCase()),
    ...Object.values(Store.getVotes()).flat().map(v => v.voterName.toLowerCase()),
  ]);
  document.getElementById("statPlayers").textContent = uniquePlayers.size;
}

/* ===== EDIT TIM ===== */
function openTeamEditPrompt(matchId, currentA, currentB) {
  const newA = prompt(`Nama tim A (sekarang: "${currentA}")\nKosongkan untuk membatalkan.`, currentA);
  if (newA === null) return;
  const newB = prompt(`Nama tim B (sekarang: "${currentB}")\nKosongkan untuk membatalkan.`, currentB);
  if (newB === null) return;
  if (newA.trim()) Store.setMatchOverride(matchId, "teamA", newA.trim());
  if (newB.trim()) Store.setMatchOverride(matchId, "teamB", newB.trim());
  showToast("✅ Nama tim berhasil diperbarui!", "success");
  renderAll();
}

/* ===== MODAL ===== */
let currentModalMatchId = null;

function openPredictModal(matchId) {
  currentModalMatchId = matchId;
  const allMatches = [...ALL_GROUP_MATCHES, ...MATCHES_R16];
  const match = allMatches.find(m => m.id === matchId);
  const teamA = getEffectiveTeamName(matchId, "teamA");
  const teamB = getEffectiveTeamName(matchId, "teamB");
  const status = getMatchStatus(match);
  const result = Store.getResults()[matchId];

  document.getElementById("modalKicker").textContent = match.stage.toUpperCase();
  document.getElementById("modalTitle").textContent = `${getFlag(teamA)} ${teamA} vs ${teamB} ${getFlag(teamB)}`;
  document.getElementById("modalSub").textContent = formatKickoff(match.kickoffISO) + " · " + match.venue;
  document.getElementById("scoreLabelA").textContent = `${getFlag(teamA)} ${teamA}`;
  document.getElementById("scoreLabelB").textContent = `${getFlag(teamB)} ${teamB}`;
  document.getElementById("scoreA").value = 0;
  document.getElementById("scoreB").value = 0;
  document.getElementById("predictPlayerName").value = "";

  const predictSection = document.getElementById("predictSection");
  const votingSection  = document.getElementById("votingSection");
  const closedNote     = document.getElementById("closedNote");

  if (result) {
    predictSection.style.display = "none";
    votingSection.style.display  = "none";
    closedNote.style.display     = "block";
    const outcomeLabel = result.scoreA > result.scoreB ? `${teamA} menang` :
                         result.scoreA < result.scoreB ? `${teamB} menang` : "Seri";
    closedNote.innerHTML = `<div class="result-final-display">
      <div>🏁 Pertandingan Selesai</div>
      <div class="result-score-big">${result.scoreA} – ${result.scoreB}</div>
      <div>${getFlag(teamA)} ${teamA} vs ${teamB} ${getFlag(teamB)}</div>
      <div class="result-outcome">${outcomeLabel}</div>
    </div>`;
  } else if (status === "live") {
    predictSection.style.display = "none";
    votingSection.style.display  = "none";
    closedNote.style.display     = "block";
    closedNote.innerHTML = `<div class="closed-note-inner">
      🔴 <strong>Pertandingan sedang berlangsung!</strong><br>
      Tebakan &amp; vote sudah ditutup.<br>
      Pantau hasilnya dan tunggu poin masuk otomatis.
    </div>`;
  } else {
    // upcoming
    predictSection.style.display = "block";
    votingSection.style.display  = "block";
    closedNote.style.display     = "none";

    // Set vote button labels
    document.getElementById("voteBtnA").textContent = `${getFlag(teamA)} ${teamA}`;
    document.getElementById("voteBtnB").textContent = `${getFlag(teamB)} ${teamB}`;
    document.querySelectorAll(".vote-btn").forEach(b => b.classList.remove("vote-selected"));
  }

  renderModalPredictionList(matchId);
  renderModalVotes(matchId, teamA, teamB);

  document.getElementById("modalOverlay").classList.add("is-visible");
}

function closePredictModal() {
  document.getElementById("modalOverlay").classList.remove("is-visible");
  currentModalMatchId = null;
}

function renderModalPredictionList(matchId) {
  const list = document.getElementById("modalPredictionList");
  const preds = Store.getPredictionsForMatch(matchId);
  const result = Store.getResults()[matchId];

  if (preds.length === 0) {
    list.innerHTML = `<li class="empty-pred">Belum ada yang menebak. Jadilah yang pertama!</li>`;
    return;
  }
  list.innerHTML = preds.map(p => {
    let pts = "";
    if (result) {
      const earned = pointsForPrediction(p, result);
      pts = `<span class="pred-pts">+${earned} pts</span>`;
    }
    return `<li>
      <span>${escapeHTML(p.name)}</span>
      <span class="pred-score">${p.scoreA} – ${p.scoreB}</span>
      ${pts}
    </li>`;
  }).join("");
}

function renderModalVotes(matchId, teamA, teamB) {
  const container = document.getElementById("modalVoteList");
  const votes = Store.getVotesForMatch(matchId);
  const result = Store.getResults()[matchId];

  if (votes.length === 0) {
    container.innerHTML = `<p class="empty-pred">Belum ada vote.</p>`;
    return;
  }

  container.innerHTML = votes.map(v => {
    const label = v.pick === "A" ? `${getFlag(teamA)} ${teamA}` :
                  v.pick === "B" ? `${getFlag(teamB)} ${teamB}` : "🤝 Seri";
    let pts = "";
    if (result) {
      const earned = pointsForVote(v, result);
      pts = `<span class="pred-pts">+${earned} pts</span>`;
    }
    return `<div class="vote-entry">
      <span>${escapeHTML(v.voterName)}</span>
      <span class="vote-pick">${label}</span>
      ${pts}
    </div>`;
  }).join("");
}

/* ===== BRACKET ===== */
let bracketPicks = {};

function teamOptionsForRound(roundKey, bMatch) {
  if (roundKey === "r16") {
    const m = MATCHES_R16.find(x => x.id === bMatch.id);
    if (!m) return [];
    const tA = getEffectiveTeamName(m.id, "teamA");
    const tB = getEffectiveTeamName(m.id, "teamB");
    return [
      { label: tA.startsWith("Pemenang") ? "" : tA },
      { label: tB.startsWith("Pemenang") ? "" : tB },
    ].filter(o => o.label !== "");
  }
  const options = bMatch.from.map(fromId => bracketPicks[fromId] || null).filter(Boolean);
  return options.map(l => ({ label: l }));
}

function renderBracket() {
  const container = document.getElementById("bracketContainer");
  container.innerHTML = "";

  const rounds = [
    { key: "r16",   label: "32 Besar",          data: BRACKET_STRUCTURE.r16 },
    { key: "qf",    label: "Perempat Final",     data: BRACKET_STRUCTURE.qf },
    { key: "sf",    label: "Semifinal",          data: BRACKET_STRUCTURE.sf },
    { key: "final", label: "Final",              data: BRACKET_STRUCTURE.final },
  ];

  rounds.forEach(round => {
    const col = document.createElement("div");
    col.className = "bracket-col";

    const colHead = document.createElement("div");
    colHead.className = "bracket-col-head";
    colHead.textContent = round.label;
    col.appendChild(colHead);

    if (round.key === "final") {
      const finalMatch = round.data[0];
      const champion   = bracketPicks[finalMatch.id];
      const slot = document.createElement("div");
      slot.className = "bracket-final-slot";
      slot.innerHTML = `
        <span class="trophy">🏆</span>
        <span class="final-flag">${champion ? getFlag(champion) : ""}</span>
        <span class="champion-name">${champion ? escapeHTML(champion) : "Belum ditentukan"}</span>
      `;
      col.appendChild(slot);
      const optWrap = document.createElement("div");
      optWrap.className = "bmatch";
      teamOptionsForRound("final", finalMatch).forEach(opt => {
        const btn = document.createElement("div");
        const picked = bracketPicks[finalMatch.id] === opt.label;
        btn.className = "bteam" + (picked ? " is-picked" : "") + (!opt.label ? " is-empty" : "");
        btn.innerHTML = `<span class="bteam-flag">${opt.label ? getFlag(opt.label) : "•"}</span> ${opt.label || "Menunggu hasil"}`;
        if (opt.label) {
          btn.addEventListener("click", () => {
            bracketPicks[finalMatch.id] = opt.label;
            renderBracket();
          });
        }
        optWrap.appendChild(btn);
      });
      col.insertBefore(optWrap, slot);
      container.appendChild(col);
      return;
    }

    round.data.forEach(bMatch => {
      const wrap = document.createElement("div");
      wrap.className = "bmatch";
      teamOptionsForRound(round.key, bMatch).forEach(opt => {
        const btn = document.createElement("div");
        const picked = bracketPicks[bMatch.id] === opt.label;
        btn.className = "bteam" + (picked ? " is-picked" : "") + (!opt.label ? " is-empty" : "");
        btn.innerHTML = `<span class="bteam-flag">${opt.label ? getFlag(opt.label) : "•"}</span> ${opt.label || "Menunggu hasil"}`;
        if (opt.label) {
          btn.addEventListener("click", () => {
            bracketPicks[bMatch.id] = opt.label;
            clearDownstreamPicks(bMatch.id);
            renderBracket();
          });
        }
        wrap.appendChild(btn);
      });
      col.appendChild(wrap);
    });
    container.appendChild(col);
  });
}

function clearDownstreamPicks(changedMatchId) {
  [BRACKET_STRUCTURE.qf, BRACKET_STRUCTURE.sf, BRACKET_STRUCTURE.final].forEach(roundData => {
    roundData.forEach(m => {
      if (m.from.includes(changedMatchId)) {
        delete bracketPicks[m.id];
        clearDownstreamPicks(m.id);
      }
    });
  });
}

/* ===== TEBAK JUARA ===== */
function renderCountryDatalist() {
  const datalist = document.getElementById("countryList");
  datalist.innerHTML = Object.keys(COUNTRY_FLAGS)
    .filter(n => n !== "USA")
    .map(c => `<option value="${c}"></option>`).join("");
}

function renderChampionBoard() {
  const board  = document.getElementById("championBoard");
  const guesses = Store.getChampionGuesses();
  if (guesses.length === 0) {
    board.innerHTML = `<p class="empty-state">Belum ada yang menebak juara dunia. Jadilah yang pertama!</p>`;
    return;
  }
  const counts = {};
  guesses.forEach(g => { counts[g.country] = (counts[g.country] || 0) + 1; });
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]);
  const max = sorted[0][1];

  const chartHTML = `<div class="champ-chart">
    ${sorted.map(([country, cnt]) => `
      <div class="champ-bar-row">
        <span class="champ-bar-label">${getFlag(country)} ${escapeHTML(country)}</span>
        <div class="champ-bar-track">
          <div class="champ-bar-fill" style="width:${Math.round(cnt/max*100)}%"></div>
        </div>
        <span class="champ-bar-count">${cnt} vote</span>
      </div>
    `).join("")}
  </div>`;

  const listHTML = `<div class="champion-pills">
    ${[...guesses].reverse().map(g => `
      <div class="champion-pill">
        <span class="champion-pill-flag">${getFlag(g.country)}</span>
        <div class="champion-pill-info">
          <span class="champion-pill-name">${escapeHTML(g.name)}</span>
          <span class="champion-pill-country">${escapeHTML(g.country)}</span>
        </div>
      </div>
    `).join("")}
  </div>`;

  board.innerHTML = chartHTML + listHTML;
}

/* ===== LEADERBOARD ===== */
function renderLeaderboard() {
  const rows   = computeLeaderboard();
  const tbody  = document.getElementById("leaderboardBody");
  const empty  = document.getElementById("leaderboardEmpty");
  const table  = document.getElementById("leaderboardTable");

  if (rows.length === 0) {
    table.style.display = "none";
    empty.style.display = "block";
    return;
  }
  table.style.display = "table";
  empty.style.display = "none";

  tbody.innerHTML = rows.map((r, i) => {
    const rank = i + 1;
    const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : `#${rank}`;
    const rankClass = rank <= 3 ? `rank-${rank}` : "";
    return `<tr>
      <td class="rank-cell ${rankClass}">${medal}</td>
      <td><strong>${escapeHTML(r.name)}</strong></td>
      <td>${r.scoreGuesses} tebakan · <b>${r.scorePoints}</b> pts</td>
      <td>${r.voteCount} vote · <b>${r.votePoints}</b> pts</td>
      <td>${r.championGuess ? `${getFlag(r.championGuess)} ${escapeHTML(r.championGuess)} · <b>${r.championPoints}</b> pts` : "—"}</td>
      <td class="points-cell">${r.totalPoints}</td>
    </tr>`;
  }).join("");
}

/* ===== ADMIN GRID ===== */
function renderAdminGrid() {
  const grid    = document.getElementById("adminGrid");
  const results = Store.getResults();
  grid.innerHTML = "";

  const officialChamp = Store.getOfficialChampion();
  if (officialChamp) {
    const el = document.getElementById("officialChampInput");
    if (el) el.value = officialChamp;
  }

  // Show all matches grouped
  const allMatches = [...ALL_GROUP_MATCHES, ...MATCHES_R16];
  allMatches.forEach(match => {
    const teamA  = getEffectiveTeamName(match.id, "teamA");
    const teamB  = getEffectiveTeamName(match.id, "teamB");
    const result = results[match.id] || { scoreA: "", scoreB: "" };
    const status = getMatchStatus(match);

    const card = document.createElement("div");
    card.className = `admin-card ${status === "live" ? "is-live" : ""} ${result.scoreA !== "" ? "has-result" : ""}`;
    card.innerHTML = `
      <div class="admin-teams">
        ${getFlag(teamA)} ${teamA} vs ${teamB} ${getFlag(teamB)}
        <span class="admin-stage">${match.stage}</span>
        ${statusBadge(match)}
      </div>
      <div class="admin-score-row">
        <input type="number" min="0" max="20" placeholder="0" value="${result.scoreA}" class="admin-score-a" />
        <span>:</span>
        <input type="number" min="0" max="20" placeholder="0" value="${result.scoreB}" class="admin-score-b" />
        <button class="admin-save" type="button">💾 Simpan</button>
      </div>
      ${result.scoreA !== "" ? `<div class="admin-result-saved">✅ Tersimpan: ${result.scoreA}–${result.scoreB}</div>` : ""}
    `;
    card.querySelector(".admin-save").addEventListener("click", () => {
      const sa = card.querySelector(".admin-score-a").value;
      const sb = card.querySelector(".admin-score-b").value;
      if (sa === "" || sb === "") { showToast("Isi kedua skor dulu ya.", "error"); return; }
      Store.setResult(match.id, parseInt(sa, 10), parseInt(sb, 10));
      showToast(`✅ Hasil ${teamA} vs ${teamB} tersimpan!`, "success");
      renderAll();
    });
    grid.appendChild(card);
  });
}

/* ===== RENDER ALL ===== */
function renderAll() {
  renderMatchGrid();
  renderBracket();
  renderChampionBoard();
  renderLeaderboard();
  renderAdminGrid();
}

function outcomeOf(a, b) {
  if (a > b) return "A";
  if (a < b) return "B";
  return "DRAW";
}
